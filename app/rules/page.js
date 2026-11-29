"use client";
import { useState } from "react";
import RuleEditor from "../../components/RuleEditor";
import StatCard from "../../components/StatCard";
import TransactionTable from "../../components/TransactionTable";
import { transactions } from "../../lib/transactions";
import { evaluate, defaultRules } from "../../lib/rules";

export default function RulesPage() {
  const [rules, setRules] = useState(defaultRules);
  const flagged = evaluate(transactions, rules).filter((t) => t.flags.length > 0);

  return (
    <>
      <h1>Rules</h1>
      <p className="lead">Change a threshold and see how many transactions get flagged.</p>
      <RuleEditor rules={rules} onChange={setRules} />
      <div className="stats">
        <StatCard label="Flagged with these rules" value={flagged.length} />
        <StatCard label="Flag rate" value={((flagged.length / transactions.length) * 100).toFixed(0) + "%"} />
      </div>
      <TransactionTable rows={flagged} />
      <button className="reset" onClick={() => setRules(defaultRules)}>Reset to default rules</button>
    </>
  );
}
