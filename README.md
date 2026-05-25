# 👑 Rizqara - Premium Search & Digital Ecosystem

Welcome to **Rizqara**, a state-of-the-art, privacy-focused search engine and high-end digital ecosystem. Rizqara is custom-built to deliver lightning-fast query results, elegant user experience controls, and unified productivity applications under a single, secure authenticated ecosystem.

---

## 💡 About Rizqara

### What is Rizqara?
Rizqara is a premium, privacy-respecting alternative to current search monoliths. It delivers a fast, secure digital workspace where user privacy is treated as a fundamental right rather than a setting. The platform houses an integrated suite of applications:
1. **Rizqara Search** - A privacy-first search engine with smart query sorting.
2. **Rmail** - A premium, secure webmail client with advanced labeling and filtering.
3. **Rizqara Chat** - A secure collaboration tool for messaging and workspaces.
4. **Rizqara Maps** - Precise geolocation search, interactive pins, and route planning.
5. **Rizqara Calendar** - Elegant scheduler for creating tasks and managing routines.
6. **Rizqara Account** - A central hub for security controls, profile customization, and settings.

### Why was it built?
Rizqara was conceived to prove that high-performance search engine indexing and sophisticated, rich digital ecosystem tools do not require intrusive user tracking. Under the leadership of **CEO & Founder Aurangzeb Sunny**, Rizqara provides an environment where user data stays safe in local storage, animations remain smooth at 60fps, and load times are sub-second.

---

## 🛠️ Core Ecosystem Features

### 🔍 1. Smart Search & Dynamic Relevance
* **Relevance Ranker**: Built with a dynamic scoring engine that parses matches (Exact Matches, Prefix Matches, and Substrings).
* **Specific Query Boosts**: Typing precise keywords (e.g. `rizqara tech`, `rizqara shop`) automatically triggers a score boost, positioning specific sub-brands at the absolute top of search listings while naturally settling general group results.
* **Rich Snippets & Search Tabs**: Filter findings instantly across **All**, **Images**, **Videos**, **Maps**, and **News** tabs.

### 📧 2. Rmail (Secure Email Client)
* **Zero-Database Security**: Fully encapsulated workspace.
* **Premium Design System**: Soft rounded corners, subtle shadows, dynamic badge counts, and elegant transitions.
* **Productivity Toolbars**: Archive, trash, label, mark as unread, search messages, and expand compose cards easily.

### 🗺️ 3. Geolocation & Maps
* **Interactive Map Elements**: Displays dynamic location panels, precise coordinates, active addresses, and details (reviews, phone numbers, working hours).
* **Offline Navigation Preview**: Fully designed routes interface.

### 🛡️ 4. Unified Ecosystem Protection
* **Access Checks**: Access to sensitive workspaces (Rmail, Account, Chat, Calendar, Maps) is protected by default. Signed-out users are automatically redirected to `Sign In` cleanly.
* **Navigation-Loop Protection**: Redirections employ `{ replace: true }` history modifications, guaranteeing that pressing the browser's back button never traps a user in authentication redirect loops.

---

## 🔒 Authorized Admin Credentials

To access protected ecosystem pages, use the preconfigured, official administrative portal details:

* **Email**: `rizqara@gmail.com`
* **Password**: `rizqara878`

---

## 📈 Search Engine Optimization (SEO)

Rizqara employs a premium SPA SEO architecture:
* **Tab synchronization**: Mount-time route effects dynamically update the browser `document.title` and `<meta name="description">` header tags.
* **Unique route names**:
  * **Main Page**: `Rizqara`
  * **Search Page**: `${query} - Rizqara Search`
  * **Rmail**: `Rmail - Premium Secure Email by Rizqara`
  * **Account**: `Rizqara Account - Manage Security & Settings`
  * **Chat**: `Rizqara Chat - Real-time Secure Collaboration`
  * **Settings**: `Search Settings - Customize Rizqara Search Defaults`
  * *All legal pages (Privacy, Terms, About, Help, Feedback) are individually index-optimized.*

---

## 📱 Progressive Web App (PWA) & Offline Capabilities

Rizqara is fully equipped with a modern PWA architecture to ensure that the site loads instantly, is installable, and functions completely offline even after a hard reload.

*   **Service Worker Caching**: Leverages a robust cache-first strategy for static assets (CSS, JS, Webmanifest, Fonts, and Images) and a network-first with cache-fallback strategy for dynamic queries.
*   **Offline SPA Shell**: The Service Worker intercepts navigation requests and serves the cached `/index.html` file when network connectivity is lost, preventing standard browser connection errors.
*   **Persistent User Workspace**: Complete integration with local storage caching ensures that your active search queries, Rmail inbox (including composed, starred, and deleted emails), and Rizqara Chat thread histories are saved and persist seamlessly on page reloads.
*   **Full PWA Compliance**: The `site.webmanifest` file provides complete standard support for standalone installation on mobile devices and desktops.

---

## 💻 Developer Guide

### Prerequisites
* [Node.js](https://nodejs.org) (v18 or higher recommended)
* `npm` or `yarn`

### Setup & Installation
1. Install project dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Build production-ready assets:
   ```bash
   npm run build
   ```

---

## ☁️ Vercel Deployment

This project is pre-configured with a custom `vercel.json` file in the root to ensure deep-linking routing compatibility when deployed on Vercel:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Deploying in 2 Steps:
1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "feat: deploy ready"
   git branch -M main
   git remote add origin YOUR_REPOSITORY_URL
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com), click **Add New Project**, import your repository, and click **Deploy**!
