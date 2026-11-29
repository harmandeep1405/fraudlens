# FraudLens (CPAN 144 Group Project, Phase 1)

FraudLens is a transaction anomaly and review dashboard. It loads a synthetic transaction dataset and flags suspicious activity with simple, adjustable rules (high amount, high velocity, foreign location, night-time).
All data is synthetic. This is a rule-based demo, not a real fraud system.

## Run it
```
npm install
npm run dev
```
Open http://localhost:3000

## Structure
```
app/            pages and layout (App Router)
  layout.js     shared layout: Navbar + page + Footer
  page.js       Dashboard (/)
  transactions/ Transactions page (/transactions)
  rules/        Rules page (/rules)
components/     Navbar, Footer, StatCard, SearchBar, TransactionTable, RuleEditor
lib/            transactions.js (synthetic data), rules.js (rule engine)
public/         static assets
```

## Phase 1 requirements
- **Routing:** three pages with unique content (Dashboard, Transactions, Rules) and navigation in the Navbar.
- **Components:** Navbar, Footer, StatCard, SearchBar, TransactionTable, RuleEditor.
- **State and props:** the Transactions page owns the search text and filter and passes them down to SearchBar and TransactionTable. The Rules page owns the rule settings and passes them to RuleEditor, so the flagged count and table update together.
- **Interactive component per page:** Dashboard sort toggle, Transactions search and filter, Rules threshold editor.
- **Styling:** one stylesheet (app/globals.css) with a shared palette and a responsive layout for desktop and mobile.

## Team
- Harmandeep : frontend, styling and UI/UX
- Harkaran   : state, rule logic and data

## Screenshots
Add screenshots to a `screenshots/` folder: homepage, Transactions page, Rules page, and one interactive component.
