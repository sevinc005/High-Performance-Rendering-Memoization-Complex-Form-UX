// Hər bir input üçün (Xəta mesajı, uğur halı vizualı)
import React from "react";

export default function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  error,
  isValidating,
  isSuccess,
  placeholder
}) {
  return (
    <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column" }}>
      {/* Sahənin Adı (Label) */}
      <label style={{ fontSize: "14px", fontWeight: "500", marginBottom: "6px", color: "#e2e8f0" }}>
        {label}
      </label>

      {/* Input xanası */}
      <div style={{ position: "relative" }}>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: "6px",
            backgroundColor: "#1e293b",
            color: "white",
            border: error 
              ? "2px solid #ef4444" // Xəta olanda qırmızı sərhəd
              : isSuccess 
              ? "2px solid #10b981" // Uğurlu olanda yaşıl sərhəd
              : "1px solid #475569",
            outline: "none",
            fontSize: "14px"
          }}
        />

        {/* Sağ tərəfdə yüklənmə (Asinxron yoxlama) ikonu */}
        {isValidating && (
          <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#60a5fa", fontSize: "12px" }}>
            Yoxlanılır...
          </span>
        )}
      </div>

      {/* Status və Xəta Mesajları */}
      {error && (
        <span style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px", fontWeight: "500" }}>
          ❌ {error}
        </span>
      )}
      
      {isSuccess && !error && !isValidating && (
        <span style={{ color: "#10b981", fontSize: "12px", marginTop: "4px", fontWeight: "500" }}>
          ✓ Hazırdır və keçərlidir.
        </span>
      )}
    </div>
  );
}