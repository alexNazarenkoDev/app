import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuthStore = create((set) => ({
    token: null,
    setToken: async (newToken) => {
        set({ token: newToken });
        if (newToken) {
            await AsyncStorage.setItem('token', newToken);
        } else {
            await AsyncStorage.removeItem('token');
        }
    },
    loadToken: async () => {
        const token = await AsyncStorage.getItem('token');
        set({ token });
    },
    login: async (email, password) => {
        // твій запит на API
        const fakeToken = '123456'; // заміна
        await AsyncStorage.setItem('token', fakeToken);
        set({ token: fakeToken });
        return true;
    },
}));
