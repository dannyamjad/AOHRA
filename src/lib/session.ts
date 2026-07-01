import { createHash, randomBytes } from "node:crypto";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

const sessionCookieName = "aohra_session";
const sessionDays = 7;

function sessionSecret() {
  return process.env.SESSION_SECRET ?? "local-dev-session-secret-change-me";
}

function hashToken(token: string) {
  return createHash("sha256").update(`${token}.${sessionSecret()}`).digest("hex");
}

function sessionExpiry() {
  return new Date(Date.now() + sessionDays * 24 * 60 * 60 * 1000);
}

export async function createSession(userId: string, request: NextRequest) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = sessionExpiry();

  await prisma.device.create({
    data: {
      userId,
      sessionTokenHash: hashToken(token),
      userAgent: request.headers.get("user-agent"),
      ipAddress: request.headers.get("x-forwarded-for")?.split(",")[0]?.trim(),
      expiresAt
    }
  });

  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    path: "/"
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;

  if (token) {
    await prisma.device.deleteMany({ where: { sessionTokenHash: hashToken(token) } });
  }

  cookieStore.delete(sessionCookieName);
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;
  if (!token) return null;

  const device = await prisma.device.findUnique({
    where: { sessionTokenHash: hashToken(token) },
    include: { user: true }
  });

  if (!device || device.expiresAt < new Date()) {
    if (device) {
      await prisma.device.delete({ where: { id: device.id } });
    }
    cookieStore.delete(sessionCookieName);
    return null;
  }

  await prisma.device.update({
    where: { id: device.id },
    data: { lastSeenAt: new Date() }
  });

  return device.user;
}

export async function requireSessionUser() {
  const user = await getSessionUser();
  if (!user) {
    throw new Error("UNAUTHENTICATED");
  }
  return user;
}
