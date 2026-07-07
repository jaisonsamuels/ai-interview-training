import api from "./api";

// Called right after Firebase signup to create the matching Mongo profile.
export const registerProfile = (name, photo) =>
  api.post("/auth/register", { name, photo }).then((res) => res.data.data);

// Called right after Firebase login to fetch/sync the Mongo profile.
export const loginProfile = () =>
  api.post("/auth/login").then((res) => res.data.data);

export const logoutProfile = () => api.post("/auth/logout").then((res) => res.data.data);

export const getMyProfile = () => api.get("/auth/me").then((res) => res.data.data);
