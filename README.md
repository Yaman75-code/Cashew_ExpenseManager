# Cashew_ExpenseManager

## Project Description

Cashew_ExpenseManager is a small, responsive expense-tracking web application. It helps users record everyday spending, understand where their money goes, and compare their monthly expenses with a personal budget.

The application is designed as a local-first MVP. Expenses and preferences are saved in the browser, so users can use the application without creating an account or connecting a bank account.

## Features

- Add, edit, and delete expenses
- Record an amount, date, category, and optional note
- View total spending for the month
- Set and monitor a monthly spending limit
- See category spending summaries and progress bars
- Search expenses and filter them by category
- View recent activity from the dashboard
- Change currency and light/dark appearance settings
- Receive validation errors and success messages
- Persist data with browser `localStorage`
- Use the interface on desktop and mobile screens

## Technology Used

- React 18
- TypeScript
- Vite 4
- React DOM
- Lucide React for icons
- CSS with responsive media queries and theme variables
- Browser `localStorage` for client-side persistence
- npm for dependency management

## How to Install

### Requirements

- Node.js 16 or newer
- npm

Clone the repository and enter the project directory:

```bash
git clone https://github.com/Yaman75-code/Cashew_ExpenseManager.git
cd Cashew_ExpenseManager
```

Install the project dependencies:

```bash
npm install
```

## How to Run Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal. The usual URL is:

http://127.0.0.1:5173/

The port may be different if another application is already using port 5173. Use the URL shown by Vite.

## Available Commands

```bash
npm run dev       # Start the development server
npm run typecheck # Check TypeScript types
npm run build     # Create a production build
npm run preview   # Preview the production build locally
```

## GitHub Repository

https://github.com/Yaman75-code/Cashew_ExpenseManager

## Live Application URL

A public production deployment is available at:

https://cashew-expensemanager.vercel.app

For local development, use:

http://127.0.0.1:5173/

## Project Structure

- `src/main.tsx` - React application, screens, forms, validation, business logic, and persistence
- `src/styles.css` - Responsive visual design, layout, and light/dark themes
- `index.html` - HTML entry point
- `package.json` - Project metadata, dependencies, and npm scripts
- `PLAN.md` - Product requirements and development plan

## Data Storage and Privacy

Expenses and preferences are stored in the browser's `localStorage`. The MVP does not use a backend or transmit financial data. Clearing browser site data removes the saved entries for this application.
