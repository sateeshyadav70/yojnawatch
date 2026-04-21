import axios from "axios";

// Create axios instance
const API = axios.create({
  baseURL: " http://localhost:5174/",
});

// ✅ GET all funds
export const getFunds = async () => {
  const res = await API.get("/funds");
  return res.data;
};

// ✅ UPDATE fund (admin use)
export const updateFund = async (id, data) => {
  const res = await API.put(`/funds/${id}`, data);
  return res.data;
};

// ✅ CREATE fund (optional)
export const createFund = async (data) => {
  const res = await API.post("/funds", data);
  return res.data;
};

// ✅ Optional: generic apiFetch helper
export const apiFetch = async (endpoint, method = "GET", data = null) => {
  const res = await API({
    url: endpoint,
    method,
    data,
  });
  return res.data;
};
