# ⚡ ShopZap — React Ecommerce App

Full-featured ecommerce frontend built with React 18 + Vite. Ready to connect to a Java Spring Boot backend.

---

## 🚀 Quick Start

```bash
cd shopzap
npm install
npm run dev
```

Open **http://localhost:5173**

---

## ✅ All Working Features

### 🛍️ Shop
- 32 products with real images across 4 categories
- Search bar (live filtering by name & subcategory)
- Category filter tabs + sort (price, rating, discount)
- Product cards with wishlist heart toggle + Add to Cart
- Product detail modal with quantity picker

### 🛒 Cart
- Slide-out cart drawer from any page
- Add / remove / update quantity
- Free shipping calculated (free over ₹999)
- "Proceed to Checkout" → redirects to login if not signed in

### ✅ Checkout (3 Steps)
1. **Delivery** — full address form with validation
2. **Payment** — UPI (with quick-select GPay/PhonePe/Paytm), Credit/Debit Card, Net Banking, Cash on Delivery
3. **Review & Pay** — order summary, confirm button
- Order confirmation screen with order ID

### 👤 Auth
- Sign In / Sign Up tabs with validation
- Demo Account button (instant login)
- Persistent session within the tab

### 👤 Profile (after login)
- **Order History** — all orders including ones placed in session
- **My Wishlist** — add to cart or remove
- **Account Details** — view/edit fields
- **Help Centre** — FAQ cards + contact support

### 🛡️ Admin Panel
Access via footer link "🛡️ Admin Panel"  
Login: **admin@shopzap.com** / **admin123**

- **Dashboard** — revenue stats, bar chart, top products, recent orders
- **Products** — table with edit/delete, Add Product form with image URL
- **Orders** — filter by status, inline status update dropdown
- **Customers** — customer list with spend data
- **Analytics** — category sales bars + key metrics
- **Settings** — store info & shipping config

---

## 📁 File Structure

```
shopzap/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── App.jsx                    ← root router
    ├── main.jsx
    ├── index.css                  ← global styles & CSS vars
    ├── context/
    │   └── AppContext.jsx         ← ALL state: cart, auth, wishlist, orders, page nav
    ├── components/
    │   ├── Navbar.jsx             ← sticky header, profile dropdown
    │   ├── CartDrawer.jsx         ← slide-out cart
    │   ├── ProductCard.jsx        ← card with image, wishlist, add to cart
    │   └── ProductModal.jsx       ← product detail popup
    └── pages/
        ├── ShopPage.jsx           ← hero, filters, product grid
        ├── LoginPage.jsx          ← sign in / sign up
        ├── CheckoutPage.jsx       ← 3-step checkout with validation
        ├── ProfilePage.jsx        ← orders, wishlist, account, help
        ├── AdminPanel.jsx         ← full admin dashboard
        └── AboutPage.jsx
```

---

## 🔌 Connecting to Spring Boot

Replace mock data with real API calls. Create `.env`:
```
VITE_API_BASE=http://localhost:8080/api
```

Key endpoints to implement:
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | List products (supports ?category=&search=) |
| POST | /api/auth/login | Returns JWT token |
| POST | /api/auth/register | Register new user |
| GET | /api/orders | User order history |
| POST | /api/orders | Place new order |
| GET/POST | /api/wishlist | Get/toggle wishlist |
| GET/POST | /api/cart | Get/update cart |
