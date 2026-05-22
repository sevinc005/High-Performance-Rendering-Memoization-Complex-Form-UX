// Asinxron yoxlama üçün istifadəçi və e-poçt bazası
// Arxa fonda yoxlanılacaq hazır istifadəçilər siyahısı (Mock DB)
const registeredUsers = [
  { username: "sevinj05", email: "sevinj@gmail.com" },
  { username: "admin", email: "admin@gmail.com" },
  { username: "testuser", email: "test@gmail.com" }
];

/**
 * asinxron API yoxlamasının simulyasiyası
 * 500ms gecikmə ilə nəticə qaytarır
 */
export const checkAvailabilityFromDB = async (field, value) => {
  //  500ms asinxron gözləmə mexanizmi
  await new Promise((resolve) => setTimeout(resolve, 500));

  const lowerValue = value.toLowerCase().trim();

  if (field === "email") {
    // E-poçtun bazada olub-olmamasını yoxlayır
    const isEmailTaken = registeredUsers.some((u) => u.email.toLowerCase() === lowerValue);
    return { available: !isEmailTaken, message: isEmailTaken ? "E-poçt artıq qeydiyyatdan keçib" : "" };
  }

  if (field === "username") {
    // İstifadəçi adının bazada olub-olmamasını yoxlayır
    const isUsernameTaken = registeredUsers.some((u) => u.username.toLowerCase() === lowerValue);
    return { available: !isUsernameTaken, message: isUsernameTaken ? "İstifadəçi adı mövcuddur" : "" };
  }

  return { available: true, message: "" };
};