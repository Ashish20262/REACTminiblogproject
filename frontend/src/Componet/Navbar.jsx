import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";

const Navbar = ({ setSearch }) => {
  return (
    <motion.div
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      style={{
        backdropFilter: "blur(12px)",
        background: "rgba(0,0,0,0.3)",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}
    >
      <h3>📚 BookApp</h3>

      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink to="/" style={{ color: "white" }}>Home</NavLink>
        <NavLink to="/Blogfrom" style={{ color: "white" }}>Add</NavLink>
      </div>

      {/* SEARCH */}
      <div style={{
        display: "flex",
        alignItems: "center",
        background: "rgba(255,255,255,0.2)",
        padding: "5px 10px",
        borderRadius: "20px"
      }}>
        <FaSearch />
        <input
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          style={{
            background: "transparent",
            border: "none",
            outline: "none",
            color: "white",
            marginLeft: "5px"
          }}
        />
      </div>
    </motion.div>
  );
};

export default Navbar;