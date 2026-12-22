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

// --- עדכון פונקציית החיפוש הקיימת ---
export async function searchAPI(filters) {
  const params = new URLSearchParams();

  if (filters.query) params.append("query", filters.query);
  if (filters.category && filters.category !== "all") params.append("category", filters.category);
  if (filters.charityId && filters.charityId !== "all") params.append("charityId", filters.charityId);
  if (filters.status && filters.status !== "all") params.append("status", filters.status);

  try {
    const res = await fetch(`${API_BASE_URL}/api/search?${params.toString()}`);
    return await res.json();
  } catch (error) {
    console.error("Search API Error:", error);
    return [];
  }
}

// --- פונקציה חדשה: קבלת רשימת עמותות לסינון ---
export async function getCharitiesList() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/charities-list`);
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
// --- פונקציות מנהל ---

// Sends a manager request with the token that proves who the manager is
const managerFetch = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}/api/managers${path}`, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  // The token is missing, invalid or expired: go back to the login page
  if (response.status === 401) {
    localStorage.removeItem("manager");
    localStorage.removeItem("token");
    window.location.href = "/manager-login";
  }
  return response;
};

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
export const getManagerItems = async () => {
  try {
    const res = await managerFetch('/my-items');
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
    const response = await managerFetch('/add-item', {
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
    const response = await managerFetch(`/update-item/${id}`, {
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
    const response = await managerFetch(`/delete-item/${id}`, {
      method: 'DELETE',
    });
    return await response.json();
  } catch (error) {
    return { success: false, error: "Server error" };
  }
};

