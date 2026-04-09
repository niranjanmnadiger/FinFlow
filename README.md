# FinFlow — Finance Dashboard UI

A clean, production-grade personal finance dashboard built with **React + TypeScript + Vite**.
Designed for the Zorvyn Frontend Developer Intern assignment.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | React 18 | Component model, hooks, ecosystem |
| Language | TypeScript | Type safety, better DX, signals production discipline |
| Build | Vite | Fast HMR, ESM-native, minimal config |
| Charts | Recharts | Composable, responsive, declarative |
| Styling | Tailwind CSS | Utility-first, no runtime overhead |
| Icons | Lucide React | Consistent, tree-shakeable SVG icons |
| Date util | date-fns | Lightweight, functional date manipulation |
| State | useReducer + Context | Simple, scalable, no extra dependencies |

---

## Project Structure

```
src/
  types/           Core TypeScript domain types (Transaction, User, Role, etc.)
  data/            Mock dataset — 52 transactions across 6 months
  utils/
    finance.ts     Pure functions: formatting, filtering, aggregation, insights
  context/
    AppContext.tsx  Global state: role, theme, transactions, filters
  hooks/
    useFinancialData.ts  Derived data hooks (memoized)
  components/
    layout/
      TopBar.tsx          Navigation, role switcher, theme toggle, mobile menu
    dashboard/
      DashboardOverview.tsx   Composes the main dashboard page
      SummaryCards.tsx        KPI cards (balance, income, expenses)
      BalanceTrendChart.tsx   6-month area chart (income vs expenses)
      SpendingBreakdownChart.tsx  Donut chart by category
      RecentTransactions.tsx  Quick activity feed
    transactions/
      TransactionsTable.tsx   Paginated table with sort/filter/edit/delete
      FilterPanel.tsx         Search, type, category, date, sort controls
      TransactionModal.tsx    Add/edit modal with validation (admin only)
    insights/
      InsightsPanel.tsx       Savings rate, daily spend, category bars, monthly comparison
    shared/
      Card.tsx         Reusable card container
      Badge.tsx        Category and type badges
      EmptyState.tsx   Zero-state placeholder
```

---

## Features

### Dashboard Overview
- Summary cards: Net Balance, Income, Expenses with month-over-month percentage change
- 6-month area chart showing income vs expense trend
- Donut chart for categorical spending breakdown with interactive hover
- Recent activity feed with quick "View All" navigation

### Transactions
- Paginated table (10 per page) with 52 mock entries
- **Search** by description, category, or merchant
- **Filter** by type (income/expense), category, and date range
- **Sort** by date, amount, category, or type in either direction
- **Export to CSV** (works for filtered set)
- **Admin only**: Add, edit, delete transactions via modal with full validation

### Insights
- Savings rate as percentage of income
- Average daily spend this month
- Month-over-month spend change with direction indicator
- Highest spending category
- Top merchant by transaction frequency
- Category progress bars with amounts and percentages
- Monthly comparison bar chart

### Role-Based UI (RBAC)
- Simulated on the frontend — no backend required
- Toggle between **Admin** and **Viewer** using the dropdown in the top bar
- **Admin**: Full CRUD on transactions, can add/edit/delete
- **Viewer**: Read-only — action buttons are hidden, all data visible
- Role preference persisted to `localStorage`

### Theme
- Dark mode (default) and light mode
- Toggle via the sun/moon icon in the top bar
- Theme preference persisted to `localStorage`

---

## Responsive Design

The app is fully responsive across all screen sizes — from small phones (320px) to large desktops (1920px+). Here is a breakdown of how each part of the UI adapts.

### Breakpoint Reference

| Breakpoint | Width | Targets |
|------------|-------|---------|
| `xs` (custom) | ≥ 480px | Button label text, role pill |
| `sm` | ≥ 640px | Two-column footer, table column visibility, modal centering |
| `md` | ≥ 768px | Additional table columns (Type), role access pill |
| `lg` | ≥ 1024px | Filter sidebar becomes persistent, transaction layout becomes side-by-side |
| `xl` | ≥ 1280px | Dashboard chart row switches to 2-column layout |

### TopBar
- **Mobile (< sm):** Brand name shown, nav tabs collapse into a hamburger menu. Tapping it opens a full-width dropdown with all three tab links and an inline role switcher.
- **Desktop (≥ sm):** Horizontal tab navigation and role controls rendered inline as before.

### Dashboard Overview
- **Mobile/Tablet:** All sections stack vertically — KPI cards (3-col grid), then area chart full-width, then donut chart full-width.
- **Desktop (≥ xl):** Area chart and donut chart sit side-by-side in a `[1fr_320px]` grid.

