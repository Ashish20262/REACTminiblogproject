 import { BrowserRouter, Routes, Route } from "react-router-dom";
 import Blogfrom from "./Componet/Blogfrom"
 import Navbar from "./Componet/Navbar";
 import Home from "./Pages/Home";
 import 'bootstrap/dist/css/bootstrap.min.css';
 import 'bootstrap/dist/js/bootstrap.min.js';
function App() {
  return (
    
    <BrowserRouter >
  <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/Blogfrom" element={<Blogfrom/>} />
    </Routes>
    </BrowserRouter>

  
  )
}

export default App