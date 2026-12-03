import { useState } from "react";
import { Bell, Package, CheckCircle } from "lucide-react";

export default function Notifications() {
  const [notifications] = useState(() => {
    const saved = localStorage.getItem("ngoNotifications");
    return saved ? JSON.parse(saved) : [];
  });

  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1>Notifications</h1>
        <p style={{ color: "#7c8981" }}>
          Updates about surplus food listings and donation claims.
        </p>
      </div>

      {notifications.length === 0 ? (
        <div
          style={{
            background: "#fff",
            padding: "45px 20px",
            borderRadius: "14px",
            border: "1px solid #e7ebe5",
            textAlign: "center",
          }}
        >
          <Bell size={35} color="#27835b" />
          <h3>No notifications yet</h3>
          <p style={{ color: "#7c8981" }}>
            New food listing and claim updates will appear here.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "14px" }}>
          {notifications.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                border: "1px solid #e7ebe5",
              }}
            >
              {item.type === "claimed" ? (
                <CheckCircle size={24} color="#27835b" />
              ) : (
                <Package size={24} color="#27835b" />
              )}

              <div>
                <strong>{item.title}</strong>
                <p style={{ color: "#7c8981", margin: "5px 0 0" }}>
                  {item.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
