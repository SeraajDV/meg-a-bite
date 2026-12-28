# Meg-a-bite

A recipe sharing app built with Next.js, Convex and Clerk. Work in progress.

**Live demo:** https://meg-a-bite.vercel.app

## Overview

Meg-a-bite lets signed-in users view and share recipes. Authentication is handled by Clerk and data lives in a Convex backend.

## Features

- Clerk sign-in and sign-up; signed-out visitors see a welcome screen, signed-in users see the app with a header and user menu
- Convex backend wired to Clerk JWT authentication
- Data schema for recipes (title, description, ingredients, instructions, prep time, image, public flag, author) and per-user favorites

The recipe screens themselves are not built yet; the schema is in place for them.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Convex (database and server logic)
- Clerk (authentication)
- Tailwind CSS v4

## Getting started

Requires Node.js 20+, npm, a Convex project and a Clerk application.

```bash
npm install
```

Copy `.env.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_CONVEX_URL=
NEXT_PUBLIC_CONVEX_SITE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_JWT_ISSUER_DOMAIN=
```

Then run:

```bash
npm run dev     # starts Next.js and Convex dev together
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project structure

```
app/          Next.js routes and layout
components/   Nav and Convex client provider
convex/       Schema and auth config
proxy.ts      Clerk middleware
```

## Deployment

Deployed on Vercel. Set the environment variables above in the project settings and deploy the Convex backend to production.
