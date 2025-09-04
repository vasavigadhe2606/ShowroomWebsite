// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import CarDetail from './pages/CarDetail';
// import Admin from './pages/Admin';

// const App: React.FC = () => (
//   <BrowserRouter>
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/car/:id" element={<CarDetail />} />
//       <Route path="/admin" element={<Admin />} />
//     </Routes>
//   </BrowserRouter>
// );

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BuyCar from "./pages/BuyCar";
import SellCar from "./pages/SellCar";
import CompareCars from "./pages/CompareCars";
import Login from "./components/Login";
import Signup from "./components/Signup";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<BuyCar />} />
        <Route path="/sell" element={<SellCar />} />
        <Route path="/compare" element={<CompareCars />} />

        {/* Login/Signup don’t need Navbar/Footer */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
};

export default App;
