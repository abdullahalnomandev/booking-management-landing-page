import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
  // TODO: send via an email provider (e.g. Resend) using RESEND_API_KEY / ENQUIRY_TO_EMAIL.
  console.log("[enquiry]", parsed.data);
  return NextResponse.json({ ok: true });
}
