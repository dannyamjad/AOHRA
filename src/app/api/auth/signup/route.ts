import { NextRequest } from "next/server";
import { fail, ok, readString } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

function walletQrId(phone: string) {
  return `AOHRA-${phone.replace(/\D/g, "").slice(-8)}-${Date.now().toString(36).toUpperCase()}`;
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Record<string, unknown>;
  const name = readString(body.name);
  const phone = readString(body.phone);
  const businessName = readString(body.businessName);
  const businessType = readString(body.businessType) || "Small shop";

  if (!name || !businessName || phone.replace(/\D/g, "").length < 10) {
    return fail("Enter a valid name, business, and WhatsApp number.");
  }

  const existing = await prisma.user.findUnique({ where: { phone }, include: { wallet: true } });
  if (existing) {
    if (!existing.wallet) {
      await prisma.wallet.create({
        data: { userId: existing.id, balance: 0, locked: 0, currency: "PKR", qrId: walletQrId(phone) }
      });
    }
    return ok({ phone, requiresOtp: true });
  }

  await prisma.user.create({
    data: {
      name,
      phone,
      businessName,
      businessType,
      wallet: {
        create: {
          balance: 0,
          locked: 0,
          currency: "PKR",
          qrId: walletQrId(phone)
        }
      },
      notifications: {
        create: {
          title: "Test account created",
          body: "Your AOHRA test wallet is ready. Test Mode only; no real money is moved."
        }
      }
    }
  });

  return ok({ phone, requiresOtp: true });
}
