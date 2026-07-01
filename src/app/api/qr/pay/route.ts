import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { fail, ok, readAmount, readString } from "@/lib/api-response";
import { getAppData } from "@/lib/app-data";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return fail("Authentication required.", 401);

  const body = (await request.json()) as Record<string, unknown>;
  const qrId = readString(body.qrId);
  const amount = readAmount(body.amount);

  if (!qrId || amount <= 0) {
    return fail("Enter a valid QR recipient and amount.");
  }

  const receiverWallet = await prisma.wallet.findUnique({
    where: { qrId },
    include: { user: true }
  });

  if (!receiverWallet) {
    return fail("This test QR code was not found.", 404);
  }

  let payerUserId = user.id;
  if (receiverWallet.userId === user.id) {
    const testPayer = await prisma.contact.findFirst({
      where: { ownerUserId: user.id, contactUserId: { not: null } },
      orderBy: { createdAt: "asc" }
    });
    if (!testPayer?.contactUserId) {
      return fail("Add a test contact before simulating QR receive.");
    }
    payerUserId = testPayer.contactUserId;
  }

  const referenceId = `qr-${randomUUID()}`;

  try {
    await prisma.$transaction(async (tx) => {
      const payer = await tx.user.findUnique({ where: { id: payerUserId }, include: { wallet: true } });
      const receiver = await tx.user.findUnique({ where: { id: receiverWallet.userId }, include: { wallet: true } });

      if (!payer?.wallet || !receiver?.wallet) {
        throw new Error("WALLET_NOT_FOUND");
      }
      if (payer.id === receiver.id) {
        throw new Error("SELF_PAYMENT");
      }
      if (payer.wallet.balance < amount) {
        throw new Error("INSUFFICIENT_FUNDS");
      }

      await tx.wallet.update({
        where: { id: payer.wallet.id },
        data: { balance: { decrement: amount } }
      });
      await tx.wallet.update({
        where: { id: receiver.wallet.id },
        data: { balance: { increment: amount } }
      });

      await tx.transaction.createMany({
        data: [
          {
            userId: payer.id,
            counterpartyUserId: receiver.id,
            referenceId,
            type: "OUT",
            title: `Paid ${receiver.name} by QR`,
            amount,
            category: "QR Payment"
          },
          {
            userId: receiver.id,
            counterpartyUserId: payer.id,
            referenceId,
            type: "IN",
            title: "Received via QR payment",
            amount,
            category: "QR Payment"
          }
        ]
      });

      await tx.notification.createMany({
        data: [
          {
            userId: payer.id,
            title: "QR test payment sent",
            body: `You paid PKR ${amount.toLocaleString("en-PK")} to ${receiver.name} in test mode.`
          },
          {
            userId: receiver.id,
            title: "QR test payment received",
            body: `${payer.name} paid you PKR ${amount.toLocaleString("en-PK")} by QR in test mode.`
          }
        ]
      });
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INSUFFICIENT_FUNDS") {
      return fail("The test payer has insufficient balance.", 400);
    }
    return fail("Unable to complete this test QR payment.", 400);
  }

  const data = await getAppData(user.id);
  return ok(data);
}
