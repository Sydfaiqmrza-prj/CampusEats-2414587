# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):ChatGPT
- What I asked for: I asked ChatGPT for guidance on structuring the initial static React UI components (Header, Footer, VendorCard, and MenuItemCard) for CampusEats and cleaning up the default Vite boilerplate code.
- What I kept, changed or rejected, and why:I kept the overall functional component architecture and JSX markup for Header, VendorCard, MenuItemCard, and Footer. However, I rejected class-based component examples and inline CSS styling, choosing instead to write standard CSS inside index.css to maintain clean code organization and separation of concerns.
- One thing the AI got wrong and how I fixed it:The AI generated standard HTML class="header" attributes inside the JSX, which caused invalid DOM property warnings in the browser console. I fixed this issue by replacing all instances of class with className across every component file.

## Week 2
- Tool(s):ChatGPT
- What I asked for:I asked ChatGPT how to structure vendor and menu data in src/data/vendors.js, render list items dynamically using .map(), and implement my personal feature step for custom item notes using a state toggle.
- What I kept, changed or rejected, and why: I kept the .map() array rendering pattern with unique keys and the immutable state update pattern (setCart(prev => [...prev, item])). I modified the suggested personal feature layout by embedding a text area directly inside the card structure rather than using a separate modal window, which provided a smoother user experience.
- One thing the AI got wrong and how I fixed it:The AI used array indices (key={index}) when mapping through the vendor menu array, which triggered React key warnings in the console. I fixed this by assigning unique string identifiers (key={item.id}) to each menu item and vendor object.

## Week 3
- Tool(s):ChatGPT
- What I asked for:I asked ChatGPT for assistance with configuring useEffect and AbortController to fetch menu data from /api/vendors.json, setting up controlled form inputs with validation in CheckoutForm.jsx, and updating cart line notes in CartItem.jsx.
- What I kept, changed or rejected, and why:I kept the fetch cleanup pattern and the form validation rules for the name, mahallah, and pickup time fields. I changed the total price logic so that the order total is derived on the fly using cart.reduce(...) instead of storing it as redundant state.
- One thing the AI got wrong and how I fixed it:The AI forgot to add an AbortController to fetch, which caused memory warnings when switching pages fast. I fixed it by creating an AbortController and canceling the fetch request if the page closes

## Week 4
- Tool(s):ChatGPT
- What I asked for:I asked ChatGPT how to make custom hooks (useLocalStorage, useVendors, and useCart), set up global state with CartContext, and add page navigation using react-router.
- What I kept, changed or rejected, and why:I kept the CartContext setup, the useLocalStorage hook to keep cart items after refreshing, and the page navigation system. I also kept item notes saved in state so they show up on the OrdersPage.
- One thing the AI got wrong and how I fixed it:The AI used outdated imports from react-router-dom which caused errors. I fixed it by importing directly from react-router. Also, the AI's quantity function erased item notes when changing quantities, so I fixed it in CartProvider.jsx by using { ...line, qty: line.qty + delta } to keep the note.

## Week 5
- Tool(s):ChatGPT
- What I asked for:I asked how to set up Firebase Authentication with `AuthProvider`, protect `/cart` and `/orders` with `ProtectedRoute`, and restrict order notes and per-user cart storage to signed-in accounts.
- What I kept, changed or rejected, and why:I kept the `onAuthStateChanged` listener, friendly auth error mapping, and `ce-cart-<uid>` localStorage keys, while linking guests to `/login` with `state={{ from: location.pathname }}`.
- One thing the AI got wrong and how I fixed it:ChatGPT used mismatched header CSS class names (`.site-header` instead of `.header`), which I fixed by restoring `.header` and `.logo` in `Header.jsx` and `index.css`.

## Week 6
- Tool(s):ChatGPT
- What I asked for: How to connect Cloud Firestore in `firebase.js`, build `vendors.js` and `orders.js` services using `onSnapshot` and `writeBatch`, seed `vendors.json`, and store Digit 7 item notes inside order documents.
- What I kept, changed or rejected, and why:** I kept the services-layer separation, `writeBatch` multi-vendor order creation, and `OrderStatus`/`OrderActions` components, while adding `note: note.trim()` to each item object in `placeOrders` so item notes save in Firestore and render on `OrdersPage`.
- **One thing the AI got wrong and how I fixed it:** The initial snippet omitted `vendorId` inside `subscribeToMenu` and lacked a fallback while `serverTimestamp()` is still pending (`null`), which I fixed by returning `{ id: d.id, vendorId, ...d.data() }` and checking `order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'`.

