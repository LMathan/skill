import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { generateReferralCode } from "@/lib/campusConnectStore";

const registerSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email(),
  mobile: z.string().min(8).max(20),
  college: z.string().min(2).max(150),
  department: z.string().min(2).max(80),
  yearOfStudy: z.string().min(1).max(40),
  password: z.string().min(6).max(100),
  referredByCode: z.string().max(32).optional().nullable(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid registration details.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    const email = parsed.data.email.toLowerCase();

    const { data: authData, error: authError } = await admin.auth.admin.createUser({
      email,
      password: parsed.data.password,
      email_confirm: true,
    });

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: authError?.message || "An account with this email already exists." },
        { status: 409 }
      );
    }

    const referralCode = generateReferralCode(parsed.data.fullName);
    const { data: student, error: insertError } = await admin
      .from("campus_students")
      .insert({
        id: authData.user.id,
        full_name: parsed.data.fullName,
        email,
        mobile: parsed.data.mobile,
        college: parsed.data.college,
        department: parsed.data.department,
        year_of_study: parsed.data.yearOfStudy,
        referral_code: referralCode,
        referred_by_code: parsed.data.referredByCode || null,
      })
      .select()
      .single();

    if (insertError || !student) {
      await admin.auth.admin.deleteUser(authData.user.id);
      return NextResponse.json(
        { error: insertError?.message || "Failed to save student profile." },
        { status: 500 }
      );
    }

    if (parsed.data.referredByCode) {
      const { data: referrer } = await admin
        .from("campus_students")
        .select("id, referral_code")
        .ilike("referral_code", parsed.data.referredByCode.trim())
        .maybeSingle();

      if (referrer && referrer.id !== student.id) {
        await admin.from("campus_referrals").insert({
          referrer_id: referrer.id,
          referred_student_id: student.id,
          referred_student_name: student.full_name,
          project_category: "Pending Enquiry",
          status: "Registered",
          audit_log: [
            {
              timestamp: new Date().toISOString(),
              action: `Referred by ${referrer.referral_code}`,
            },
          ],
        });
      }
    }

    // Set Supabase SSR session cookie
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signInWithPassword({ email, password: parsed.data.password });

    return NextResponse.json(
      {
        student: {
          id: student.id,
          fullName: student.full_name,
          email: student.email,
          college: student.college,
          department: student.department,
          yearOfStudy: student.year_of_study,
          referralCode: student.referral_code,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
