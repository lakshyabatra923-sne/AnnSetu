import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "./DashboardLayout.css";

export default function DashboardLayout({ role }) {
  return (
    <div className="dashboard-layout">
      <Sidebar role={role} />

      <main className="dashboard-main">
        <Header role={role} />

        <section className="dashboard-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
