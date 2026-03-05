import React, { useEffect, useState } from "react";
import { Card, Spinner } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { getLanguage } from "../lang.js";

export default function Suggestions() {
  const { state } = useLocation();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuggestions() {
      try {
        const resp = await fetch("http://localhost:5000/suggestions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prediction: state.prediction, lang: getLanguage() }),
        });
        const data = await resp.json();
        setSuggestions(data.suggestions || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchSuggestions();
  }, [state]);

  return (
    <div className="container mt-4">
      <Card className="shadow-lg p-4 rounded-4">
        <h2 className="fw-bold text-danger text-center">Medical Suggestions</h2>
        {loading ? (
          <div className="text-center p-5">
            <Spinner animation="border" variant="danger" />
            <p className="text-muted mt-3">Loading suggestions...</p>
          </div>
        ) : (
          <ul className="text-muted" style={{ maxWidth: 500, margin: "auto", lineHeight: 1.8 }}>
            {suggestions.map((s, i) => <li key={i}>✔ {s}</li>)}
          </ul>
        )}
      </Card>
    </div>
  );
}
