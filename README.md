# FinanceDashboard

A modern, minimalist finance dashboard built with **React + Vite** — designed with finance color theory, clean architecture, and premium UI/UX.

## Tech Stack

- **Framework:** React 18
- **Bundler:** Vite
- **State Management:** Zustand
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Styling:** CSS Modules + CSS Custom Properties

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Project Structure

```
FinanceDashboard/
└── frontend/          # React + Vite application
    ├── src/
    │   ├── components/    # Shared UI primitives
    │   ├── features/      # Feature-based modules
    │   ├── layouts/       # Page layout shells
    │   ├── store/         # Zustand state stores
    │   ├── data/          # Mock data
    │   ├── utils/         # Helper functions
    │   ├── hooks/         # Custom React hooks
    │   └── styles/        # Global styles & design tokens
    └── public/
```

## Features

- **Dashboard Overview** — Summary cards, balance trend chart, spending breakdown
- **Transactions** — Searchable, filterable, sortable transaction list
- **Role-Based UI** — Viewer / Admin role switching with conditional UI
- **Insights** — Smart financial observations and monthly comparisons
- **Dark / Light Mode** — Theme toggle with finance-inspired color palettes
- **Data Export** — CSV / JSON export of filtered data
- **Responsive** — Desktop, tablet, and mobile layouts

## License

MIT
