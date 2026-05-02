
import { STORE, distance } from "../utils/location";

function AssignOrder({ riders, setRiders }) {

  const assignOrder = () => {

    // Riders who can still take delivery
    const eligible = riders.filter(r => r.deliveries < 10);

    if (eligible.length === 0) {
      alert("No riders available for assignment!");
      return;
    }

    // Sort by distance first, then deliveries
    const selected = [...eligible].sort((a, b) => {
      const dA = distance(a, STORE);
      const dB = distance(b, STORE);

      if (dA !== dB) return dA - dB;   // nearest first
      return a.deliveries - b.deliveries; // fewer deliveries wins
    })[0];

    // Increase delivery count
    setRiders(prev =>
      prev.map(r =>
        r.id === selected.id
          ? { ...r, deliveries: r.deliveries + 1 }
          : r
      )
    );

    alert(`Assigned Rider: ${selected.name}`);
  };

  return (
    <div>
      <h2>📦 Assign Delivery Order</h2>
      <button onClick={assignOrder} style={styles.button}>
        Assign Order
      </button>
    </div>
  );
}
