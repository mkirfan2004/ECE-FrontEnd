import api from "./api";

export const getNotifications = () => api.get("/notifications");

export const getAllNotifications = () => api.get("/notifications/all");

export const markAllRead = () => api.put("/notifications/mark-all-read");

export const clearAllNotifications = () => api.put("/notifications/clear-all");

export const deleteNotification = (id) => api.delete(`/notifications/${id}`);