import { Utensils, Heart, PackageCheck, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Meals Saved",
    value: "1,240",
    description: "Meals rescued through donations",
    icon: Utensils,
  },
  {
    title: "Completed Donations",
    value: "86",
    description: "Successful food collections",
    icon: PackageCheck,
  },
];

export default function NGODashboard() {
  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ marginBottom: "8px" }}>Welcome to Demeter's Granary</h1>
        <p style={{ color: "#7c8981", margin: 0 }}>
          Track your food collections and contribution towards reducing food
          waste.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "20px",
        }}
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              style={{
                background: "#ffffff",
                padding: "24px",
                borderRadius: "14px",
                border: "1px solid #e7ebe5",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ color: "#7c8981" }}>{stat.title}</span>
                <Icon size={22} color="#27835b" />
              </div>

              <h2 style={{ fontSize: "30px", margin: "18px 0 6px" }}>
                {stat.value}
              </h2>

              <p style={{ color: "#7c8981", fontSize: "13px", margin: 0 }}>
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
