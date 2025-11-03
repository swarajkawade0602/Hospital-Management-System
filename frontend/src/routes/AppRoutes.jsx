import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* login/register pages will be added later */}
      <Route path="*" element={<h1 className="p-8">Page Not Found</h1>} />
    </Routes>
  );
}