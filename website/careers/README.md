# SAMONA Careers

The standalone, fully static careers site for **careers.samona.in**. It is a
separate Next.js app — it has its own `package.json`, its own build, and no
runtime server. `next build` writes plain HTML/CSS/JS into `out/`, which can be
served by any static host.

## Stack

- Next.js 16 (App Router, static export) + TypeScript
- Tailwind CSS v4
- `motion` for reveal/filter animations
- `lucide-react` icons
- `@supabase/supabase-js` — called directly from the browser for applications

## Local development

```bash
cd website/careers
npm ci
cp .env.example .env.local   # fill in Supabase values, or leave blank to test the offline state
npm run dev                  # http://localhost:3000
```

Without Supabase env vars the site builds and browsed normally; the application
form validates fully and then tells the applicant that online submissions are
not connected, with the email fallback. Nothing is ever faked as "submitted".

## Build & preview

```bash
npm run build     # static export → out/
npm run preview   # serve out/ at http://localhost:3000
npm run lint
```

`next.config.ts` sets `output: "export"`, `trailingSlash: true` and
`images.unoptimized: true`, so every route is a folder with an `index.html`
(`/`, `/apply/`, `/<job-slug>/`). Upload `out/` to the `careers.samona.in`
subdomain as-is; no rewrites are needed.

## Routes

| Route            | Purpose                                              |
| ---------------- | ---------------------------------------------------- |
| `/`              | Careers home: hero, benefits, roles, life, process    |
| `/<job-slug>/`   | Role detail with `JobPosting` structured data         |
| `/apply/`        | Application form (`?role=<slug>` preselects a role)   |
| `/sitemap.xml`   | Home + every open role                                |
| `/robots.txt`    | Allows all except `/apply/`                           |

Open roles live in `src/content/jobs.ts` — the home page, job routes, sitemap,
application dropdown and JSON-LD all read from that one list. Edit or add a
role there and rebuild.

## Applications & payments

Apply → **₹999 (configurable)** → Razorpay checkout → verified insert. The site
stays fully static: the browser talks to two Supabase Edge Functions, which hold
the Razorpay secret. The amount of money never depends on the browser.

```
browser                          Supabase Edge Functions            Razorpay
  │  GET payment-config  ───────────────▶ fee + public key id
  │  upload resume PDF to storage
  │  POST create-application (details) ─▶ save row as `pending`
  │◀──────── application_id, token ─────┘
  │  POST create-order (id, token) ─────▶ pending check ────────────▶ order
  │◀──────────────── order_id, amount ──┘
  │  Razorpay checkout (key id only)  ──────────────────────────────▶ payment
  │  POST verify-payment (ids, token) ──▶ HMAC verify ──────────────▶ payment
  │                                      mark row `paid` (service role)
  │◀──────────────── reference ──────────┘
```

- **The Razorpay secret stays server-side.** It lives in Supabase function
  secrets and is never in the site's bundle. Do not add it to `.env.local`.
- **Nothing is lost after a payment.** The application (and its resume) is
  stored as `pending` *before* checkout, so a closed tab, crash, or failed
  verification can always be reconciled. `verify-payment` flips the row to
  `paid`; the anon role still has no INSERT/SELECT/UPDATE policy on
  `career_applications`.
- **No double charge.** `create-order` only issues an order for a real pending
  row, a paid application blocks a second one, retries reuse the same pending
  row, and a unique index on `razorpay_payment_id` makes verification
  idempotent.
- **Honest failures.** A cancelled checkout says so (nothing was charged). A
  payment that succeeds but cannot be verified shows the payment ID and asks
  the applicant to email it — it is never reported as "submitted".

### Backend setup

1. Create a Supabase project and open **SQL Editor**.
2. Run [`supabase/careers.sql`](supabase/careers.sql), then
   [`supabase/pending-applications.sql`](supabase/pending-applications.sql).
   Together they create:
   - `public.career_applications` with payment columns, a unique
     `razorpay_payment_id`, and one unfinished (`pending`) row per email + role,
   - RLS with **no public access** — rows are only written by the service role
     through the Edge Functions,
   - `careers_application_exists()`, `careers_create_application()`,
     `careers_pending_application()` and `careers_complete_payment()` helpers,
   - a **private** `careers-resumes` bucket (PDF only, 5 MB) that `anon` can
     upload to but not read.
3. Install the Supabase CLI and link the project, then deploy the functions:

   ```bash
   supabase link --project-ref <project-ref>
   supabase functions deploy payment-config
   supabase functions deploy create-application
   supabase functions deploy create-order
   supabase functions deploy verify-payment
   ```

4. Set the function secrets (use dashboard → Edge Functions → Secrets, or CLI):

   ```bash
   supabase secrets set \
     RAZORPAY_KEY_ID=rzp_live_xxxx \
     RAZORPAY_KEY_SECRET=your_live_secret \
     APPLICATION_FEE_PAISE=99900
   ```

   `ALLOWED_ORIGINS` is optional; it defaults to `careers.samona.in` plus
   localhost. The fee is in **paise**, so ₹999 is `99900`.

5. Copy the project URL and **anon public** key into the build environment
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`). Never put the
   `service_role` key or the Razorpay secret in this project.
6. Rebuild the site so the Supabase values are baked in.

Rotate the Razorpay secret in the dashboard whenever it has been shared, then
update `RAZORPAY_KEY_SECRET` and redeploy the functions.

### Changing the fee later

`APPLICATION_FEE_PAISE` on the functions is the source of truth — the form reads
it from `payment-config` on every page load, so raising the price does **not**
require a site rebuild:

```bash
supabase secrets set APPLICATION_FEE_PAISE=129900   # ₹1,299
```

The build-time `NEXT_PUBLIC_APPLICATION_FEE_PAISE` is only a first-paint
fallback; update it and rebuild if you want the placeholder to match exactly.
Keep the fee identical for all roles unless the functions are changed.

### Running applications

- Review applications in the Supabase Table Editor (`career_applications`);
  `payment_status`, `payment_amount`, `razorpay_payment_id` and `paid_at` are
  populated for every row.
- Download resumes from Storage → `careers-resumes`. Objects are named
  `YYYY/MM/<payment_id>-<name>.pdf`.
- Update `status` (`new` → `reviewing` → `interview` → `offer` / `rejected`)
  from the dashboard.
- If a payment succeeds but the row is missing, search the payment ID in the
  Razorpay dashboard and either add the application or refund the payment.

Because the form is public, watch the Razorpay dashboard for unusual payment
volume and consider Cloudflare Turnstile in front of the form if spam appears.
The anon key cannot read applications or resumes.

### Refunds

The app never refunds automatically. Decide on a refund policy (for duplicate
payments or a role closing) and process refunds from the Razorpay dashboard. A
short line about that policy belongs on the apply page before launch.

## SEO

- Unique titles/descriptions per route, canonical URLs from `NEXT_PUBLIC_SITE_URL`.
- Open Graph + Twitter cards, with a generated `public/og.png`.
- `sitemap.xml` and `robots.txt` are generated at build time.
- Each role page emits `JobPosting` JSON-LD (`datePosted`, `validThrough`,
  `employmentType: INTERN`, location, skills).
- `/apply/` is `noindex, follow` and disallowed in `robots.txt`.

## Deploying to careers.samona.in

Point the subdomain at any static host (Netlify, Cloudflare Pages, Vercel,
S3+CloudFront, nginx) and publish the contents of `out/`. Configure the
Supabase env vars in the host's build settings, then run the host's build
command (`npm run build`). `careers.samona.in` is the default canonical host;
override it with `NEXT_PUBLIC_SITE_URL` if that changes.
