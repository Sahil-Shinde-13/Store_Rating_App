import React, { useEffect, useState } from "react";
import API from "../utils/api";

export default function Stores(){
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [addressSearch, setAddressSearch] = useState("");

  const fetchStores = async () => {
    const res = await API.get("/stores", { params: { qName: search, qAddress: addressSearch }});
    setStores(res.data.data);
  };

  useEffect(()=>{ fetchStores(); }, []);

  const submitRating = async (storeId, rating) => {
    await API.post("/ratings", { storeId, rating });
    fetchStores();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Stores</h1>
      <div className="flex gap-2 mb-4">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name" className="p-2 border" />
        <input value={addressSearch} onChange={e=>setAddressSearch(e.target.value)} placeholder="Search address" className="p-2 border" />
        <button onClick={fetchStores} className="bg-blue-600 text-white p-2 rounded">Search</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stores.map(s => (
          <div key={s.id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="text-sm">{s.address}</p>
                <p className="text-sm">Avg Rating: {s.avgRating}</p>
                <p className="text-sm">Your Rating: {s.userRating ?? "N/A"}</p>
              </div>
              <div>
                {[1,2,3,4,5].map(n => (
                  <button key={n} onClick={()=>submitRating(s.id, n)} className="px-2 py-1 m-1 border rounded">{n}</button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
