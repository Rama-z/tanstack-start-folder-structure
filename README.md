# 📁 TanStack Start — Folder Structure Guide

Project template menggunakan **TanStack Start** + **React** + **Tailwind CSS** dengan arsitektur **Feature-Sliced Design (FSD)**.

## Screenshots

```carousel
![Home Page — menampilkan navigasi dan folder structure](/home/capriconous/.gemini/antigravity/brain/a727439c-af2a-44c8-99b0-92b0cadc1500/artifacts/home_page.png)
<!-- slide -->
![Dashboard Page — contoh penggunaan komponen features/dashboard](/home/capriconous/.gemini/antigravity/brain/a727439c-af2a-44c8-99b0-92b0cadc1500/artifacts/dashboard_page.png)
```

---

## Folder Structure & Kegunaan

```
src/
├── app/              ← Konfigurasi & infrastruktur aplikasi
│   ├── routes/       ← Konstanta route path & navigasi helper
│   ├── providers/    ← React context providers (Query, Auth, Theme)
│   └── config/       ← App config, environment settings, feature flags
│
├── shared/           ← Code yang di-share ke SELURUH aplikasi
│   ├── components/   ← Composed components (PageHeader, Navbar, Footer)
│   ├── ui/           ← Primitif UI atomik (Button, Input, Card, Badge)
│   ├── hooks/        ← Generic custom hooks (useLocalStorage, useDebounce)
│   ├── utils/        ← Pure functions (formatCurrency, slugify, cn)
│   ├── constants/    ← Konstanta global (STATUS, ROLES, STORAGE_KEYS)
│   └── types/        ← Shared TypeScript types (ApiResponse, PaginatedList)
│
├── features/         ← Fitur bisnis — TERISOLASI per domain
│   ├── auth/         ← Fitur autentikasi
│   │   ├── components/   ← UI khusus auth (LoginForm, RegisterForm)
│   │   ├── schemas/      ← Zod validation schemas (loginSchema)
│   │   ├── services/     ← API calls (loginUser, logoutUser)
│   │   ├── hooks/        ← Hooks spesifik auth (useAuth, useLogin)
│   │   └── types/        ← Types khusus auth (LoginCredentials, AuthUser)
│   ├── users/        ← Fitur manajemen users
│   ├── dashboard/    ← Fitur dashboard & analytics
│   └── payments/     ← Fitur pembayaran
│
├── entities/         ← Business domain data models
│   ├── user/         ← User entity (model.ts + helpers)
│   ├── product/      ← Product entity
│   └── order/        ← Order entity
│
├── lib/              ← Infrastructure libraries
│   ├── api/          ← HTTP client (fetch wrapper + auth injection)
│   ├── query-client.ts  ← TanStack Query config (staleTime, retry, dll)
│   ├── auth.ts       ← Auth utilities (getToken, parseJwt, isExpired)
│   └── validation.ts ← Zod validation helpers
│
├── routes/           ← TanStack Router file-based routes (auto-generated)
│   ├── __root.tsx    ← Root layout (HTML shell, meta, global CSS)
│   ├── index.tsx     ← Home page (/)
│   ├── dashboard.tsx ← Dashboard page (/dashboard)
│   └── about.tsx     ← About page (/about)
│
└── styles/
    ├── globals.css   ← Entry CSS (import Tailwind + tokens)
    └── tokens.css    ← Design tokens (warna, spacing, radius, shadows)
```

---

## Perbedaan Kunci Antar Folder

| Folder               | Isi                                           | Contoh                       |
| -------------------- | --------------------------------------------- | ---------------------------- |
| `shared/ui/`         | Komponen primitif **tanpa** business logic    | `Button`, `Input`, `Card`    |
| `shared/components/` | Komponen **composed** dari primitif           | `PageHeader`, `Navbar`       |
| `shared/hooks/`      | Hooks **generik** (bisa dipakai di mana saja) | `useLocalStorage`            |
| `features/*/hooks/`  | Hooks **spesifik** fitur                      | `useAuth`, `usePayments`     |
| `shared/utils/`      | **Pure functions** (tanpa React)              | `formatCurrency`, `slugify`  |
| `shared/constants/`  | Nilai **tetap** yang tidak berubah            | `STATUS.ACTIVE`, `ROLES`     |
| `app/config/`        | Setting yang bisa **berbeda per environment** | `apiBaseUrl`, `featureFlags` |
| `entities/`          | **Data model** domain bisnis                  | `User`, `Product`, `Order`   |
| `features/`          | **Business logic** + UI per domain            | `auth`, `payments`           |
| `lib/`               | **Infrastructure** code                       | API client, Query client     |

---

## Tech Stack

| Technology      | Version | Kegunaan                         |
| --------------- | ------- | -------------------------------- |
| TanStack Start  | RC      | Full-stack React framework (SSR) |
| TanStack Router | Latest  | Type-safe file-based routing     |
| TanStack Query  | Latest  | Server state management          |
| React           | 19      | UI library                       |
| Tailwind CSS    | 4       | Utility-first CSS                |
| Zod             | Latest  | Schema validation                |
| Vite            | 8       | Build tool & dev server          |
| TypeScript      | Latest  | Type safety                      |

---

## Cara Menjalankan

```bash
cd tanstack-FS
npm run dev     # http://localhost:3000
```

## Files Created (33 files)

> [!TIP]
> Setiap file memiliki **komentar JSDoc** yang menjelaskan kegunaan folder/file tersebut.
> Baca komentar di bagian atas setiap file untuk memahami konteksnya.
