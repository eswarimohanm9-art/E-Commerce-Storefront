# Zesto Store

Zesto Store is a premium sky-blue e-commerce storefront built for **SheBuilds Milestone Project 2**. It is a React + Vite single-page application that loads real products from the [Fake Store API](https://fakestoreapi.com) and demonstrates product browsing, filtering, cart management, routing, local persistence and responsive UI design.

> **Demo note:** This is a frontend learning project. The checkout is a demonstration only — no real payment details are collected and no real orders are placed.

## Features

### Core milestone features (all 13)
1. **Product listing page** — shows product image, title, price and rating from the API.
2. **Loading & error states** — skeleton loading, friendly error messages and retry actions.
3. **Product details page** — full description, category, image, rating and review count.
4. **Add to Cart** — available from product cards and the product details page, with “Added!” feedback.
5. **Shopping cart page** — image, title, unit price, quantity controls, remove item, per-item total and grand total.
6. **Live cart badge** — navigation cart count updates immediately.
7. **Routing + 404** — React Router navigation and a custom Not Found page for unknown routes.
8. **Responsive layout** — works on mobile, tablet and desktop with no horizontal scrolling.
9. **Category filtering** — categories are fetched from the Fake Store API.
10. **Instant search** — filters products by title as you type.
11. **Price sorting** — Featured, Price: Low to High, Price: High to Low and Top rated.
12. **Cart persistence** — cart is saved in `localStorage` and restored after refresh.
13. **Empty cart state** — friendly empty-cart message with a **Continue Shopping** button.

### Bonus features implemented
- **Wishlist** with `localStorage` persistence (add/remove from cards and product details).
- **Checkout demo form** with client-side validation (no real payment details).
- **Custom React hooks**: `useProducts`, `useCategories`, `useProduct`, `useDocumentTitle`, `useAddedFeedback`.
- **Product pagination** (9 products per page) with “Previous/Next” and page buttons.
- **Dark mode toggle** (sky-blue light mode is the default; preference is saved in `localStorage`).

## Technology stack

- **React 19** (functional components)
- **Vite 8**
- **JavaScript (ES6+)**
- **React Router DOM 7**
- **React Context API** (cart, wishlist, theme)
- **React hooks:** `useState`, `useEffect`, `useContext`, `useReducer`, `useMemo`, `useCallback`, `useRef`
- **Plain CSS** (custom design system, no UI libraries)
- **Fetch API** (with timeout + cancellation via `AbortController`)
- **localStorage** (cart, wishlist, theme)

## Folder structure

```text
E-commerce Storefront/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── _redirects              # Netlify SPA fallback
├── src/
│   ├── components/
│   │   ├── CategoryFilter.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pagination.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── RatingStars.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   └── SortDropdown.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── WishlistContext.jsx
│   ├── hooks/
│   │   ├── useAddedFeedback.js
│   │   ├── useCategories.js
│   │   ├── useDocumentTitle.js
│   │   ├── useProduct.js
│   │   └── useProducts.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── ProductDetails.jsx
│   │   └── Wishlist.jsx
│   ├── services/
│   │   └── api.js              # Fake Store API calls + validation + errors
│   ├── styles/
│   │   ├── base.css
│   │   ├── dark.css
│   │   ├── home.css
│   │   └── pages.css
│   ├── utils/
│   │   ├── format.js
│   │   ├── images.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── netlify.toml
├── package.json
├── vercel.json
└── vite.config.js
```

## Installation & running locally

**Prerequisites:** Node.js (v20.19+ or v22.12+) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

```bash
# 3. Create a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

## API endpoints used

All data is fetched live from the Fake Store API (`https://fakestoreapi.com`). No products are hard-coded.

| Purpose | Endpoint |
|---|---|
| List all products | `GET /products` |
| Single product details | `GET /products/:id` |
| List categories | `GET /products/categories` |
| Products by category | `GET /products/category/:categoryName` |

> The cart is **not** saved using the Fake Store API cart endpoints. Cart data is stored locally in the browser via React Context + `localStorage`.

## Routes

| Route | Page |
|---|---|
| `/` | Home / product listing |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Demo checkout (bonus) |
| `/wishlist` | Wishlist (bonus) |
| `/404` | Not Found page |
| `*` | Unknown routes → Not Found |

## Deployment notes (important for the blank-screen fix)

A common cause of a blank white screen on GitHub Pages is an incorrect asset base path. This project fixes that by making the Vite base path configurable:

- **Vercel / Netlify / local dev:** base is `/` (default). SPA routing is handled by `vercel.json`, `netlify.toml` and `public/_redirects`.
- **GitHub Pages (project site):** create a `.env.production` file with your repo name:

  ```env
  VITE_BASE_PATH=/your-repository-name/
  ```

  Then build and deploy the `dist/` folder.

The router also uses `import.meta.env.BASE_URL` as its basename, so client-side routes work correctly when the app is served from a sub-path.

## Screenshots

_Add mobile and desktop screenshots here before submission._

- [ ] Desktop — Home page
- [ ] Desktop — Product details
- [ ] Desktop — Cart
- [ ] Mobile — Home page

## Live deployment link

**Live demo:** _Add your deployed Vercel or Netlify URL here._

## How the main React concepts are used (viva notes)

### Components
The UI is split into reusable pieces. **Components** are functions that return JSX (UI). Examples: `Navbar`, `ProductCard`, `SearchBar`, `ProductGrid`. Each component has one clear responsibility, which makes the code easier to read and reuse.

### Props
**Props** are values passed from a parent component to a child component, like function arguments. For example, `Home` passes `products` to `ProductGrid`, and `ProductGrid` passes each `product` to `ProductCard`. Props let components stay reusable.

### State (`useState`)
**State** is data that can change over time. When state changes, React re-renders the component. Examples: the search query, selected category, sort option, current page, mobile menu open/closed, and form inputs.

### Side effects (`useEffect`)
`useEffect` runs code after render when something outside React needs to happen: fetching data from the API, syncing cart/wishlist/theme to `localStorage`, updating the document title, or cleaning up timers/abort controllers.

### Context API (`useContext`)
**Context** shares data across many components without passing props through every level. `CartContext` provides cart items and cart actions to the whole app (Navbar badge, product cards, cart page, checkout). `WishlistContext` and `ThemeContext` work the same way. Components read context with the custom hooks `useCart()`, `useWishlist()` and `useTheme()`.

### Custom hooks
A **custom hook** is a reusable function that uses React hooks. Examples: `useProducts(category)` loads and normalises products and exposes `loading/error/retry`; `useProduct(id)` loads one product; `useDocumentTitle()` sets the page title.

### Routing (React Router)
React Router maps URLs to pages without a full page reload. `App.jsx` defines routes for `/`, `/product/:id`, `/cart`, `/checkout`, `/wishlist`, `/404` and a `*` fallback. `Link`/`NavLink` handle navigation, and `useParams()` reads the product id from the URL.

### Data flow in this project
1. `api.js` fetches and validates data from the Fake Store API.
2. Page/hooks store the data in state.
3. State is passed down as props to UI components.
4. User actions (add to cart, filter, sort) update state/context.
5. Context updates are reflected everywhere (e.g., navbar badge) and persisted to `localStorage`.

## Viva preparation (questions & answers)

1. **What is React?**  
   React is a JavaScript library for building user interfaces using reusable components. It updates the UI efficiently when data (state/props) changes.

2. **What is the difference between props and state?**  
   Props are read-only inputs passed from a parent to a child. State is data owned by a component (or hook/context) that can change over time.

3. **Why did you use `useEffect`?**  
   To handle side effects: fetching API data, saving cart/wishlist/theme to `localStorage`, setting the document title, and cleaning up timers/requests.

4. **Why use Context API for the cart?**  
   The cart is needed in many places (navbar, product cards, details page, cart page, checkout). Context avoids prop-drilling and keeps cart logic in one place.

5. **How does cart persistence work?**  
   `CartContext` loads the cart from `localStorage` on startup (with validation/sanitisation) and saves it back whenever the cart changes using `useEffect`.

6. **How do you handle API errors?**  
   The API service checks HTTP status, handles invalid JSON, validates the data shape, supports request timeout/cancellation, and returns friendly messages. The UI shows an error state with a Retry button.

7. **How does routing work without page reloads?**  
   `BrowserRouter` intercepts navigation. `Link`/`NavLink` change the URL and React Router renders the matching route component.

8. **What caused a blank screen on deployment and how was it fixed?**  
   Common causes are wrong asset base paths and missing SPA rewrites. This project uses a configurable Vite `base` (`VITE_BASE_PATH`), sets Router `basename` from `import.meta.env.BASE_URL`, and includes SPA redirect rules (`vercel.json`, `netlify.toml`, `public/_redirects`).

9. **Why use keys in lists?**  
   Keys help React identify which items changed, were added, or removed. This project uses stable product IDs as keys.

10. **How did you make it responsive?**  
    I used flexible layouts (CSS Grid/Flexbox), relative units, media queries, wrapping controls, and mobile-friendly navigation. I also avoided fixed widths that cause overflow.

## AI assistance disclosure

AI assistance (OpenCode / GPT-5.4) was used during development to help plan the project structure, generate and refactor React components, implement styling, and troubleshoot configuration/build issues. All generated code was reviewed, integrated and tested locally. I understand the implementation and can explain the components, hooks, routing, state management and Context API used in this project.

## Submission checklist (manual steps)

- [ ] Create a **public GitHub repository** and push the project.
- [ ] Make sure `.gitignore` excludes `node_modules/` and `dist/`.
- [ ] Create **at least 12 meaningful commits** (do not fabricate commit history).
- [ ] Add mobile and desktop screenshots to the README.
- [ ] Deploy to **Vercel** or **Netlify** and add the live URL.
- [ ] (Optional) Record a 2–3 minute demo video.

_Suggested meaningful commit sequence:_ initial Vite setup, project structure + routing, API service + hooks, home/product listing UI, search/filter/sort/pagination, product details page, cart context + cart page + persistence, wishlist + checkout bonus, responsive/dark-mode polish, README + deployment config + fixes.
