import React, { useState, useEffect } from "react";
import { HeaderComponent } from "./component/HeaderComponent";
import { OrderList } from "./component/OrderList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddItemsPage from "./component/AddItemsPage";
import { ViewSummary } from "./component/ViewSummary";



export const App = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:3000/server/store/get/all/orders");
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to load orders");
      }
      const data = await res.json();
      if (!Array.isArray(data)) {
        throw new Error("Invalid data format from server");
      }
      setOrders(data);
  
    } catch (err) {
      alert(err.message || "Network error! Unable to fetch orders.");
    }
  };
  

  useEffect(() => {
    const userMgmt = window.catalyst.auth;
    userMgmt.isUserAuthenticated()
      .then(res => {
        setUser(res.content);
      })
      .catch(() => window.location.href = "/__catalyst/auth/login");
  }, []);

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  return (
    <Router basename="/app">

      <Routes>
        <Route 
          path="/" 
          element={
            user ? (
              <>
                <HeaderComponent 
                  user={user} 
                  setOrders={setOrders}
                  fetchOrders={fetchOrders}
                />
                <OrderList user={user}  orders={orders} setOrders={setOrders} />
              </>
            ) : null
          } 
        />
        <Route path="/add/items" element={<AddItemsPage />} />
        <Route path="/view/summary" element={<ViewSummary />} />
      </Routes>
    </Router>
  );
  
};
