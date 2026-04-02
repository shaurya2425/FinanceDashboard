# Personal Finance Dashboard - Internship Assignment

This project is my personal submission for the **Finance Dashboard UI** developer evaluation. My focus was on creating a modern, high-performance financial management interface that demonstrates clean code, interactive data visualization, and professional-grade state management.

## ✨ Project Approach

### 🏗️ 1. Architecture & State Management
I chose **React 19** with **Zustand** for state management. Zustand's hook-based API provides a lightweight, scalable solution without the boilerplate of Redux. To ensure a seamless user experience, I integrated **Zustand Persistence**, allowing your transaction data, custom categories, and app settings to remain stored in the browser's `localStorage` across refreshes.

### 🎨 2. Design Philosophy: Futuristic Minimalism
Inspired by modern "Bento-style" layouts, I used **Tailwind CSS v4** to build a fluid, dark-mode compatible design system. 
- **Typography**: I used **Plus Jakarta Sans** with custom horizontal kerning for a precise, "engineered" look.
- **Micro-Animations**: **Framer Motion** was integrated for smooth component entries and button interactions, adding a layer of tactile feedback.

### 🛡️ 3. Simulated Role-Based Access Control (RBAC)
As required, the app simulates two distinct user profiles via a toggle in the top-right header:
- **Admin**: Full read/write access to add, update, and remove transaction records.
- **Viewer**: This mode simulates a restricted collaborator—perfect for demonstrating how UI elements (like "Edit" icons or "Add" buttons) can be gated purely through state logic.

---

## 🚀 Key Features

*   **Real-time Dashboard Metrics**: KPI cards for Total Balance, Income, and Expenses that reflect every manual change instantly.
*   **Adaptive Charts**: 
    *   **Balance Trend**: Tracks your portfolio growth over time.
    *   **Spending Breakdown**: Shows categorical distribution for the current month.
*   **Smart Financial Insights**: Logic-based observations that highlight your highest spending areas and savings margins.
*   **Full Transaction Management**: Searchable, filterable table with full CRUD (Create, Read, Update, Delete) support for Admin roles.
*   **Dynamic Category Engine**: A settings page where you can create your own categories with an integrated **Emoji Picker**.
*   **Pro-Grade Data Export**: Exports a styled, color-coded Excel (.xls) report with automated summary footers.

---

## 🛠️ Technology Stack
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS v4, Lucide Icons
- **State**: Zustand (with Persist Middleware)
- **Visuals**: Recharts (Analytics), Framer Motion (Transitions)
- **Time/Data**: Date-fns for chronological logic

---

## 📦 Local Setup Instructions

1. **Clone the Repository**:
```bash
git clone https://github.com/shaurya2425/FinanceDashboard.git
cd FinanceDashboard/frontend
```

2. **Install Project Dependencies**:
```bash
npm install
```

3. **Start the Development Server**:
```bash
npm run dev
```
*(The project will be live at `http://localhost:5173`)*

---

**Developed with ❤️ by:** Shaurya  
**Date:** April 2026
