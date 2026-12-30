import { NextResponse } from "next/server";
import { z } from "zod";

const rfqSchema = z.object({
  fullName: z.string().min(2, "Please enter your name or company"),
  company: z.string().optional(),
  email: z.string().email("Please enter a valid work email"),
  whatsapp: z.string().optional(),
  serviceType: z.string().optional(),
  styleCodeOrProduct: z.string().optional(),
  quantityByStyle: z.string().min(1, "Please enter quantity by style"),
  buyerType: z.string().optional(),
  purchaseTiming: z.string().optional(),
  destinationCountry: z.string().min(2, "Please enter destination country or port"),
  incoterm: z.string().optional(),
  targetDelivery: z.string().optional(),
  colors: z.string().optional(),
  sizeBreakdown: z.string().optional(),
  yarnPreference: z.string().optional(),
  message: z.string().optional(),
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
          error: "Please check the required fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `RFQ-${Date.now().toString().slice(-6)}`;

    // NOTE: Wire this handler to Resend, Nodemailer, or your CRM webhook
    // and object storage for real file uploads in production.
    return NextResponse.json({
      ok: true,
      referenceId,
      message:
        "Your inquiry has been received. Our merchandising team will respond within 1 business day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
