# Firebase React E-Commerce

Modular e-commerce starter built with React + Vite and Firebase Firestore.

## Features

- Firestore-backed `products`, `categories`, and `orders` collections.
- Clean separation of concerns:
  - reusable hooks (`useFirestoreCollection`, `useProducts`, `useCart`)
  - service layer for Firestore queries/mutations
  - modular UI components for product grid, cart, and checkout
- Cart state persisted in local storage.
- One-click sample data seeding when Firestore is empty.

## Project Structure

```text
src/
  app/
    providers/
      AppProviders.jsx
  features/
    contact/
      components/
        ContactInfoCards.jsx
        ContactRequestForm.jsx
    navigation/
      components/
        PageNavigation.jsx
    storefront/
      components/
        CatalogSection.jsx
        StorefrontStatusBanners.jsx
      hooks/
        useStorefrontPage.js
  pages/
    contact/
      ContactPage.jsx
    home/
      HomePage.jsx
    products/
      ProductsPage.jsx
  components/
    cart/
    checkout/
    common/
    layout/
    products/
  context/
    CartContext.jsx
  data/
    demoProducts.js
  firebase/
    config.js
  hooks/
    useCart.js
    useFirestoreCollection.js
    useProducts.js
  services/
    firestoreCollections.js
    ordersService.js
    productsService.js
    seedService.js
  utils/
    formatCurrency.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and add your Firebase web config values.

3. Start development server:

```bash
npm run dev
```

4. Optional: If Firestore has no product data yet, use the app's **Seed Sample Data** button.

## Firestore Schema and Rules

- Data model examples: `FIREBASE_DATA_STRUCTURE.md`
- Firestore rules: `firestore.rules`
- Composite indexes: `firestore.indexes.json`
