import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: student } = await supabase
    .from("campus_students")
    .select("id, full_name, email, mobile, college, department, year_of_study, referral_code")
    .eq("id", user.id)
    .single();

  if (!student) {
    return NextResponse.json({ error: "Account not found" }, { status: 404 });
  }

  const { data: referrals } = await supabase
    .from("campus_referrals")
    .select(
      "id, referred_student_name, project_category, project_valuation, commission_amount, status, payout_date, updated_at"
    )
    .eq("referrer_id", user.id)
    .order("updated_at", { ascending: false });

  const sanitizedReferrals = (referrals || []).map((r) => ({
    id: r.id,
    referredStudentName: r.referred_student_name,
    projectCategory: r.project_category,
    projectValuation: r.project_valuation,
    commissionAmount: r.commission_amount,
    status: r.status,
    payoutDate: r.payout_date,
    updatedAt: r.updated_at,
  }));

  const totalReferrals = sanitizedReferrals.length;
  const successfulConversions = sanitizedReferrals.filter(
    (r) => r.status === "Payment Verified" || r.status === "Paid"
  ).length;
  const pendingCommission = sanitizedReferrals
    .filter((r) => r.status === "Payment Verified")
    .reduce((sum, r) => sum + r.commissionAmount, 0);
  const paidCommission = sanitizedReferrals
    .filter((r) => r.status === "Paid")
    .reduce((sum, r) => sum + r.commissionAmount, 0);
  const expectedCommission = sanitizedReferrals
    .filter((r) => r.status === "Validated")
    .reduce((sum, r) => sum + Math.round(r.projectValuation * 0.05), 0);

  return NextResponse.json({
    student: {
      id: student.id,
      fullName: student.full_name,
      email: student.email,
      mobile: student.mobile,
      college: student.college,
      department: student.department,
      yearOfStudy: student.year_of_study,
      referralCode: student.referral_code,
    },
    stats: {
      totalReferrals,
      successfulConversions,
      expectedCommission,
      pendingCommission,
      paidCommission,
    },
    referrals: sanitizedReferrals,
  });
}
