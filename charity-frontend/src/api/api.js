const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

export async function registerUser(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    return await response.json();
  } catch (err) {
    return { success: false, error: "Server error" };
  }
}

export async function loginUser(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    return await response.json();
  } catch (err) {
    return { success: false, error: "Server error" };
  }
}

export async function searchAPI(query, category) {
  const params = new URLSearchParams();

  if (query) params.append("query", query);
  if (category !== "all") params.append("category", category);

  const res = await fetch(
    `${API_BASE_URL}/api/search?${params.toString()}`
  );
  const data = await res.json();
  return data.items;
}

// --- הוסף את החלק הזה לקובץ api.js ---

// פונקציה להתחברות מנהל
export const loginManager = async (credentials) => {
  try {
    // שים לב: וודא שהנתיב הזה (/api/managers/login) תואם לשרת שלך!
    const response = await fetch('http://localhost:5000/api/managers/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    // נניח שהשרת מחזיר שדה success או token
    if (response.ok) {
      return { success: true, data };
    } else {
      return { success: false, error: data.message || "Manager login failed" };
    }
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: "Server error" };
  }
};

// פונקציה להרשמת מנהל
export const registerManager = async (userData) => {
  try {
    // שים לב: וודא שהנתיב הזה (/api/managers/register) תואם לשרת שלך!
    const response = await fetch('http://localhost:5000/api/managers/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return { success: false, message: data.message || "Manager registration failed" };
    }
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, message: "Server error" };
  }
};