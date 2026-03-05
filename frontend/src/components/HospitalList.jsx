import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const HospitalList = () => {
  const [city, setCity] = useState("");
  const [hospitals, setHospitals] = useState([]);
  const [error, setError] = useState("");

  const fetchHospitals = async () => {
    if (!city.trim()) {
      setError("⚠️ Please enter a city name!");
      setHospitals([]);
      return;
    }

    try {
      setError("");
      const response = await axios.get(`http://127.0.0.1:5000/hospitals?city=${city}`);
      const data = response.data.hospitals;

      if (data.length === 0) {
        setError("❌ No hospitals found for this city.");
      }
      setHospitals(data);
    } catch (err) {
      console.error(err);
      setError("⚠️ Error fetching hospital data. Check if backend is running.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 rounded-4 border-0">
        <h2 className="text-center text-primary mb-4">🏥 Nearby Hospitals Finder</h2>

        <div className="d-flex justify-content-center mb-4">
          <input
            type="text"
            className="form-control w-50 border-primary"
            placeholder="Enter city (e.g., Coimbatore)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            className="btn btn-primary ms-3 px-4"
            onClick={fetchHospitals}
          >
            Search
          </button>
        </div>

        {error && <p className="text-danger text-center fw-semibold">{error}</p>}

        <div className="row">
          {hospitals.map((hospital, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm border-0 rounded-3 hover-shadow">
                <div className="card-body">
                  <h5 className="card-title text-success fw-bold">
                    {hospital.name}
                  </h5>
                  <p className="card-text text-muted mb-0">
                    {hospital.address}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {hospitals.length > 0 && (
          <p className="text-center mt-3 text-secondary">
            Showing {hospitals.length} hospitals in <b>{city}</b>.
          </p>
        )}
      </div>
    </div>
  );
};

export default HospitalList;
