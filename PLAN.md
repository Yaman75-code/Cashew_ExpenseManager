# Cashew_ExpenseManager Development Plan

## Application Name

Cashew_ExpenseManager

## Problem Statement

People often record spending inconsistently because finance tools are slow, intimidating, or overloaded with features. Cashew_ExpenseManager will make capturing an expense take seconds and turn those entries into clear monthly insights.

The first release is intentionally small: expense entry, a simple monthly dashboard, transaction history, basic budgeting, and reliable browser persistence without requiring an account.

## Target Users

- Students and young professionals managing personal spending.
- Freelancers and households that need lightweight monthly spending awareness.
- Privacy-conscious users who prefer local, offline-capable data storage.

## Main Features

- Add, edit, and delete expenses.
- Expense amount, date, category, and optional note.
- Dashboard showing the current month's total, remaining budget, category summaries, and recent expenses.
- One monthly spending limit with a clear progress indicator.
- Transaction search and basic month/category filtering.
- A small set of built-in categories stored in the application data. Category management is deferred.
- Responsive mobile-first layout with light/dark themes.
- Keyboard-accessible controls, inline validation, empty states, and error feedback.
- Local browser persistence using `localStorage`.

## Pages and Screens

1. **Dashboard**: Current-month total, remaining budget, category summaries, recent expenses, and a quick-add action.
2. **Add/Edit Expense**: Focused form with amount, date, category, note, validation, and sensible defaults.
3. **Transactions**: Expense list with search, month/category filters, edit actions, and delete confirmation.
4. **Settings**: Currency, monthly spending limit, theme, and clear-data controls.
5. **First-run empty state**: Choose currency, optionally set a spending limit, and add the first expense.

The MVP will use one primary app shell and a small number of screens. Separate reports, recurring expenses, custom categories, payment methods, and advanced settings are future scope.

## Technology Stack

- React with TypeScript and Vite.
- React Router only if route separation is needed; otherwise use navigation within the app shell.
- CSS modules or a small global stylesheet with CSS variables for responsive styling and theme tokens.
- Lucide React for interface icons.
- CSS-based progress indicators and lightweight summaries instead of a charting library in the MVP.
- `localStorage` wrapped behind a repository module so IndexedDB or cloud sync can be added later.
- Native form state with focused validation.
- Vitest and Testing Library for logic and component coverage.
- npm, ESLint, Prettier, and a TypeScript `typecheck` script.

## Project Folder Structure

- `src/app/` - App shell, providers, navigation, and global styles.
- `src/components/ui/` - Reusable buttons, inputs, dialogs, and feedback states.
- `src/components/finance/` - Expense rows, budget meter, category summaries, and quick-add controls.
- `src/features/expenses/` - Expense types, validation, repository hooks, and add/edit/history views.
- `src/features/budgets/` - Monthly limit calculations and budget components.
- `src/features/settings/` - Preferences and clear-data controls.
- `src/lib/` - Currency/date utilities, storage helpers, and formatting.
- `src/types/` - Shared domain types.
- `src/test/` - Test setup, fixtures, factories, and helpers.
- `public/` - Favicon and static assets.
- Root configuration files - Vite, TypeScript, and deployment configuration. ESLint and Prettier can be added when the app grows beyond the MVP.

## Data That Needs to Be Stored

### Expenses

- `id`
- `amountMinorUnits` as a non-negative integer
- `date` using an explicit local calendar date format such as `YYYY-MM-DD`
- `categoryId`
- Optional `note` with a defined maximum length
- `createdAt`
- `updatedAt`

### Categories

- `id`
- `name`
- `icon`
- `color`
- `isBuiltIn`

The MVP will seed a small built-in category set and persist it with the rest of the application state so the data model can evolve later.

### Preferences

- `currency`
- `monthlySpendingLimitMinorUnits`, nullable when no limit is set
- `theme`
- `firstRunCompleted`
- Storage schema version

