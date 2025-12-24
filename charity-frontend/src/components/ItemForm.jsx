import React, { useState, useEffect } from "react";
import "./ItemForm.css";

function ItemForm({ item, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    charityId: "",
    title: "",
    summary: "",
    category: "",
    isLoaned: false
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (item) {
      setFormData({
        charityId: item.charityid || "",
        title: item.title || "",
        summary: item.summary || "",
        category: item.category || "",
        isLoaned: item.isloaned || false
      });
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.charityId) {
      newErrors.charityId = "Charity ID is required";
    }

    if (!formData.title || formData.title.trim() === "") {
      newErrors.title = "Title is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit({
      charityId: parseInt(formData.charityId),
      title: formData.title.trim(),
      summary: formData.summary.trim(),
      category: formData.category.trim(),
      isLoaned: formData.isLoaned
    });
  };

  return (
    <div className="item-form-modal">
      <div className="item-form-content">
        <h2>{item ? "Edit Item" : "Add New Item"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="charityId">Charity ID *</label>
            <input
              type="number"
              id="charityId"
              name="charityId"
              value={formData.charityId}
              onChange={handleChange}
              className={errors.charityId ? "error" : ""}
            />
            {errors.charityId && <span className="error-message">{errors.charityId}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={errors.title ? "error" : ""}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="summary">Summary</label>
            <textarea
              id="summary"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <input
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g., Electronics, Books, Clothing"
            />
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="isLoaned"
                checked={formData.isLoaned}
                onChange={handleChange}
              />
              Currently Loaned
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {item ? "Update Item" : "Create Item"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ItemForm;

