'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan', revenue: 120 },
  { month: 'Feb', revenue: 190 },
  { month: 'Mar', revenue: 240 },
  { month: 'Apr', revenue: 310 },
  { month: 'May', revenue: 275 },
  { month: 'Jun', revenue: 430 },
  { month: 'Jul', revenue: 520 },
];

export function RevenueChart() {
  return (
    <div className="card p-5">
      <h3 className="text-white font-semibold mb-5">Revenue (XLM)</h3>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6172f3" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6172f3" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3a" />
          <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 12 }} />
          <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{ background: '#1e2030', border: '1px solid #334155', borderRadius: '8px' }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#6172f3"
            strokeWidth={2}
            fill="url(#revenueGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
