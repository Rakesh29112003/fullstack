import React from 'react';

function Arrow({ up }) {
  return (
    <span className={`ml-2 inline-flex items-center ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
      {up ? '▲' : '▼'}
    </span>
  );
}

export default function SensorCard({ title, value, unit, previous }) {
  const up = previous != null ? value >= previous : null;
  return (
    <div className="glass rounded-xl p-5">
      <div className="text-sm text-slate-400">{title}</div>
      <div className="mt-2 flex items-end gap-2">
        <div className="text-3xl font-semibold text-slate-100">{value?.toFixed?.(2) ?? '--'}{unit}</div>
        {up != null && <Arrow up={up} />}
      </div>
    </div>
  );
}