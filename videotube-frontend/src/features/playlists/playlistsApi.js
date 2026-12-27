import api from "../../services/api";

// Create a new playlist
export const createPlaylist = async (playlistData) => {
  const response = await api.post("/playlist", playlistData);
  return response.data;
};

// Get a playlist by ID
export const getPlaylistById = async (playlistId) => {
  const response = await api.get(`/playlist/${playlistId}`);
  return response.data;
};

// Get playlists created by a user
export const getUserPlaylists = async (
  userId,
  page = 1,
  limit = 10
) => {
  const response = await api.get(`/playlist/user/${userId}`, {
    params: { page, limit },
  });

  return response.data;
};

// Update playlist details
export const updatePlaylist = async (playlistId, playlistData) => {
  const response = await api.patch(
    `/playlist/${playlistId}`,
    playlistData
  );

  return response.data;
};

// Delete a playlist
export const deletePlaylist = async (playlistId) => {
  const response = await api.delete(`/playlist/${playlistId}`);
  return response.data;
};

// Add a video to a playlist
export const addVideoToPlaylist = async (videoId, playlistId) => {
  const response = await api.patch(
    `/playlist/add/${videoId}/${playlistId}`
  );

  return response.data;
};

// Remove a video from a playlist
export const removeVideoFromPlaylist = async (videoId, playlistId) => {
  const response = await api.patch(
    `/playlist/remove/${videoId}/${playlistId}`
  );

  return response.data;
};