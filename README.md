<div align="center">

<img src="docs/logo.png" alt="PrismLink logo" width="120" />

# PrismLink

**One link. Every side of you.**

[![CI](https://github.com/DarkWizardCK-24/Prism-Link/actions/workflows/ci.yml/badge.svg)](https://github.com/DarkWizardCK-24/Prism-Link/actions/workflows/ci.yml) [![Live demo](https://img.shields.io/badge/Live-demo-2ea44f?logo=vercel&logoColor=white)](https://prism-link.vercel.app) ![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)

A link-in-bio app. Put your socials, music, videos and projects on one page, style it, and share it with one short URL.

</div>

<p align="center"><img src="docs/thumbnails/prism-link-thumb-1-hero.png" alt="PrismLink: one link, every side of you. Link-in-bio pages with gradient themes, a live phone preview and analytics" width="900"></p>

---

## Screenshots

### Desktop

<table>
  <tr>
    <td><img src="docs/screenshots/desktop-landing.png" alt="Landing page" /></td>
    <td><img src="docs/screenshots/desktop-dashboard.png" alt="Dashboard with live preview" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Landing page</sub></td>
    <td align="center"><sub>Dashboard with live phone preview</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/desktop-appearance-style.png" alt="Appearance and themes" /></td>
    <td><img src="docs/screenshots/desktop-analytics.png" alt="Analytics" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Themes, backgrounds and button styles</sub></td>
    <td align="center"><sub>Analytics</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/desktop-profile.png" alt="Public profile page" /></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><sub>A public profile page</sub></td>
  </tr>
</table>

### Mobile

<table>
  <tr>
    <td><img src="docs/screenshots/mobile-landing.png" alt="Landing page" width="240" /></td>
    <td><img src="docs/screenshots/mobile-signup.png" alt="Sign up" width="240" /></td>
    <td><img src="docs/screenshots/mobile-dashboard.png" alt="Dashboard" width="240" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Landing</sub></td>
    <td align="center"><sub>Sign up</sub></td>
    <td align="center"><sub>Dashboard</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/mobile-appearance.png" alt="Appearance" width="240" /></td>
    <td><img src="docs/screenshots/mobile-analytics.png" alt="Analytics" width="240" /></td>
    <td><img src="docs/screenshots/mobile-profile.png" alt="Public profile" width="240" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Appearance</sub></td>
    <td align="center"><sub>Analytics</sub></td>
    <td align="center"><sub>Public profile</sub></td>
  </tr>
</table>

---

## About

PrismLink turns a single link into a home for everything you share online. Sign up, claim a username, add your links, pick a theme and share `yourdomain/username` anywhere: your bio, your videos, your business card.

The interface adapts to the device. On a phone it has a bottom tab bar and a full-screen preview. On desktop it has a sidebar, an editor and a live phone preview that updates as you type.

## Features

- **Email & password authentication**: sign up, log in and reset your password.
- **Unique usernames**: claim your own page and change the name later.
- **Links, groups, headings, dividers and embeds**: build your page from five kinds of blocks.
- **Link groups**: put related links into a named group that shows as a framed panel on your page. Groups can be collapsible.
- **Drag & drop**: reorder anything, on mouse or touch. Drag links between groups, pull them back out to the top level, or move a whole group as one block.
- **Custom card gradients**: give any link its own gradient, set a default for a whole group, or colour every card at once. Pick from 12 presets or choose your own two colours; text colour adjusts automatically for contrast.
- **Show / hide toggle**: switch any block on or off.
- **Social icon row**: Instagram, X, YouTube, GitHub, LinkedIn and more as round icons under your bio.
- **Smart icons**: the platform icon is detected from the URL, or choose an emoji or your own image for each link.
- **Inline players**: YouTube, Spotify and SoundCloud play on your page.
- **Scheduled links**: set a start and end time. Links appear and expire on their own, with an "Ends in…" countdown for visitors.
- **8 gradient themes**: Aurora, Sunset, Ocean, Mint, Candy, Midnight, Forest and Paper.
- **Custom backgrounds**: your own colour, a two-colour gradient or an uploaded photo with an adjustable dark overlay. Text colour adjusts automatically for readability.
- **Button styles and shapes**: solid, glass or outline buttons in pill, rounded or square shapes.
- **Profile photo upload**, or generate a random avatar.
- **Live preview**: see every change in a phone mockup.
- **Analytics**: views, clicks and click rate over 7 or 30 days, with an interactive chart, top referrers, countries, devices and top links.
- **Share tools**: one-tap copy, open page and a scannable QR code.
- **Animations**: spring transitions, staggered link entrances and animated charts.
- **Responsive**: app-style layout on phones, studio layout on desktop.

## How it works

| Area | What you can do |
| --- | --- |
| **Create** | Add links, groups, embeds, headings and dividers; attach icons, emoji or thumbnails; set optional schedules. |
| **Read** | Visit any public page at `/{username}`; see all your content live in the dashboard. |
| **Update** | Edit titles, URLs, icons and schedules; toggle visibility; drag to reorder or regroup; restyle your profile, theme and background. |
| **Delete** | Remove any block with a one-step confirmation. |
| **Track** | Every page view and link click is recorded and summarised in the analytics tab. |
| **Account** | Register, log in, reset your password and change your username. |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) with [React](https://react.dev/) 19 |
| Language | TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com/) 4 |
| Authentication | [Firebase Authentication](https://firebase.google.com/products/auth) (email & password) |
| Database | [Cloud Firestore](https://firebase.google.com/products/firestore) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Drag & drop | [dnd kit](https://dndkit.com/) |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) (Lucide and Font Awesome brand icons) |
| QR codes | qrcode.react |
| Notifications | react-hot-toast |
| Typography | Plus Jakarta Sans and Sora via `next/font` |
| Avatars | [DiceBear](https://www.dicebear.com/) |
