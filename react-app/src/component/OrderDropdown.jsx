import React, { useEffect, useState } from "react";
import "../style/Order.css";

export const OrderDropdown = ({ fetchOrders, close }) => {
  const [items, setItems] = useState([]);
  const [rows, setRows] = useState([{ itemId: "", qty: 1 }]);

  useEffect(() => {
    const getItems = async () => {
      try {
        const res = await fetch("http://localhost:3000/server/store/get/items");
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || "Failed to load items");
        }
  
        const data = await res.json();
        if (!data.msg || !Array.isArray(data.msg)) {
          throw new Error("Invalid data format from server");
        }
        const arr = data.msg.map(m => ({
          name: m.items.Name,
          price: parseInt(m.items.Price),
          id: m.items.ROWID
        }));
  
        setItems(arr);
  
      } catch (err) {
        alert(err.message || "Network error! Unable to fetch items.");
      }
    };
  
    getItems();
  }, []);
  

  const addRow = () => {
    const last = rows[rows.length - 1];

    if (!last.itemId) {
      alert("Please select an item first!");
      return;
    }

    setRows(prev => [...prev, { itemId: "", qty: 1 }]);
  };

  const removeRow = (index) => {
    if (rows.length === 1) return;
    setRows(prev => prev.filter((_, i) => i !== index));
  };

  const updateItem = (index, itemId) => {
    setRows(prev => {
      const updated = [...prev];
      updated[index].itemId = itemId;
      return updated;
    });
  };

  const updateQty = (index, qty) => {
    setRows(prev => {
      const updated = [...prev];
      updated[index].qty = Number(qty);
      return updated;
    });
  };

  const getTotal = () => {
    return rows.reduce((sum, row) => {
      const item = items.find(i => i.id === row.itemId);
      return item ? sum + row.qty * item.price : sum;
    }, 0);
  };

  const handleOrder = async () => {
    if (rows.some(r => !r.itemId)) {
      alert("Please select an item in every row.");
      return;
    }
  
    if (rows.some(r => r.qty < 1)) {
      alert("Quantity must be at least 1.");
      return;
    }
  
    const ids = rows.map(r => r.itemId);
    const unique = new Set(ids);
    if (unique.size !== ids.length) {
      alert("Duplicate items selected. Please choose different items.");
      return;
    }
  
    if (rows.length === 0) {
      alert("Add at least one item to place an order.");
      return;
    }
    const orderData = {
      Total: getTotal(),
      item: rows.map(r => {
        const item = items.find(i => i.id === r.itemId);
        return {
          itemId: r.itemId,
          qty: r.qty,
          sum: r.qty * item.price
        };
      })
    };
    try {
      const res = await fetch("http://localhost:3000/server/store/create/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Unable to place the order");
      }
      await res.json();
      fetchOrders(); 
      close();       
      alert("Order placed successfully!");
  
    } catch (err) {
      alert(err.message || "Network error! Please try again.");
    }
  };
  
  

  return (
    <div className="order-dropdown">

      {rows.map((row, index) => (
        <div key={index} className="order-row">

          
          <select value={row.itemId} onChange={(e) => updateItem(index, e.target.value)} className="dropdown11">
            <option value="">Select Item</option>

            {items.filter(item => {
                const selectedIds = rows.map(r => r.itemId);
                selectedIds[index] = null; 
                return !selectedIds.includes(item.id);
              })
              .map(item => (
                <option key={item.id} value={item.id}>
                  {item.name} — ₹{item.price}
                </option>
              ))
            }
          </select>

          <input
            type="number" min="1" value={row.qty} className="qty-input" onChange={(e) => updateQty(index, e.target.value)}/>

          <button className="btn remove" onClick={() => removeRow(index)}>
            Remove
          </button>
        </div>
      ))}

      <div className="add-row-btn">
        <button className="btn add" disabled={!rows[rows.length - 1].itemId} onClick={addRow}>
          Add Item
        </button>
      </div>

      <hr />

      <div className="total">Total: ₹{getTotal()}</div>

      <div className="buttons">
        <button className="cancel-btn" onClick={close}>Cancel</button>
        <button className="order-btn" onClick={handleOrder}>Order</button>
      </div>

    </div>
  );
};
