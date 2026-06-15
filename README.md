# Business Intelligence Analytics Dashboard

A responsive BI dashboard built with React, TypeScript, Tailwind CSS, Recharts, and Zustand.

## Features
- Sidebar Navigation, Header, KPI Cards, Charts, Reports Table
- KPIs: Revenue, Customers, Orders, Growth, Conversion Rate
- Charts: Revenue Trend, Sales Comparison, Customer Growth, Category Distribution
- Data Table: Search, Sort, Filter, Pagination
- Light/Dark theme with persistence
- API Integration with JSON Server (Loading/Error/Empty states)
- Fully responsive (Desktop, Tablet, Mobile)

## Tech Stack
- React + TypeScript
- Tailwind CSS
- Zustand (State Management)
- Recharts
- Axios + JSON Server

## Setup
\`\`\`bash
npm install
npm run server   # starts mock API on port 5000
npm run dev       # starts frontend
\`\`\`

## Folder Structure
\`\`\`
src/
├── components/
│   ├── layout/
│   ├── kpi/
│   ├── charts/
│   └── table/
├── pages/
├── store/
├── hooks/
├── services/
├── types/
└── data/
\`\`\`