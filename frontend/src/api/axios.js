import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Lấy token từ localStorage
const getAccessToken = () => localStorage.getItem("accessToken");
const getRefreshToken = () => localStorage.getItem("refreshToken");

// REQUEST INTERCEPTOR
api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  console.log("Request:", config.url);
  return config;
});

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ❗ nếu accessToken hết hạn → gọi refresh
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = getRefreshToken();

        // gọi API refresh token
        const res = await axios.post(
          "http://localhost:5000/api/users/refresh-token",
          { token: refreshToken }
        );

        const newAccessToken = res.data.accessToken;

        // lưu token mới
        localStorage.setItem("accessToken", newAccessToken);

        // gắn lại token vào request cũ
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // gọi lại request cũ
        return api(originalRequest);

      } catch (err) {
        console.error("Refresh token expired",err);

        // logout luôn
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        window.location.href = "/login"; // redirect
      }
    }

    console.error("API Error:", error.response?.data);
    return Promise.reject(error);
  }
);

export default api;