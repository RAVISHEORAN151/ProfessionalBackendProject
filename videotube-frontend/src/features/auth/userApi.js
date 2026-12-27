import api from "../../services/api";

// Register a new user
export const registerUser = async (userData) => {
  const formData = new FormData();

  formData.append("fullName", userData.fullName);
  formData.append("email", userData.email);
  formData.append("username", userData.username);
  formData.append("password", userData.password);

  if (userData.avatar?.[0]) {
    formData.append("avatar", userData.avatar[0]);
  }

  if (userData.coverImage?.[0]) {
    formData.append("coverImage", userData.coverImage[0]);
  }

  const response = await api.post("/users/register", formData);

  return response.data;
};

// Login user
export const loginUser = async ({ username, password }) => {
  const loginValue = username.trim();
  const key = loginValue.includes("@") ? "email" : "username";

  const response = await api.post("/users/login", {
    [key]: loginValue,
    password,
  });

  return response.data;
};