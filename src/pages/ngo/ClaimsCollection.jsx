import { useState } from "react";
import { MapPin, Package, CheckCircle, Clock } from "lucide-react";

export default function ClaimsCollection() {
  const [listings, setListings] = useState(() => {
    const saved = localStorage.getItem("foodListings");
    return saved ? JSON.parse(saved) : [];
  });

  const claimedListings = listings.filter(
    (item) => item.status === "Claimed" || item.status === "Collected",
  );

  function handleComplete(id) {
    const updatedListings = listings.map((item) =>
      item.id === id ? { ...item, status: "Collected" } : item,
    );

    setListings(updatedListings);
    localStorage.setItem("foodListings", JSON.stringify(updatedListings));
  }

  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1>Claims & Collection</h1>
        <p style={{ color: "#7c8981" }}>
          Track your claimed food donations and pickup completion.
        </p>
      </div>

      {claimedListings.length === 0 ? (
        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "14px",
            textAlign: "center",
            border: "1px solid #e7ebe5",
          }}
        >
          <Package size={35} color="#27835b" />
          <h3>No claimed food listings yet</h3>
          <p style={{ color: "#7c8981" }}>
            Visit Find Food to claim an available donation.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {claimedListings.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff",
                padding: "22px",
                borderRadius: "14px",
                border: "1px solid #e7ebe5",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3>{item.name}</h3>
                <p>
                  <Package size={15} /> {item.quantity}
                </p>
                <p>
                  <MapPin size={15} /> {item.location}
                </p>
                <p>
                  {item.status === "Collected" ? (
                    <CheckCircle size={15} color="#27835b" />
                  ) : (
                    <Clock size={15} color="#b7791f" />
                  )}{" "}
                  {item.status}
                </p>
              </div>

              {item.status === "Claimed" && (
                <button
                  onClick={() => handleComplete(item.id)}
                  style={{
                    padding: "12px 18px",
                    background: "#173f32",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                  }}
                >
                  Mark as Collected
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
