/*import React, { useEffect, useState } from "react";
import { Card, Spinner, Alert } from "react-bootstrap";
import { getLanguage } from "../lang.js";

export default function Tips() {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchTips() {
    setError("");
    try {
      const lang = getLanguage();
      const resp = await fetch(`http://localhost:5000/tips?lang=${lang}`);
      if (!resp.ok) throw new Error("Failed to fetch tips");

      const data = await resp.json();
      setTips(data.general_tips || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTips();
  }, []);

  return (
    <div className="container mt-4 mb-4">
      <Card className="shadow-lg p-4 border-0 rounded-4">
        <h2 className="text-primary fw-bold text-center">Healthy Breast Care Tips</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        {loading ? (
          <div className="text-center p-5">
            <Spinner animation="border" variant="primary" />
            <p className="text-muted mt-3">Loading tips...</p>
          </div>
        ) : (
          <ul className="text-muted" style={{ fontSize: "1.15rem", maxWidth: "500px", margin: "auto", lineHeight: "1.8" }}>
            {tips.map((tip, i) => <li key={i}>✔ {tip}</li>)}
          </ul>
        )}
      </Card>
    </div>
  );
}
*/
import React, { useEffect, useState } from "react";
import { Card, Spinner, Alert } from "react-bootstrap";
import { getLanguage } from "../lang.js";

export default function Tips() {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchTips() {
    setLoading(true);
    setError("");

    try {
      const lang = getLanguage();
      const resp = await fetch(`http://localhost:5000/tips?lang=${lang}`);

      if (!resp.ok) {
        throw new Error("Failed to fetch tips from server");
      }

      const data = await resp.json();
      console.log("Tips data:", data);

      setTips(data.general_tips || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTips();
  }, []);

  return (
    <div className="container mt-4 mb-5 d-flex justify-content-center">
      <Card className="shadow-lg p-4 border-0 rounded-4 w-75">
        <h2 className="text-primary fw-bold text-center mb-4">
          Healthy Breast Care Tips
        </h2>

        {error && <Alert variant="danger">{error}</Alert>}

        {loading ? (
          <div className="text-center p-5">
            <Spinner animation="border" variant="primary" />
            <p className="text-muted mt-3">Loading tips...</p>
          </div>
        ) : tips.length > 0 ? (
          <ul
            className="text-muted mt-3"
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
            }}
          >
            {tips.map((tip, index) => (
              <li key={index} className="mb-2">
                ✔ {tip}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-muted mt-4">
            No tips available at the moment.
          </p>
        )}
      </Card>
    </div>
  );
}