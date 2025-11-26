import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/AddItemsPage.css";
import AddItemPopup from "../component/AddItemPopup";

const AddItemsPage = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [popupOpen, setPopupOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchItems = async () => {
    try {
      const res = await fetch("http://localhost:3000/server/store/get/items");
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to fetch items");
      }
      const data = await res.json();
      if (!data.msg || !Array.isArray(data.msg)) {
        throw new Error("Invalid data format from server");
      }
  
      const arr = data.msg.map(m => ({
        id: m.items.ROWID,
        name: m.items.Name,
        desc: m.items.Description,
        price: m.items.Price
      }));
  
      setItems(arr);
  
    } catch (err) {
      alert(err.message || "Network error! Unable to fetch items.");
    }
  };
  

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
  
    try {
      const res = await fetch(`http://localhost:3000/server/store/delete/items/${id}`, {
        method: "DELETE"
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Unable to delete item");
      }
      await res.json();
      setItems(prev => prev.filter(i => i.id !== id));
      alert("Item deleted successfully!");
  
    } catch (err) {
      alert(err.message || "Network error! Try again.");
    }
  };
  

  return (
    <div className="items-page">

      <div className="items-header">
        <button className="back-btn" onClick={() => navigate("/")}><i className="fa-solid fa-arrow-left"></i></button>
        <h1>All Items</h1>

        <button className="add-item-btn" onClick={() => {
          setEditData(null);
          setPopupOpen(true);
        }}>
          Add Item
        </button>
      </div>

      <table className="items-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price (₹)</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.desc}</td>
              <td>{item.price}</td>
              <td>
                <button 
                  className="edit-btn1" 
                  onClick={() => {
                    setEditData(item);
                    setPopupOpen(true);
                  }}>
                  <i className="fa-solid fa-pen"></i>
                </button>

                <button 
                  className="delete-btn1" 
                  onClick={() => handleDelete(item.id)}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

      {popupOpen && (
        <AddItemPopup 
          close={() => {
            setPopupOpen(false);
            setEditData(null);
          }}
          refresh={fetchItems}
          editData={editData}
        />
      )}

    </div>
  );
};

export default AddItemsPage;
