import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body || {};

    if (!email || !email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();

    // Optionally forward to ERP endpoint if available
    const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL;
    if (erpUrl) {
      try {
        await fetch(`${erpUrl}/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: trimmedEmail }),
        }).catch(() => {});
      } catch {
        // Non-blocking ERP forward
      }
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for subscribing to Qubartech newsletter!",
      email: trimmedEmail,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err?.message || "Failed to subscribe." },
      { status: 500 }
    );
  }
}
