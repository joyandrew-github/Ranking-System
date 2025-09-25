// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from "./Auth/SignUp/SignUp"; // adjust path if different
import Login from "./Auth/Login/Login"; // adjust path if different

import Payment from "./Payement/Payment"; 
import SectionA from "./Section/SectionA/SectionA"; 
import SectionB from "./Section/SectionB/SectionB"; 
import SectionC from "./Section/SectionC/SectionC";
import SectionD from "./Section/SectionD/SectionD"; 
import SectionE from "./Section/SectionE/SectionE";  
import Home from "./Pages/Home/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/section-a" element={<SectionA/>} />
        <Route path="/section-b" element={<SectionB/>} />
        <Route path="/section-c" element={<SectionC/>} />
        <Route path="/section-d" element={<SectionD/>} />
        <Route path="/section-e" element={<SectionE/>} />
        <Route path="/" element={<Home/>}/>
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
