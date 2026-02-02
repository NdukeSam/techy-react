import React, { useState, useEffect } from "react";
import "../App.css";

const UserData = () => {
  const [user, setUser] = useState(null);     
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="user-container">
      <h2>User Data</h2>
      {loading ? (
        <p className="loading">Loading...</p>
      ) : user ? (
        <div className="user-info">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>City:</strong> {user.address.city}</p>
        </div>
      ) : (
        <p>Error loading user data.</p>
      )}
    </div>
  );
};

export default UserData;