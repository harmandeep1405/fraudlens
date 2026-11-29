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

Homepage:
<img width="1710" height="1112" alt="image" src="https://github.com/user-attachments/assets/135a4946-a32c-4cab-84e4-746500f7b95d" />

Transactions:
<img width="1710" height="1112" alt="image" src="https://github.com/user-attachments/assets/89893668-733d-4295-a321-2e82df746208" />

Rules: 
<img width="1710" height="1112" alt="image" src="https://github.com/user-attachments/assets/2bb54616-c490-4efb-b5cf-3219d1525358" />

Interactive :
<img width="1710" height="1112" alt="image" src="https://github.com/user-attachments/assets/5b8750f7-71f9-49f9-bd03-3e158231c7aa" />




