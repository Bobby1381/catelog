import React, { useEffect, useState } from "react";

function AdminUserPage() {

  const [users, setUsers] = useState([]);

  const [user, setUser] = useState({
    username: "",
    password: "",
    email: "",
    fullname: "",
    role: "ROLE_USER"   // default role
  });

  const token = localStorage.getItem("token") || "";

  // ---------------- HANDLE INPUT ----------------
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  // ---------------- GET ALL USERS ----------------
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:8080/admin/allUsers", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await res.json();
      setUsers(data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ---------------- CREATE USER ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/admin/newuser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(user)
      });

      if (res.ok) {
        alert("User Created Successfully");

        setUser({
          username: "",
          password: "",
          email: "",
          fullname: "",
          role: "ROLE_USER"
        });

        fetchUsers();
      }

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1 style={{ textAlign: "center", color: "blue" }}>
        Admin User Management
      </h1>

      {/* ---------------- CREATE USER FORM ---------------- */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          margin: "auto",
          gap: "10px"
        }}
      >

        <input
          name="username"
          value={user.username}
          onChange={handleChange}
          placeholder="Username"
        />

        <input
          type="password"
          name="password"
          value={user.password}
          onChange={handleChange}
          placeholder="Password"
        />

        <input
          name="email"
          value={user.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          name="fullname"
          value={user.fullname}
          onChange={handleChange}
          placeholder="Full Name"
        />

        {/* ---------------- ROLE SELECT ---------------- */}
        <select
          name="role"
          value={user.role}
          onChange={handleChange}
          style={{ padding: "8px" }}
        >
          <option value="ROLE_USER">USER</option>
          <option value="ROLE_ADMIN">ADMIN</option>
        </select>

        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Create User
        </button>

      </form>

      {/* ---------------- USER LIST ---------------- */}
      <div style={{
        marginTop: "30px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>

        {users.map((u) => (
          <div key={u.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px",
              width: "300px",
              borderRadius: "5px"
            }}
          >
            <h3>Name:{u.username}</h3>
            <p>fullName:{u.fullname}</p>
            <p>Email:{u.email}</p>
            <p>Role:{u.role}</p>
            <button style={{width:"100%"}}>Edit</button>
            <br></br>
            <button style={{width:"100%"}}>delete</button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminUserPage;