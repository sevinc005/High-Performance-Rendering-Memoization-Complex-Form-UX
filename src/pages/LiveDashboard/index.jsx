import React, { useState, useEffect } from "react";
import { getInitialChartData } from "../../helper/mock/liveFeedData";
import BarChart from "../../component/chart/chart/BarChart";

export default function LiveDashboard() {
  const [data, setData] = useState(() => getInitialChartData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prevData) => {
        if (!prevData || prevData.length === 0) return getInitialChartData();

        return prevData.map((item) => ({
          ...item,
          value: Math.max(10, Math.floor(item.value + (Math.random() * 80 - 40))),
        }));
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ color: "white", marginBottom: "16px" }}>Canlı Analitika</h2>
      {data && data.length > 0 ? (
        <BarChart key={JSON.stringify(data)} data={data} />
      ) : (
        <p style={{ color: "#9ca3af" }}>Məlumat yüklənir...</p>
      )}
    </div>
  );
}