import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const[fullname,setFullname]=useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");


  const navigate = useNavigate(); 

  const handleRegister = async (e) => {
    e.preventDefault();


    try {
      const res = await axios.post("http://localhost:8080/auth/register", {
        username,
        password, 
        fullname,
        email,
      });

      setMessage("Registered successfully! Redirecting to login...");
      
      setUsername("");
      setPassword("");
      setFullname("");
      setEmail("");

     
      setTimeout(() => {
        navigate("/"); 
      }, 1000);
    } catch (error) {
      console.log("Register Error:", error.response || error.message);
      setMessage("Registration failed!");
    }
  };

  return (
    <center>
    <div style={{height:"400px", maxWidth: "400px", margin: "50px auto" ,backgroundColor:"rgb(246, 242, 242)"}}>
      <h2>Register</h2>
      {message && <p style={{ color: "red" }}>{message}</p>}
      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: "10px" }}>
          <label>Username:</label><br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Email:</label><br />
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Password:</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>FullName:</label><br />
          <input
            type="text"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            required
          />
        </div>

        <button style={{backgroundColor:"blue",color:"white",width:"85%",height:"25px"}} type="submit">Register</button>
        <p><a href="/" style={{textDecoration:"none",fontSize:"0.8rem"}}>Already have Account!</a></p>
      </form>
    </div>
    </center>
  );
}

export default Register;