Dashboard totals and category summaries will be calculated from expense records rather than stored as authoritative data.

## Key Product Rules

- The budget applies to the selected calendar month; the MVP defaults to the current local month.
- A month is selected using the user's local calendar date, avoiding UTC month-boundary surprises.
- Budget progress displays spent, remaining, and overspent states. Spending can exceed the limit, but the UI clearly marks the overage.
- Amount must be greater than zero and use the selected currency's supported precision. Notes are optional and length-limited.
- Changing currency affects new entries. Existing expense values are not silently converted; the UI should require an explicit confirmation or keep the original currency policy documented.
- Delete is permanent after confirmation. An undo action may be added if testing shows it is needed.
- `localStorage` reads/writes must handle unavailable, malformed, or outdated data without crashing the application. Schema versions must support migration or a clear reset path.
- Local persistence is not a backup. A lightweight JSON export is recommended before launch to reduce accidental data-loss risk; full CSV import/export remains deferred.

## Development Steps

1. Scaffold the Vite React TypeScript project and configure npm scripts, including lint, format, test, build, and typecheck.
2. Define the small domain model, money/date helpers, validation rules, storage schema, migration/reset handling, and seed categories.
3. Build the app shell, responsive navigation, theme tokens, and reusable UI primitives.
4. Implement the first-run empty state and add/edit expense flow with validation.
5. Add dashboard totals, category summaries, recent expenses, and monthly budget progress.
6. Implement transaction search, month/category filters, editing, deletion, and confirmation behavior.
7. Add settings for currency, spending limit, theme, clear-data behavior, and optional JSON backup export.
8. Add focused unit/component tests, then perform responsive, accessibility, and production-build checks.
9. Document local setup and deploy the finished MVP. Defer advanced features until real usage shows they are needed.

## MVP Acceptance Criteria

- A new user can begin from the empty state and add an expense in under 20 seconds.
- Adding, editing, or deleting an expense updates dashboard totals and category summaries immediately.
- Expenses remain available after a page refresh and after reopening the browser.
- The application handles no budget, under-budget, and over-budget states clearly.
- Currency formatting, positive amount validation, note limits, local dates, and month boundaries behave consistently.
- The app works at mobile and desktop widths without overlapping or clipped controls.
- Core flows work with keyboard navigation and visible focus states, and color is not the only indicator of budget status.
- Malformed or unavailable local storage produces a recoverable error state rather than a blank or crashed app.
- The production build passes lint, typecheck, focused tests, and a manual smoke test in a clean browser profile.

## Deployment Approach

- Build the static SPA with `npm run build` and deploy the `dist/` output to Vercel. The current production URL is `https://cashew-expensemanager.vercel.app`.
- Configure SPA fallback rewrites if route-based navigation is used.
- Run lint, typecheck, and focused tests in CI before deployment.
- Use a preview deployment for the MVP and promote the tested build to production.
- Keep the first release backend-free; `localStorage` data remains on the user's device.
- Support current versions of Chrome, Edge, Firefox, and Safari. Offline support means local persistence and continued use after the app shell has loaded; a service worker is optional and deferred.

## Future Scope

Reports, recurring expenses, CSV import/export, custom categories, payment methods, authentication, cloud synchronization, bank integrations, receipt scanning, and investment tracking are excluded from the initial release.

## Implementation Status

- Implemented the Vite React TypeScript app shell and responsive visual system.
- Implemented Overview, Transactions, and Settings navigation.
- Implemented validated add/edit expense modal with success and error feedback.
- Implemented localStorage persistence, monthly budget calculations, category summaries, search, filtering, editing, deletion, and clear-data confirmation.
- Implemented light/dark theme switching and responsive mobile layouts.
- Editor diagnostics report no errors in the application source. The production build passes with Node.js 16.15.1 and npm 8.11.0 after pinning Vite 4.5.5, React 18.3.1, TypeScript 5.6.3, and the compatible React type packages.
