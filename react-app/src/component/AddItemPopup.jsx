import React, { useState, useEffect } from "react";
import "../style/AddItemPopup.css";

const AddItemPopup = ({ close, refresh, editData }) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setDesc(editData.desc);
      setPrice(editData.price);
    }
  }, [editData]);

  const validate = () => {
    let err = {};

    if (!name.trim()) err.name = "Item name required!";
    if (!desc.trim()) err.desc = "Description required!";
    if (!price || price <= 0) err.price = "Price must be greater than 0";

    setErrors(err);

    return Object.keys(err).length === 0; 
  };

  const handleAdd = async () => {
    if (!validate()) return;
  
    const data = {
      Name: name.trim(),
      Description: desc.trim(),
      Price: Number(price)
    };
  
    try {
      const res = await fetch("http://localhost:3000/server/store/insert/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Something went wrong!");
      }
      const result = await res.json();
  
      alert("Item added successfully!");
      refresh();
      close();
  
    } catch (err) {
      alert(err.message || "Network error, please try again!");
    }
  };
  

  const handleEdit = async () => {
    if (!validate()) return;
  
    const data = {
      Name: name.trim(),
      Description: desc.trim(),
      Price: Number(price)
    };
  
    try {
      const res = await fetch(`http://localhost:3000/server/store/update/items/${editData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Unable to update item!");
      }
  
      await res.json();
  
      alert("Item updated successfully!");
      refresh();
      close();
  
    } catch (err) {
      alert(err.message || "Network error! Please try again.");
    }
  };
  
  return (
    <div className="popup-bg">
      <div className="popup-box">
        <h2>{editData ? "Edit Item" : "Add New Item"}</h2>

        <input
          type="text"
          placeholder="Item Name"
          value={name}
          className={errors.name ? "error-input" : ""}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="error-text">{errors.name}</p>}

        <input
          type="text"
          placeholder="Description"
          value={desc}
          className={errors.desc ? "error-input" : ""}
          onChange={(e) => setDesc(e.target.value)}
        />
        {errors.desc && <p className="error-text">{errors.desc}</p>}

        <input
          type="text"
          placeholder="Price"
          value={price}
          className={errors.price ? "error-input" : ""}
          onChange={(e) => {
            const val = e.target.value;
            if (/^\d*$/.test(val)) {
              setPrice(val);
            }
          }}
/>

        {errors.price && <p className="error-text">{errors.price}</p>}

        <div className="popup-buttons">
          <button className="cancel-btn" onClick={close}>Cancel</button>

          {editData ? (
            <button className="submit-btn" onClick={handleEdit}>Update</button>
          ) : (
            <button className="submit-btn" onClick={handleAdd}>Add Item</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddItemPopup;
