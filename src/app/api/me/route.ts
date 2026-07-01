import { fail, ok } from "@/lib/api-response";
import { getAppData } from "@/lib/app-data";
import { getSessionUser } from "@/lib/session";

export const runtime = "nodejs";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return fail("Authentication required.", 401);
  }

  const data = await getAppData(user.id);
  return ok(data);
}
