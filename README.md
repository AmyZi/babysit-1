# villagepod waitlist

Next.js (App Router) + TypeScript + Tailwind + zod. Brand, copy and pricing live in `src/config/site.ts`.

## Run locally
    npm install
    cp .env.example .env.local
    npm run dev

Targeted links: `/?role=parent` and `/?role=babysitter`.

## Storage (set any combination in env; none = console log)
- Supabase: create the table, then set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY.

      create table waitlist (
        id bigint generated always as identity primary key,
        type text not null, email text not null,
        payload jsonb not null, created_at timestamptz default now()
      );
      alter table waitlist enable row level security; -- service role bypasses RLS

- Resend: RESEND_API_KEY, RESEND_FROM (verified domain), NOTIFY_TO_EMAIL.
- Google Sheets: deploy an Apps Script web app with a `doPost(e)` that does
  `JSON.parse(e.postData.contents)` and appends a row; set GOOGLE_SHEETS_WEBHOOK_URL.

## Deploy to Vercel
1. Push to GitHub, then Import Project on vercel.com (framework auto-detected).
2. Add the env vars from `.env.example` under Settings > Environment Variables.
3. Deploy, then add `villagepod.com` under Settings > Domains and set the DNS records Vercel shows.
