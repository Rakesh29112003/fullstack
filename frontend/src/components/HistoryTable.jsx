import React from 'react';

export default function HistoryTable({ rows }) {
  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="max-h-80 overflow-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900/60 sticky top-0">
            <tr className="text-slate-300">
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Temperature (°C)</th>
              <th className="px-4 py-3">Humidity (%)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r._id || r.timestamp} className="border-t border-white/5 hover:bg-slate-800/40 transition-colors">
                <td className="px-4 py-2 text-slate-300">{new Date(r.timestamp).toLocaleString()}</td>
                <td className="px-4 py-2 text-slate-100">{r.temperature.toFixed(2)}</td>
                <td className="px-4 py-2 text-slate-100">{r.humidity.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}