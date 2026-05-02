import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { GRAPH, STORE_NODE } from "../utils/location";
import { findAllPaths } from "../utils/graphAlgorithms";

import "./UserPanel.css";

// 🏪 STORE ICON
const storeIcon = new L.Icon({
  iconUrl: "/store.jpg",
  iconSize: [45, 45]
});

// 🏍️ RIDER ICON (WITH NAME)
const createRiderIcon = (name) =>
  new L.DivIcon({
    className: "custom-rider-icon",
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;">
        <div style="
          background:#22c55e;
          color:white;
          font-size:11px;
          font-weight:bold;
          padding:2px 8px;
          border-radius:10px;
          margin-bottom:2px;
        ">
          ${name}
        </div>
        <img src="/deliveryRider.jpg" style="width:35px;height:35px;" />
      </div>
    `,
    iconSize: [40, 55],
    iconAnchor: [20, 50]
  });

// 🛵 MOVE RIDER
function getMovingPosition(path, progress) {
  if (!path) return null;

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

export default function DeliveryMap({
  riders,
  shortest,
  assignedRider,
  progress
}) {
  const [allPaths, setAllPaths] = useState([]);

  const COLORS = ["blue", "orange", "purple", "brown", "black"];

  useEffect(() => {
    if (!shortest) return;

    const destination = shortest.path[shortest.path.length - 1];
    const all = findAllPaths(STORE_NODE, destination);

    setAllPaths(all.slice(0, 5));
  }, [shortest]);

  const movingPos =
    shortest && assignedRider
      ? getMovingPosition(shortest.path, progress)
      : null;

  return (
    <div className="container">

      {/* 🔹 LEFT SIDEBAR */}
      <div className="sidebar">
        <h2 className="title">🛵 Rider Dashboard</h2>

        {riders.map((r) => {
          const remaining = 50 - r.used;
          const isAvailable = r.used < 50;

          return (
            <div key={r.id} className="card">
              <h3>{r.name}</h3>
              <p>📍 Location: {r.node}</p>
              <p>📏 Covered: <b>{r.used.toFixed(2)} km</b></p>
              <p>🎯 Remaining: <b>{remaining > 0 ? `${remaining.toFixed(2)} km` : "0 km"}</b></p>
              <p>
                🚦 Status:{" "}
                <b style={{ color: isAvailable ? "green" : "red" }}>
                  {isAvailable ? "Available" : "Limit Reached"}
                </b>
              </p>
            </div>
          );
        })}

        {assignedRider && (
          <div className="card">
            <h3>📦 Delivery Status</h3>
            <p>🛵 Rider: <b>{assignedRider.name}</b></p>
            <p>📊 Progress: {(progress * 100).toFixed(0)}%</p>
          </div>
        )}
      </div>

      {/* 🔹 MAP */}
      <div className="map">
        <MapContainer
          center={[30.30, 78.02]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* 🏪 STORE */}
          <Marker
            position={[
              GRAPH[STORE_NODE].coords.lat,
              GRAPH[STORE_NODE].coords.lng
            ]}
            icon={storeIcon}
          >
            <Popup>🏪 Store</Popup>
          </Marker>

          {/* 🔵 ALL PATHS */}
          {allPaths.map((p, i) => (
            <Polyline
              key={i}
              positions={p.path.map((n) => [
                GRAPH[n].coords.lat,
                GRAPH[n].coords.lng
              ])}
              pathOptions={{
                color: COLORS[i % COLORS.length],
                weight: 3,
                opacity: 0.7
              }}
            />
          ))}

          {/* 🟢 SHORTEST */}
          {shortest && (
            <Polyline
              positions={shortest.path.map((n) => [
                GRAPH[n].coords.lat,
                GRAPH[n].coords.lng
              ])}
              pathOptions={{ color: "green", weight: 6 }}
            />
          )}

          {/* 🟡 ALL RIDERS (STATIC) */}
          {riders.map((r) => {
            // ❌ skip assigned rider (because it's moving)
            if (assignedRider && r.id === assignedRider.id) return null;

            return (
              <Marker
                key={r.id}
                position={[
                  GRAPH[r.node].coords.lat,
                  GRAPH[r.node].coords.lng
                ]}
                icon={createRiderIcon(r.name)}
              >
                <Popup>🛵 {r.name}</Popup>
              </Marker>
            );
          })}

          {/* 🟢 MOVING RIDER */}
          {movingPos && assignedRider && (
            <Marker
              position={[movingPos.lat, movingPos.lng]}
              icon={createRiderIcon(assignedRider.name)}
            >
              <Popup>🛵 Delivering...</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
}