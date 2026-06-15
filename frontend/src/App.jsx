import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./landing/LandingPage";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

 
  return (
    <>
    
      <Routes>
        <Route 
          path="/" 
          element={<LandingPage onLaunch={() => setIsModalOpen(true)} />} 
        />
      </Routes>
    </>
  );
}
