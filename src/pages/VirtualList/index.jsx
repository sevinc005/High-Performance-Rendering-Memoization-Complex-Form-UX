import React, { useState, useRef, useEffect } from "react";
import { generateMockData } from "../../helper/mock/virtualData";
import VirtualContainer from "../../component/chart/container/VirtualContainer";

export default function VirtualList() {
  const [items] = useState(() => generateMockData(10000));
  
  const itemHeight = 50; 
  const containerHeight = 400; 
  const buffer = 10; // Sürətli scroll zamanı boşluq görünməsin deyə bufferi 10-a qaldırdıq!

  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = (e) => {
      //  requestAnimationFrame qoşulması
      requestAnimationFrame(() => {
        if (containerRef.current) {
          setScrollTop(containerRef.current.scrollTop);
        }
      });
    };

    const container = containerRef.current;
    if (container) {
      // passive: true brauzerə scroll-u gecikdirmədən dərhal icra etmək icazəsi verir
      container.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      if (container) container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Riyazi hesablamalar
  const totalHeight = items.length * itemHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - buffer);
  const endIndex = Math.min(items.length - 1, Math.floor((scrollTop + containerHeight) / itemHeight) + buffer);

  const visibleItems = items.slice(startIndex, endIndex + 1);
  const offsetY = startIndex * itemHeight;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Böyük Data Modulu</h1>
      
      <VirtualContainer
        containerRef={containerRef}
        containerHeight={containerHeight}
        totalHeight={totalHeight}
        offsetY={offsetY}
        visibleItems={visibleItems}
        itemHeight={itemHeight}
      />
    </div>
  );
}