import api from "../api/axios";

// Helper to parse JWT token
export const parseToken = (token) => {
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch (error) {
    console.log("bug", error)
    return null;
  }
};

// LOGIN
export const login = async (email, password) => {
  const res = await api.post("/user/login", {
    email,
    password
  });

  localStorage.setItem("accessToken", res.data.accessToken);
  localStorage.setItem("refreshToken", res.data.refreshToken);

  // (optional) lưu user
  localStorage.setItem("user", JSON.stringify(res.data.user));

  return res.data;
};

// REGISTER
export const register = async (data) => {
  return await api.post("/user/register", data);
};

// LOGOUT
export const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
};