# TempMailPro

A privacy-focused temporary inbox interface built with Next.js.

## Current status

This first version is a **demo inbox application**. It lets visitors create multiple demo inboxes, view sample messages, copy an inbox address, open a shareable inbox URL, and manually delete an inbox.

It does not yet receive email from the public internet. Real inbound email requires:
- A domain you control.
- DNS configuration, including the receiving provider's required MX records.
- An inbound email provider and a verified webhook endpoint.
- Persistent database storage and production security controls.

## Important privacy note

Anyone with a share link can view that inbox. Do not use shared inboxes for personal, financial, or sensitive accounts. A disposable address may be rejected by websites, and this project does not bypass another service's verification or anti-abuse rules.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deployment

The project can be deployed to Vercel without purchasing a custom domain; Vercel provides a deployment URL. A custom domain is still needed for receiving email at your own addresses.

## Roadmap

- [x] Responsive demo inbox interface
- [x] Create and manually delete demo inboxes
- [x] Shareable inbox URLs (demo-only)
- [x] Sample messages
- [ ] Persistent database
- [ ] Inbound email provider integration
- [ ] Abuse prevention, rate limits, and privacy controls
- [ ] Production security review

## Tech stack

- Next.js
- React
- TypeScript
- CSS
