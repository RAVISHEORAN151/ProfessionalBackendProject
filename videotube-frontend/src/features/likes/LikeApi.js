import api from "../../services/api";

export const toggleVideoLike = async (videoId, config = {}) => {
  const response = await api.post(`/likes/toggle/v/${videoId}`, null, config);
  return response.data;
};

export const getLikedVideos = async (page = 1, limit = 10, config = {}) => {
  const response = await api.get("/likes/videos", {
    params: { page, limit },
    ...config,
  });
  return response.data;
};

export const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || fallback;