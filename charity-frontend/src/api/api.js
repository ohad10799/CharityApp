export async function registerUser(data) {
  try {
    const response = await fetch("http://localhost:3000/api/register", {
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
    const response = await fetch("http://localhost:3000/api/login", {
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

const res = await fetch(`http://localhost:3001/api/search?${params.toString()}`);
const data = await res.json();
return data.items;
}



