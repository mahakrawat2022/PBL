
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import DeliveryMap from "./components/DeliveryMap";
import UserPanel from "./components/UserPanel";

import { dijkstra } from "./utils/graphAlgorithms";
import { STORE_NODE } from "./utils/location";

function App() {
  const [riders, setRiders] = useState([
    { id: 1, name: "Rider A", node: "Subhash Nagar", used: 48 },
    { id: 2, name: "Rider B", node: "Majra_Main_Road", used: 10 },
    { id: 3, name: "Rider C", node: "Turner_Rd_Entry", used: 5 }
  ]);

  const [selected, setSelected] = useState("");
  const [shortest, setShortest] = useState(null);
  const [assignedRider, setAssignedRider] = useState(null);
  const [progress, setProgress] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // 🛒 PLACE ORDER
  const handlePlaceOrder = (destination) => {
    setSelected(destination);

    const best = dijkstra(STORE_NODE, destination);
    setShortest(best);

    const riderPaths = riders.map((r) => ({
      ...r,
      ...dijkstra(r.node, STORE_NODE)
    }));

    const eligible = riderPaths.filter(r => r.used < 50);

    const closest = eligible.reduce((a, b) =>
      a.distance < b.distance ? a : b
    );

    setAssignedRider(closest);
    setOrderPlaced(true);
    setProgress(0);
  };

  // 🛵 ANIMATION (GLOBAL)
  useEffect(() => {
    if (!shortest || !orderPlaced) return;

    let start = Date.now();

    const interval = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const totalTime = 20;

      const ratio = elapsed / totalTime;

      if (ratio >= 1) {
        setProgress(1);
        clearInterval(interval);

        // 🔥 UPDATE KM AFTER DELIVERY
        setRiders(prev =>
          prev.map(r =>
            r.id === assignedRider.id
              ? { ...r, used: r.used + shortest.distance }
              : r
          )
        );

      } else {
        setProgress(ratio);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [shortest, orderPlaced]);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <DeliveryMap
              riders={riders}
              shortest={shortest}
              assignedRider={assignedRider}
              progress={progress}
            />
          }
        />

       <Route
  path="/user"
  element={
    <UserPanel
      onPlaceOrder={handlePlaceOrder}
      shortest={shortest}
      progress={progress}
      assignedRider={assignedRider}
    />
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;