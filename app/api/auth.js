const API_URL = "https://app.budnik.site/wp-json/app/v1";
const SECRET = "MY_SUPER_SECRET_KEY_123";

// ✅ Login by email
export async function loginUser(email) {
    const res = await fetch(`${API_URL}/login-by-email`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            key: SECRET
        })
    });

    const data = await res.json();

    if (!res.ok || data.error) {
        throw new Error(data.error || "Login failed");
    }

    // ✅ data = { id, email, name, roles, meta }
    return data;
}

// ✅ Fetch user data
export async function getCurrentUser(userId) {
    const res = await fetch(`${API_URL}/user?id=${userId}&key=${SECRET}`);

    const data = await res.json();

    if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to load user");
    }

    return data;
}
