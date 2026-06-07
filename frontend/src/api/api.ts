import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getBTCPrice = async () => {
  const response = await api.get("/api/btc-price");
  return response.data;
};
 
export const getBalance = async () => {
  const response = await api.get("/api/balance");
  return response.data;
};

export const getPositions = async () => {
  const response = await api.get("/api/positions");
  return response.data;
};


export const getStats = async () => {
  const response = await api.get("/api/stats");
  return response.data;
};

export const getTradeHistory = async () => {
  const response = await api.get("/api/trade-history");
  return response.data;
}; 


export default api;