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
  const amount = readAmount(body.amount);
  const recipientUserId = readString(body.recipientUserId);

  if (!recipientUserId || recipientUserId === user.id) {
    return fail("Choose a valid test recipient.");
  }
  if (amount <= 0) {
    return fail("Enter a valid transfer amount.");
  }

  const referenceId = `transfer-${randomUUID()}`;

  try {
    await prisma.$transaction(async (tx) => {
      const senderWallet = await tx.wallet.findUnique({ where: { userId: user.id } });
      const recipient = await tx.user.findUnique({ where: { id: recipientUserId }, include: { wallet: true } });

      if (!senderWallet || !recipient?.wallet) {
        throw new Error("WALLET_NOT_FOUND");
      }
      if (senderWallet.balance < amount) {
        throw new Error("INSUFFICIENT_FUNDS");
      }

      await tx.wallet.update({
        where: { id: senderWallet.id },
        data: { balance: { decrement: amount } }
      });
      await tx.wallet.update({
        where: { id: recipient.wallet.id },
        data: { balance: { increment: amount } }
      });

      await tx.transaction.createMany({
        data: [
          {
            userId: user.id,
            counterpartyUserId: recipient.id,
            referenceId,
            type: "OUT",
            title: `Sent to ${recipient.name}`,
            amount,
            category: "Transfer"
          },
          {
            userId: recipient.id,
            counterpartyUserId: user.id,
            referenceId,
            type: "IN",
            title: `Received from ${user.name}`,
            amount,
            category: "Transfer"
          }
        ]
      });

      await tx.notification.createMany({
        data: [
          {
            userId: user.id,
            title: "Test transfer sent",
            body: `You sent PKR ${amount.toLocaleString("en-PK")} to ${recipient.name}.`
          },
          {
            userId: recipient.id,
            title: "Test transfer received",
            body: `${user.name} sent you PKR ${amount.toLocaleString("en-PK")} in test mode.`
          }
        ]
      });
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INSUFFICIENT_FUNDS") {
      return fail("Insufficient test balance.", 400);
    }
    return fail("Unable to complete the test transfer.", 400);
  }

  const data = await getAppData(user.id);
  return ok(data);
}
