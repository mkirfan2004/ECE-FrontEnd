import api from "./api";

// REGISTER OTP
export const sendRegisterOtp = (data) => {
  return api.post("/auth/register/send-otp", data);
};

export const verifyRegisterOtp = (data) => {
  return api.post("/auth/register/verify-otp", data);
};

// Old register backup
export const registerUser = (data) => {
  return api.post("/auth/register", data);
};

// LOGIN
export const loginUser = (data) => {
  return api.post("/auth/login", data);
};

// FORGOT PASSWORD OTP
export const sendForgotPasswordOtp = (data) => {
  return api.post("/auth/forgot-password/send-otp", data);
};

export const verifyForgotPasswordOtp = (data) => {
  return api.post("/auth/forgot-password/verify-otp", data);
};

export const resetPassword = (data) => {
  return api.post("/auth/forgot-password/reset", data);
};