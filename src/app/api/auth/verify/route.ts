import { NextRequest } from "next/server";
import { fail, ok, readString } from "@/lib/api-response";
import { getAppData } from "@/lib/app-data";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Record<string, unknown>;
  const phone = readString(body.phone);
  const otp = readString(body.otp);
  const devOtp = process.env.DEV_OTP ?? "248106";

  if (otp !== devOtp) {
    return fail("Invalid dev OTP. Use the configured test code.", 401);
  }

  const user = await prisma.user.findUnique({ where: { phone } });
  if (!user) {
    return fail("No test account exists for this number.", 404);
  }

  await createSession(user.id, request);
  const data = await getAppData(user.id);

  return ok(data);
}
