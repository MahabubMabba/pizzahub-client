# PizzaHub — Client

A modern and responsive Pizza Ordering Platform built to provide customers with an easy pizza ordering experience. Users can explore pizzas, place orders, and manage their accounts, while vendors can manage their products and orders through a dedicated dashboard.

## Live Demo

**Client:** [PizzaHub](https://pizzahub-client-mauve.vercel.app/)

## Project Overview

PizzaHub is a full-stack pizza ordering platform featuring a modern Dark Vibes UI, role-based dashboards, authentication, product management, and order management.

The client application provides an intuitive interface for Customers, Vendors, and Administrators.

## Features

- Modern Dark Vibes UI with optional Light Mode.
- Responsive design for mobile, tablet, and desktop.
- User registration and login.
- Google Authentication.
- Browse and explore available pizzas.
- Search and filter pizza products.
- View pizza details.
- Place pizza orders.
- Manage personal orders.
- Vendor dashboard.
- Product management for Vendors.
- Premium membership interface.
- Admin dashboard.
- Product approval interface.
- Order management.
- Profile management.
- Toast notifications and loading states.

## User Roles

### Customer
- Browse available pizzas.
- View product details.
- Place orders.
- Track order status.
- Manage personal profile.

### Vendor
- Manage pizza products.
- View product approval status.
- Manage incoming orders.
- Access Premium features.

### Admin
- Manage users and vendors.
- Review product submissions.
- Approve or reject products.
- Monitor orders and payments.

## Technologies Used

- Next.js
- React
- JavaScript
- Tailwind CSS
- Better Auth
- Stripe
- Lucide React
- Axios / Fetch API

## Environment Variables

Create a `.env.local` file in the client root directory.

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:8000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51Un7unCPrWhPJKjEfgrKyYIGybo0pNhu3lhr9v0lCJsZEpCadYBOpPh5yNoSsFuEPQSQLgbjfZTcUdsTtkNuMyKL00HwbYoEFz

```

Do not expose secret keys in client-side environment variables.

## Installation

Clone the repository:

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd pizzahub-client
```

Install dependencies:

```bash
npm install
```

Configure environment variables in `.env.local`.

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Build

```bash
npm run build
```

## Backend

This frontend application communicates with a separate Express.js backend for API operations, database interactions, authentication integration, and payment verification.

## Author

**Mahabub Hasan**

GitHub: MahabubMabba
