# #thegoatedwebsiteofalltime — Publishing Roadmap

Goal: turn the current tester into a published application where students can
**create an account, sign in, and have their progress saved and synced**
across devices.

Current state (the tester): a static web app (`index.html`, `styles.css`,
`app.js`). All data is saved in the visitor's own browser via
`localStorage`. There are no accounts, no server, and data does not follow a
user to another device. That is fine for testing the idea and the design —
it is not enough for real users.

---

## Recommended architecture

Keep the existing front end and add a managed backend. For an app this size,
building and securing a custom server is unnecessary work and risk.

**Recommendation: Supabase** (one service for accounts + database + photo
storage), with the site hosted on GitHub Pages, Vercel, or Netlify.

Why Supabase fits this app:

- **Auth built in** — email/password sign-up, email confirmation, password
  reset, and optional Google sign-in.
- **Postgres database** — a natural fit for applications, checklists,
  notes, and portfolio items.
- **Row Level Security (RLS)** — database rules that guarantee each user can
  only read and write their own rows, enforced by the database itself, not
  just by the web page.
- **File storage** — portfolio photos move out of `localStorage` into
  per-user storage buckets.
- **Generous free tier** for a beta (see Costs). One catch: free projects
  pause after about a week of inactivity, and the built-in email sender is
  for testing only, so a real launch needs a custom email (SMTP) setup and
  eventually the Pro plan.

Alternative: **Firebase** (Google) is also reasonable — free Spark plan,
easy auth and hosting — but since February 2026 its Cloud Storage (needed
for portfolio photos) requires the paid Blaze plan, and its document
database is a less natural fit for this data than Postgres tables. Either
works; Supabase is the simpler path here.

What stays the same: the pages, widgets, styling, and most of `app.js`
logic. What changes: where data is saved (`localStorage` → account
database), plus new sign-in screens.

---

## Phase 0 — Decide the basics

