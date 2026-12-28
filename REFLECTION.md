# Reflection Log

## Week 1 Reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Imperative UI development requires explicitly writing step by step DOM manipulation instructions like `document.createElement` or `appendChild` to alter the page. In contrast, declarative UI development with React allows you to describe what the interface should look like for a given state, while React automatically handles the underlying DOM updates.

2. Why must a component name start with a capital letter?
React uses capitalization to distinguish custom components from built in HTML elements during JSX compilation. Capitalized names like `<Header/>` signal to React that it is a component variable, whereas lowercase names like `<div>` are treated directly as standard HTML strings.

3. What does a fragment `<>...</>` do, and why not just use a `<div>`?
A React fragment `<>...</>` lets you group multiple sibling elements together without adding an extra wrapper node to the rendered DOM. Unlike a `<div>`, it avoids cluttering the DOM structure and prevents styling issues with CSS Flexbox or Grid layouts.

4. Name one benefit of splitting the UI into small components.
Splitting the UI into small components drastically improves code reusability and maintainability. It enables you to isolate functionality, test features independently, and reuse components across different parts of your application without repeating code.

## Week 2 Reflection

1. What is the difference between props and state in React?
Props are read only inputs passed down from a parent component to configure a child, while state is internal data managed locally within a component that can change over time. Updating state triggers a render update to update the UI, whereas a child component cannot directly modify the props it receives.

2. Why does React require a key prop when rendering lists with `.map()`, and why is an array index a bad key?
React uses the key prop to identify which items in a list have changed, been added, or been removed, ensuring efficient DOM updates. Using an array index as a key is problematic because inserting, deleting, or reordering items shifts the indices, which can cause UI bugs and incorrect component state tracking.

3. Why must we update arrays and objects in state immutably (e.g., `[...prev, item]`) instead of using `.push()`?
React uses shallow reference equality to check if state has changed and decide whether to trigger a new render. Mutating an array directly with `.push()` modifies the existing reference, causing React to miss the change, whereas creating a new copy with spread syntax `[...prev, item]` creates a new reference that alerts React to update the DOM.

4. What does "data flows down, events flow up" mean in CampusEats?
In CampusEats, parent components pass application state like food menu lists or cart items down to child components as props. When a user interacts with a child element such as clicking Add to Cart, the child component triggers a callback function passed from the parent to notify it of the event, updating the parent state up the component tree.

## Week 3 Reflection

1. What is a controlled component/input, and why is it useful?
A controlled component is a form element whose value is entirely driven by React state and updated via an `onChange` handler. It is useful because React serves as the single source of truth for the input data, enabling real time validation, instant UI feedback, and seamless form manipulation.

2. What does "Derive, don't store" mean, and why is it important in React?
Derive, don't store means computing values on the fly during rendering from existing props or state rather than creating redundant state variables, such as calculating a cart total price from item quantities. It is important because it prevents duplicate state management and ensures calculated values are always automatically in sync.

3. Why did we need to "lift state up" for the cart into `App.jsx` in Week 3?
We lifted cart state up to `App.jsx` because multiple sibling components, such as the navigation header badge, menu item counters, and cart drawer, needed access to read and update the cart. Centralizing the state in their closest common parent allows all child components to stay synchronized using props.

4. When does code inside `useEffect` run, and why did we need an `AbortController` cleanup function?
Code inside `useEffect` runs after the component renders and whenever its dependencies change. An `AbortController` cleanup function is needed to cancel pending network requests if the component unmounts or renders again before the fetch completes, preventing memory leaks and race condition state updates.

5. How does the `reloadKey` dependency work in `useEffect` for data fetching?
The `reloadKey` is a numeric state variable included in the `useEffect` dependency array. Whenever a refetch is triggered, `reloadKey` is incremented, causing `useEffect` to recognize a change in dependencies and execute the data fetching function on demand.

6. How does checkout validation work before placing an order?
Checkout validation verifies that user input, such as delivery details, contact numbers, and cart contents, meets required business rules before processing. If any validation rule fails, submission is blocked and error state is set to provide clear feedback to the user.

7. Why is a cleanup function needed for timers (Personal Feature: Digit 5 Countdown)?
A cleanup function calling `clearInterval` or `clearTimeout` is essential to stop active timers when a component unmounts or when the effect runs again. Without it, timer intervals will continue executing in the background, consuming memory and attempting to update state on an unmounted component.

