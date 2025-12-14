import { BrowserRouter, Routes, Route } from "react-router-dom";

import SweetList from "./components/SweetList";
import Login from "./components/Login";   // ✅ correct path
import Cart from "./pages/Cart";           // ✅ correct path
import Home from "./pages/Home";           // optional

function App() {
  return (
   
      <Routes>
        <Route path="/" element={<SweetList />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    
  );
}

export default App;
