import React, { useState } from "react";
import "../style/Order.css";
import { EditOrderModal } from "./EditOrderModal";

export const OrderList = ({ user, orders, setOrders }) => {
  const [editOrder, setEditOrder] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);

  const grouped = orders.reduce((acc, curr) => {
    const id = curr.orders.ROWID;

    if (!acc[id]) {
      acc[id] = {
        orderId: id,
        status: curr.orders.Status,
        total: curr.orders.Total,
        items: [],
      };
    }

    acc[id].items.push({
      name: curr.items.Name,
      qty: curr.order_item.Quantity,
      sum: curr.order_item.Sum,
    });

    return acc;
  }, {});

  const finalOrders = Object.values(grouped);

  const handleStatusUpdate = async (id) => {
    const newStatus = document.getElementById("statusSelect").value;
  
    try {
      const res = await fetch(
        `http://localhost:3000/server/store/update/order/status/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ Status: newStatus }),
        }
      );
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to update order status");
      }
  
      await res.json();
      setOrders((prev) =>
        prev.map((o) =>
          o.orders.ROWID === id
            ? { ...o, orders: { ...o.orders, Status: newStatus } }
            : o
        )
      );
  
      setEditOrder(null);
      alert("Order status updated successfully!");
  
    } catch (err) {
      alert(err.message || "Network error! Please try again.");
    }
  };
  

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
  
    try {
      const res = await fetch(
        `http://localhost:3000/server/store/delete/order/${id}`,
        {
          method: "DELETE",
        }
      );
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to delete the order");
      }
  
      await res.json();
  
      setOrders((prev) => prev.filter((o) => o.orders.ROWID !== id));
  
      alert("Order Deleted Successfully!");
  
    } catch (err) {
      alert(err.message || "Network error! Please try again.");
    }
  };
  

  const ViewOrderModal = ({ order, close }) => {
    if (!order) return null;

    return (
      <div className="view-modal-bg">
        <div className="view-modal-card">

          <h2>Order {order.orderId}</h2>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Total:</strong> ₹{order.total}</p>

          <h3 style={{ marginTop: "15px" }}>Items</h3>

          <div className="view-items-list">
            {order.items.map((it, i) => (
              <div key={i} className="view-item-row">
                <span>{it.name}</span>
                <span>Qty: {it.qty}</span>
                <span>₹{it.sum}</span>
              </div>
            ))}
          </div>

          <div className="view-buttons">
            <button 
              className="edit-btn"
              onClick={() => {
                setEditOrder(order);
                close();
              }}
            >
              Edit
            </button>

            {user.role_details.role_name !== "Employee" && (
              <button 
                className="delete-btn"
                onClick={() => {
                  handleDelete(order.orderId);
                  close();
                }}
              >
                Delete
              </button>
            )}

            <button className="close-view-btn" onClick={close}>
              Close
            </button>
          </div>

        </div>
      </div>
    );
  };

  return (
    <>
      <div className="order-table-container">
        <table className="order-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Status</th>
              <th>Total (₹)</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {finalOrders.map((order) => (
              <tr
                key={order.orderId}
                onClick={() => setViewOrder(order)}
                className="order-row-click"
              >
                <td>{order.orderId}</td>
                <td>{order.status}</td>
                <td>₹{order.total}</td>

                <td className="action-cell" onClick={(e) => e.stopPropagation()}>
                  <div className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => setEditOrder(order)}
                    >
                      Edit
                    </button>

                    {user.role_details.role_name !== "Employee" && (
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(order.orderId)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewOrder && (
        <ViewOrderModal 
          order={viewOrder} 
          close={() => setViewOrder(null)} 
        />
      )}

      {editOrder && (
        <EditOrderModal
          editOrder={editOrder}
          setEditOrder={setEditOrder}
          handleStatusUpdate={handleStatusUpdate}
        />
      )}
    </>
  );
};
