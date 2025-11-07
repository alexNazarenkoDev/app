import axios from "axios";

export const API = axios.create({
    baseURL: "https://app.budnik.site/wp-json",
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("jwt");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});