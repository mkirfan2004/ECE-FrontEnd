import api from "./api";

// GET ALL SERVICES
export const getServices = () => {
  return api.get("/services");
};

// GET SINGLE SERVICE
export const getServiceById = (id) => {
  return api.get(`/services/${id}`);
};

// GET VENDOR SERVICES
export const getMyServices = (vendorId) => {
  return api.get(`/services/my-services/${vendorId}`);
};

// UPDATE SERVICE
export const updateService = (id, data) => {
  return api.put(`/services/${id}`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

// DELETE SERVICE
export const deleteService = (id) => {
  return api.delete(`/services/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};