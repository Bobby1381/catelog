import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const nevigate=useNavigate();

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:8080/auth/login",{username,password})
            
    const token = res.data.token;
    const role = res.data.role;

    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
            if(role==="ROLE_USER"){
                nevigate("/user");
            }else{
                nevigate("/admin");
            }

        }catch(error){
        alert("login failed");
    }
    }

   




    return (
        <>
            <center>
                <div style={{ margin:"60px",border:"2px solid black" ,width:"350px",height:"350px"}}>
                    <h1>Login</h1>
                    <form onSubmit={handleSubmit}>
                        <input type='text' placeholder='Enter Username' onChange={(e)=>setUsername(e.target.value)} /><br /><br />
                        <input type='text' placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)}/>
                        <br/><br/>
                        <button style={{width:"95%",backgroundColor:"green" , color:"white"}} type='submit'>Login</button>
                        <p><a href="/register" style={{textDecoration:"none",fontSize:"0.8rem"}}>Dont have Register!</a></p>


                    </form>

                </div>

            </center>

        </>

    )
}

export default Login