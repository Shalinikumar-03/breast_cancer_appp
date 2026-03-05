/*import React, { useState } from "react";
import { Card, Button, Spinner, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getLanguage } from "../lang.js";

export default function Predict() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [form, setForm] = useState({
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
  });

  const setField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const lang = getLanguage();
      const resp = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
      });
      const data = await resp.json();
      if (data.error) {
        alert("Error: " + data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setResult(null);
    setForm({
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
    });
  };

  return (
    <div className="container mt-5">
      <Card className="shadow-lg p-4 rounded-4" style={{ maxWidth: 900, margin: "auto" }}>
        <h2 className="text-center fw-bold text-primary mb-4">Breast Cancer Prediction</h2>

        {!result && (
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Age</Form.Label>
              <Form.Control
                type="number"
                value={form.Age}
                onChange={e => setField("Age", e.target.value)}
                required
                placeholder="Enter age"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Lump Presence</Form.Label>
              <Form.Select value={form.Lump_Presence} onChange={e => setField("Lump_Presence", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Lump Location</Form.Label>
              <Form.Select value={form.Lump_Location} onChange={e => setField("Lump_Location", e.target.value)}>
                <option>Left</option>
                <option>Right</option>
                <option>Both</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Pain</Form.Label>
              <Form.Select value={form.Pain} onChange={e => setField("Pain", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Skin Changes</Form.Label>
              <Form.Select value={form.Skin_Changes} onChange={e => setField("Skin_Changes", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Nipple Changes</Form.Label>
              <Form.Select value={form.Nipple_Changes} onChange={e => setField("Nipple_Changes", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Lump Size</Form.Label>
              <Form.Select value={form.Lump_Size} onChange={e => setField("Lump_Size", e.target.value)}>
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Duration</Form.Label>
              <Form.Select value={form.Duration} onChange={e => setField("Duration", e.target.value)}>
                <option>&lt;1 month</option>
                <option>1-6 months</option>
                <option>6-12 months</option>
                <option>&gt;12 months</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Family History</Form.Label>
              <Form.Select value={form.Family_History} onChange={e => setField("Family_History", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Hormonal Factors</Form.Label>
              <Form.Select value={form.Hormonal_Factors} onChange={e => setField("Hormonal_Factors", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            <Button type="submit" className="w-100 btn-lg rounded-pill" variant="primary">
              Predict
            </Button>
          </Form>
        )}

        {loading && (
          <div className="text-center p-5">
            <Spinner animation="border" variant="primary" />
            <p className="text-muted mt-2">Analyzing your data...</p>
          </div>
        )}

        {result && !loading && (
          <div className="mt-4">
            <h3 className="fw-bold text-center">
              Result: <span className={result.prediction === "Malignant" ? "text-danger" : "text-success"}>
                {result.prediction}
              </span>
            </h3>
            <h5 className="text-center text-warning mt-2">Stage: {result.stage}</h5>

            <h5 className="mt-4">Care Tips:</h5>
            <ul className="list-group mb-3">
              {result.suggestions?.map((tip, i) => (
                <li key={i} className="list-group-item">
                  ✔ {tip}
                </li>
              ))}
            </ul>

            <div className="d-flex gap-3 mt-4 justify-content-center flex-wrap">
              <Button variant="info" onClick={() => navigate("/tips")}>💡 View Health Tips</Button>
              <Button variant="secondary" onClick={resetForm}>🔁 Predict Again</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
*/

import React, { useState } from "react";
import { Card, Button, Spinner, Alert, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getLanguage } from "../lang.js";

