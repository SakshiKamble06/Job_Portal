
import API from "./api";

// Register
export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

// Login
export const loginUser = async (loginData) => {
  const response = await API.post("/auth/login", loginData);
  return response.data;
};

// Get logged-in user
export const getUserInfo = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};

// Admin: Get all users
export const getAllUsers = async () => {
  const response = await API.get("/auth/all");
  return response.data;
};

export const logoutUser = async () => {
  const response = await API.post("/auth/logout");
  return response.data;
};