// 

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaEdit, FaTrash } from "react-icons/fa";

const BlogForm = () => {

    const [blog, setBlog] = useState([]);

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [img, setImg] = useState("");

    const [editId, setEditId] = useState(null);

    // GET DATA
    const getData = async () => {
        const res = await axios.get("http://localhost:4001/books");
        setBlog(res.data);
    };

    useEffect(() => {
        getData();
    }, []);

    // ADD / UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        const newBook = {
            title,
            author,
            price: Number(price),
            description,
            img
        };

        if (editId) {
            await axios.put(`http://localhost:4001/books/${editId}`, newBook);
            setEditId(null);
        } else {
            await axios.post("http://localhost:4001/books", newBook);
        }

        setTitle("");
        setAuthor("");
        setPrice("");
        setDescription("");
        setImg("");

        getData();
    };

    // DELETE
    const handleDelete = async (id) => {
        if (window.confirm("Delete this book?")) {
            await axios.delete(`http://localhost:4001/books/${id}`);
            getData();
        }
    };

    // EDIT
    const handleEdit = (item) => {
        setTitle(item.title);
        setAuthor(item.author);
        setPrice(item.price);
        setDescription(item.description);
        setImg(item.img);
        setEditId(item.id);
    };

    return (
        <div style={{ padding: "20px", background: "#f5f7fa", minHeight: "100vh" }}>

            {/* FORM */}
            <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "10px",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                    marginBottom: "20px"
                }}
            >
                <h2>{editId ? "Update Book" : "Add Book"}</h2>

                <form onSubmit={handleSubmit}>
                    <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="form-control mb-2" />
                    <input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} className="form-control mb-2" />
                    <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} className="form-control mb-2" />
                    <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="form-control mb-2" />
                    <input placeholder="Image URL" value={img} onChange={(e) => setImg(e.target.value)} className="form-control mb-2" />

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary "
                    >
                        {editId ? "Update Book" : "Add Book"}
                    </motion.button>
                </form>
            </motion.div>

            {/* LIST */}
            <div className="row">
                {blog.map((item) => (
                    <div className="col-md-4 mb-3" key={item.id}>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            style={{
                                background: "white",
                                padding: "15px",
                                borderRadius: "10px",
                                boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
                            }}
                        >
                            <motion.img
                                src={item.img}
                                alt=""
                                style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
                                whileHover={{ scale: 1.1 }}
                            />

                            <h5 className="mt-2">{item.title}</h5>
                            <p>{item.author}</p>
                            <p>₹{item.price}</p>

                            <div className="d-flex gap-2">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    className="btn btn-warning w-50"
                                    onClick={() => handleEdit(item)}
                                >
                                    <FaEdit />
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    className="btn btn-danger w-50"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    <FaTrash />
                                </motion.button>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default BlogForm;