function RiderList({ riders }) {
  return (
    <div>
      <h2>🚴 All Delivery Partners</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", marginTop: "10px" }}>
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th>Name</th>
            <th>Deliveries</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          {riders.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.deliveries}</td>
              <td>{r.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RiderList;
