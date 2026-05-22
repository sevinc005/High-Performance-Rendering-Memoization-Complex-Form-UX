import React, { useState } from "react";
import ComplexForm from "./pages/ComplexForm/index";
import LiveDashboard from "./pages/LiveDashboard/index";
import VirtualList from "./pages/VirtualList/index"; // <--- Sənin əsl Virtual List komponentini bura import etdik!

export default function App() {
  const [activeTab, setActiveTab] = useState("complexForm");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#020617", color: "white", fontFamily: "sans-serif" }}>
      
      {/* 🧭 Naviqasiya Menyusu */}
      <nav style={{ 
        display: "flex", 
        justifyContent: "center", 
        gap: "12px", 
        padding: "16px", 
        backgroundColor: "#0f172a", 
        borderBottom: "1px solid #1e293b" 
      }}>
        <button 
          onClick={() => setActiveTab("virtualList")}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: activeTab === "virtualList" ? "#3b82f6" : "#1e293b",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Virtual List Modulu
        </button>

        <button 
          onClick={() => setActiveTab("dashboard")}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: activeTab === "dashboard" ? "#3b82f6" : "#1e293b",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Canlı Dashboard
        </button>

        <button 
          onClick={() => setActiveTab("complexForm")}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: activeTab === "complexForm" ? "#3b82f6" : "#1e293b",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Mürəkkəb Forma
        </button>
      </nav>

      {/* 📦 Səhifələrin Render Olunması */}
      <main style={{ padding: "20px" }}>
        {activeTab === "complexForm" && (
          <ComplexForm setActiveTab={setActiveTab} />
        )}
        
        {activeTab === "dashboard" && (
          <LiveDashboard />
        )}

        {activeTab === "virtualList" && (
      
          <VirtualList />
        )}
      </main>

    </div>
  );
}