import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/ViewSummary.css";

export const ViewSummary = () => {
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSummary = async () => {
    if (!from || !to) {
      alert("Please select both dates!");
      return;
    }
    
    if (new Date(to) < new Date(from)) {
      alert("To Date cannot be earlier than From Date!");
      return;
    }

    setLoading(true);

    try {
      console.log(from,to);
      const url = `http://localhost:3000/server/store/summary?from=${from}&to=${to}`;
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Failed to fetch summary!");
      }

      const data = await res.json();
      setSummary(data);

    } catch (err) {
      alert(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="vs-container">

      <button className="vs-back-btn" onClick={() => navigate('/')}><i className="fa-solid fa-arrow-left"></i></button>

      <h2 className="vs-title">View Summary</h2>
      <div  id="hr"></div>

      <div className="vs-form">
        <div className="vs-input-group">
          <label className="vs-label">From Date</label>
          <input type="date" className="vs-input" value={from} onChange={(e) => setFrom(e.target.value)} />
        </div>

        <div className="vs-input-group">
          <label className="vs-label">To Date</label>
          <input type="date" className="vs-input" value={to} onChange={(e) => setTo(e.target.value)} />
        </div>

        <button className="vs-submit-btn" onClick={fetchSummary}>
          {loading ? "Loading..." : "Get Summary"}
        </button>
      </div>

      {summary && (
        <div className="vs-output">

          <div className="vs-card1">
            <h3>Total Summary</h3>
            <p><b>Total Orders:</b> {summary.order[0].orders["COUNT(ROWID)"]}</p>
            <p><b>Total Amount:</b> ₹{summary.order[0].orders["SUM(Total)"]}</p>
          </div>

          <div className="vs-card">
            <h3>Order Status Count</h3>
            <table className="vs-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                {summary.status.map((s, index) => (
                  <tr key={index}>
                    <td>{s.orders.Status}</td>
                    <td>{s.orders["COUNT(ROWID)"]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="vs-card">
            <h3>Top Ordered Items</h3>
            <table className="vs-table">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Qty</th>
                </tr>
              </thead>
              <tbody>
                {summary.top5Items.map((item, index) => (
                  <tr key={index}>
                    <td> {item.items.Name}</td>
                    <td>{item.order_item["SUM(Quantity)"]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

    </div>
  );
};
