import React, { useState } from "react";
import API from "../utils/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register(){
  const [form, setForm] = useState({ name: "", email:"", address:"", password:"" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      nav("/login");
    } catch (error) {
      setErr(error.response?.data?.message || (error.response?.data?.errors && JSON.stringify(error.response.data.errors)) || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-12 bg-white shadow rounded">
      <h2 className="text-xl mb-4">Register</h2>
      {err && <div className="bg-red-100 text-red-700 p-2 rounded mb-2">{err}</div>}
      <form onSubmit={submit}>
        <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="Full name (20-60 chars)" className="w-full p-2 border mb-2"/>
        <input value={form.email} onChange={e=>setForm({...form, email: e.target.value})} placeholder="Email" className="w-full p-2 border mb-2"/>
        <input value={form.address} onChange={e=>setForm({...form, address: e.target.value})} placeholder="Address" className="w-full p-2 border mb-2"/>
        <input type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} placeholder="Password" className="w-full p-2 border mb-2"/>
        <button className="w-full bg-green-600 text-white p-2 rounded">Sign up</button>
      </form>
      <div className="mt-3 text-sm">Already have account? <Link to="/login" className="text-blue-600">Login</Link></div>
    </div>
  );
}