### Summary Cards
- Always a 3-column grid (`grid-cols-3`), scaling font size down slightly on small screens.

### Charts (BalanceTrendChart & InsightsPanel bar chart)
- Use `ResponsiveContainer` with a CSS-defined height (`h-48 sm:h-56`) rather than a fixed pixel height — this ensures charts resize correctly instead of overflowing their containers.
- YAxis label widths are set explicitly (`width={60}`) to prevent clipping on small screens.

### SpendingBreakdownChart
- Donut and legend always stack vertically. Legend items use `truncate` and `min-w-0` to prevent overflow at any width.

### Transactions Page
- **Mobile (< lg):** Filter panel is hidden by default. A **Filters** toggle button in the header shows/hides it inline. Action buttons show icons only on small screens; labels appear at `xs`+.
- **Desktop (≥ lg):** Full filter sidebar is always visible in a side-by-side grid with the table.
- Table columns: Date and Description always visible. Category hidden below `sm`. Type hidden below `md`. Category badge shown inline under the description row on mobile.
- Admin action buttons (edit/delete): Always visible on mobile (tap-friendly); hover-reveal only on desktop.
- Pagination: Uses an ellipsis pattern for large page counts to prevent overflow on narrow screens.

### Transaction Modal
- **Mobile:** Slides up from the bottom as a bottom sheet (`items-end`, `rounded-t-2xl`). Scrollable with `max-h-[92dvh] overflow-y-auto` to handle tall content on short phones.
- **Desktop (≥ sm):** Centered dialog with `rounded-2xl` as before.

### Insights Page
- KPI cards: 2-column grid on mobile (`grid-cols-2`), 4-column on xl+.
- Chart row: Single column on mobile, 2-column on lg+.
- `InsightCard` value text scales from `text-lg` on mobile to `text-xl` on sm+.

### Footer
- Stacks to a column on mobile, horizontal on `sm`+.

---

## Design Decisions

**TypeScript over JavaScript**
Strict types prevent entire classes of bugs (typos in category strings, wrong amount types). The `types/index.ts` file acts as a single source of truth for the entire data model.

**useReducer + Context over Redux/Zustand**
The state shape is simple and well-bounded. Adding a full state management library would be over-engineering for this scale. The reducer pattern still gives clean, predictable state transitions.

**Pure utility functions in `utils/finance.ts`**
All financial computation (filtering, aggregation, chart building) lives in pure functions outside React. This makes them trivially testable and reusable independent of UI state.

**Memoized derived data via custom hooks**
`useFinancialSummary`, `useMonthlyData`, `useCategoryBreakdown`, `useInsights`, and `useFilteredTransactions` all use `useMemo` to avoid recomputation on unrelated renders.

**Component co-location**
Components are organized by feature (dashboard, transactions, insights) rather than by type. This scales better as features grow.

**Recharts ResponsiveContainer pattern**
Charts are wrapped in a `div` with a Tailwind height class (`h-48 sm:h-56`) and `ResponsiveContainer` uses `height="100%"`. This is more reliable than a fixed pixel height, which can cause charts to overflow or collapse on small viewports.

**Mobile-first filter UX**
Rather than always rendering the filter sidebar (which would consume the full width on mobile before the table), the filter panel is toggled via a button on small screens. This keeps the table as the primary content on mobile.

**Bottom sheet modal on mobile**
On small screens the transaction modal slides up from the bottom instead of appearing as a centered overlay. This follows native mobile UX conventions and avoids the modal being cut off or awkwardly positioned on short viewports.

---

## Optional Enhancements Implemented

- Dark/light theme toggle with localStorage persistence
- CSV export for filtered transaction set
- Advanced filtering (search + category + type + date range + sort)
- Role preference persisted across sessions
- **Full responsive layout across all screen sizes (320px — 1920px+)**
- **Mobile hamburger navigation menu**
- **Collapsible filter panel on mobile**
- **Bottom sheet modal pattern on mobile**
- **Ellipsis pagination for large page counts**

---

## Scripts

```bash
npm run dev        # Start development server
npm run build      # TypeScript check + production build
npm run preview    # Preview production build locally
npm run type-check # Run tsc without emitting (CI-safe)
npm run lint       # ESLint check
```

---

## Notes

- All data is static mock data — no backend or API calls
- Transactions span November 2025 to April 2026 for realistic chart data
- The app is fully responsive from 320px (small phones) to 1920px+ (large monitors)
- Empty states are handled gracefully throughout

---

Built by Niranjan M Nadiger
