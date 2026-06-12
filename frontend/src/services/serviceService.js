import api from "./api";

export const getServices = () => {
  return api.get("/services");
};

export const getServiceById = (id) => {
  return api.get(`/services/${id}`);
};