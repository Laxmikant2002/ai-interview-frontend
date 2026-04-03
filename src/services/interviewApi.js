import axios from "axios";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const apiClient = axios.create({
  baseURL: API_BASE_URL
});

export async function fetchQuestion(topic) {
  const response = await apiClient.post("/api/ask", { topic });
  return response.data;
}

export async function submitEvaluation(payload) {
  const response = await apiClient.post("/api/evaluate", payload);
  return response.data;
}

export async function fetchAttempts(topic, limit = 8) {
  const response = await apiClient.get("/api/attempts", {
    params: { topic, limit }
  });
  return Array.isArray(response.data?.attempts) ? response.data.attempts : [];
}
