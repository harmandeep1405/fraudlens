"use client";
import { useState } from "react";
import StatCard from "../components/StatCard";
import TransactionTable from "../components/TransactionTable";
import { transactions } from "../lib/transactions";
import { evaluate, defaultRules } from "../lib/rules";

export default function Dashboard() {
  const [sortBy, setSortBy] = useState("amount"); // interactive element: sort toggle
  const all = evaluate(transactions, defaultRules);
  const flagged = all.filter((t) => t.flags.length > 0);
  const flaggedTotal = flagged.reduce((sum, t) => sum + t.amount, 0);

  const top = [...flagged]
    .sort((a, b) => (sortBy === "amount" ? b.amount - a.amount : b.date.localeCompare(a.date)))
    .slice(0, 8);

  return (
    <>
      <h1>Dashboard</h1>
      <p className="lead">A quick view of what the default rules flag in the sample data.</p>
      <div className="stats">
        <StatCard label="Transactions" value={all.length} />
        <StatCard label="Flagged" value={flagged.length} />
        <StatCard label="Flag rate" value={((flagged.length / all.length) * 100).toFixed(0) + "%"} />
        <StatCard label="Flagged amount" value={"$" + flaggedTotal.toFixed(0)} />
      </div>

      <div className="toolbar">
        <h2>Top flagged transactions</h2>
        <div className="toggle" role="group" aria-label="Sort flagged transactions">
          <button className={sortBy === "amount" ? "on" : ""} onClick={() => setSortBy("amount")}>Largest first</button>
          <button className={sortBy === "date" ? "on" : ""} onClick={() => setSortBy("date")}>Newest first</button>
        </div>
      </div>
      <TransactionTable rows={top} />
    </>
  );
}
