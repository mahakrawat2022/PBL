
import { STORE, distance } from "../utils/location";

function RiderMap({ riders }) {

  // 1. Only riders who can still take deliveries
  const eligible = riders.filter(r => r.deliveries < 10);

  if (eligible.length === 0) return <p>No eligible riders available.</p>;

  // 2. Sort by distance first, then deliveries
  const nearest = [...eligible].sort((a, b) => {
    const distA = distance(a, STORE);
    const distB = distance(b, STORE);

    // Primary: shortest distance
    if (distA !== distB) return distA - distB;

    // Secondary: fewer deliveries
    return a.deliveries - b.deliveries;
  })[0];

  return (
    <div>
      <h2>📍 Nearest Delivery Partner</h2>
      <p><b>Name:</b> {nearest.name}</p>
      <p><b>Deliveries:</b> {nearest.deliveries}</p>
      <p><b>Distance to Store:</b> {distance(nearest, STORE).toFixed(4)} units</p>
    </div>
  );
}

export default RiderMap;
