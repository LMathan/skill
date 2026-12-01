import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message: "Validation failed. Please verify the required scope fields.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, serviceRequired, projectDescription, inquiryType } =
      parsed.data;

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail =
      process.env.CONTACT_TO_EMAIL ?? "info@skillforgetechnology.app";
    const contactFromEmail =
      process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[SkillForge Discovery Call] ${serviceRequired} — ${fullName}`,
          text: [
            `Inquiry Type: ${inquiryType}`,
            `Name: ${fullName}`,
            `Email: ${email}`,
            `Phone: ${phone || "Not provided"}`,
            `Division: ${serviceRequired}`,
            "",
            "System Scope Outline:",
            projectDescription,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            message:
              "The email delivery service returned an error. Please reach out directly to info@skillforgetechnology.app.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Thank you. Your scope inquiry has been received by solutions coordinators.",
      });
    }

    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            message:
              "Unable to deliver scope inquiry via webhook. Please contact info@skillforgetechnology.app.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Thank you. Your scope inquiry has been submitted to Core.",
      });
    }

    // Honest unconfigured response
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Email delivery is not configured on this server (missing RESEND_API_KEY or CONTACT_WEBHOOK_URL). Please email your scope directly to info@skillforgetechnology.app.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message: "Invalid scope payload.",
      },
      { status: 400 }
    );
  }
}
