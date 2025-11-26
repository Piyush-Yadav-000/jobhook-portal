import React from "react";
export default function JobFilters({ value, onChange }: {
  value: { query: string }, onChange: (v: any) => void }) {
  return (
    <div className="mb-4 flex gap-4">
      <input
        type="text"
        className="p-2 border rounded"
        placeholder="Search by title, company..."
        value={value.query}
        onChange={e => onChange({ ...value, query: e.target.value })}
      />
    </div>
  );
}
