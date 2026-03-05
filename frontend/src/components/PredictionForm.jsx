import React, { useState } from "react";
import { FaDiagnoses } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DEFAULT = {
  Age: "",
  Lump_Presence: "No",
  Lump_Location: "Left",
  Pain: "No",
  Skin_Changes: "No",
  Nipple_Changes: "No",
  Lump_Size: "Small",
  Duration: "<1 month",
  Family_History: "No",
  Hormonal_Factors: "No",
};

export default function PredictionForm({ onResult }) {
  const [form, setForm] = useState(DEFAULT);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function setField(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const resp = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await resp.json();
      onResult && onResult(data);
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="container py-4 d-flex justify-content-center align-items-center"
      style={{ minHeight: "90vh" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          maxWidth: "650px",
          width: "100%",
          borderRadius: "20px",
          background: "linear-gradient(145deg, #f8f9fa, #e9ecef)",
        }}
      >
        <div className="text-center mb-4">
          <FaDiagnoses
            size={50}
            className="text-primary mb-2"
            style={{ opacity: 0.85 }}
          />
          <h3 className="fw-bold text-primary">
            Breast Cancer Prediction Form
          </h3>
          <p className="text-muted small">
            Fill in your health details to check prediction
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Age</label>
            <input
              className="form-control"
              value={form.Age}
              onChange={(e) => setField("Age", e.target.value)}
              type="number"
              min="0"
              required
            />
          </div>

          {/* Row 1 */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Lump Present</label>
              <select
                className="form-select"
                value={form.Lump_Presence}
                onChange={(e) => setField("Lump_Presence", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Lump Size</label>
              <select
                className="form-select"
                value={form.Lump_Size}
                onChange={(e) => setField("Lump_Size", e.target.value)}
              >
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Lump Location</label>
            <select
              className="form-select"
              value={form.Lump_Location}
              onChange={(e) => setField("Lump_Location", e.target.value)}
            >
              <option>Left</option>
              <option>Right</option>
              <option>Both</option>
            </select>
          </div>

          {/* Row 3 */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Pain</label>
              <select
                className="form-select"
                value={form.Pain}
                onChange={(e) => setField("Pain", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Skin Changes</label>
              <select
                className="form-select"
                value={form.Skin_Changes}
                onChange={(e) => setField("Skin_Changes", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
          </div>

          {/* Row 4 */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Nipple Changes</label>
              <select
                className="form-select"
                value={form.Nipple_Changes}
                onChange={(e) => setField("Nipple_Changes", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Duration</label>
              <select
                className="form-select"
                value={form.Duration}
                onChange={(e) => setField("Duration", e.target.value)}
              >
                <option>{"<1 month"}</option>
                <option>1-6 months</option>
                <option>{">6 months"}</option>
              </select>
            </div>
          </div>

          {/* Row 5 */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Family History</label>
              <select
                className="form-select"
                value={form.Family_History}
                onChange={(e) => setField("Family_History", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold">Hormonal Factors</label>
              <select
                className="form-select"
                value={form.Hormonal_Factors}
                onChange={(e) => setField("Hormonal_Factors", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
              style={{
                borderRadius: "50px",
                letterSpacing: "0.5px",
                boxShadow: "0 4px 10px rgba(0, 123, 255, 0.3)",
              }}
            >
              {loading ? "Analyzing..." : "Predict Result"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
