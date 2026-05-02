import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🚀 Delivery System</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Rider Panel</Link> {/* ✅ changed */}
       
        <Link to="/user" style={styles.link}>User Panel</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 20px",
    backgroundColor: "#222",
    color: "white"
  },
  logo: { margin: 0 },
  links: { display: "flex", gap: "20px" },
  link: { color: "white", textDecoration: "none" }
};

export default Navbar;