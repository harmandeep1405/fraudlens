"use client";
import { useState } from "react";
import SearchBar from "../../components/SearchBar";
import TransactionTable from "../../components/TransactionTable";
import { transactions } from "../../lib/transactions";
import { evaluate, defaultRules } from "../../lib/rules";

export default function TransactionsPage() {
  // State lives here and is passed down to SearchBar and TransactionTable.
  const [query, setQuery] = useState("");
  const [onlyFlagged, setOnlyFlagged] = useState(false);

  const q = query.trim().toLowerCase();
  const rows = evaluate(transactions, defaultRules).filter((t) => {
    if (onlyFlagged && t.flags.length === 0) return false;
    return !q || [t.merchant, t.city, t.account].some((s) => s.toLowerCase().includes(q));
  });

  return (
    <>
      <h1>Transactions</h1>
      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <label className="check">
          <input type="checkbox" checked={onlyFlagged} onChange={(e) => setOnlyFlagged(e.target.checked)} />
          Show flagged only
        </label>
      </div>
      <p className="count">{rows.length} of {transactions.length} transactions</p>
      <TransactionTable rows={rows} />
    </>
  );
}
