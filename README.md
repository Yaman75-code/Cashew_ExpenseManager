# Cashew_ExpenseManager

A small, responsive expense tracker built with React, TypeScript, and Vite.

Cashew helps users quickly record expenses, understand monthly spending, and stay within a simple budget. Data is stored locally in the browser, so the MVP works without an account or backend.

## Features

- Add, edit, and delete expenses
- Monthly spending total and budget progress
- Category spending summaries
- Search and category filtering
- Currency and theme settings
- LocalStorage persistence
- Responsive desktop and mobile layout
- Validation and success/error feedback

## Run Locally

Requirements: Node.js 16 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://127.0.0.1:5173/`.

## Available Commands

```bash
npm run dev       # Start the development server
npm run typecheck # Check TypeScript types
npm run build     # Create a production build
npm run preview   # Preview the production build
```

## Project Structure

- `src/main.tsx` - React application, screens, forms, business logic, and persistence
- `src/styles.css` - Responsive visual design and themes
- `PLAN.md` - Product and development plan

## Storage

Expenses and preferences are stored in the browser's `localStorage`. Clearing browser site data removes saved entries. The MVP does not use a backend or transmit financial data.
