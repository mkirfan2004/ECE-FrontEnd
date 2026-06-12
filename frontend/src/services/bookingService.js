import api from "./api";

// Create Booking
export const createBooking = async (data) => {
  const token = localStorage.getItem("token");

  return api.post("/bookings", data, {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });
};

// Get All Bookings
export const getBookings = async () => {
  const token = localStorage.getItem("token");

  return api.get("/bookings", {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });
};

// Get My Bookings
export const getMyBookings = async () => {
  const token = localStorage.getItem("token");

  return api.get("/bookings/my-bookings", {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });
};