import { useState, useEffect } from "react";
import useDebounce from "./useDebounce";
import { checkAvailabilityFromDB } from "../helper/mock/mockDb";

export default function useFormValidation() {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("complex_form_data");
    return saved ? JSON.parse(saved) : {
      email: "",
      username: "",
      password: "",
      profileInfo: "",
      advancedInfo: ""
    };
  });

  const [errors, setErrors] = useState({});
  const [successFields, setSuccessFields] = useState({});
  const [validatingFields, setValidatingFields] = useState({});
  const [saveStatus, setSaveStatus] = useState("");

  const debouncedEmail = useDebounce(formData.email, 400);
  const debouncedUsername = useDebounce(formData.username, 400);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
    setSuccessFields(prev => ({ ...prev, [name]: false }));
  };

  const runSynchronousValidation = (name, value) => {
    if (!value.trim()) return "Bu sahə mütləq doldurulmalıdır.";
    
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return "E-poçt formatı düzgün deyil.";
    }
    if (name === "username") {
      if (value.length < 4) return "İstifadəçi adı minimum 4 simvol olmalıdır.";
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
      if (!usernameRegex.test(value)) return "Yalnız hərflər, rəqəmlər və (_) icazəlidir.";
    }
    if (name === "password" && value.length < 6) return "Şifrə ən azı 6 simvol olmalıdır.";
    
    return null;
  };

  // E-poçt yoxlaması
  useEffect(() => {
    if (!debouncedEmail) return;
    const syncError = runSynchronousValidation("email", debouncedEmail);
    if (syncError) {
      setErrors(prev => ({ ...prev, email: syncError }));
      return;
    }
    const validateEmailAsync = async () => {
      setValidatingFields(prev => ({ ...prev, email: true }));
      const result = await checkAvailabilityFromDB("email", debouncedEmail);
      setValidatingFields(prev => ({ ...prev, email: false }));
      if (!result.available) setErrors(prev => ({ ...prev, email: result.message }));
      else setSuccessFields(prev => ({ ...prev, email: true }));
    };
    validateEmailAsync();
  }, [debouncedEmail]);

  // İstifadəçi adı yoxlaması
  useEffect(() => {
    if (!debouncedUsername) return;
    const syncError = runSynchronousValidation("username", debouncedUsername);
    if (syncError) {
      setErrors(prev => ({ ...prev, username: syncError }));
      return;
    }
    const validateUsernameAsync = async () => {
      setValidatingFields(prev => ({ ...prev, username: true }));
      const result = await checkAvailabilityFromDB("username", debouncedUsername);
      setValidatingFields(prev => ({ ...prev, username: false }));
      if (!result.available) setErrors(prev => ({ ...prev, username: result.message }));
      else setSuccessFields(prev => ({ ...prev, username: true }));
    };
    validateUsernameAsync();
  }, [debouncedUsername]);

  useEffect(() => {
    const fields = ["password", "profileInfo", "advancedInfo"];
    fields.forEach(field => {
      if (!formData[field]) return;
      const error = runSynchronousValidation(field, formData[field]);
      if (error) {
        setErrors(prev => ({ ...prev, [field]: error }));
        setSuccessFields(prev => ({ ...prev, [field]: false }));
      } else {
        setSuccessFields(prev => ({ ...prev, [field]: true }));
      }
    });
  }, [formData.password, formData.profileInfo, formData.advancedInfo]);

  const isFormValid = 
    formData.email && formData.username && formData.password && formData.profileInfo && formData.advancedInfo &&
    !errors.email && !errors.username && !errors.password && !errors.profileInfo && !errors.advancedInfo;

  // Avtomatik yadda saxlama
  useEffect(() => {
    if (!isFormValid) {
      setSaveStatus("");
      return;
    }
    setSaveStatus("Yadda saxlanılır...");
    const timeout = setTimeout(() => {
      localStorage.setItem("complex_form_data", JSON.stringify(formData));
      setSaveStatus("Saxlanıldı");
    }, 1000);
    return () => clearTimeout(timeout);
  }, [formData, isFormValid]);

  // Komponentin istifadə edəcəyi hər şeyi çölə çıxarırıq
  return {
    formData,
    handleChange,
    errors,
    validatingFields,
    successFields,
    isFormValid,
    saveStatus
  };
}