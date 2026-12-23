import api from "./api";
import type { CreateUserPayload, LoginPayload } from "../types/user";

// backend: app.use('/api', UserRoute)
// api.ts madhe baseURL = "/api" ahe, mhanun ithe fakt route cha path

export const createUser = (payload: CreateUserPayload) =>
  api.post("/create/user", payload);

export const getAllListview = () => api.get("/getlistview");

export const loginUser = (payload: LoginPayload) => api.post("/login", payload);
