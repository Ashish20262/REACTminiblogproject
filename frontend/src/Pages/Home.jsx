// 

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Home = () => {

  const [blog, setBlog] = useState([]);

  const getData = async () => {
    const res = await axios.get("http://localhost:4001/books");
    setBlog(res.data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div style={{ background: "#f5f7fa", minHeight: "100vh", padding: "20px" }}>

      <motion.h1
        className="text-center mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📚 Our Books
      </motion.h1>

      <div className="row">
        {blog.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>

            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                background: "white",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                transition: "0.3s"
              }}
            >

              {/* IMAGE */}
              <motion.img
                src={item.img}
                alt=""
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover"
                }}
                whileHover={{ scale: 1.1 }}
              />

              {/* BODY */}
              <div style={{ padding: "15px" }}>
                <h5>{item.title}</h5>
                <p style={{ color: "#555" }}>{item.description}</p>
              </div>

              {/* FOOTER */}
              <div style={{
                padding: "10px 15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid #eee"
              }}>
                <span style={{ fontWeight: "bold" }}>₹{item.price}</span>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="btn btn-primary btn-sm"
                >
                  View
                </motion.button>
              </div>

            </motion.div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Home;