## Week 7
- Tool(s):ChatGPT
- What I asked for: How to implement user roles (`student`, `vendor`, `admin`) with `RoleRoute`, build the vendor dashboard (`DashboardPage`, `VendorOrders`, `MenuManager`) and admin approval (`AdminPage`), display Digit 7 per-item order notes for vendors, and lock down `firestore.rules`.
- What I kept, changed or rejected, and why: I kept the role-gated routing, `writeBatch` vendor approval in `vendors.js`, live order status updates in `VendorOrders.jsx`, and `firestore.rules`, while adding per-item `note` rendering on the vendor order cards and restricting student order updates to `pickupTime` only.
- One thing the AI got wrong and how I fixed it: It told me to pick `number` as the field type in Firebase Rules Playground when testing a menu `price` edit, which does not exist in the UI, so I used `int64` instead and tested with a non-admin student UID (`student-test-uid`) so the rule properly returned `Simulated write denied`.

## Week 8
- Tool(s): ChatGPT
- What I asked for: How to configure Vitest and React Testing Library, reduce re-renders and split route bundles with `memo`, `useCallback`, `useMemo`, `React.lazy`, and `Suspense`, test my Digit 7 per-item order notes logic, and deploy CampusEats to Firebase Hosting.
- What I kept, changed or rejected, and why: I kept `memo` on `MenuItemCard`, `useCallback` and `useMemo` in `CartProvider.jsx`, `lazy` loading for `DashboardPage`, `AdminPage`, and `SeedPage` with `Suspense` in `Layout.jsx`, and the tests under `src/__tests__/`, while adapting `MenuItemCard.test.jsx` to mock `useAuth` and testing Digit 7 logic through `src/features.js`.
- One thing the AI got wrong and how I fixed it: While testing on my phone, I initially tried loading `http://localhost:5173/` from `npm run dev` instead of waiting for `npm run deploy` to finish publishing to Firebase Hosting; I completed `npm run deploy` and verified `https://campuseats-2414587.web.app` and deep links like `/orders` on the live site.

## Week 9
- Tool(s): ChatGPT
- What I asked for: How to turn CampusEats into an installable PWA with a web app manifest, Lab 9 icon assets, a service worker caching strategy, install prompt handling in the header, and `no-cache` headers for `/sw.js` on Firebase Hosting.
- What I kept, changed or rejected, and why: I kept the `public/manifest.webmanifest`, `public/sw.js`, `src/registerSW.js`, `src/hooks/useInstallPrompt.js`, and `firebase.json` setup, merged the Lab 9 icon set into `public/icons/` (`pwa-192x192.png`, `pwa-512x512.png`, `maskable-512x512.png`, and `apple-touch-icon.png`), and updated the `index.html` icon and Apple touch links to match those exact paths.
- One thing the AI got wrong and how I fixed it: I didn't hit a major AI-generated code bug in Week 9 itself, though my local snapshot command errored on `campuseats-snapshot.txt` while the file was locked and I still need to finish verifying the live install prompt, offline reload, and `week-9` tag/screenshots on `https://campuseats-2414587.web.app`.

## Week 10
- Tool(s): ChatGPT
- What I asked for: How to migrate CampusEats from the Week 9 hand-written service worker to `vite-plugin-pwa` with Workbox precaching, `/orders` navigation fallback and `/__/` denylist, `CacheFirst` runtime caching for menu photos, and a `ReloadPrompt` update flow.
- What I kept, changed or rejected, and why: I kept `registerType: 'prompt'`, the `menu-images` runtime caching rule (`maxEntries: 60`, `maxAgeSeconds: 60*60*24*30`, statuses `[0, 200]`), the `/sw.js` `no-cache` header in `firebase.json` (while preserving my `"firestore"` rules block), and the Vitest `test` block in `vite.config.js`, and I removed the old `public/sw.js`, `public/manifest.webmanifest`, and `src/registerSW.js` files.
- One thing the AI got wrong and how I fixed it: The suggested `src/components/Layout.jsx` imported `Outlet` from `'react-router-dom'`, which caused a Vite resolve error since this project uses `'react-router'`; I changed the import to `'react-router'` and also kept my existing `"firestore"` block in `firebase.json` instead of overwriting it.

## Week 11
- Tool(s): ChatGPT
- What I asked for: How to enable Firestore offline persistence, add a `useOnlineStatus` hook and `OfflineBanner`, disable auth actions offline, queue offline orders (preserving Digit 7 per-item order notes) and vendor menu additions without awaiting, and add an `OfflineBanner` Vitest test.
- What I kept, changed or rejected, and why: Kept `persistentLocalCache` with `persistentMultipleTabManager`, `includeMetadataChanges: true` for `pending`/`fromCache` state, non-blocking `placeOrders` and `MenuManager` offline queuing, and the `OfflineBanner` test, while preserving `Layout.jsx`'s `Suspense` outlet and Week 10 `ReloadPrompt`.
- One thing the AI got wrong and how I fixed it: Checked that all order item notes (`note`) are carried through `placeOrders` and `OrdersPage` so Digit 7 offline orders still display their notes while marked `Waiting to send`, and kept the tab open after reconnecting so Firestore flushes the queued writes.