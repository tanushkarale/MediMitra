# 💚 MediMitra — Family Medicine Assistant

> **Your Family Medicine Assistant** — Understand medicines in Marathi, Hindi, and English. Manage doctor-prescribed medicine reminders for your whole family.

---

## ✨ What is MediMitra?

MediMitra helps Indian families — especially parents and older adults — understand their prescribed medicines in simple, clear language (Marathi, Hindi, or English), and never miss a dose again.

**Key goals:**
- 🔍 Scan or search any medicine and get an explanation in your language
- 💊 Track all family prescriptions in one place
- 🔔 Set and manage medicine reminders
- 👨‍👩‍👧 Create individual health profiles for each family member
- 📱 Available on Android via Capacitor packaging (Phase 2)

> ⚠️ **Note:** MediMitra does NOT provide medical advice. It only presents doctor-prescribed information in simpler language. Always consult a qualified doctor.

---

## 🏗️ Technology Stack

| Layer       | Technology                         |
|-------------|-------------------------------------|
| Frontend    | React 19 + TypeScript + Vite        |
| Styling     | Tailwind CSS v3                     |
| Backend     | Node.js + Express + TypeScript *(Phase 2)* |
| Database    | PostgreSQL + Prisma ORM *(Phase 2)* |
| Mobile      | Capacitor (Android) *(Phase 2)*     |
| Fonts       | Inter + Noto Sans Devanagari        |

---

## 📁 Project Structure

```
MediMitra/
├── src/
│   ├── components/
│   │   ├── common/          # Shared UI components
│   │   │   └── SampleDataBanner.tsx
│   │   ├── dashboard/       # Dashboard section components
│   │   │   ├── FamilySection.tsx
│   │   │   ├── MedicinesSection.tsx
│   │   │   ├── QuickActions.tsx
│   │   │   ├── RemindersSection.tsx
│   │   │   └── StatsBar.tsx
│   │   └── layout/          # App shell components
│   │       ├── BottomNav.tsx
│   │       └── Header.tsx
│   ├── context/
│   │   └── LanguageContext.tsx   # Marathi / Hindi / English i18n
│   ├── data/
│   │   └── sampleData.ts         # Illustrative sample data only
│   ├── pages/
│   │   ├── DashboardPage.tsx
│   │   ├── FamilyPage.tsx
│   │   ├── MedicinesPage.tsx
│   │   └── RemindersPage.tsx
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Run locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for production

```bash
npm run build
npm run preview
```

---

## 🌍 Language Support

MediMitra supports three languages, switchable at any time via the header:

| Language | Script       | Code |
|----------|--------------|------|
| English  | Latin        | `en` |
| हिंदी     | Devanagari   | `hi` |
| मराठी     | Devanagari   | `mr` |

Translations are stored in `src/data/sampleData.ts` as structured `Translation` objects.

---

## 🗺️ Development Phases

| Phase | Status     | Scope |
|-------|------------|-------|
| **Phase 1** | ✅ Complete | Frontend UI, language switching, sample data |
| **Phase 2** | 🔜 Planned  | Backend API (Node/Express), PostgreSQL + Prisma |
| **Phase 3** | 🔜 Planned  | Medicine scan (camera OCR), medicine search API |
| **Phase 4** | 🔜 Planned  | Capacitor Android packaging, push notifications |
| **Phase 5** | 🔜 Planned  | Authentication, user accounts, cloud sync |

---

## ⚠️ Important Disclaimers

- All data shown in the current build is **illustrative sample data only**
- No real medical, health, or patient information is stored or processed
- MediMitra is **not a medical device** and does not provide medical advice
- Always follow your doctor's instructions regarding medicines

---

## 📄 License

This project is private and for personal/family use only.

---

*Built with ❤️ for Indian families*
