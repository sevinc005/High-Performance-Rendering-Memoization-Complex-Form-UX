import React, { useState } from "react";
import Tooltip from "./Tooltip";

export default function BarChart({ data }) {
  // Hansı sütunun üzərində olduğumuzu və Tooltip-in mövqeyini saxlamaq üçün state
  const [hoveredBar, setHoveredBar] = useState(null);

  if (!data || data.length === 0) {
    return (
      <div style={{ color: "#9ca3af", padding: "20px", textAlign: "center" }}>
        Diaqram üçün məlumat gözlənilir...
      </div>
    );
  }

  const width = 700;
  const height = 400;
  const padding = 50;
  
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxVal = Math.max(...data.map((d) => d.value || 1));
  const barWidth = chartWidth / data.length - 15;

  return (
    <div style={{ position: "relative", backgroundColor: "#1f2937", padding: "24px", borderRadius: "12px", width: "fit-content" }}>
      <svg width={width} height={height}>
        {data.map((d, i) => {
          const barHeight = ((d.value || 0) / maxVal) * chartHeight;
          const x = padding + i * (barWidth + 15);
          const y = height - padding - barHeight;

          return (
            <g key={i}>
              {/* Sütun */}
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={hoveredBar && hoveredBar.index === i ? "#60a5fa" : "#3b82f6"} // Üzərinə gələndə rəngi açılsın
                rx="6"
                style={{ cursor: "pointer", transition: "fill 0.15s" }}
                // Siçanı sütunun üzərinə gətirəndə məlumatları Tooltip üçün yadda saxla
                onMouseEnter={(e) => {
                  setHoveredBar({
                    index: i,
                    label: d.label,
                    value: d.value,
                    // Tooltip-in  sütunun təpəsində çıxması üçün koordinatlar:
                    x: x + barWidth / 2,
                    y: y - 10
                  });
                }}
                // Siçanı çəkəndə Tooltip-i gizlət
                onMouseLeave={() => setHoveredBar(null)}
              />
              {/* Sütunaltı Gün Yazıları */}
              <text
                x={x + barWidth / 2}
                y={height - padding + 25}
                fill="#9ca3af"
                fontSize="13"
                fontWeight="500"
                textAnchor="middle"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hoveredBar && (
        <Tooltip 
          active={true} 
          payload={[{ payload: { label: hoveredBar.label, value: hoveredBar.value } }]}
          coordinate={{ x: hoveredBar.x, y: hoveredBar.y }}
        />
      )}
    </div>
  );
}