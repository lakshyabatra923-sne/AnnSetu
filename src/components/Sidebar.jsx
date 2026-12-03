import { NavLink, useNavigate } from "react-router-dom";
import {
  Leaf,
  LayoutDashboard,
  Utensils,
  ClipboardList,
  MapPin,
  Bell,
  ChartNoAxesCombined,
  FileText,
  Brain,
  LogOut,
} from "lucide-react";

const ngoLinks = [
  { label: "Dashboard", path: "/ngo/dashboard", icon: LayoutDashboard },
  { label: "Find Food", path: "/ngo/food", icon: Utensils },
  { label: "Claims & Collection", path: "/ngo/claims", icon: ClipboardList },
  { label: "Nearby Map & SmartMatch", path: "/ngo/map", icon: MapPin },
  { label: "Notifications", path: "/ngo/notifications", icon: Bell },
  { label: "Impact", path: "/ngo/impact", icon: ChartNoAxesCombined },
];

const adminLinks = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  {
    label: "Donation Lifecycle",
    path: "/admin/lifecycle",
    icon: ClipboardList,
  },
  { label: "Map & SmartMatch", path: "/admin/map", icon: MapPin },
  { label: "Monthly Reports", path: "/admin/reports", icon: FileText },
  { label: "Demand Prediction", path: "/admin/demand-prediction", icon: Brain },
];

export default function Sidebar({ role }) {
  const navigate = useNavigate();
  const isAdmin = role === "admin";
  const links = isAdmin ? adminLinks : ngoLinks;

  function handleLogout() {
    localStorage.removeItem("demoRole");
    navigate("/");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <Leaf size={23} />
        </div>
        <div>
          <strong>DEMETER'S</strong>
          <span>GRANARY</span>
        </div>
      </div>

      <div className="sidebar-role">
        {isAdmin ? "PLATFORM ADMIN" : "NGO / VOLUNTEER"}
      </div>

      <nav className="sidebar-nav">
        {links.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        <LogOut size={18} />
        <span>Sign Out</span>
      </button>
    </aside>
  );
}