export default function Predict() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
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
  });

  const setField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const lang = getLanguage();
      const resp = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
      });

      if (!resp.ok) throw new Error("Failed to fetch from server");

      const data = await resp.json();
      if (data.error) throw new Error(data.error);

      setResult(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <Card className="shadow-lg p-4 rounded-4" style={{ maxWidth: 800, margin: "auto" }}>
        <h2 className="text-center fw-bold text-primary mb-4">Breast Cancer Prediction</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        {!result && !loading && (
          <Form onSubmit={handleSubmit}>
            {/* Age */}
            <Form.Group className="mb-3">
              <Form.Label>Age</Form.Label>
              <Form.Control
                type="number"
                value={form.Age}
                onChange={e => setField("Age", e.target.value)}
                required
              />
            </Form.Group>

            {/* Lump Presence */}
            <Form.Group className="mb-3">
              <Form.Label>Lump Presence</Form.Label>
              <Form.Select value={form.Lump_Presence} onChange={e => setField("Lump_Presence", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            {/* Lump Location */}
            <Form.Group className="mb-3">
              <Form.Label>Lump Location</Form.Label>
              <Form.Select value={form.Lump_Location} onChange={e => setField("Lump_Location", e.target.value)}>
                <option>Left</option>
                <option>Right</option>
                <option>Both</option>
              </Form.Select>
            </Form.Group>

            {/* Pain */}
            <Form.Group className="mb-3">
              <Form.Label>Pain</Form.Label>
              <Form.Select value={form.Pain} onChange={e => setField("Pain", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            {/* Skin Changes */}
            <Form.Group className="mb-3">
              <Form.Label>Skin Changes</Form.Label>
              <Form.Select value={form.Skin_Changes} onChange={e => setField("Skin_Changes", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            {/* Nipple Changes */}
            <Form.Group className="mb-3">
              <Form.Label>Nipple Changes</Form.Label>
              <Form.Select value={form.Nipple_Changes} onChange={e => setField("Nipple_Changes", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            {/* Lump Size */}
            <Form.Group className="mb-3">
              <Form.Label>Lump Size</Form.Label>
              <Form.Select value={form.Lump_Size} onChange={e => setField("Lump_Size", e.target.value)}>
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </Form.Select>
            </Form.Group>

            {/* Duration */}
            <Form.Group className="mb-3">
              <Form.Label>Duration</Form.Label>
              <Form.Select value={form.Duration} onChange={e => setField("Duration", e.target.value)}>
                <option>&lt;1 month</option>
                <option>1-6 months</option>
                <option>6-12 months</option>
                <option>&gt;12 months</option>
              </Form.Select>
            </Form.Group>

            {/* Family History */}
            <Form.Group className="mb-3">
              <Form.Label>Family History</Form.Label>
              <Form.Select value={form.Family_History} onChange={e => setField("Family_History", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            {/* Hormonal Factors */}
            <Form.Group className="mb-3">
              <Form.Label>Hormonal Factors</Form.Label>
              <Form.Select value={form.Hormonal_Factors} onChange={e => setField("Hormonal_Factors", e.target.value)}>
                <option>No</option>
                <option>Yes</option>
              </Form.Select>
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100 rounded-pill mt-3">Predict</Button>
          </Form>
        )}

        {loading && (
          <div className="text-center p-5">
            <Spinner animation="border" variant="primary" />
            <p className="text-muted mt-2">Analyzing your data...</p>
          </div>
        )}

        {result && !loading && (
          <div className="mt-4">
            <h3 className="fw-bold text-center">
              Result: <span className={result.prediction === "Malignant" ? "text-danger" : "text-success"}>{result.prediction}</span>
            </h3>
            <h5 className="text-center text-warning mt-2">Stage: {result.stage}</h5>

            <h5 className="mt-4">Care Tips:</h5>
            <ul className="list-group">
              {result.suggestions.map((tip, i) => <li key={i} className="list-group-item">{tip}</li>)}
            </ul>

            <div className="d-flex gap-3 mt-4 justify-content-center flex-wrap">
              <Button variant="info" onClick={() => navigate("/tips")}>💡 View Health Tips</Button>
            </div>

            <div className="mt-4 text-center">
              <Button variant="secondary" onClick={() => { setResult(null); setError(""); }}>🔁 Predict Again</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
