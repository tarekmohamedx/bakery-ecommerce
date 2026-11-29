# Bakery E-Commerce

A full-stack e-commerce and inventory system for a bakery. Customers browse products, manage a cart and place orders. Sellers, cashiers and admins manage products, branches, stock, suppliers and orders.

Built as a team project: Angular frontend, Node.js/Express + MongoDB backend.

```
.
├── backend/    Node.js, Express, MongoDB (Mongoose)
└── frontend/   Angular 19 single-page app
```

## Features

- Registration, login, JWT authentication and role-based authorization (customer, seller, cashier, admin)
- Product catalog with categories, search, sorting, product details and comments/reviews
- Shopping cart (guest cart merges on login) and checkout
- Online orders and offline (in-branch cashier) orders
- Inventory per branch, restock requests and suppliers
- Seller dashboard with sales statistics and charts
- Admin area for user and permission management
- Product image upload through ImageKit
- Order emails through Gmail (Nodemailer)

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | Angular 19, Angular Material, PrimeNG, Bootstrap 5, Chart.js, ECharts, ngx-charts, DataTables |
| Backend | Node.js, Express 4, Mongoose 8, JWT, bcrypt, express-validator, express-session, multer / express-fileupload, Nodemailer, ImageKit |
| Database | MongoDB |

## Getting started

Requirements: Node.js 18+, npm, and a MongoDB instance (local or Atlas).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env     # then fill in your own values
npm start                # http://localhost:8000
```

Use `npm run dev` for auto-reload (nodemon). The backend allows CORS from `http://localhost:4200`.

### 2. Frontend

```bash
cd frontend
npm install
npm start                # http://localhost:4200
```

The frontend calls the API at `http://localhost:8000`.

## Environment variables (backend)

See [`backend/.env.example`](backend/.env.example): `MONGO_URL`, `JWT_SECRET`, `JWT_SECRET_KEY`, `JWT_EXPIRY`, `SESSION_SECRET`, the four `IMAGEKIT_*` values, and `EMAIL_USER` / `EMAIL_PASS`.

## API overview

Main route groups: `/api/users`, `/api/admin`, `/api/seller`, `/api/cart`, `/api/inventory`, `/api/comments`, plus auth, product, category, branch, supplier and order controllers under `backend/controllers`.

## Repository history

This repo merges two original repositories with their full commit history kept:

- Backend: [tarekmohamedx/backend-inventory-bakery](https://github.com/tarekmohamedx/backend-inventory-bakery)
- Frontend: [marinawafik14/frontend-bakry](https://github.com/marinawafik14/frontend-bakry)

Committed `node_modules` and old `.env` files were removed from history, and credentials that had been committed were redacted. The original repositories are unchanged.

## Team

Backend and frontend were written by the project team, including Tarek Mohamed, Marina Wafik, Eman Sameh, Omar Reda and Hamdy Salah. See the commit history for individual contributions.
