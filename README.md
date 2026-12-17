# TempMailPro

A responsive temporary-inbox interface built with Next.js, React, and TypeScript.

## Features in this demo build

- Create multiple demo inboxes with American-style display usernames.
- Copy an inbox address and copy a demo share URL.
- Search message sender, address, subject, preview, and body.
- Filter all messages or unread messages.
- Automatically mark a message as read when opened.
- Delete individual sample messages or entire inboxes.
- Save demo inboxes in browser local storage so they remain after a page refresh on the same browser/device.
- Responsive layout for desktop and mobile.

## Important: demo limitations

This is not yet a live email service. The generated addresses use the reserved `.demo` suffix and cannot receive email from the internet. The shared inbox page is currently a preview only: it does not fetch another visitor's inbox data.

To support real inbound mail and cross-device sharing, the next stage needs:
1. A domain you control and the email provider's DNS/MX setup.
2. An inbound email provider that forwards received messages to a verified webhook.
3. Server-side database storage and secure inbox access tokens.
4. Rate limits, abuse reporting, spam controls, retention/deletion controls, and a privacy review.

A public share link exposes the inbox to anyone who has that link once server-side sharing is implemented. Never use a shared temporary inbox for sensitive or important accounts. Third-party services may block disposable email addresses; this project does not bypass their verification rules.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Import this repository into Vercel and use the default Next.js build settings. Vercel can provide a deployment URL without a purchased custom domain. That deployment URL alone does not enable inbound email.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- CSS
- Lucide icons
