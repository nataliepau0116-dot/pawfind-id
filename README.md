# PawFind ID

Mobile-first MVP for QR pet identity profiles in Indonesia. Owners can sign up, create dog profiles, download QR codes, and switch a public profile into urgent lost-dog mode.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Auth + Postgres
- Vercel deployment

## MVP Features

- Landing page
- Owner sign up and login
- Owner dashboard
- Create and edit pet profiles
- Public profile pages at `/p/[slug]`
- Lost/safe toggle
- QR code display and PNG download
- Rotating 6-digit Unique ID for finder verification

## Local Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create a Supabase project.

3. In Supabase SQL Editor, run:

   ```sql
   -- paste the contents of supabase/schema.sql
   ```

4. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

5. Fill in `.env.local`:

   ```bash
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   UNIQUE_ID_SECRET=replace-with-a-long-random-secret
   ```

   Keep `SUPABASE_SERVICE_ROLE_KEY` server-only. It is used by server-rendered public QR pages so pet contact data is not exposed through broad anonymous database policies.

   Keep `UNIQUE_ID_SECRET` server-only too. It is used to generate the rotating 6-digit verification code from the pet ID and the current 5-minute time window. The code is never stored in the database.

6. Run the app:

   ```bash
   pnpm dev
   ```

7. Open `http://localhost:3000`.

## Supabase Auth Settings

In Supabase Dashboard:

- Enable Email auth.
- Add `http://localhost:3000/auth/callback` to redirect URLs for local development.
- Add `https://your-vercel-domain.vercel.app/auth/callback` after deploying.

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add the same environment variables in Vercel Project Settings.
4. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
5. Set `UNIQUE_ID_SECRET` to a long random value in Vercel Project Settings.
6. Deploy.

## Data Model

The MVP stores owner-only records in `public.pets`. Public pages are rendered on the server from a single slug lookup. Owners manage records through authenticated server actions.

The rotating Unique ID is computed on the server and is not stored. SAFE public profiles hide owner name, phone, WhatsApp, and direct contact details. LOST public profiles show emergency contact details, lost message, last seen area, and the same current Unique ID shown in the owner dashboard.

## Useful Commands

```bash
pnpm dev
pnpm typecheck
pnpm build
```
