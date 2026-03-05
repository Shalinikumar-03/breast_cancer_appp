// src/pages/Location.jsx
import React, { useState } from "react";
import { Card, Button } from "react-bootstrap";

export default function Location() {
  const [place, setPlace] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Rating");
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchHospitals = async () => {
    if (!place) { alert("Please enter a city"); return; }
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ place, filter, sort }),
      });

      const data = await response.json();
      setHospitals(data.hospitals || []);
    } catch (err) {
      alert("Error: "+err.message);
    }
    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <Card className="shadow p-4 rounded-4">
        <h2 className="text-primary fw-bold mb-3 text-center">🏥 Find Nearby Hospitals</h2>

        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <input className="form-control" placeholder="Enter your city..." value={place} onChange={(e) => setPlace(e.target.value)} />
          </div>

          <div className="col-md-4">
            <select className="form-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option>
              <option>Government</option>
              <option>Private</option>
              <option>24x7 Emergency</option>
              <option>Oncology Specialist</option>
            </select>
          </div>

          <div className="col-md-4">
            <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option>Rating</option>
              <option>Distance</option>
            </select>
          </div>
        </div>

        <Button className="w-100 btn btn-primary" onClick={searchHospitals}>Search Hospitals</Button>

        <div className="mt-4">
          {loading && <p className="text-center text-muted">Loading...</p>}

          {hospitals.map((h, index) => (
            <Card key={index} className="p-3 mb-3 shadow-sm rounded-3">
              <h5 className="fw-bold">{h.name}</h5>
              <p className="mb-1 text-muted">Type: {h.type}</p>
              <p className="mb-1 text-muted">Emergency: {h.emergency ? "Available" : "No"}</p>
              <p className="mb-1 text-muted">Oncology: {h.oncology ? "Specialist Available" : "General"}</p>
              <p className="mb-0">⭐ Rating: {h.rating} | 📍 {h.distance} km away</p>
            </Card>
          ))}

          {!loading && hospitals.length === 0 && <p className="text-center text-muted mt-3">No hospitals found. Try a different filter/city.</p>}
        </div>
      </Card>
    </div>
  );
}
