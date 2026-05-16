import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8005", // backend URL
});

export const fetchReviews = (params) =>
  API.get("/reviews", { params });

export const fetchProductAnalytics = (id) =>
  API.get(`/analytics/product/${id}`);

export const fetchPlatformAnalytics = (id) =>
  API.get(`/analytics/platform/${id}`);

export const fetchProducts = () => API.get("/products");