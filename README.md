<p align="center">
  <img src="https://img.icons8.com/fluency/96/chef-hat.png" alt="RestoSupply Logo" width="80" height="80">
</p>

<h1 align="center">RestoSupply</h1>

<p align="center">
  <strong>Modern Restaurant Supply Management System</strong>
</p>

<p align="center">
  A comprehensive solution for managing restaurant inventory, menu items, recipes, and sales with an intuitive POS system.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma">
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-screenshots">Screenshots</a>
</p>

---

## ✨ Features

### 🏪 Dashboard
- **Real-time Overview** — Monitor total ingredients, low stock alerts, menu items, and recipes at a glance
- **Time-based Greeting** — Personalized welcome message based on time of day
- **Quick Actions** — One-click access to cashier, inventory, and menu management
- **Smart Alerts** — Visual warnings when ingredients are running low

### 💳 Point of Sale (Cashier)
- **Intuitive Interface** — Grid-based menu selection with search and category filters
- **Smart Cart System** — Add, remove, and adjust quantities with real-time total calculation
- **Stock-Aware Ordering** — Automatic order limits based on available ingredient stock
- **Tax Calculation** — Built-in 10% tax calculation with subtotal breakdown
- **IDR Currency** — Localized Indonesian Rupiah formatting

### 📦 Inventory Management
- **Ingredient Tracking** — Monitor stock levels, units, and cost per unit
- **Low Stock Warnings** — Visual indicators for items below minimum threshold
- **CRUD Operations** — Full create, read, update, delete functionality
- **Recipe Integration** — Automatic stock deduction when sales are processed

### 🍽️ Menu Management
- **Menu Items** — Create and manage dishes with pricing and categories
- **Recipe Builder** — Link ingredients to menu items with quantity specifications
- **Category Organization** — Filter and organize menu by categories

### 📊 Sales Reports
- **Folder-Style UI** — Beautiful date-based folder design for report navigation
- **Daily Summaries** — Transaction count, total revenue, tax collected, items sold
- **Transaction Details** — Itemized breakdown of each sale with timestamps
- **Historical Data** — Browse past sales organized by date

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 |
| **UI Components** | shadcn/ui + Radix UI |
| **Database** | SQLite (via Prisma) |
| **ORM** | Prisma 5 |
| **Icons** | Lucide React |
| **Notifications** | Sonner |
| **Animations** | tw-animate-css |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rifhrzi/fnb-stock-tracker.git
   cd fnb-stock-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file
   echo 'DATABASE_URL="file:./dev.db"' > .env
   ```

4. **Initialize the database**
   ```bash
   npx prisma migrate dev
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   ```
   http://localhost:3000
   ```

---

## 📁 Project Structure

```
RestoSupply/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── migrations/        # Database migrations
├── src/
│   ├── actions/           # Server actions
│   │   ├── dashboard.ts   # Dashboard stats
│   │   ├── inventory.ts   # Inventory CRUD
│   │   ├── menu.ts        # Menu management
│   │   ├── recipe.ts      # Recipe management
│   │   └── sales.ts       # Sales & checkout
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── inventory/ # Inventory page
│   │   │   ├── menu/      # Menu management
│   │   │   ├── recipes/   # Recipe management
│   │   │   ├── reports/   # Sales reports
│   │   │   │   └── [date]/ # Report detail
│   │   │   └── sales/     # POS/Cashier
│   │   ├── globals.css    # Global styles
│   │   └── layout.tsx     # Root layout
│   ├── components/
│   │   ├── dashboard/     # Sidebar, MobileNav
│   │   ├── inventory/     # Inventory components
│   │   ├── menu/          # Menu components
│   │   ├── reports/       # Report folders
│   │   ├── sales/         # Cashier, SalesGrid
│   │   └── ui/            # shadcn/ui components
│   └── lib/
│       ├── prisma.ts      # Prisma client
│       └── utils.ts       # Utilities (formatIDR, cn)
└── package.json
```

---

## 📸 Screenshots

<details>
<summary><strong>📊 Dashboard</strong></summary>
<br>
<p>Modern dashboard with real-time stats, quick actions, and low stock alerts.</p>
<!-- Add your screenshot here -->
<!-- <img src="screenshots/dashboard.png" alt="Dashboard" width="100%"> -->
</details>

<details>
<summary><strong>💳 Cashier / POS</strong></summary>
<br>
<p>Intuitive point of sale with stock-aware ordering and cart management.</p>
<!-- Add your screenshot here -->
<!-- <img src="screenshots/cashier.png" alt="Cashier" width="100%"> -->
</details>

<details>
<summary><strong>📁 Sales Reports</strong></summary>
<br>
<p>Beautiful folder-style UI for browsing daily sales reports.</p>
<!-- Add your screenshot here -->
<!-- <img src="screenshots/reports.png" alt="Reports" width="100%"> -->
</details>

---

## 🗄️ Database Schema

```prisma
model Ingredient {
  id           Int      @id @default(autoincrement())
  name         String
  unit         String
  currentStock Float    @default(0)
  minStock     Float    @default(0)
  costPerUnit  Float?
  recipes      Recipe[]
}

model MenuItem {
  id        Int        @id @default(autoincrement())
  name      String
  price     Float
  category  String?
  recipes   Recipe[]
  saleItems SaleItem[]
}

model Recipe {
  menuItemId   Int
  ingredientId Int
  quantity     Float
}

model Sale {
  id        Int        @id @default(autoincrement())
  total     Float
  tax       Float
  subtotal  Float
  items     SaleItem[]
  createdAt DateTime   @default(now())
}

model SaleItem {
  id         Int    @id @default(autoincrement())
  saleId     Int
  menuItemId Int
  name       String
  price      Float
  quantity   Int
  subtotal   Float
}
```

---

## 🎨 Design Features

- **Modern Aesthetic** — Clean, professional UI with warm amber/orange accent colors
- **Responsive Design** — Fully responsive from mobile to desktop
- **Dark Mode Ready** — CSS variables configured for dark mode support
- **Smooth Animations** — Hover effects, transitions, and micro-interactions
- **Glass Morphism** — Subtle backdrop blur effects for depth
- **Gradient Accents** — Beautiful gradient backgrounds and buttons

---

## 👨‍💻 Author

**Rifqi Fahrezi** — [@rifhrzi](https://github.com/rifhrzi)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

Copyright (c) 2025 Rifqi Fahrezi

---

<p align="center">
  <strong>Built with ❤️ for the restaurant industry</strong>
</p>

<p align="center">
  <sub>If you found this project helpful, please consider giving it a ⭐</sub>
</p>
