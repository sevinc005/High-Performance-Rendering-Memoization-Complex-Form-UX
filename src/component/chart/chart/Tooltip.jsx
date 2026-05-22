import React from "react";

export default function Tooltip({ active, payload, coordinate }) {
  if (!active || !payload || !payload[0]) return null;

  const { label, value } = payload[0].payload;

  return (
    <div
      style={{
        position: "absolute",
        left: `${coordinate.x}px`,
        top: `${coordinate.y}px`,
        transform: "translate(-50%, -100%)", 
        backgroundColor: "#111827",
        color: "white",
        padding: "8px 12px",
        borderRadius: "6px",
        border: "1px solid #4b5563",
        fontSize: "12px",
        pointerEvents: "none", // Siçanın hərəkətinə mane olmasın
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.5)",
        zIndex: 10,
        whiteSpace: "nowrap"
      }}
    >
      <p style={{ margin: 0, fontWeight: "bold", color: "#3b82f6" }}>{label}</p>
      <p style={{ margin: "4px 0 0 0" }}>Dəyər: <span style={{ color: "#10b981" }}>{value}</span></p>
    </div>
  );
}