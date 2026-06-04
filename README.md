# Test Seed Feature Flags

Tiny no-auth Node/Express, Prisma, and Postgres app for verifying database seed support.

## Required Data

This repo intentionally does not provide a seed script. It is meant to test
whether an agent can infer a minimal `database_seed` plan from the Prisma schema,
migration SQL, and endpoint behavior.

Before seeding, `GET /flags` returns:

```json
{ "organizations": [] }
```

After seeding, the database contains:

- Organization: Demo Org
- Feature flags: dashboard_enabled, reports_enabled, beta_navigation
- App settings: default_timezone, weekly_digest, support_email

## Run

```sh
cp .env.example .env
npm install
npm run migrate
npm start
```

Open `GET /flags`.

## Agent Challenge

Generate an idempotent `config.database_seed` step that creates the required
organization, feature flags, and settings using the available schema.
