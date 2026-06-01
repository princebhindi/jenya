# 🌌 ShopSphere — Premium E-Commerce Experience

[![React](https://img.shields.io/badge/React-19.2.6-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.12.0-764ABC?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0.12-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router 7](https://img.shields.io/badge/React_Router-7.16.0-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_React-1.17.0-F59E0B?style=for-the-badge)](https://lucide.dev/)

ShopSphere is a high-fidelity, ultra-premium React storefront application engineered to provide a seamless, rich, and responsive digital retail workspace. Built on top of React 19, Vite, and Redux Toolkit, it integrates robust security guards, lazy-loaded visual displays, custom responsive grids, interactive checkout flows, and dynamic client-side caching.

```
   _____ __                 _____       __                     
  / ___// /_  ____  ____   / ___/____  / /_  ___  ________     
  \__ \/ __ \/ __ \/ __ \  \__ \/ __ \/ __ \/ _ \/ ___/ _ \    
 ___/ / / / / /_/ / /_/ / ___/ / /_/ / / / /  __/ /  /  __/    
/____/_/ /_/\____/ .___/ /____/ .___/_/ /_/\___/_/   \___/     
                /_/          /_/                               
```

---

## ✨ Core Features & Capabilities

ShopSphere delivers a comprehensive, state-of-the-art e-commerce flow with premium UX considerations:

*   🔒 **Secure JWT Authentication & Sessions**:
    *   Fully integrated with DummyJSON's secure HTTP authentication API.
    *   Auto-persists login tokens and session profile details locally to survive page reloads.
    *   Stateful route guards (`ProtectedRoute.jsx`) dynamically shield checkout views.
    *   Instant login feedback with error parsing and helpful interactive quick-fill accounts.
*   🛍️ **High-Performance Storefront Dashboard**:
    *   Fast-rendering grid featuring beautiful layout cards with smart discount calculation badges, customer rating stars, and tag categorization.
    *   Sidebar category navigation listing live collections from DummyJSON API.
    *   Instant global search filter with autocomplete clearing.
    *   Multi-criteria sorting (Price: Low to High, Price: High to Low, Top Customer Rated, Biggest Discount first).
    *   Optimized pagination container with interactive numbered controls and smooth viewport scrolling.
*   🛒 **Frictionless Cart & Transactional Checkout**:
    *   Immediate visual feedback on adding products (button transforms from "Add to Cart" to "✓ Added" dynamically).
    *   Global state management handling addition, deletion, and selective quantity increments.
    *   Premium Checkout layout displaying a dual-panel review board.
    *   Accurate order summaries with real-time original subtotal vs. discounted savings calculations, plus priority free shipping badges.
    *   Transactional order submission workflow culminating in a gorgeous success modal displaying order invoice summaries.
*   🎨 **Immersive Custom Aesthetics & Styling**:
    *   Custom design system leveraging Outfit and Inter modern typography.
    *   Visual atmosphere enhanced by blur orbs, elegant dark modes, responsive flexboards, and smooth keyframe animations (pulse badges, scale-up modals, and spin loaders).

---

## 🏗️ Technical Architecture & Data Flow

ShopSphere follows a highly modular Redux Toolkit data flow keeping UI views purely declartive:

```mermaid
graph TD
    %% User Actions
    U[User Interaction] -->|Triggers Action| C[React Components]
    
    %% Components to Store
    C -->|Dispatches Thunks| A[Redux Store]
    
    %% Store to API or Reducer
    subgraph Redux State Core
        A -->|authSlice| AS[Auth State]
        A -->|productsSlice| PS[Products State]
        A -->|cartSlice| CS[Cart State]
    end
    
    %% LocalStorage and Network
    AS <-->|Persists JWT & User| LS[LocalStorage]
    PS -->|Queries Endpoint| API[DummyJSON API]
    AS -->|Queries Login| API
    
    %% Updates State & Triggers Render
    PS -->|Updates Selectors| C
    CS -->|Updates Selectors| C
    AS -->|Updates Selectors| C
```

### 🛰️ API Integrations Used
The app leverages the high-speed endpoints from [DummyJSON](https://dummyjson.com/):
*   **Authentication POST**: `https://dummyjson.com/auth/login` (Returns authorized profiles and active bearer JWTs).
*   **Category List GET**: `https://dummyjson.com/products/category-list` (Populates navigation sidebar with current active collections).
*   **Selective Category GET**: `https://dummyjson.com/products/category/{category_id}` (Filters store products dynamically by selected tag).
*   **Global Search GET**: `https://dummyjson.com/products/search?q={query}` (Searches titles, descriptions, and product metadata).
*   **Default Products list GET**: `https://dummyjson.com/products?limit={limit}&skip={skip}` (Paginated global items).

---

## 📂 Project Structure

```
d:/jenya/
├── src/
│   ├── assets/             # Project static assets & global vectors
│   ├── components/         # Highly-focused, reusable visual blocks
│   │   ├── Navbar.jsx          # Header navigation bar with cart badges & user profile info
│   │   ├── ProductCard.jsx     # Product cards featuring ratings, discounts, & lazy loaders
│   │   └── ProtectedRoute.jsx  # Security router guard shielding sensitive checkout scopes
│   ├── pages/              # Main view screens
│   │   ├── Home.jsx            # Dynamic catalog grid, search bars, category tags, pagination
│   │   ├── Login.jsx           # Sign-in portal with background decor, validation alerts, demo accounts
│   │   └── Checkout.jsx        # Dual-panel cart manager, invoices, free shipping indicators, success modal
│   ├── store/              # Centralized Redux state management
│   │   ├── index.js            # Combined Redux Store registration point
│   │   ├── authSlice.js        # Authentication async thunks, session management, localStorage syncer
│   │   ├── cartSlice.js        # Cart arrays mutated via actions, count & cost selectors
│   │   └── productsSlice.js    # Catalog APIs, searching, active category indexing
│   ├── App.css             # Local style overrides
│   ├── App.jsx             # React Router tree structure & SEO layouts
│   ├── index.css           # Premium vanilla CSS design system & custom keyframe loaders
│   └── main.jsx            # DOM mounting and provider injection
├── eslint.config.js        # ESLint modular configuration rules
├── index.html              # HTML shell containing Outfit/Inter fonts & SEO metadata
├── package.json            # Node dependency schema
└── vite.config.js          # Vite build optimization rules
```

---

## 🚀 Setup & Installation Instructions

Follow these simple steps to spin up the ShopSphere application locally on your machine.

### 📋 Prerequisites
Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (Version 18.x or above recommended)
*   [npm](https://www.npmjs.com/) (bundled with Node.js) or Yarn

### 🛠️ Step-by-Step CLI Launch

1.  **Clone or navigate to the workspace**:
    ```bash
    cd d:/jenya
    ```

2.  **Install project dependencies**:
    ```bash
    npm install
    ```

3.  **Launch the development server**:
    ```bash
    npm run dev
    ```
    *Vite will compile assets instantly. The CLI will display the local address, typically [http://localhost:5173](http://localhost:5173).*

4.  **Create a Production Bundle** (Optional, to review build performance):
    ```bash
    npm run build
    ```

5.  **Preview Production Bundle Locally**:
    ```bash
    npm run preview
    ```

---

## 🔐 Demonstration & Testing Accounts

To facilitate rapid, hassle-free testing, two pre-configured developer test accounts are integrated into the application's login interface. You can click the **Quick Testing Accounts** buttons to auto-fill them, or type them manually:

| Account Name | Profile Username | Profile Password | Role / Details |
| :--- | :--- | :--- | :--- |
| **Emily** | `emilys` | `emilyspass` | Active Test Account (Standard Profile) |
| **Michael** | `michaelw` | `michaelwpass` | Active Test Account (Premium Profile) |

---

## 💎 Design System & UX Highlights

ShopSphere incorporates state-of-the-art styling mechanics:
*   **Modular Typography**: Custom loaded weights (300 to 800) of Outfit and Inter.
*   **Stateful Micro-Animations**:
    *   *Scale-Up (`.animate-scale-up`)*: Graceful pop animations for checkout modal triggers.
    *   *Bounce-Subtle (`.animate-bounce-subtle`)*: Rhythmic vertical bounces on order success checkmarks.
    *   *Pulse (`.pulse-animation`)*: Rhythmic scale fluctuations calling attention to cart count badges.
    *   *Spin Loader (`.spin-animation`)*: Custom rotation indicators to prevent layout shifts during content fetching.
*   **Accessibility (A11y) & SEO Integration**:
    *   Strict semantic HTML layout hierarchies (`<header>`, `<main>`, `<aside>`, `<article>`, `<footer>`).
    *   Proper image descriptive alternative elements (`alt` tags).
    *   Explicit interaction anchors tagged with unique element identifiers (`id="..."`) ensuring straightforward end-to-end (E2E) UI testing.

---

## 📜 Development Scripts

Within `package.json`, the following tasks are defined for productivity:
*   `npm run dev`: Boot up local HMR hot-reloads via Vite.
*   `npm run build`: Optimize, tree-shake, compile, and bundle assets into high-performance distribution folders (`/dist`).
*   `npm run lint`: Run deep static code evaluations utilizing the configured ESLint modules.
*   `npm run preview`: Serve the compiled `/dist` bundle locally to inspect production behavior.

***

<div align="center">
  <sub>Developed with 💖 to deliver a robust, high-fidelity React experience.</sub>
</div>
