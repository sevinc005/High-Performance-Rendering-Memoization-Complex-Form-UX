import React from "react";
import useFormValidation from "../../hooks/useFormValidation";
import FormFields from "../../component/chart/form/FormFields";

export default function ComplexForm({ setActiveTab }) {
  const {
    formData,
    handleChange,
    errors,
    validatingFields,
    successFields,
    isFormValid,
    saveStatus
  } = useFormValidation();

  const handleSubmit = (e) => {
    // Səhifənin HTML tərəfindən yenilənməsinin qarşısını alırıq
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    
    if (isFormValid) {
      // Qeydiyyat tamamlandığı üçün müvəqqəti məlumatları silirik
      localStorage.removeItem("complex_form_data");
      
    
      if (setActiveTab) {
        setActiveTab("dashboard");
      }
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", padding: "30px", backgroundColor: "#0f172a", borderRadius: "12px", border: "1px solid #1e293b" }}>
      <h2 style={{ textAlign: "center", marginBottom: "24px", color: "white" }}>Mürəkkəb Forma Modulu</h2>

      {/* Status göstəricisi əvvəlki kimi birbaşa buradadır */}
      {saveStatus && (
        <div style={{ textAlign: "right", fontSize: "13px", color: saveStatus === "Saxlanıldı" ? "#10b981" : "#60a5fa", marginBottom: "12px", fontWeight: "bold" }}>
          {saveStatus === "Yadda saxlanılır..." ? "⏳ Yadda saxlanılır..." : "💾 Saxlanıldı"}
        </div>
      )}

      <FormFields
        formData={formData}
        handleChange={handleChange}
        errors={errors}
        validatingFields={validatingFields}
        successFields={successFields}
        isFormValid={isFormValid}
        onSubmit={handleSubmit}
      />
    </div>
  );
}