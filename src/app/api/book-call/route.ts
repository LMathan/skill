import { NextResponse } from "next/server";

interface BookCallPayload {
  fullName: string;
  mobileNumber?: string;
  email: string;
  serviceCategory?: string;
  date: string;
  slot: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<BookCallPayload>;
    const fullName = body.fullName?.trim();
    const email = body.email?.trim();
    const date = body.date?.trim();
    const slot = body.slot?.trim();

    if (!fullName || !email || !date || !slot) {
      return NextResponse.json(
        { error: "Missing required booking fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    const ownerEmail =
      process.env.OWNER_EMAIL || "info@skillforgetechnology.app";

    if (apiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [ownerEmail],
          reply_to: email,
          subject: `New Discovery Call: ${fullName} (${date} • ${slot})`,
          html: `
            <h2>New Technical Discovery Call Request</h2>
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Mobile:</strong> ${body.mobileNumber || "N/A"}</p>
            <p><strong>Service:</strong> ${body.serviceCategory || "General"}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Slot:</strong> ${slot} (IST)</p>
          `,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        return NextResponse.json(
          { error: `Email delivery failed: ${errText}` },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
