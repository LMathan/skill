import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { calculateCommission } from "@/lib/campusConnectStore";

const ADMIN_KEY = process.env.CAMPUS_ADMIN_KEY || "skillforge-admin-dev";

function isAuthorized(req: Request): boolean {
  const headerKey = req.headers.get("x-admin-key");
  return headerKey === ADMIN_KEY;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const admin = createSupabaseAdminClient();
  const [{ data: students }, { data: referrals }, { data: enquiries }] = await Promise.all([
    admin
      .from("campus_students")
      .select("id, full_name, email, mobile, college, department, year_of_study, referral_code, referred_by_code, created_at")
      .order("created_at", { ascending: false }),
    admin.from("campus_referrals").select("*").order("updated_at", { ascending: false }),
    admin.from("campus_project_enquiries").select("*").order("created_at", { ascending: false }),
  ]);

  const mappedReferrals = (referrals || []).map((r) => ({
    id: r.id,
    referrerId: r.referrer_id,
    referredStudentId: r.referred_student_id,
    referredStudentName: r.referred_student_name,
    projectCategory: r.project_category,
    projectValuation: r.project_valuation,
    collectedAmount: r.collected_amount,
    commissionAmount: r.commission_amount,
    status: r.status,
    payoutDate: r.payout_date,
    updatedAt: r.updated_at,
    auditLog: r.audit_log || [],
  }));

  const studentMap = new Map((students || []).map((s) => [s.id, s]));
  const mappedEnquiries = (enquiries || []).map((e) => {
    const st = studentMap.get(e.student_id);
    return {
      ...e,
      student_name: st?.full_name || "Unknown",
      student_email: st?.email || "",
      student_mobile: st?.mobile || "",
      student_college: st?.college || "",
    };
  });

  return NextResponse.json({
    students: students || [],
    referrals: mappedReferrals,
    enquiries: mappedEnquiries,
  });
}

const updateSchema = z.object({
  type: z.enum(["referral", "enquiry"]).optional().default("referral"),
  referralId: z.string().min(1).optional(),
  enquiryId: z.string().min(1).optional(),
  projectCategory: z.string().min(1).max(100).optional(),
  projectValuation: z.number().min(0).optional(),
  collectedAmount: z.number().min(0).optional(),
  status: z.string().min(1).max(60).optional(),
  quotedAmount: z.number().min(0).optional(),
  paymentStatus: z.string().min(1).max(40).optional(),
});

export async function PATCH(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
    }

    const admin = createSupabaseAdminClient();

    if (parsed.data.type === "enquiry" && parsed.data.enquiryId) {
      const { data: updatedEnq, error: enqErr } = await admin
        .from("campus_project_enquiries")
        .update({
          ...(parsed.data.status ? { status: parsed.data.status } : {}),
          ...(typeof parsed.data.quotedAmount === "number"
            ? { quoted_amount: parsed.data.quotedAmount }
            : {}),
          ...(parsed.data.paymentStatus ? { payment_status: parsed.data.paymentStatus } : {}),
        })
        .eq("id", parsed.data.enquiryId)
        .select()
        .single();

      if (enqErr || !updatedEnq) {
        return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
      }

      // Sync referral record for this student if they were referred
      const quoted = updatedEnq.quoted_amount || 0;
      const payStatus = updatedEnq.payment_status || "Pending";
      const isVerified = payStatus === "Verified" || updatedEnq.status === "Payment Verified";
      const isPaid = payStatus === "Paid";

      const refStatus = isPaid
        ? "Paid"
        : isVerified
        ? "Payment Verified"
        : quoted > 0
        ? "Validated"
        : "Enquiry Submitted";

      const collected = isPaid || isVerified ? quoted : 0;
      const commission = isPaid || isVerified ? calculateCommission(collected) : 0;

      await admin
        .from("campus_referrals")
        .update({
          project_category: updatedEnq.project_category,
          project_valuation: quoted,
          collected_amount: collected,
          commission_amount: commission,
          status: refStatus,
          ...(isPaid ? { payout_date: new Date().toISOString() } : {}),
          updated_at: new Date().toISOString(),
        })
        .eq("referred_student_id", updatedEnq.student_id);

      return NextResponse.json({ enquiry: updatedEnq });
    }

    if (!parsed.data.referralId) {
      return NextResponse.json({ error: "Missing referralId." }, { status: 400 });
    }

    const { data: current, error: fetchErr } = await admin
      .from("campus_referrals")
      .select("*")
      .eq("id", parsed.data.referralId)
      .single();

    if (fetchErr || !current) {
      return NextResponse.json({ error: "Referral record not found." }, { status: 404 });
    }

    const nextCollected =
      typeof parsed.data.collectedAmount === "number"
        ? parsed.data.collectedAmount
        : current.collected_amount;
    const nextStatus = parsed.data.status ?? current.status;
    const nextValuation =
      typeof parsed.data.projectValuation === "number"
        ? parsed.data.projectValuation
        : current.project_valuation;
    const nextCommission =
      nextStatus === "Payment Verified" || nextStatus === "Paid"
        ? calculateCommission(nextCollected)
        : 0;

    const nextAuditLog = [
      ...(Array.isArray(current.audit_log) ? current.audit_log : []),
      {
        timestamp: new Date().toISOString(),
        action: `Admin updated status=${nextStatus}, valuation=₹${nextValuation}, collected=₹${nextCollected}, commission=₹${nextCommission}`,
      },
    ];

    const { data: updated, error: updateErr } = await admin
      .from("campus_referrals")
      .update({
        project_category: parsed.data.projectCategory ?? current.project_category,
        project_valuation: nextValuation,
        collected_amount: nextCollected,
        commission_amount: nextCommission,
        status: nextStatus,
        payout_date: nextStatus === "Paid" ? new Date().toISOString() : current.payout_date,
        updated_at: new Date().toISOString(),
        audit_log: nextAuditLog,
      })
      .eq("id", parsed.data.referralId)
      .select()
      .single();

    if (updateErr || !updated) {
      return NextResponse.json({ error: "Failed to update referral." }, { status: 500 });
    }

    return NextResponse.json({
      referral: {
        id: updated.id,
        referrerId: updated.referrer_id,
        referredStudentId: updated.referred_student_id,
        referredStudentName: updated.referred_student_name,
        projectCategory: updated.project_category,
        projectValuation: updated.project_valuation,
        collectedAmount: updated.collected_amount,
        commissionAmount: updated.commission_amount,
        status: updated.status,
        payoutDate: updated.payout_date,
        updatedAt: updated.updated_at,
        auditLog: updated.audit_log || [],
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to update referral." }, { status: 500 });
  }
}
