import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

export const getBeautyProducts = async (limit = 20, skip = 0) => {
  // Beauty / Makeup / Skin care categories exist in dummyjson
  // You can switch category if needed: 'beauty', 'makeup', 'fragrances', 'skincare'
  const { data } = await api.get(`/products/category/beauty?limit=${limit}&skip=${skip}`);
  return data.products || [];
};

export const getProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export default api;
