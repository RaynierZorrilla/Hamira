# Hamira

**Hamira** is a modern web application for personal and microbusiness finance management, focused on clarity, control, and smart decision-making in everyday finances.

It helps users track income, expenses, budgets, financial goals, and gain insights through an integrated AI assistant.

---

## ✨ Features

* 📊 Financial dashboard with real-time insights
* 💸 Income, expenses, and debt tracking
* 📅 Monthly budget management with alerts
* 🎯 Financial goals tracking with progress indicators
* 📈 Reports and analytics with interactive charts
* 🤖 AI assistant for financial insights and recommendations
* ⚙️ User settings and profile management

---

## 🧰 Tech Stack

* **Frontend:** React 19 + TypeScript
* **Build Tool:** Vite 6
* **Routing:** React Router 7
* **Styling:** Tailwind CSS v4 + shadcn/ui (Radix)
* **Charts:** Recharts
* **Analytics:** Vercel Analytics

---

## 🚀 Getting Started

### Requirements

* Node.js 20+ (LTS recommended)
* npm (or your preferred package manager)

### Installation

```bash
npm install
npm run dev
```

App will be available at:

```
http://localhost:5173
```

---

## 📜 Available Scripts

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start development server (HMR enabled) |
| `npm run build`   | Build production assets into `dist/`   |
| `npm run preview` | Preview the production build locally   |

---

## 🧱 Project Structure

```
src/
  App.tsx           # App routes definition
  main.tsx          # Entry point and DOM mount
  globals.css       # Tailwind styles and theme variables
  pages/            # App screens (landing, auth, dashboard)
  layouts/          # Layouts (e.g., dashboard with sidebar)
  components/       # Business UI + `ui/` (shadcn)
  hooks/            # Shared React hooks
  lib/              # Utilities (e.g., cn())
public/             # Static assets
```

---

## 🧭 Main Routes

* `/` — Landing page
* `/login`, `/register`, `/forgot-password` — Authentication
* `/dashboard` — Overview
* `/dashboard/transactions` — Transactions
* `/dashboard/budgets` — Budgets
* `/dashboard/goals` — Goals
* `/dashboard/reports` — Reports
* `/dashboard/assistant` — AI Assistant
* `/dashboard/settings` — Settings

---

## 🌐 Deployment

The app is built as a static SPA inside `dist/`.

When deploying on Vercel, make sure routing works correctly using a rewrite to `index.html` (already configured in `vercel.json`).

---

## 🎨 UI System

This project uses **shadcn/ui** for accessible, customizable components.

Configuration is defined in `components.json`.

To add new components, follow the official CLI guidelines and respect project paths.

---

## 🔒 License

Private project (`"private": true` in `package.json`).
