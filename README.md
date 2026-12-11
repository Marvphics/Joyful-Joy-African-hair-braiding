# Joyful Joy African Hair Braiding

A single-salon website for Joyful Joy African Hair Braiding in East Orange, New
Jersey. It includes the public marketing site, a native appointment booking
flow, and a private admin dashboard.

- **Public:** home, about, services, gallery, contact, policies, booking wizard.
- **Admin:** dashboard, appointments, services, gallery, testimonials,
  availability and website settings.
- **Stack:** Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Supabase
  (Postgres, Auth, Storage), Resend, Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo mode (no credentials required)

If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are empty, the
site runs on a curated in-memory store. Services, gallery images, availability,
bookings, settings and testimonial edits all work for review.

- Admin: [http://localhost:3000/admin](http://localhost:3000/admin)
- Demo login: `admin@joyfuljoy.demo` / `joyfuljoy-demo`
- The demo store resets when the server restarts.
- Emails are logged to the server console instead of sent.

Demo credentials come from `DEMO_ADMIN_EMAIL` and `DEMO_ADMIN_PASSWORD`. Change
them, or remove them once Supabase is configured. The demo admin cookie is
`jj_demo_admin`; it is not a production authentication mechanism.

## Connect Supabase

1. Create a Supabase project.
2. Run `supabase/migrations/20260101000000_init.sql` in the SQL editor (or with
   `supabase db push` if you use the CLI).
3. Run `supabase/seed.sql` to load the curated services, gallery, hours,
   settings and illustrative testimonials.
4. Add the admin user in **Authentication → Users**, then insert their user id
   and email into `public.admin_users`. The `admin_users` allowlist is what
   grants access to `/admin`; a normal customer account cannot enter.
5. Copy the project URL, anon key and service-role key into `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

The service-role key is server-only. Never expose it with a `NEXT_PUBLIC_`
prefix. The public booking flow uses the anon key and privacy-safe database
views (`busy_appointments`, `blocked_intervals`) that expose start/end times but
no customer details.

### Booking rules

- No customer account is required.
- Availability is validated again on the server when an appointment is created.
- Overlapping confirmed appointments are blocked by a Postgres exclusion
  constraint as well as by application checks.
- Service name, price and currency are snapshotted onto the appointment.
- A `$30` non-refundable deposit and the balance in cash or card are explained
  in the booking review step, FAQ and `/policies`.

### Email

Set up Resend for booking confirmations and salon notifications:

```dotenv
RESEND_API_KEY=re_...
EMAIL_FROM="Joyful Joy <bookings@yourdomain.com>"
SALON_NOTIFICATION_EMAIL=owner@yourdomain.com
```

Verify the sending domain in Resend first. Without `RESEND_API_KEY`, bookings
still save and the email payload is logged.

## Brand assets

- `public/images/brand/logo.png` — the supplied brand emblem used in the
  testimonial section and structured data.
- `public/images/brand/style-ticker.png` — the supplied style-name strip,
  background made transparent and tinted for the site. It scrolls continuously
  in a site-wide ribbon under the header.
- The testimonial strip is a CSS marquee. Both marquees pause on hover and stop
  entirely under `prefers-reduced-motion: reduce`.

## Tests and checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start   # serves the production build
```

Manual QA checklist:

- Book a style end to end: service → date → slot → details → review → confirm.
- Confirm the new booking appears in `/admin/appointments` and on the dashboard.
- Confirm the booked slot disappears from `/api/availability`.
- Check public and admin pages at 320, 360, 390, 430, 768, 1024, 1280 and
  1440px for horizontal overflow.
- Sign out of `/admin` and verify protected routes redirect to `/admin/login`.
- Enable reduced motion in the OS/browser and confirm both marquees stop.

## Deploy to Vercel

1. Push the project to a Git provider and import it in Vercel.
2. Add every variable from `.env.example` in **Project → Settings → Environment
   Variables** (Production and Preview as appropriate).
3. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
4. Deploy, then test booking, admin login and email delivery against the live
   deployment.

## Launch checklist

Before handing the site to the salon:

- [ ] Replace the demo street address, public email, business hours and every
      service duration with verified salon details.
- [ ] Replace the illustrative testimonials in the dashboard with real,
      permissioned client quotes; leave ratings empty unless supplied.
- [ ] Confirm prices, deposits and cancellation terms with the owner.
- [ ] Verify the Resend domain and send a live test booking.
- [ ] Add the owner to `admin_users`, sign in with Supabase, and remove the demo
      credentials/cookie path from production configuration.
- [ ] Re-run the RLS checks: anon can read public content and busy times, but
      cannot read appointments or customer details.
- [ ] Run the responsive and reduced-motion QA above on the production build.
- [ ] Set up Supabase backups and uptime monitoring.
