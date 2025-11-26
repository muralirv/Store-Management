import React, { useState } from 'react';
import '../style/SignOut.css';

export const SignOut = ({ name, user }) => {
  const [open, setOpen] = useState(false);
  

  const signOut = () => {
    var redirectURL = "/__catalyst/auth/login";
    var auth = window.catalyst.auth;
    auth.signOut(redirectURL);
  };

  return (
    <div className="user-wrapper">
      
      <button
        id="sOut"
        onClick={() => setOpen(!open)}
        className="user-icon"
      >
        {name[0].toUpperCase()}
      </button>

      {open && (
        <div className="dropdown">
          <p><strong>{user.first_name} {user.last_name}</strong></p>
          <p>{user.email_id}</p>
          <p>Role: {user.role_details.role_name}</p>

          <button className="logout-btn" onClick={signOut}>
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
            Log Out
          </button>
        </div>
      )}

    </div>
  );
};
