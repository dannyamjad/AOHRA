import "dotenv/config";

const required = ["DATABASE_URL", "DIRECT_URL", "SESSION_SECRET", "DEV_OTP"];
const missing = required.filter((key) => !process.env[key]?.trim());

if (missing.length) {
  console.error(`Missing required environment variable${missing.length > 1 ? "s" : ""}: ${missing.join(", ")}`);
  console.error("Create .env from .env.example, then add your Supabase/Postgres values.");
  process.exit(1);
}

try {
  const databaseUrl = new URL(process.env.DATABASE_URL);
  if (!["postgresql:", "postgres:"].includes(databaseUrl.protocol)) {
    throw new Error("DATABASE_URL must start with postgresql:// or postgres://");
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : "DATABASE_URL is not a valid Postgres connection string.");
  process.exit(1);
}

try {
  const directUrl = new URL(process.env.DIRECT_URL);
  if (!["postgresql:", "postgres:"].includes(directUrl.protocol)) {
    throw new Error("DIRECT_URL must start with postgresql:// or postgres://");
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : "DIRECT_URL is not a valid Postgres connection string.");
  process.exit(1);
}

if ((process.env.SESSION_SECRET ?? "").length < 24) {
  console.error("SESSION_SECRET must be at least 24 characters for local testing.");
  process.exit(1);
}

if (!/^\d{6}$/.test(process.env.DEV_OTP ?? "")) {
  console.error("DEV_OTP must be a 6-digit mock OTP, for example 248106.");
  process.exit(1);
}

console.log("Environment check passed.");
