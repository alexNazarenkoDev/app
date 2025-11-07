import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react'; // <- додано useEffect
import { View, Text } from 'react-native';
import Login from './screens/LoginScreen';
import Register from './screens/RegisterScreen';
import { useAuthStore } from './store/authStore';

export default function App() {
    const loadToken = useAuthStore((state) => state.loadToken);

    useEffect(() => {
        loadToken(); // завантажуємо токен при старті
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Welcome to Expo App!</Text>
            <Login />
            <Register />
            <StatusBar style="auto" />
        </View>
    );
}