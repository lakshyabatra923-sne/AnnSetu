import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const ngos = [
  {
    id: 1,
    name: "Green Hope NGO",
    position: [25.4358, 81.8463],
    capacity: 100,
    reliability: 95,
  },
  {
    id: 2,
    name: "Food For All",
    position: [25.4412, 81.859],
    capacity: 75,
    reliability: 90,
  },
  {
    id: 3,
    name: "Helping Hands",
    position: [25.427, 81.831],
    capacity: 120,
    reliability: 85,
  },
];

export default function NearbyMap() {
  return (
    <div>
      <h1>Nearby NGOs & SmartMatch</h1>
      <p style={{ color: "#7c8981" }}>
        Explore nearby NGOs and compare their capacity and reliability.
      </p>

      <div
        style={{
          height: "420px",
          marginTop: "20px",
          borderRadius: "14px",
          overflow: "hidden",
        }}
      >
        <MapContainer
          center={[25.4358, 81.8463]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {ngos.map((ngo) => (
            <Marker key={ngo.id} position={ngo.position}>
              <Popup>
                <strong>{ngo.name}</strong>
                <br />
                Capacity: {ngo.capacity} meals
                <br />
                Reliability: {ngo.reliability}%
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <h2>SmartMatch</h2>
      <p>NGO matching based on distance, capacity and reliability.</p>

      {ngos.map((ngo) => (
        <div
          key={ngo.id}
          style={{
            background: "#fff",
            padding: "16px",
            marginBottom: "12px",
            borderRadius: "10px",
          }}
        >
          <strong>{ngo.name}</strong>
          <p>Capacity: {ngo.capacity} meals</p>
          <p>Reliability: {ngo.reliability}%</p>
        </div>
      ))}
    </div>
  );
}
