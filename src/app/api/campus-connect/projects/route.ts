import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const enquirySchema = z.object({
  enquiryType: z.enum([
    "I have a project idea",
    "I need project ideas",
    "I need help with an existing project",
  ]),
  projectCategory: z.string().min(2).max(80),
  projectTitle: z.string().max(160).optional().default(""),
  description: z.string().min(5).max(2000),
  budgetRange: z.string().min(2).max(60),
  timeline: z.string().min(2).max(60),
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: projects, error } = await supabase
    .from("campus_project_enquiries")
    .select(
      "id, enquiry_type, project_category, project_title, description, budget_range, timeline, status, quoted_amount, payment_status, created_at"
    )
    .eq("student_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Failed to load projects." }, { status: 500 });
  }

  return NextResponse.json({ projects: projects || [] });
}

export async function POST(req: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required project fields.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const title =
      parsed.data.projectTitle.trim() ||
      `${parsed.data.projectCategory} (${parsed.data.enquiryType})`;

    const { data: project, error } = await supabase
      .from("campus_project_enquiries")
      .insert({
        student_id: user.id,
        enquiry_type: parsed.data.enquiryType,
        project_category: parsed.data.projectCategory,
        project_title: title,
        description: parsed.data.description.trim(),
        budget_range: parsed.data.budgetRange,
        timeline: parsed.data.timeline,
        status: "Enquiry Submitted",
      })
      .select()
      .single();

    if (error || !project) {
      return NextResponse.json(
        { error: error?.message || "Failed to submit project enquiry." },
        { status: 500 }
      );
    }

    // Update referral attribution status if this student was referred
    const admin = createSupabaseAdminClient();
    await admin
      .from("campus_referrals")
      .update({
        project_category: parsed.data.projectCategory,
        status: "Enquiry Submitted",
        updated_at: new Date().toISOString(),
      })
      .eq("referred_student_id", user.id)
      .eq("status", "Registered");

    return NextResponse.json({ project }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to submit project enquiry." }, { status: 500 });
  }
}
