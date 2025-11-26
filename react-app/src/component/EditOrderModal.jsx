import React from "react";
import "../style/Order.css";

export const EditOrderModal = ({ editOrder, setEditOrder, handleStatusUpdate }) => {

  if (!editOrder) return null; 

  return (
    <div className="modal-bg">
      <div className="modal-card">

        <h3>Edit Order Status</h3>

        <select defaultValue={editOrder.status} id="statusSelect" className="status-dropdown">

          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Received">Received</option>
          <option value="Delivered">Delivered</option>
        </select>

        <div className="modal-buttons">
          <button className="save-btn" 
            onClick={() => handleStatusUpdate(editOrder.orderId)}
          >
            Save
          </button>

          <button className="cancel-btn" 
            onClick={() => setEditOrder(null)}
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};
