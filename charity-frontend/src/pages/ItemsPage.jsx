import React, { useState, useEffect } from "react";
import { fetchItems, createItem, updateItem, deleteItem } from "../api/api";
import ItemForm from "../components/ItemForm";
import "./ItemsPage.css";

function ItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Search filters
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async (query = "", category = "all") => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchItems({
        query,
        category: category === "all" ? "" : category
      });
      setItems(result);
    } catch (err) {
      setError("Failed to load items: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    loadItems(searchQuery, searchCategory);
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleFormSubmit = async (itemData) => {
    setError("");
    setSuccessMessage("");

    try {
      if (editingItem) {
        await updateItem(editingItem.id, itemData);
        setSuccessMessage("Item updated successfully!");
      } else {
        await createItem(itemData);
        setSuccessMessage("Item created successfully!");
      }

      setShowForm(false);
      setEditingItem(null);
      loadItems(searchQuery, searchCategory);

      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError("Failed to save item: " + err.message);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    setError("");
    setSuccessMessage("");

    try {
      await deleteItem(itemId);
      setSuccessMessage("Item deleted successfully!");
      loadItems(searchQuery, searchCategory);

      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError("Failed to delete item: " + err.message);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  return (
    <div className="items-page">
      <div className="items-header">
        <h1>Items Management</h1>
        <button className="btn btn-add" onClick={handleAddItem}>
          + Add New Item
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <div className="search-section">
        <input
          type="text"
          placeholder="Search by title or summary..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        />

        <select
          value={searchCategory}
          onChange={(e) => setSearchCategory(e.target.value)}
          className="category-select"
        >
          <option value="all">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Books">Books</option>
          <option value="Clothing">Clothing</option>
          <option value="Furniture">Furniture</option>
          <option value="Toys">Toys</option>
          <option value="Other">Other</option>
        </select>

        <button className="btn btn-search" onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading items...</div>
      ) : (
        <div className="items-list">
          {items.length === 0 ? (
            <div className="no-items">No items found. Add your first item!</div>
          ) : (
            <table className="items-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Charity ID</th>
                  <th>Title</th>
                  <th>Summary</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.charityid}</td>
                    <td>{item.title}</td>
                    <td>{item.summary || "-"}</td>
                    <td>{item.category || "-"}</td>
                    <td>
                      <span className={`status-badge ${item.isloaned ? "loaned" : "available"}`}>
                        {item.isloaned ? "Loaned" : "Available"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-action btn-edit"
                        onClick={() => handleEditItem(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {showForm && (
        <ItemForm
          item={editingItem}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
}

export default ItemsPage;

