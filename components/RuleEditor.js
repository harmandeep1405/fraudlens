// Receives the current rules and an onChange callback from the page (state is lifted).
export default function RuleEditor({ rules, onChange }) {
  const setNumber = (key, min, max) => (e) => {
    const n = Number(e.target.value);
    if (Number.isNaN(n)) return;
    onChange({ ...rules, [key]: Math.min(max, Math.max(min, n)) });
  };
  return (
    <form className="card rule-form" onSubmit={(e) => e.preventDefault()}>
      <label className="field">
        Flag amounts above ($)
        <input type="number" min="50" max="10000" value={rules.maxAmount} onChange={setNumber("maxAmount", 50, 10000)} />
      </label>
      <label className="field">
        Flag more than this many transactions per account per day
        <input type="number" min="1" max="20" value={rules.maxPerDay} onChange={setNumber("maxPerDay", 1, 20)} />
      </label>
      <label className="check">
        <input type="checkbox" checked={rules.flagForeign} onChange={(e) => onChange({ ...rules, flagForeign: e.target.checked })} />
        Flag transactions outside Canada
      </label>
      <label className="check">
        <input type="checkbox" checked={rules.flagNight} onChange={(e) => onChange({ ...rules, flagNight: e.target.checked })} />
        Flag transactions between midnight and 3 a.m.
      </label>
    </form>
  );
}
