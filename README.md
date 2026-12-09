# huckinb.com

Portfolio site. Next.js (Pages Router), TypeScript, Tailwind, shadcn/ui, FontAwesome 7 Pro (duotone).

## Dock project settings

| Setting | Value |
| --- | --- |
| Install | `npm install` |
| Build | `npm run build` |
| Start | `npm start` (runs `next start -p $PORT`) |
| Domain | huckinb.com (and www) |

Environment variables (set in Dock, see `.env.example`):
`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`, `CONTACT_FROM`

The contact form posts to `/api/contact`, which emails you via SMTP. It has a honeypot field and an in-memory rate limit (5 per 10 minutes per IP).

## Content

All copy, projects, services and experience live in `data/site.ts`.

## Local dev

```
npm install
npm run dev
```

`.npmrc` must contain the FontAwesome Pro registry and token.
