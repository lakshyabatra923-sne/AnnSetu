import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Utensils, PackageCheck, IndianRupee } from "lucide-react";

const monthlyData = [
  { month: "Jul", meals: 120 },
  { month: "Aug", meals: 180 },
  { month: "Sep", meals: 150 },
  { month: "Oct", meals: 220 },
  { month: "Nov", meals: 260 },
  { month: "Dec", meals: 310 },
];

export default function Impact() {
  const metrics = [
    { title: "Total Meals Saved", value: "1,240", icon: Utensils },
    { title: "Completed Donations", value: "86", icon: PackageCheck },
    { title: "Estimated Cost Saved", value: "₹24,800", icon: IndianRupee },
  ];

  return (
    <div>
      <h1>Monthly Impact Report</h1>
      <p style={{ color: "#7c8981" }}>
        Track your contribution towards reducing food waste.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "18px",
          marginTop: "25px",
        }}
      >
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.title}
              style={{
                background: "#fff",
                padding: "22px",
                borderRadius: "14px",
                border: "1px solid #e7ebe5",
              }}
            >
              <Icon size={24} color="#27835b" />
              <p>{metric.title}</p>
              <h2>{metric.value}</h2>
            </div>
          );
        })}
      </div>

      <div
        style={{
          background: "#fff",
          padding: "24px",
          borderRadius: "14px",
          marginTop: "25px",
          border: "1px solid #e7ebe5",
        }}
      >
        <h2>Monthly Food Waste Trends</h2>
        <p style={{ color: "#7c8981" }}>Meals rescued each month</p>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="meals" fill="#27835b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
