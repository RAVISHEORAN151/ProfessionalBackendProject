import api from "../../services/api";


export const getWatchHistory = async (page = 1, limit = 10) => {
  const response = await api.get("/users/history", {
    params: { page, limit },
  });

  return response.data;
};