import api from "./api";

export const getVendorReviews = () => {
  return api.get("/reviews/vendor", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

export const createReview = (data) => {
  return api.post("/reviews", data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};