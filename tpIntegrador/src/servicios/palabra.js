import { api } from "./api";

export const palabraExiste = async (word) => {
  const response = await api.get("/api/validate", {
    params: { word },
  });
  return response.data.exists;
};