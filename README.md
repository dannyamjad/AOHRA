# AOHRA Test Backend MVP

A premium fintech test application for investor and beta demos. Sprint 2 adds a real local backend foundation with PostgreSQL, Prisma, secure HTTP-only sessions, persistent wallets, test transfers, QR receive, transaction history, contacts, notifications, and seeded test users.

This is still Test Mode only. No real banking, Raast, Stripe, card processing, stored-value wallet, or real money movement is included.

## Stack

- Next.js, React, TypeScript
- Tailwind CSS design system
- Framer Motion transitions
- PostgreSQL + Prisma
- HTTP-only session cookie stored against the `devices` table
- Mock/dev OTP verification

## Environment Variables

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Required variables for local and hosted environments:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:6543/postgres?pgbouncer=true&connection_limit=1&schema=public"
DIRECT_URL="postgresql://USER:PASSWORD@HOST:5432/postgres?schema=public"
SESSION_SECRET="replace-with-a-long-random-local-secret"
DEV_OTP="248106"
```

Check that the environment is present and well-formed:

```bash
npm run check:env
```

Both database URLs must be PostgreSQL connection strings. If your password has special characters, URL-encode them before pasting the values into `.env`.

- `DATABASE_URL`: Supabase pooled/runtime connection string for the app.
- `DIRECT_URL`: Supabase direct/session connection string for Prisma migrations and seed.

## Supabase Postgres Setup

1. Create a Supabase project at `https://supabase.com`.
2. In Supabase, open `Project Settings` → `Database`.
3. Copy the pooled connection string for `DATABASE_URL`.
4. Copy the direct/session connection string for `DIRECT_URL`.
5. Replace `[YOUR-PASSWORD]` with the project database password in both URLs.
6. Add `schema=public` to both URLs if it is not already present.
7. Put both final values in `.env`.

Example shape:

```bash
DATABASE_URL="postgresql://postgres.PROJECT_REF:YOUR_ENCODED_PASSWORD@aws-0-REGION.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1&schema=public"
DIRECT_URL="postgresql://postgres:YOUR_ENCODED_PASSWORD@db.PROJECT_REF.supabase.co:5432/postgres?schema=public"
```

Prisma CLI is configured to use `DIRECT_URL`. The running app is configured to use `DATABASE_URL`.

## Local Postgres Setup

If you prefer local PostgreSQL, create a database named `aohra_test` and use:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/aohra_test?schema=public"
DIRECT_URL="postgresql://postgres:postgres@localhost:5432/aohra_test?schema=public"
```

## Backend Setup Commands

Run these from the project root:

```bash
npm install
npm run check:env
npx prisma generate
npm run prisma:migrate -- --name sprint_2_backend_foundation
npm run prisma:seed
npm run check:supabase
npm run dev
```

The seed creates Daniel and Family Test User, their wallets, contacts, sample transactions, and notifications.

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Test Credentials

- Daniel test user: `+92 300 1234567`
- Family test user: `+92 300 2222222`
- Dev OTP: `248106`

## Demo Flow

1. Open the app.
2. Tap `Log in`.
3. Continue with Daniel’s prefilled WhatsApp number.
4. Verify with OTP `248106`.
5. Home loads Daniel’s wallet balance from PostgreSQL.
6. Tap `Send Money` to send PKR 1,250 to Family Test User in test mode.
7. Open Transactions to see the outgoing transfer.
8. Open Get Paid.
9. Tap `Generate QR`.
10. Tap `Pay this user (Test)`.
11. The backend maps Daniel’s QR ID to Daniel’s wallet, simulates Family Test User as payer, updates both balances, creates transaction records for both users, and creates notifications.
12. Home, Transactions, and Insights update from the database-backed state.

## Verification

```bash
npm run check:env
npm run lint
npm run typecheck
npm run build
npm run prisma:validate
npm run prisma:migrate -- --name sprint_2_backend_foundation
npm run prisma:seed
npm run check:supabase
```

`prisma:migrate` and `prisma:seed` require PostgreSQL to be reachable through `DIRECT_URL`.
`check:supabase` verifies the required tables, Daniel and Family Test User, wallets, transactions, and notifications.

## Vercel Deployment

This is no longer a static export or Netlify Drop app. AOHRA now requires:

- Next.js server routes
- HTTP-only cookies
- `DATABASE_URL`
- `DIRECT_URL`
- `SESSION_SECRET`
- `DEV_OTP`
- A reachable Postgres database, such as Supabase

Deploy with Vercel:

1. Push the project to GitHub.
2. Open Vercel and choose `Add New` → `Project`.
3. Import the GitHub repository.
4. In Vercel project settings, add these environment variables for Production, Preview, and Development:
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `SESSION_SECRET`
   - `DEV_OTP`
5. Use the default Vercel framework preset for Next.js.
6. Build command: `npm run build`.
7. Install command: `npm install`.
8. Deploy.

The included `vercel.json` keeps Vercel on the Next.js framework preset. API routes are explicitly configured for the Node.js runtime so Prisma, cookies, sessions, and Supabase Postgres work correctly.

Before deployment, run migrations and seed against Supabase from your local machine:

```bash
npm run prisma:migrate -- --name sprint_2_backend_foundation
npm run prisma:seed
npm run check:supabase
```

Do not enable `output: "export"` for this project. Static export disables the server routes required by auth, sessions, Prisma, and Supabase.

## Tables

The migration creates:

- `users`
- `wallets`
- `transactions`
- `contacts`
- `notifications`
- `devices`

## Safety

The UI labels this clearly as:

`Test Mode — no real money is moved.`

## Current Limitations

- Local/test backend only
- Mock OTP only
- No Stripe
- No bank integration
- No Raast
- No real money movement
- No production KYC, AML, ledger reconciliation, or regulated wallet infrastructure
