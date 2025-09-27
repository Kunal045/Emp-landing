import axios from "axios";

const api = axios.create({
  baseURL: "/api/emp",
});

export const addEmp = (emp) => api.post("/add", emp).then((r) => r.data);
export const getEmp = (id) => api.get(`/${id}`).then((r) => r.data);
export const updateEmp = (id, emp) =>
  api.put(`/update/${id}`, emp).then((r) => r.data);
export const deleteEmp = (id) =>
  api.delete(`/delete/${id}`).then((r) => r.data);
