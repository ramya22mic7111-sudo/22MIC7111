

const BASE_URL = "/api/notifications";

export const getNotifications = async (page = 1, limit = 20, type = "") => {
  try {
    let url = `${BASE_URL}?page=${page}&limit=${limit}`;

    if (type) {
      url += `&notification_type=${type}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};