// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Predict from "./pages/Predict";
import Tips from "./pages/Tips";
import Location from "./pages/Location";
import Chatbot from "./pages/Chatbot";

import NavigationBar from "./components/Navbar";
import FeedbackButton from "./components/FeedbackButton";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.body.classList.add("dark-mode");
    else document.body.classList.remove("dark-mode");
  }, [darkMode]);

  return (
    <Router>
      <NavigationBar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="page-wrapper" style={{ minHeight: "100vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/predict" element={<Predict />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/location" element={<Location />} />
          <Route path="/chatbot" element={<Chatbot />} />
        </Routes>
      </div>

      <FeedbackButton />
    </Router>
  );
}
