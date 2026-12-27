import axios from "axios";

const api = axios.create({
  baseURL: "/api/v1",
  withCredentials: true,
});

// When the access token expires, refresh it once and repeat the request.
let refreshing = null;

api.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error;
  const skip = /\/users\/(login|register|refresh-token|logout)/.test(config?.url || "");

  if (response?.status !== 401 || config._retry || skip) throw error;

  config._retry = true;
  refreshing ??= api.post("/users/refresh-token").finally(() => {
    refreshing = null;
  });

  try {
    await refreshing;
  } catch {
    throw error;
  }

  return api(config);
});

export default api;