## Week 4 Reflection

1. What is the difference between a custom hook and Context ("Hooks share logic, not state; Context shares state")?
A custom hook shares stateful logic and reusable behavior, but every component calling the hook maintains its own isolated state. React Context, however, shares a single state instance across all consuming components within its provider tree, allowing multiple components to read and update identical data.

2. How does `useLocalStorage` work, and why do we use lazy initial state and `try / catch`?
The `useLocalStorage` hook synchronizes React state with `window.localStorage` so component data persists across page reloads. We use lazy initial state `useState(() => ...)` to read from `localStorage` only once on initial mount rather than executing slow disk reads on every render. A `try / catch` block prevents app crashes by handling potential storage errors, such as JSON parsing failures, disabled cookies, or private browsing restrictions.

3. Why does `useCart()` check `if (!context)` and throw an error?
The `useCart()` hook checks `!context` to ensure it is only invoked within components wrapped inside a `CartProvider`. Throwing an explicit error immediately alerts developers to missing provider wrappers in the tree, preventing subtle runtime bugs and undefined state access.

4. Why do we use `<Link>` and `<NavLink>` instead of `<a href="...">`, and why does the `"/"` `<NavLink>` need the `end` prop?
The `<Link>` and `<NavLink>` components enable client side navigation without triggering full browser reloads, preserving React application state across page transitions. `<NavLink>` adds active styling to active routes, and the `end` prop on `"/"` ensures it only highlights on the exact root URL rather than matching every path that starts with a slash, such as `/cart` or `/menu`.

5. Why do `/vendor/abc` and `/xyz` show two different screens?
The URL `/vendor/abc` matches a defined dynamic route pattern like `/vendor/:id`, causing React Router to load and display the vendor detail view with `abc` passed as a parameter. Conversely, `/xyz` does not match any valid route configuration and matches the catch all wildcard route `*`, rendering the fallback 404 Not Found screen.

## Week 5 Reflection


## Week 6 Reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call `setOrders` yourself.
Clicking Place order triggers `handleSubmit` in `CheckoutForm`, which calls `handlePlaceOrder` in `CartPage.jsx` and awaits `placeOrders` in `src/services/orders.js`. `placeOrders` groups cart items by `vendorId` and commits a `writeBatch` creating one order document per vendor in Firestore with `serverTimestamp()`. Once saved, `CartPage` runs `clearCart()` and redirects to `/orders` via `navigate('/orders')`. On `OrdersPage`, `useMyOrders` calls `subscribeToMyOrders` with `onSnapshot`, which automatically pushes the new order into state in real time so I never call `setOrders` myself.

2. Why is `orders` a top-level collection, and why does each order copy `vendorName` and each item's `name` and `price` instead of storing only IDs?
Keeping `orders` at the top level lets students query all their orders across vendors in a single `where('studentUid', '==', uid)` query, while letting vendors query their own orders by `vendorId`. Copying `vendorName` along with each item's `name` and `price` creates a permanent receipt snapshot at checkout. If a vendor later changes menu prices or deletes a dish, historical order totals and descriptions remain accurate. It also avoids extra Firestore reads to fetch vendor and menu documents every time the Orders page loads.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
My personal feature (order notes per item) stores each note inside `orders/{orderId}` under the `items` array, where each object holds `itemId`, `name`, `price`, `qty`, and `note`. It is read live from Firestore in `subscribeToMyOrders` (`src/services/orders.js`) using the query line `const q = query(collection(db, 'orders'), where('studentUid', '==', uid))`. That query is passed into `onSnapshot` to stream updates into `useMyOrders`. Finally, `src/pages/OrdersPage.jsx` displays each saved note using `{item.note && <span className="order-note">Note: {item.note}</span>}`.

## Week 7 Reflection

