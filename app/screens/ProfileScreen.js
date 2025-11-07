import React, { useEffect, useState } from "react";
import { View, Text, Button, ActivityIndicator } from "react-native";
import { API } from "../api/axios";
import { useAuthStore } from "../store/authStore";

export default function ProfileScreen({ navigation }) {
    const [student, setStudent] = useState(null);
    const userId = useAuthStore((state) => state.userId);
    const logout = useAuthStore((state) => state.logout);

    useEffect(() => {
        // Якщо немає userId, редіректимо на Login
        if (!userId) {
            navigation.reset({
                index: 0,
                routes: [{ name: "Login" }],
            });
            return;
        }

        // Завантаження даних студента
        API.get(`/edu/v1/students?user_id=${userId}`)
            .then(res => setStudent(res.data[0]))
            .catch(console.log);
    }, [userId]);

    if (!student) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <Text>Loading...</Text>
            </View>
        );
    }

    const handleLogout = async () => {
        await logout(); // очищає AsyncStorage та Zustand
        navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
        });
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>ID: {student.user_id}</Text>
            <Text>ПІБ: {student.full_name}</Text>
            <Text>Група: {student.group_name}</Text>
            <Text>Курс: {student.course}</Text>
            <Text>Факультет: {student.faculty}</Text>
            <Text>Спеціальність: {student.specialty}</Text>
            <Text>Телефон: {student.phone}</Text>
            <Button title="Logout" onPress={handleLogout} />
        </View>
    );
}
