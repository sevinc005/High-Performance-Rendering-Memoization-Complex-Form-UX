import React from "react";
import InputField from "./InputField";

export default function FormFields({
  formData,
  handleChange,
  errors,
  validatingFields,
  successFields,
  isFormValid,
  onSubmit
}) {
  return (
<form onSubmit={(e) => { e.preventDefault(); onSubmit(e); }}>
      {/* E-poçt Sahəsi */}
      <InputField
        label="E-poçt"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        isValidating={validatingFields.email}
        isSuccess={successFields.email}
        placeholder="E-poçtunuzu daxil edin"
      />

      {/* İstifadəçi Adı Sahəsi */}
      <InputField
        label="İstifadəçi Adı"
        name="username"
        value={formData.username}
        onChange={handleChange}
        error={errors.username}
        isValidating={validatingFields.username}
        isSuccess={successFields.username}
        placeholder="İstifadəçi adınızı daxil edin"
      />

      {/* Şifrə Sahəsi */}
      <InputField
        label="Şifrə"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        isSuccess={successFields.password}
        placeholder="Şifrənizi daxil edin (min 6 simvol)"
      />

      {/* Profil Məlumat Sahəsi */}
      <InputField
        label="Profil Məlumatı (Ad, Soyad)"
        name="profileInfo"
        value={formData.profileInfo}
        onChange={handleChange}
        error={errors.profileInfo}
        isSuccess={successFields.profileInfo}
        placeholder="Ad və soyadınızı yazın"
      />

      {/* Əlavə Qabaqcıl Sahə */}
      <InputField
        label="Əlavə Qabaqcıl Sahə (Bioqrafiya)"
        name="advancedInfo"
        value={formData.advancedInfo}
        onChange={handleChange}
        error={errors.advancedInfo}
        isSuccess={successFields.advancedInfo}
        placeholder="Özünüz haqqında qısa məlumat yazın"
      />

      {/* Təqdim Et Düyməsi */}
      <button
        type="submit"
        disabled={!isFormValid}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: isFormValid ? "#3b82f6" : "#475569",
          color: isFormValid ? "white" : "#94a3b8",
          fontWeight: "bold",
          cursor: isFormValid ? "pointer" : "not-allowed",
          transition: "background-color 0.2s",
          marginTop: "10px"
        }}
      >
        Qeydiyyatı Tamamla
      </button>
    </form>
  );
}