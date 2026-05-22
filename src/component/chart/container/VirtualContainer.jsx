import React from "react";

export default function VirtualContainer({
  containerRef,
  containerHeight,
  totalHeight,
  offsetY,
  visibleItems,
  itemHeight,
}) {
  return (
    <div
      ref={containerRef}
      style={{
        height: containerHeight,
        overflowY: "auto",
        position: "relative",
        border: "1px solid #374151",
        backgroundColor: "#1f2937",
        borderRadius: "8px",
      }}
    >
      <div style={{ height: totalHeight, width: "100%", position: "relative" }}>
        <div
          style={{
            transform: `translateY(${offsetY}px)`,
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
          }}
        >
          {visibleItems.map((item) => (
            <div
              key={item.id}
              style={{
                height: itemHeight,
                display: "flex",
                alignItems: "center",
                padding: "0 16px",
                borderBottom: "1px solid #111827",
                color: "#f3f4f6",
              }}
            >
              <span style={{ marginRight: "12px", color: "#3b82f6", fontWeight: "bold" }}>
                #{item.id}
              </span>
              {item.label} (Dəyər: {item.value})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}