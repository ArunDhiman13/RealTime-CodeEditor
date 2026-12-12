import React from 'react';
import Home from "./components/Home";
import EditorPage from "./components/EditorPage";
import './App.css';
import { Routes, Route, useLocation } from "react-router-dom";
import {Toaster} from "react-hot-toast";

function App() {
  const location = useLocation();

  // Check if current route is editor
  const isEditorPage = location.pathname.startsWith("/editor");

  const stars = Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1 + 'px',
  }));

  return (
    <div className={!isEditorPage ? "space-background" : ""}>
      
      {/* Show stars only on Home */}
      {!isEditorPage && stars.map(star => (
        <div key={star.id} className="star" style={{
          position: 'absolute',
          top: star.top,
          left: star.left,
          width: star.size,
          height: star.size,
          backgroundColor: 'white',
          borderRadius: '50%',
          opacity: 0.5
        }} />
      ))}

         <Toaster position="top-center"></Toaster>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/editor/:roomId" element={<EditorPage />} />
      </Routes>

    </div>
  );
}

export default App;