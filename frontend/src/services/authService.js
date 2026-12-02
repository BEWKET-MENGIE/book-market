
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000/api"
).replace(/\/+$/, "");

const TOKEN_KEY = "evangadi-book-store-token";

export function getStoredToken() {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function clearStoredToken() {
  window.localStorage.removeItem(TOKEN_KEY);
}

async function request(path, body, method = "POST") {
  const token = getStoredToken();
  const response = await fetch(`${API_URL}${path}`, {
    method,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || `Authentication failed: ${response.status}`
    );
  }

  return result;
}

export async function loginUser(credentials) {
  if (!credentials?.email || !credentials?.password) {
    throw new Error("Email and password are required.");
  }

  const result = await request("/auth/login", credentials);
  if (result.data?.token) {
    window.localStorage.setItem(TOKEN_KEY, result.data.token);
  }
  return result.data ?? result;
}

export async function registerUser(details) {
  if (!details?.fullName || !details?.email || !details?.password) {
    throw new Error("Full name, email, and password are required.");
  }

  const result = await request("/auth/register", details);
  if (result.data?.token) {
    window.localStorage.setItem(TOKEN_KEY, result.data.token);
  }
  return result.data ?? result;
}

export async function logoutUser() {
  clearStoredToken();
  return true;
}

export async function getCurrentUser() {
  const token = getStoredToken();
  if (!token) return null;

  const response = await fetch(`${API_URL}/auth/me`, {
    credentials: "include",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Unable to retrieve user: ${response.status}`);
  }

  const result = await response.json();
  return result.data?.user ?? result.data ?? result;
}
