'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const PIE_COLORS = ['#60a5fa', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#22d3ee'];

export default function ChartView({ chartType, columns, rows }) {
  if (!rows?.length || !columns?.length || chartType === 'table') {
    return null;
  }

  const labelKey = columns[0];
  const valueKey = columns.find((column) => typeof rows[0][column] === 'number') || columns[1];

  if (!labelKey || !valueKey) {
    return null;
  }

  return (
    <div style={{ width: '100%', height: 320, background: '#0f172a', border: '1px solid #25304e', borderRadius: 12, padding: 12 }}>
      <ResponsiveContainer>
        {chartType === 'line' ? (
          <LineChart data={rows}>
            <CartesianGrid stroke="#1e293b" />
            <XAxis dataKey={labelKey} stroke="#cbd5e1" />
            <YAxis stroke="#cbd5e1" />
            <Tooltip />
            <Line type="monotone" dataKey={valueKey} stroke="#60a5fa" strokeWidth={2} />
          </LineChart>
        ) : chartType === 'pie' ? (
          <PieChart>
            <Pie data={rows} dataKey={valueKey} nameKey={labelKey} outerRadius={100} label>
              {rows.map((_, index) => (
                <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        ) : (
          <BarChart data={rows}>
            <CartesianGrid stroke="#1e293b" />
            <XAxis dataKey={labelKey} stroke="#cbd5e1" />
            <YAxis stroke="#cbd5e1" />
            <Tooltip />
            <Bar dataKey={valueKey} fill="#60a5fa" />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
