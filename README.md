# Derry Website Agency

Marketing website, quotation system, client portal and admin dashboard for **Derry Website Agency** (Derry/Londonderry, Northern Ireland). The tagline is *Building Better Websites for Better Businesses.*

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (Auth + Postgres + RLS) · Stripe (Checkout, Billing, Customer Portal, webhooks).

---

## 1. What works with and without configuration

| Feature | Without configuration | Requires |
|---|---|---|
| All public pages, pricing, hosting comparison, portfolio concepts, SEO, sitemap, cookie consent | ✅ Works | — |
| Contact form and multi-step quote form | Validates input, then shows an honest *"not yet configured"* message. **Nothing is faked.** | Supabase (URL, anon key, service-role key) |
| Sign up / sign in / password reset | Shows a *"not configured"* notice | Supabase Auth |
| Client portal and admin dashboard | Redirects to sign-in | Supabase Auth + database migration |
| Invoice payments, deposits, hosting subscriptions, billing portal | Buttons disabled, with an explanatory notice | Stripe keys, Price IDs and webhook |
| Google Analytics | Never loaded | `NEXT_PUBLIC_GA_MEASUREMENT_ID` **and** visitor opt-in |
| Contact details (email/phone/address), company and ICO numbers | Hidden; the site points to the contact form instead | `NEXT_PUBLIC_*` business variables |

No testimonials, statistics, client projects, contact details or uptime guarantees are invented anywhere. The six portfolio items are clearly labelled as **concept / demonstration projects for fictional businesses**.

---

## 2. Local development

```bash
npm install
cp .env.example .env.local   # fill in values (see §5)
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run typecheck`.

Requires Node.js 20.9+.

---

## 3. Database setup (Supabase)

1. Create a project at <https://supabase.com> (choose an EU/UK region, e.g. London, for UK GDPR convenience).
2. **SQL Editor → New query** → paste and run `supabase/migrations/0001_initial_schema.sql`.
   Or with the CLI: `supabase link --project-ref <ref>` then `supabase db push`.
3. **Project Settings → API Keys**: copy the Project URL and **publishable** key (`sb_publishable_…`), and create a **secret** key (`sb_secret_…`) for `SUPABASE_SECRET_KEY`. Legacy `anon` / `service_role` keys also work.
4. **Authentication → URL Configuration**
   - Site URL: `https://your-domain`
   - Redirect URLs: `https://your-domain/auth/callback` (and `http://localhost:3000/auth/callback` for development)
5. **Authentication → Providers → Email**: keep *Confirm email* enabled. For production, configure custom SMTP (Authentication → Emails → SMTP) so confirmation and reset emails come from your domain.
6. **Create the first admin.** Sign up through `/signup`, confirm your email, then run:
   ```sql
   update public.profiles set role = 'admin' where email = 'you@yourdomain.com';
   ```
   Roles can **only** be changed with SQL or the service role. Clients cannot change their own role (column-level grants + RLS).

### Data model

`profiles` · `enquiries` · `quote_requests` · `projects` · `project_updates` · `requests` (requirements and change requests) · `invoices` · `subscriptions` · `tickets` · `ticket_messages` · `portfolio_items` · `content_blocks` · `stripe_events` (webhook idempotency).

### Security model

- **Row Level Security is enabled on every table.** Clients can read only their own rows; `public.is_admin()` (SECURITY DEFINER) gates admin access.
- Clients may update only `full_name`, `business_name` and `phone` on their own profile (column-level `GRANT`).
- `subscriptions` and `stripe_events` are written **only** by the Stripe webhook (service role).
- Public forms insert via server routes using the service role **after** Zod validation, a honeypot field and rate limiting. Anonymous users have no direct insert access.
- `/portal` and `/admin` are protected three ways: `src/proxy.ts` (session check), the server layouts (`requireUser` / `requireAdmin` reading the role from the database), and RLS in Postgres. Every admin server action calls `requireAdmin()` again.

---

## 4. Payments setup (Stripe)

