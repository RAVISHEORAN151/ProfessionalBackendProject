import api from "../../services/api";

// Get comments for a video
export const getVideoComments = async (
  videoId,
  page = 1,
  limit = 10
) => {
  const response = await api.get(`/comments/${videoId}`, {
    params: { page, limit },
  });

  return response.data;
};

// Add a new comment
export const addComment = async (videoId, content) => {
  const response = await api.post(`/comments/${videoId}`, {
    content,
  });

  return response.data;
};

// Update an existing comment
export const updateComment = async (commentId, updatedContent) => {
  const response = await api.patch(`/comments/c/${commentId}`, {
    updatedContent,
  });

  return response.data;
};

// Delete an existing comment
export const deleteComment = async (commentId) => {
  const response = await api.delete(`/comments/c/${commentId}`);

  return response.data;
};