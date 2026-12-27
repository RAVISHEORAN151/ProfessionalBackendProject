import api from "../../services/api"

export const getChannelProfile = async(username) => {
    const response = await api.get(`/users/c/${username}`);
    return response.data;
};

export const getChannelVideos = async(userId, page=1, limit = 10) => {
    const response = await api.get(`/videos`, {
        params: {
            userId,
            page,
            limit,
        }
    });

    return response.data;
}

export const getChannelPlaylists = async(userId, page=1, limit = 10) => {

   const response = await api.get(`/playlist/user/${userId}`, {
        params: {
            page,
            limit,
        }
    });

    return response.data;
}

export const getChannelTweets = async(userId, page=1, limit=10) => {
    const response = await api.get(`/tweets/user/${userId}`, {
        params: {
            page,
            limit,
        }
    });

    return response.data;

}

export const toggleSubscription = async (channelId) => {
  const response = await api.post(`/subscriptions/c/${channelId}`);
  return response.data;
};

export const getChannelSubscriptions = async(channelId, page=1, limit=10) => {

     const response = await api.get(`/subscriptions/c/${channelId}`, {
        params: {
           page,
           limit,
        }
    });

    return response.data;

}