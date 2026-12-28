# CampusEats

**Live URL:** https://campuseats-2414587.web.app  
**Repository:** https://github.com/Sydfaiqmrza-prj/CampusEats-2414587  
**Firebase Project ID:** `campuseats-2414587`

CampusEats is a cross-platform campus food-ordering web application built with React, Vite, React Router, and Firebase (Authentication, Cloud Firestore, and Hosting) for BICS 3301 Cross-Platform Software Development at IIUM.

## Scripts
* `npm run dev` — start the local Vite development server
* `npm run build` — build production assets into `dist/`
* `npm run test:run` — run Vitest unit and component tests once
* `npm run deploy` — build and deploy Hosting and Firestore rules to Firebase

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

Firebase project ID: campuseats-2414587

## Offline behaviour
| Request | Handled by | Strategy | Why |
| --- | --- | --- | --- |
| App shell (HTML, JS, CSS) | Workbox precache | Precache (revisioned) | Loads the app shell and lazy routes (`DashboardPage`, `AdminPage`) offline |
| Page URLs (`/`, `/vendor/:id`, `/orders`) | `navigateFallback` | `/index.html` fallback | SPA routes and per-item order notes on `/orders` still open offline |
| `/__/auth/` (Google sign-in) | `navigateFallbackDenylist` | Network only | OAuth/auth redirects require a live network connection |
| Menu photos (links) | `menu-images` | `CacheFirst` (30 days, max 60, status 0/200) | Photos rarely change; avoids re-downloading and saves mobile data |
| Firestore and Auth | Not the worker | Bypassed (Firestore cache in W11) | Live queries and auth tokens stay outside SW caching |

## Offline checklist
- [x] Visit home and one vendor online, go offline, reload: menus show
- [x] Place an order offline (with per-item note): the cart empties and "Waiting to send" shows
- [x] Reconnect: the label disappears and the order is in the Firestore console
- [x] Offline, Log in and Register are disabled with a message
- [x] Vendor adds a menu item offline: it syncs when back online