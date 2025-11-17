// src/components/LogoGlitch.jsx
import React from "react";
import logo from "../assets/vandi-logo-site.png"; // adapte le nom exact

import "../styles/LogoGlitch.css";

const LogoGlitch = () => {
  return (
    <div className="logo-glitch-container">
      <img src={logo} alt="Vandi Records Logo" className="logo-glitch" />
    </div>
  );
};

export default LogoGlitch;
