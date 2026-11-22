# 🍕 PizzaHub
### Crafted with Passion. Delivered with Love.

PizzaHub is a full-stack pizza ordering and restaurant management platform built to connect customers, vendors, and administrators through a single application.

Customers can explore available pizzas and place orders, vendors can manage their restaurant menus and customer orders, and administrators can manage users, vendors, menu items, and platform activities.

🌐 **Live Website:** https://pizzahub-ssas.vercel.app

---

## ✨ Key Features

### 👤 Customer
- Browse available pizzas from different vendors.
- Search pizzas and filter by category and price range.
- Sort menu items and navigate through paginated results.
- View detailed pizza information.
- Place pizza orders with quantity and delivery information.
- Select a delivery date.
- View personal order history and order details.
- Cancel pending orders.
- Manage personal profile information.

### 🏪 Vendor
- Register as a vendor.
- Access a dedicated vendor dashboard.
- Create, update, and delete menu items.
- Manage menu item availability.
- View customer orders.
- Accept or reject pending orders.
- Manage restaurant profile information.
- View subscription information and available plans.

### 🛡️ Admin
- Access a dedicated admin dashboard.
- View platform menu statistics.
- Manage registered users.
- Block and unblock users.
- View and manage vendors.
- Review and approve or reject menu items.
- Activate or deactivate menu items.
- Delete menu items with order-reference protection.
- View available transaction records.

### 🔐 Authentication & Security
- Email and password authentication.
- Google authentication integration.
- Role-based access for Customer, Vendor, and Admin.
- Protected dashboard routes.
- Server-side authorization middleware.
- Blocked-user access restrictions.
- Secure session-based authentication.
- Server-side ownership and business-rule validation.

---

## 🛠️ Technology Stack

### Frontend
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Better Auth Client
- Lucide React
- Sonner (Toast Notifications)

### Additional UI Dependencies
- Radix UI React Slot
- Class Variance Authority (CVA)
- clsx
- tailwind-merge
- Framer Motion
- Recharts

*Note: Some additional UI dependencies were added during development. Their actual usage may vary by component.*

### Backend
- Node.js
- Express.js 5
- JavaScript
- MongoDB
- MongoDB Node.js Driver
- Better Auth

### Development Tools
- npm
- Git
- GitHub
- Vercel

---

## 📁 Project Structure

The project is organized into two separate applications.

```text
PizzaHub/
│
├── pizzahub-client/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   │   ├── admin/
│   │   │   │   ├── customer/
│   │   │   │   └── vendor/
│   │   │   ├── menu/
│   │   │   └── profile/
│   │   ├── components/
│   │   └── lib/
│   ├── package.json
│   └── next.config.ts
│
└── pizzahub-server/
    ├── src/
    │   ├── auth/
    │   ├── config/
    │   ├── middleware/
    │   ├── routes/
    │   ├── utils/
    │   ├── app.js
    │   └── server.js
    └── package.json
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- MongoDB database
- Git

### 1. Clone the repositories

Clone the frontend:

```bash
git clone https://github.com/SSAShawon/pizzahub-client.git
```

Clone the backend:

```bash
git clone https://github.com/SSAShawon/pizzahub-server.git
```

### 2. Install frontend dependencies

```bash
cd pizzahub-client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd pizzahub-server
npm install
```

### 4. Configure environment variables

Create the required environment files in the respective project directories.

Use the environment variable names documented below. Obtain all secret values from your own MongoDB and authentication configuration.

### 5. Run the backend

From the server directory, use the development script defined in `package.json`.

```bash
npm run dev
```

The backend development server is configured to use port `5000` in the local setup.

### 6. Run the frontend

From the client directory:

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

---

## 🔑 Environment Variables

The following environment variable names are identified from the project configuration and development setup.

### Client Environment Variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL used by client-side API requests where configured. |

### Server Environment Variables

| Variable | Purpose |
|---|---|
| `CLIENT_URL` | Allowed frontend origin for credentialed CORS requests. |
| `BETTER_AUTH_URL` | Base URL used by Better Auth configuration. |

### Important Notes
- Configure the actual values according to your local and production environments.
- Do not expose secret keys or database credentials.
- Never commit `.env` files to GitHub.
- Google OAuth credentials and other authentication/database variables must also be configured if required by the server configuration.
- Verify the complete environment variable list against the current source code before deployment.

---

## 🌍 Live Deployment

The frontend is deployed on Vercel.

**Live Website:**  
https://pizzahub-ssas.vercel.app

The backend is deployed separately.

**Backend Deployment:**  
https://pizzahub-server-ten.vercel.app

---

## 📦 GitHub Repositories

| Application | Repository |
|---|---|
| Frontend | [PizzaHub Client](https://github.com/SSAShawon/pizzahub-client) |
| Backend | [PizzaHub Server](https://github.com/SSAShawon/pizzahub-server) |

---

## 👥 User Roles

PizzaHub supports three main user roles:

| Role | Description |
|---|---|
| Customer | Browses pizzas and places and manages orders. |
| Vendor | Manages restaurant information, menu items, and orders. |
| Admin | Manages users, vendors, menu items, and platform activities. |

---

## 💳 Subscription Information

PizzaHub includes a vendor subscription interface with Free and Premium plan concepts.

The Free plan has a limit of three active menu items. Premium is designed to support unlimited active menu items.

**Payment integration status:** Stripe checkout and webhook functionality are not yet implemented. The Premium upgrade interface is currently a placeholder.

---

## 🔒 Security Considerations

- Protected backend routes use authentication and role-based authorization.
- User permissions are validated on the server.
- Blocked users are restricted from protected operations.
- Order ownership is checked before cancellation.
- Vendors can manage their own menu items and orders.
- Public registration cannot directly assign the Admin role.

---

## 📝 Development Notes

- Frontend and backend are maintained in separate repositories.
- The application uses MongoDB for data storage.
- Better Auth manages session-based authentication.
- The backend validates important order and menu business rules.
- Customer orders use server-calculated pricing.
- The application uses Bangladeshi Taka (BDT) for order pricing.

---

## 👨‍💻 Developer

**Sarder Shamsul Arefin Shawon**

BSc in Computer Science & Engineering  
North Western University, Khulna, Bangladesh

- GitHub: [SSAShawon](https://github.com/SSAShawon)

---

<p align="center">
  <strong>PizzaHub — Crafted with Passion. Delivered with Love.</strong>
</p>