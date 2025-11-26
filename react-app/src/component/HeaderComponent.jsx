import React, { useState } from 'react'
import { SignOut } from './SignOut'
import '../style/SignOut.css'
import { OrderDropdown } from './OrderDropdown'
import { useNavigate } from "react-router-dom";
import '../style/ViewSummary.css'


export const HeaderComponent = ({ user, setOrders, fetchOrders }) => {
  const [orderOpen, setOrderOpen] = useState(false)
  const navigate = useNavigate();

  return (
    <header>
      <h2 id="header">Store Management</h2>

      <div className="header-actions">
        {user && <SignOut name={user.first_name} user={user} />}

        {user.role_details.role_name!=='Employee' && 
          <>
              <button className="addOrder-btn" onClick={() => setOrderOpen(!orderOpen)}>
                Add Order
              </button>
              <button className="addItems-btn" onClick={() => navigate("/add/items")}>
                Display All Items
              </button>
                
          </>
        }    
        <button className="viewSummary-btn" onClick={() => navigate("/view/summary")}>
                  View Summary
              </button> 

        {orderOpen && (
          <OrderDropdown 
          setOrders={setOrders}
          fetchOrders={fetchOrders}
          close={() => setOrderOpen(false)}
          /> 
        )}
      </div>
    </header>
  )
}