1. Copy one rule from your `firestore.rules` (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.
```rules
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```
Line 1 matches every menu item document inside a vendor's `menu` subcollection (`vendors/{vendorId}/menu/{itemId}`). Line 2 uses `allow read: if true` to let any visitor or student—even before logging in—view stall menus on the home and vendor pages. Line 3 restricts all writes (`create`, `update`, and `delete`) to users whose `users/{uid}` document has `role == 'admin'` (`isAdmin()`), or signed-in users whose `request.auth.uid` matches the `ownerUid` stored on the parent vendor document (`vendorOwner(vendorId) == request.auth.uid`). Any student or rival vendor fails both conditions because they are neither an admin nor the stall's owner, so Firestore stops their write with `permission-denied`.

2. For `users`, `vendors`, `menu` and `orders`: who can read and who can write each one, according to your rules?
For `users/{uid}`, only the matching user (`isUser(uid)`) or an admin can read the document, users can create only their own profile with `role == 'student'`, users can update their profile only if `role` stays unchanged while admins can update any user, and only admins can delete users. For `vendors/{vendorId}`, anyone can read approved stalls (`approved == true`) while admins and the stall's `ownerUid` can also read unapproved applications; signed-in users can create an unapproved stall (`approved == false`) with their own `ownerUid`, stall owners can update their stall without changing `approved` or `ownerUid`, and only admins can delete stalls. For `vendors/{vendorId}/menu/{itemId}`, everyone can read menu items (`if true`), while only the stall's `ownerUid` or an admin can create, edit, or delete them. For `orders/{orderId}`, only the student (`studentUid`), the stall owner (`vendorOwnerUid`), or an admin can read the order; students can create orders only with `status == 'Received'` and the stall's real `vendorOwnerUid`, vendors can update only `status`, and students can update only `pickupTime` or delete the order while `status == 'Received'` (preventing edits to `items` or item notes after checkout).

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
Hiding vendor links in `Header.jsx` or wrapping routes in `<RoleRoute>` only controls what React renders inside the user's browser on the client side. Because the Firebase configuration is exposed in the frontend bundle, any student can open Chrome DevTools (`F12`) and run `updateDoc()` directly from the browser console against `vendors/{vendorId}/menu/{itemId}` to lower a dish's price. Real security is enforced on Google's servers by `firestore.rules`, which evaluates every incoming database request against `request.auth.uid` and the user's Firestore role before touching any data. Even if someone bypasses the React UI completely, Firestore rejects unauthorized writes at the server boundary with `permission-denied`.

## Week 8 Reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
My test suite includes four files with 11 passing tests in `src/__tests__/`. `validation.test.js` checks that valid checkout inputs pass cleanly, missing fields report errors across `name`, `mahallah`, and `pickupTime`, and pickup times outside `07:00`–`22:00` are rejected, catching form validation slips that could let empty fields or invalid pickup hours through. `MenuItemCard.test.jsx` checks that the item name and two-decimal `RM` price render, clicking Add to cart calls `onAdd` with the item and note, and sold-out items disable the button, catching price formatting bugs, broken cart callbacks, or sold-out items remaining clickable. `ProtectedRoute.test.jsx` mocks `useAuth` to verify guests redirect to `/login` while signed-in users reach `/orders`, catching broken route guards that expose protected pages to guests or block logged-in users. Finally, `features.test.js` tests my Digit 7 order-notes helpers (`formatItemNote` and `addLineWithNote`) with normal notes, spaces-only input, and over-length strings, catching whitespace-only notes or notes exceeding the character limit.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
After building the production bundle with `npm run build`, I ran `firebase login`, initialized Hosting with `firebase init hosting` using `dist` as the public directory and single-page app rewrites enabled, verified `firebase.json` rewrites all routes to `/index.html` and includes `"firestore": { "rules": "firestore.rules" }`, and deployed via `npm run deploy` (`npm run build && firebase deploy`). My live URL is `https://campuseats-2414587.web.app`. One issue I hit was trying to open the app on my phone using the local `http://localhost:5173/` address from `npm run dev`, which cannot load on a phone because `localhost` only resolves on my PC; deploying to Firebase Hosting and opening `https://campuseats-2414587.web.app` fixed it so the shop loads on mobile and deep links like `/orders` resolve through the SPA rewrite.

3. One decision from Weeks 5-8 you would make differently now, and why.
From Weeks 5–8, I would separate pure domain logic like `formatItemNote` and `addLineWithNote` into `src/features.js` earlier during Week 6 instead of keeping note trimming and cart state updates inline inside context and components. Extracting pure functions early makes unit testing with Vitest faster and cleaner without needing React context or Firebase mocks for every logic check. It also keeps UI components focused on rendering and user events while making future feature updates safer to verify.

## Week 9 Reflection

## Week 10 Reflection