The secret key and webhook secret are used **only in server code** (`src/lib/stripe.ts`, imported with `server-only`). No Stripe secret is ever sent to the browser, and payment amounts are always read from the database on the server, never from the request.

1. **Products → Add product** three times, each with a **recurring monthly GBP price**:
   - Basic Hosting — £19.99/month → `STRIPE_PRICE_HOSTING_BASIC`
   - Business Hosting — £39.99/month → `STRIPE_PRICE_HOSTING_BUSINESS`
   - Premium Hosting — £79.99/month → `STRIPE_PRICE_HOSTING_PREMIUM`
2. **Developers → API keys** → `STRIPE_SECRET_KEY` (use `sk_test_…` until you go live).
3. **Developers → Webhooks → Add endpoint** → `https://your-domain/api/stripe/webhook`, subscribing to:
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.finalized`, `invoice.paid`, `invoice.payment_failed`, `invoice.voided`.
   Copy the signing secret → `STRIPE_WEBHOOK_SECRET`.
4. **Settings → Billing → Customer portal**: enable *update payment methods*, *invoice history*, *cancel subscriptions* (at period end), and *switch plans*, adding the three hosting prices as switchable products. This provides **upgrades, downgrades and cancellations**.
5. **Settings → Billing → Invoices / Emails**: enable customer receipt and invoice emails.

Local webhook testing:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

### Payment flows

| Flow | How it works |
|---|---|
| **Development deposit / balance / one-time payment** | Admin → Customers → *Create payment request* creates an `open` invoice. The client clicks **Pay now** in Portal → Invoices & hosting. `/api/stripe/checkout` reads the amount from the database, then Stripe Checkout (with a Stripe invoice generated) runs, and the webhook marks the invoice `paid`. |
| **Monthly hosting subscription** | Client → Portal → Invoices & hosting → **Subscribe**. Checkout runs in subscription mode with the server-side Price ID, then the webhook upserts `subscriptions`. |
| **Automatic recurring payments and invoices** | Stripe bills monthly. `invoice.*` webhooks record each invoice with links to its hosted page and PDF. |
| **Upgrades / cancellations / card updates** | **Manage subscription & billing** opens the Stripe Customer Portal (`/api/stripe/portal`). Changes return via `customer.subscription.updated` / `deleted`. |

A browser redirect never marks anything as paid: only signature-verified webhooks change payment state. Webhooks are idempotent through `stripe_events`.

---

## 5. Environment variables

See `.env.example`. Summary:

| Variable | Exposed to browser? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical URL, sitemap, Stripe and Supabase redirects |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `_PHONE`, `NEXT_PUBLIC_BUSINESS_ADDRESS` | yes | Shown only if set |
| `NEXT_PUBLIC_LEGAL_ENTITY_NAME`, `_COMPANY_NUMBER`, `_ICO_REGISTRATION`, `_VAT_NUMBER` | yes | Footer and legal pages |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or legacy `_ANON_KEY`) | yes (safe: RLS-protected) | Supabase client |
| `SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`) | **no — server only** | Form inserts, webhook, Stripe customer linking |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | **no — server only** | Payments |
| `STRIPE_PRICE_HOSTING_BASIC/BUSINESS/PREMIUM` | no | Subscription prices |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | yes | Optional analytics, loaded only after consent |

Never prefix a secret with `NEXT_PUBLIC_`.

---

## 6. Deployment (Vercel recommended)

1. Push the repository to GitHub and import it at <https://vercel.com/new> (framework: Next.js, auto-detected).
2. Add every variable from §5 under **Project → Settings → Environment Variables** (Production and Preview).
3. Deploy, then add your custom domain (**Settings → Domains**) and set `NEXT_PUBLIC_SITE_URL` to it. Redeploy.
4. Update the Supabase Auth URLs (§3.4) and the Stripe webhook endpoint (§4.3) to the production domain.
5. Submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile for local search.

Any Node.js host works (`npm run build && npm start`); the app must run on the Node.js runtime. Security headers are set in `next.config.ts`.

### Go-live checklist

- [ ] Switch Stripe to live keys, recreate the Prices and webhook in live mode
- [ ] Custom SMTP configured in Supabase
- [ ] First admin account promoted
- [ ] Contact and legal environment variables filled in
- [ ] Legal pages reviewed by a qualified adviser (`src/app/(site)/privacy-policy`, `terms-and-conditions`, `cookie-policy`) and `legalLastUpdated` updated in `src/content/site.ts`
- [ ] ICO data protection fee paid / registration number added
- [ ] Test a full flow in Stripe test mode: quote → signup → admin creates project and deposit invoice → client pays → webhook marks paid → subscribe to hosting → upgrade/cancel in portal

---

## 7. Editing content

| What | Where |
|---|---|
| Development packages and prices | `src/content/pricing.ts` |
| Hosting plans, prices, comparison table, notes | `src/content/hosting.ts` (keep in step with Stripe Prices) |
| Services | `src/content/services.ts` |
| Process stages, *why choose us* | `src/content/process.ts` |
| FAQs (also feed FAQPage structured data) | `src/content/faqs.ts` |
| Concept portfolio sites | `src/content/portfolio.ts` |
| Navigation, site name, legal "last updated" date | `src/content/site.ts` |
| Announcement bar, About-page story (no redeploy) | Admin → Website content |
| Real client projects (no redeploy) | Admin → Portfolio (published items appear under "Client projects") |

Every page, the quote estimator and the structured data read from these files, so a price changes in one place.

---

## 8. External integrations

| Service | Used for | Code |
|---|---|---|
| **Supabase** | Auth (email + password, confirmation, reset), Postgres, RLS | `src/lib/supabase/*`, `src/proxy.ts`, `supabase/migrations` |
| **Stripe** | Checkout (one-time and subscription), Billing, Customer Portal, webhooks | `src/lib/stripe.ts`, `src/lib/billing.ts`, `src/app/api/stripe/*` |
| **Google Analytics 4** (optional) | Traffic analytics, **only after opt-in** | `src/components/CookieConsent.tsx` |
| **Vercel** (or any Node host) | Hosting | — |

Fonts (Geist) are bundled from npm, so no third-party font requests are made.

### Optional extensions (not included)

- **Email notifications** for new enquiries or tickets: add a Supabase Database Webhook or an email provider (e.g. Resend or Postmark) to `src/app/api/quote/route.ts` and `api/contact/route.ts`.
- **Distributed rate limiting**: `src/lib/rate-limit.ts` is per-instance. For strict limits on serverless, swap it for Upstash Redis or a WAF rule.
- **File uploads** for client requirements: add a private Supabase Storage bucket with RLS.

---

## 9. Accessibility and privacy

- Semantic landmarks, skip links, labelled form controls, `aria-invalid` and error descriptions, focus management between quote steps, visible focus styles, keyboard-operable tabs in the hero mockup, and `prefers-reduced-motion` support.
- Colour contrast follows WCAG AA. Decorative mockups are hidden from assistive technology and described in text.
- Cookie consent (UK GDPR / PECR): analytics are off by default, "Reject" is as prominent as "Accept", choices can be changed from the footer, and withdrawing consent deletes analytics cookies.
- Privacy acknowledgement is recorded with a timestamp on every enquiry and quote. Data-subject requests go through support tickets.

---

## 10. Project structure

```
src/
  app/
    (site)/            public pages + auth pages (shared header/footer)
    portal/            client dashboard (auth required)
    admin/             admin dashboard (admin role required)
    api/               quote, contact, stripe/{checkout,portal,webhook}
    auth/              Supabase callback + sign-out
    sitemap.ts robots.ts opengraph-image.tsx icon.svg
  components/          reusable UI (pricing cards, device frames, forms, …)
  content/             editable site content and pricing
  lib/                 supabase, stripe, auth guards, validation, SEO
  proxy.ts             session refresh + route protection
supabase/migrations/   schema, RLS policies, triggers
```
