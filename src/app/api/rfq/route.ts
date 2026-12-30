import { NextResponse } from "next/server";
import { z } from "zod";

const rfqSchema = z.object({
  fullName: z.string().min(2, "Please enter your name"),
  company: z.string().min(1, "Please enter your brand or company name"),
  email: z.string().email("Please enter a valid work email"),
  whatsapp: z.string().optional(),
  serviceType: z.enum(["OEM (Own Tech Pack)", "ODM (Reference Style)", "Private Label Program"]),
  quantity: z.string().min(1, "Please share an estimated quantity"),
  yarnPreference: z.string().optional(),
  destination: z.string().min(2, "Please enter destination country or port"),
  targetDelivery: z.string().optional(),
  incoterm: z.string().optional(),
  message: z.string().min(10, "Please share brief project details"),
  selectedStyles: z.array(z.string()).optional(),
  attachmentNames: z.array(z.string()).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = rfqSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `RFQ-${Date.now().toString().slice(-6)}`;

    // NOTE: Wire this handler to Resend, Nodemailer, or your CRM webhook in production.
    return NextResponse.json({
      ok: true,
      referenceId,
      message: "Your inquiry has been received. Our merchandising team will respond within 1 business day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
