import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginUser } from "../api/auth";

export const useAuthStore = create((set) => ({
    userId: null,
    loading: false,

    // Завантажуємо токен при старті
    loadUser: async () => {
        const storedId = await AsyncStorage.getItem("userId");
        if (storedId) {
            set({ userId: storedId });
        }
    },

    login: async (email, password) => {
        set({ loading: true });
        try {
            const data = await loginUser(email, password);

            await AsyncStorage.setItem("userId", data.id);

            set({
                userId: data.id,
                loading: false,
            });

            return true;
        } catch (e) {
            set({ loading: false });
            return false;
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem("userId");
        set({ userId: null });
    },
}));
