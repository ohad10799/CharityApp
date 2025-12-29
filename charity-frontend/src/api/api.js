const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

// --- פונקציות לקוח (User) ---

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
// --- פונקציות מנהל ---

export const loginManager = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/managers/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();
    if (response.ok) return { success: true, data };
    return { success: false, error: data.message };
  } catch (error) {
    return { success: false, error: "Server error" };
  }
};

export const registerManager = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/managers/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    // טיפול במקרה של 404 (עמותה לא נמצאה)
    if (response.status === 404 && data.code === "CHARITY_NOT_FOUND") {
      return { success: false, isCharityError: true, message: data.message };
    }

    if (response.ok) return { success: true, data };
    return { success: false, message: data.message };
  } catch (error) {
    return { success: false, message: "Server error" };
  }
};

// פונקציה חדשה: שליפת פריטים לפי עמותה
export const getManagerItems = async (charityId) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/managers/my-items?charityId=${charityId}`);
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// הוספת פריט
export const addItem = async (itemData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/managers/add-item`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData),
    });
    return await response.json();
  } catch (error) {
    return { success: false, error: "Server error" };
  }
};

// עדכון פריט
export const updateItem = async (id, itemData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/managers/update-item/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData),
    });
    return await response.json();
  } catch (error) {
    return { success: false, error: "Server error" };
  }
};

// מחיקת פריט
export const deleteItem = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/managers/delete-item/${id}`, {
      method: 'DELETE',
    });
    return await response.json();
  } catch (error) {
    return { success: false, error: "Server error" };
  }
};