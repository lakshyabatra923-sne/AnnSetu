import { Bell, Leaf } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function Header({ role }) {
  const location = useLocation();

  const titles = {
    "/ngo/dashboard": "Dashboard Overview",
    "/ngo/food": "Find Surplus Food",
    "/ngo/claims": "Claims & Collection",
    "/ngo/map": "Nearby Map & SmartMatch",
    "/ngo/notifications": "Notifications",
    "/ngo/impact": "Your Impact",

    "/admin/dashboard": "Platform Overview",
    "/admin/lifecycle": "Donation Lifecycle",
    "/admin/map": "Map & SmartMatch",
    "/admin/reports": "Monthly Reports",
    "/admin/demand-prediction": "Demand Prediction",
  };

  return (
    <header className="dashboard-header">
      <div className="header-title">
        <span className="header-greeting">DEMETER'S GRANARY</span>
        <h2>{titles[location.pathname] || "Dashboard"}</h2>
      </div>

      <div className="header-actions">
        <span className="header-role">
          {role === "admin" ? "Platform Admin" : "NGO / Volunteer"}
        </span>
        <button className="header-icon" aria-label="Notifications">
          <Bell size={20} />
        </button>
        <div className="header-avatar">
          <Leaf size={19} />
        </div>
      </div>
    </header>
  );
}