- [ ] Pick a name for the published app (#thegoatedwebsiteofalltime or something new)
      and check the domain name is available.
- [ ] Decide who it is for first: e.g. students at one school, Kindred
      Project students, or anyone. This affects privacy duties (Phase 5).
- [ ] Decide sign-in methods for v1: email/password is enough; Google
      sign-in is a nice extra.
- [ ] Create the accounts only the owner can create: Supabase project,
      hosting account (GitHub Pages can reuse the existing repo), and a
      domain registrar account if buying a domain.

## Phase 1 — Backend setup (Supabase)

- [ ] Create the Supabase project (separate projects for testing and
      production if possible; the free tier allows 2 active projects).
- [ ] Design the database tables (see Data model below).
- [ ] Turn on Row Level Security on every table, with policies like
      "users can select/insert/update/delete only rows where
      `user_id = auth.uid()`".
- [ ] Create a private storage bucket for portfolio photos, with the same
      per-user rules.
- [ ] Configure auth: email confirmation on, password reset emails,
      redirect URLs for the real site address.
- [ ] Set up custom SMTP (e.g. Resend or similar) so confirmation and
      reset emails actually reach users — the built-in sender is
      test-only.
- [ ] Keep keys straight: the public "anon" key goes in the web app (safe
      with RLS on); the `service_role` key is a master key and must never
      appear in the repo or the web page.

## Phase 2 — Accounts in the app

- [ ] Sign-up, sign-in, sign-out, and password-reset screens in the
      existing style.
- [ ] A signed-out visitor sees a simple landing page explaining the app,
      with sign-up/sign-in buttons. (Optionally let them try the tester
      without an account.)
- [ ] Session handling: stay signed in across visits, handle expired
      sessions gracefully.
- [ ] Account settings: change email/password, export my data, delete my
      account and all its data.

## Phase 3 — Move saving to the account

- [ ] Replace `localStorage` reads/writes with database queries, section
      by section (college, internship, aid, portfolio, notes).
- [ ] Portfolio photos upload to storage; the database keeps the file
      path, not the image data.
- [ ] **Migration path for tester data:** on first sign-in, offer to import
      anything already saved in the browser (the existing Export/Import
      JSON helps here too).
- [ ] Handle offline/poor connections kindly: show a "couldn't save, retry"
      state instead of silently losing changes. (Full offline sync is a
      later nice-to-have, not v1.)
- [ ] Test the security rules directly: sign in as two different users and
      confirm neither can see or change the other's data, even by
      tampering with requests.

## Phase 4 — Publish the site

- [ ] Host the front end: GitHub Pages (free, from this repo), Vercel, or
      Netlify (free tiers, easy custom domains and previews per pull
      request).
- [ ] Connect a custom domain and HTTPS (automatic on all three hosts).
- [ ] Add the basics: favicon, page titles/descriptions, link-preview
      image, 404 page.
- [ ] Make it installable (PWA): a web app manifest + icons so students
      can add it to their phone home screen. This is much cheaper than
      app-store apps and usually enough.
- [ ] Later, only if needed: wrap the same code for the App Store / Google
      Play with Capacitor. Expect developer accounts (Apple ~$99/year,
      Google ~$25 one-time), store review, and extra privacy declarations.

## Phase 5 — Privacy, safety, and trust (before inviting real students)

Students may be minors, and application data is sensitive. Before a public
launch:

- [ ] Privacy policy and terms of use, in plain language: what is stored,
      why, who can see it (only the user), how to delete it.
- [ ] Age handling: if under-13s (US COPPA) or under-16/18s in other
      regions could sign up, get advice on consent requirements — or set
      and enforce a minimum age at sign-up.
- [ ] If schools are involved, ask about their requirements (in the US,
      FERPA-related expectations often apply when a school directs
      students to a tool).
- [ ] Data deletion that really deletes: account, rows, and photos.
- [ ] Backups: know how to restore the database (paid plans include
      automatic backups; on free, export regularly).
- [ ] A support/contact email users can reach.
- [ ] Basic abuse protection: email confirmation, rate limits, and a plan
      for spam sign-ups (e.g. captcha if it becomes a problem).

## Phase 6 — Beta, then launch

- [ ] Private beta with a handful of students; watch where they get stuck.
- [ ] Fix, simplify, then open sign-ups gradually.
- [ ] Monitor usage against free-tier limits; upgrade before hitting them,
      not after.
- [ ] Keep the tester version available for trying new ideas before they
      reach real accounts.

---

## Data model sketch

One row per thing, every row owned by a user:

| Table | Contents |
| --- | --- |
| `profiles` | user id, display name, created at |
| `entries` | user id, section (`college` / `internship` / `aid` / `portfolio`), name, detail, deadline/date, status/category, link, notes, photo path (portfolio), timestamps |
| `checklist_items` | entry id, user id, text, done, position |
| `notes` | user id, section (including `home`), text, color, timestamps |

This mirrors the current `localStorage` shape, which makes Phase 3 a
translation job rather than a redesign.

---

## Costs (checked December 2026 — re-check before committing)

Starting a beta can cost **$0**:

- **Supabase Free:** $0 — 500 MB database, 1 GB file storage, 50,000
  monthly active users. Pauses after ~1 week of inactivity; built-in auth
  email is test-only.
- **Hosting:** GitHub Pages / Vercel / Netlify free tiers are enough.
- **Domain (optional but recommended):** roughly $10–20/year.
- **Email sending (SMTP):** free tiers exist (e.g. Resend); needed for
  real confirmation/reset emails.

When it grows:

- **Supabase Pro:** from $25/month — no pausing, bigger database/storage,
  automatic backups. This is the first real bill to expect.
- **Firebase alternative:** Spark free (1 GiB Firestore, 50,000 auth
  users/month), but photo storage needs the pay-as-you-go Blaze plan.
- **App stores (optional, later):** Apple ~$99/year, Google ~$25 one-time.

---

## Decisions for Zahra

1. Name and domain for the published app?
2. Who is it for first — a small group or the public?
3. Email/password only, or Google sign-in too?
4. Minimum age for accounts?
5. Keep a no-account "try it" mode (the current tester), or require
   sign-in from the start?

## Definition of done for v1

A student can: find the site, create an account, confirm their email, sign
in on a second device, and see the same applications, checklists, notes,
and portfolio they saved on the first — and nobody else can see their data.
They can also export or delete everything.
