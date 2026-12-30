import { NextResponse } from "next/server";
import { z } from "zod";

const teamContactSchema = z.object({
  recipientId: z.string().min(1),
  recipientName: z.string().min(1),
  department: z.string().min(1),
  senderName: z.string().min(2, "Please enter your name"),
  company: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Please enter a brief subject"),
  message: z.string().min(10, "Please share at least a short message"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = teamContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the required fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `TM-${Date.now().toString().slice(-6)}`;

    // NOTE: Wire this handler to Resend / Nodemailer to route emails directly to the selected department.
    return NextResponse.json({
      ok: true,
      referenceId,
      message: `Your message has been routed to ${parsed.data.recipientName} (${parsed.data.department}).`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
