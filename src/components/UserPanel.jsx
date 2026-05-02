
import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Popup
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import "./UserPanel.css";

import {
  GRAPH,
  STORE_NODE,
  DESTINATIONS
} from "../utils/location";

// 🏍️ Rider Icon
const movingBikeIcon = new L.Icon({
  iconUrl: "/deliveryRider.jpg",
  iconSize: [40, 40]
});

// 📍 helper
const toLatLng = (node) => [
  GRAPH[node].coords.lat,
  GRAPH[node].coords.lng
];

// 🛵 movement calculation
function getMovingPosition(path, progress) {
  const coords = path.map((node) => GRAPH[node].coords);

  let totalSegments = coords.length - 1;
  let current = progress * totalSegments;

  let index = Math.floor(current);
  let fraction = current - index;

  if (index >= totalSegments) return coords[coords.length - 1];

  const start = coords[index];
  const end = coords[index + 1];

  return {
    lat: start.lat + (end.lat - start.lat) * fraction,
    lng: start.lng + (end.lng - start.lng) * fraction
  };
}

export default function UserPanel({
  onPlaceOrder,
  shortest,
  progress,
  assignedRider
}) {
  const [selected, setSelected] = useState("");

  // 🔥 LOCAL SMOOTH PROGRESS
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    let frame;

    const animate = () => {
      setAnimatedProgress(prev => {
        // smooth approach to target progress
        const diff = progress - prev;
        return prev + diff * 0.1;
      });

      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(frame);
  }, [progress]);

  return (
    <div className="container">

      {/* 🔹 LEFT PANEL */}
      <div className="sidebar">
        <h2 className="title">🛒 Order Panel</h2>

        <select
          className="dropdown"
          onChange={(e) => setSelected(e.target.value)}
        >
          <option value="">Select Destination</option>
          {DESTINATIONS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        <button
          className="order-btn"
          onClick={() => onPlaceOrder(selected)}
          disabled={!selected}
        >
          🛒 Place Order
        </button>

        {/* 🚚 DELIVERY INFO */}
        {assignedRider && (
          <div className="card">
            <h3>🚚 Delivery Tracking</h3>
            <p>🛵 Rider: <b>{assignedRider.name}</b></p>
            <p>📊 Progress: {(progress * 100).toFixed(0)}%</p>

            <p>
              Status:{" "}
              <b style={{ color: progress === 1 ? "green" : "orange" }}>
                {progress === 1 ? "Delivered ✅" : "On the way 🚚"}
              </b>
            </p>
          </div>
        )}
      </div>

      {/* 🔹 MAP */}
      <div className="map">
        <MapContainer
          center={toLatLng(STORE_NODE)}
          zoom={14}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* 🏪 STORE */}
          <Marker position={toLatLng(STORE_NODE)}>
            <Popup>🏪 Store</Popup>
          </Marker>

          {/* 🟢 SHORTEST PATH */}
          {shortest && (
            <Polyline
              positions={shortest.path.map((n) => toLatLng(n))}
              pathOptions={{ color: "green", weight: 6 }}
            />
          )}

          {/* 🏍️ SMOOTH MOVING RIDER */}
          {shortest && assignedRider && (
            <Marker
              position={[
                getMovingPosition(shortest.path, animatedProgress).lat,
                getMovingPosition(shortest.path, animatedProgress).lng
              ]}
              icon={movingBikeIcon}
            >
              <Popup>🛵 Delivering...</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
}