import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Vandi from "./pages/Vandi";
import Reapx from "./pages/Reapx";
import Header from "./components/Header";
import LogoGlitch from "./components/LogoGlitch";
import "./styles/index.css";
import "./styles/LogoGlitch.css";

export default function App() {
return (
<>
<div className="fade-in">
<LogoGlitch />
</div>
<Header />
<main>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/vandi" element={<Vandi />} />
<Route path="/reapx" element={<Reapx />} />
</Routes>
</main>
</>
);
}
