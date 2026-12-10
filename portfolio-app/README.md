# Prasanth Custom Web Studio & Portfolio

A premium freelance web development studio and portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Prisma ORM**.

## Features

- **Proof-First Case Studies**: Showcasing real completed business applications (Rental Management Systems, Inventory Control Suites).
- **Interactive Sandbox Demos**: Live working deployments with copyable demo login credentials.
- **Interactive Estimator Widget**: Instant budget and timeline estimation for custom web app builds.
- **Single-Admin Portal**: Complete admin panel for managing projects, gallery screenshots, leads inbox, and site settings.

## Getting Started

```powershell
# Install dependencies
npm install

# Copy .env.example to .env and fill in DATABASE_URL, DIRECT_URL and JWT_SECRET
# (Supabase -> Connect -> ORMs -> Prisma). In the URLs, write "!" in the password as %21.

# Create any missing tables (only adds; never use --accept-data-loss on the live database)
npx prisma db push

# Launch local development server
npm run dev
```

## Admin login

Admin panel: `/admin/login`. The old `admin@devstudio.com` / `admin123` login is removed and blocked.

To set or reset the admin login (also fills default Privacy/Terms pages and settings, without overwriting existing ones):

```powershell
$env:ADMIN_EMAIL = "you@example.com"
$env:ADMIN_PASSWORD = "at-least-12-characters"
npm run seed
Remove-Item Env:ADMIN_PASSWORD
```

Using a new email creates a new admin; the old one is not deleted automatically (except `admin@devstudio.com`).

## Production (Vercel)

Set these in Vercel -> Project -> Settings -> Environment Variables, one plain value each (no quotes, no `NAME=`):

- `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET` (required)
- `NEXT_PUBLIC_SITE_URL` (your domain)
- `RESEND_API_KEY`, `RESEND_FROM` (lead email alerts)

Ad tracking IDs (GA4, Google Ads, Meta Pixel), the lead notification email, and the site title are set in Admin -> Settings.
