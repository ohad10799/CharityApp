// ... הקוד הקיים שלך ...

// --- פונקציות ניהול פריטים (הוסף מכאן) ---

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