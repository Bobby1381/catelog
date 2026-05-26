import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AccountPage() {

  const [profile, setProfile] = useState(null);
  const [history, setHistory] = useState([]);
    const nevigate=useNavigate();

    const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/"; // redirect to login page
  };

  // Get Profile
  const fetchProfile = async () => {

    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:8080/book/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await response.json();
      setProfile(data);

    } catch (error) {
      console.log(error);
    }
  };

  // Get Borrow History
  const fetchHistory = async () => {

    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:8080/book/my-borrow-books", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await response.json();
      setHistory(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchHistory();
  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h1 style={{ textAlign: "center", color: "blue" }}>
        My Account
      </h1>

      {/* PROFILE SECTION */}
      <div style={{
        border: "2px solid gray",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>

        <h2>Profile</h2>

        {profile ? (
          <>
            <p><b>Name:</b> {profile.username}</p>
            <p><b>Email:</b> {profile.email}</p>
           
          </>
        ) : (
          <p>Loading profile...</p>
        )}

      </div>

      {/* BORROW HISTORY */}
      <div>

        <h2>Borrow History</h2>

        {history.length === 0 ? (
          <p>No borrow history</p>
        ) : (
          history.map((item, index) => (
            <div key={index}
              style={{
                border: "1px solid #ccc",
                margin: "10px",
                padding: "10px",
                borderRadius: "5px"
              }}
            >

              <p><b>Book:</b> {item.bookTitle}</p>
              <p><b>Borrow Date:</b> {item.borrowDate}</p>
              <p><b>Return Date:</b> {item.returnDate || "Not Returned"}</p>
              <h3 ><button onClick={handleLogout} style={{width:"100%"}}>LogOut</button></h3>
              

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default AccountPage;