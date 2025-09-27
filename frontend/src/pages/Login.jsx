import React, { useState } from "react";
import API from "../utils/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [err,setErr]=useState("");
  const nav=useNavigate();

  const submit=async e=>{
    e.preventDefault();
    try{
      const { data } = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      // redirect based on role
      if (data.user.role === "admin") nav("/admin");
      else if (data.user.role === "owner") nav("/owner");
      else nav("/stores");
    }catch(err){
      setErr(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-20 bg-white shadow rounded">
      <h2 className="text-xl mb-4">Login</h2>
      {err && <div className="bg-red-100 text-red-700 p-2 rounded mb-2">{err}</div>}
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border mb-2"/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border mb-2"/>
        <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
      </form>
      <div className="mt-3 text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></div>
    </div>
  );
}
