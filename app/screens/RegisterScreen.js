import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";
import { API } from "../api/axios";

export default function RegisterScreen({ navigation }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit() {
        try {
            const res = await API.post("/app/v1/register", {
                key: "MY_SUPER_SECRET_KEY_123",
                email,
                password,
                name,
            });
            console.log("User registered:", res.data);
            Alert.alert("Успіх", "Реєстрація пройшла успішно");
            navigation.navigate("Login");
        } catch (err) {
            console.log("Registration error:", err.response?.data || err);
            Alert.alert("Помилка", "Не вдалося зареєструвати користувача");
        }
    }

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
                style={styles.input}
            />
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
            <Button title="Register" onPress={handleSubmit} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10 },
});
