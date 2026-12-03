import { useState } from "react";
import { MapPin, Clock, Package, CheckCircle } from "lucide-react";

const initialListings = [
  {
    id: 1,
    name: "Fresh Vegetable Rice",
    quantity: "25 meals",
    location: "Campus Mess",
    time: "Available for pickup today",
    status: "Available",
  },
  {
    id: 2,
    name: "Chapati and Dal",
    quantity: "40 meals",
    location: "Community Kitchen",
    time: "Available for pickup today",
    status: "Available",
  },
  {
    id: 3,
    name: "Mixed Vegetable Curry",
    quantity: "15 meals",
    location: "Central Canteen",
    time: "Available for pickup today",
    status: "Available",
  },
];

export default function FoodListings() {
  const [listings, setListings] = useState(() => {
    const saved = localStorage.getItem("foodListings");
    return saved ? JSON.parse(saved) : initialListings;
  });

  function handleClaim(id) {
    const selectedItem = listings.find((item) => item.id === id);

    if (!selectedItem || selectedItem.status !== "Available") return;

    const updatedListings = listings.map((item) =>
      item.id === id ? { ...item, status: "Claimed" } : item,
    );

    setListings(updatedListings);
    localStorage.setItem("foodListings", JSON.stringify(updatedListings));

    const existingNotifications = JSON.parse(
      localStorage.getItem("ngoNotifications") || "[]",
    );

    const newNotification = {
      id: Date.now(),
      type: "claimed",
      title: "Food listing claimed",
      message: `${selectedItem.name} has been successfully claimed.`,
    };

    localStorage.setItem(
      "ngoNotifications",
      JSON.stringify([newNotification, ...existingNotifications]),
    );
  }

  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1>Available Surplus Food</h1>
        <p style={{ color: "#7c8981" }}>
          Browse surplus food listings and claim food for collection.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {listings.map((item) => (
          <div
            key={item.id}
            style={{
              background: "#fff",
              padding: "22px",
              borderRadius: "14px",
              border: "1px solid #e7ebe5",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              <Package size={25} color="#27835b" />
              <span
                style={{
                  color: item.status === "Claimed" ? "#b7791f" : "#27835b",
                }}
              >
                {item.status}
              </span>
            </div>

            <h3>{item.name}</h3>
            <p>
              <Package size={15} /> {item.quantity}
            </p>
            <p>
              <MapPin size={15} /> {item.location}
            </p>
            <p>
              <Clock size={15} /> {item.time}
            </p>

            <button
              onClick={() => handleClaim(item.id)}
              disabled={item.status === "Claimed"}
              style={{
                width: "100%",
                padding: "11px",
                border: "none",
                borderRadius: "8px",
                background: item.status === "Claimed" ? "#eaf1e9" : "#173f32",
                color: item.status === "Claimed" ? "#27835b" : "#fff",
              }}
            >
              {item.status === "Claimed" ? (
                <>
                  <CheckCircle size={15} /> Claimed
                </>
              ) : (
                "Claim Food"
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
