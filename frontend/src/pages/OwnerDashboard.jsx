import React, { useEffect, useState } from "react";
import API from "../utils/api";

export default function OwnerDashboard(){
  const [stores, setStores] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const fetchMyStores = async () => {
    // naive: admin stores endpoint could be used; here we list all and filter by ownerId
    const res = await API.get("/stores");
    const my = res.data.data.filter(s => s.ownerId === user.id);
    setStores(my);
  };

  useEffect(()=>{ fetchMyStores(); }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Owner Dashboard</h1>
      <div>
        {stores.map(s => (
          <div key={s.id} className="bg-white p-4 rounded shadow mb-3">
            <div className="flex justify-between">
              <div>
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="text-sm">{s.address}</p>
                <p className="text-sm">Avg Rating: {s.avgRating}</p>
              </div>
              <div>
                <button className="p-2 border rounded" onClick={async ()=>{
                  const raters = await API.get(`/stores/${s.id}/raters`);
                  alert(JSON.stringify(raters.data.raters, null, 2));
                }}>View Raters</button>
                <button className="p-2 border rounded ml-2" onClick={async ()=>{
                  const stats = await API.get(`/stores/${s.id}/stats`);
                  alert(`Avg: ${stats.data.averageRating}\nTotal: ${stats.data.totalRatings}`);
                }}>Stats</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
