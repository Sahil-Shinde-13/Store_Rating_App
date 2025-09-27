import React, { useEffect, useState } from "react";
import API from "../utils/api";


export default function AdminDashboard(){
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const fetchStats = async () => {
    const { data } = await API.get("/admin/dashboard");
    setStats(data);
  };
  const fetchUsers = async () => {
    const res = await API.get("/admin/users");
    setUsers(res.data.rows || []);
  };
  const fetchStores = async () => {
    const res = await API.get("/admin/stores");
    setStores(res.data.rows || []);
  };

  useEffect(()=>{ fetchStats(); fetchUsers(); fetchStores(); }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl">Admin Dashboard</h1>
      <div className="flex gap-4">
        <div className="p-4 bg-white rounded shadow">Users: {stats.totalUsers}</div>
        <div className="p-4 bg-white rounded shadow">Stores: {stats.totalStores}</div>
        <div className="p-4 bg-white rounded shadow">Ratings: {stats.totalRatings}</div>
      </div>

      <div>
        <h2 className="text-xl mt-4">Users</h2>
        <div className="bg-white p-4 rounded shadow">
          {users.map(u => (
            <div key={u.id} className="flex justify-between border-b p-2">
              <div><b>{u.name}</b><div className="text-sm">{u.email}</div></div>
              <div className="text-sm">{u.role}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl mt-4">Stores</h2>
        <div className="bg-white p-4 rounded shadow">
          {stores.map(s => (
            <div key={s.id} className="flex justify-between border-b p-2">
              <div><b>{s.name}</b><div className="text-sm">{s.address}</div></div>
              <div className="text-sm">avg: {s.dataValues?.avgRating ?? 0}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
