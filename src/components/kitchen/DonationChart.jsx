import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { BarChart3, PieChart as PieIcon } from 'lucide-react';
import { EmptyState } from './EmptyState';

/**
 * Interactive analytics section featuring a Weekly/Monthly donation activity
 * bar chart and a status distribution doughnut chart built with Recharts.
 */
export function DonationChart({ analytics }) {
  const [timeRange, setTimeRange] = useState('weekly');

  const barData =
    timeRange === 'weekly'
      ? analytics.weeklyActivity
      : analytics.monthlyActivity;

  const pieData = analytics.statusDistribution;

  return (
    <section
      aria-label="Donation analytics"
      className="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      {/* Weekly / Monthly Bar Chart */}
      <div className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-base font-bold text-[#052E16] sm:text-lg">
              Donation Activity
            </h2>
            <p className="text-xs text-[#6B7280]">
              Meals posted across your selected time period
            </p>
          </div>

          <div
            role="group"
            aria-label="Chart time range"
            className="inline-flex rounded-xl border border-gray-200 bg-[#F8FAF9] p-1"
          >
            {['weekly', 'monthly'].map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setTimeRange(range)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  timeRange === range
                    ? 'bg-[#166534] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#052E16]'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 h-64 w-full">
          {analytics.counts.total === 0 ? (
            <EmptyState
              compact
              icon={BarChart3}
              title="No activity yet"
              description="Post your first surplus food donation to view weekly and monthly trends."
            />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: '#ECFDF5' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                    boxShadow: '0 8px 20px -4px rgba(5,46,22,0.1)',
                  }}
                  formatter={(value, name) => [
                    name === 'meals' ? `${value} meals` : `${value} posts`,
                    name === 'meals' ? 'Meals Listed' : 'Donations',
                  ]}
                />
                <Bar
                  dataKey="meals"
                  fill="#166534"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={42}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Status Distribution Doughnut Chart */}
      <div className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6 lg:col-span-5">
        <div>
          <h2 className="font-heading text-base font-bold text-[#052E16] sm:text-lg">
            Status Distribution
          </h2>
          <p className="text-xs text-[#6B7280]">
            Breakdown of current donation outcomes
          </p>
        </div>

        {pieData.length === 0 ? (
          <div className="mt-5">
            <EmptyState
              compact
              icon={PieIcon}
              title="No status data"
              description="Status proportions appear once you have posted donations."
            />
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
            <div className="h-52 w-full sm:w-1/2 lg:w-full xl:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.key} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E5E7EB',
                      fontSize: '12px',
                    }}
                    formatter={(value, name) => [`${value} donation(s)`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <ul className="w-full space-y-2 sm:w-1/2 lg:w-full xl:w-1/2">
              {pieData.map((entry) => (
                <li
                  key={entry.key}
                  className="flex items-center justify-between rounded-xl bg-[#F8FAF9] px-3 py-2 text-xs"
                >
                  <span className="flex items-center gap-2 font-medium text-[#1F2937]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: entry.color }}
                      aria-hidden="true"
                    />
                    {entry.name}
                  </span>
                  <span className="font-heading font-bold tabular-nums text-[#052E16]">
                    {entry.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
