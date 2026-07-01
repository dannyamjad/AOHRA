import { NextRequest } from "next/server";
import { fail, ok, readString } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Record<string, unknown>;
  const phone = readString(body.phone);

  if (phone.replace(/\D/g, "").length < 10) {
    return fail("Enter a valid WhatsApp number.");
  }

  const user = await prisma.user.findUnique({ where: { phone } });
  if (!user) {
    return fail("No test account exists for this number. Create a beta account first.", 404);
  }

  return ok({ phone, requiresOtp: true });
}
