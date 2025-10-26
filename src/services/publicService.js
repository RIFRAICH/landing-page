import apiClient from "./apiClient";

export const registerToNewsletter = async (email) => {
  try {
    const response = await apiClient.post("/public/lead", {
      email,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
