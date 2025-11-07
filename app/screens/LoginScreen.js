import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, Alert } from "react-native";
import { useAuthStore } from "../store/authStore";

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const login = useAuthStore((state) => state.login);

    async function handleSubmit() {
        const ok = await login(email, password);
        if (ok) {
            navigation.navigate("Profile");
        } else {
            Alert.alert("Помилка", "Невірний email або пароль");
        }
    }

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
            />
            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
            />
            <Button title="Login" onPress={handleSubmit} />
            <Text style={styles.link} onPress={() => navigation.navigate("Register")}>
                Ще немає акаунту? Зареєструватися
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10 },
    link: { marginTop: 10, color: "blue" },
});
