import api from "../api/axios.js"; // file bạn vừa tạo

export const getProducts = (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const url = queryString ? `/products?${queryString}` : "/products";
  return api.get(url);
};
export const getProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post("/products", data);
export const updateProduct = (id, data) =>
  api.put(`/products/${id}`, data);
export const deleteProduct = (id) =>
  api.delete(`/products/${id}`);