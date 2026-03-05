import React from "react"; 
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt, FaHospitalUser } from "react-icons/fa";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* ================== FULL-WIDTH HERO SECTION ================== */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#f9f9fb",
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h1 className="display-4 fw-bold text-primary mb-3">
          Breast Cancer Detection & Awareness
        </h1>

        <p className="lead text-muted mx-auto" style={{ maxWidth: "700px" }}>
          “Every ribbon tells a story — let yours be one of strength and survival.”
        </p>

        <Button
          variant="primary"
          size="lg"
          className="mt-4 shadow-sm px-5 py-2 rounded-pill"
          onClick={() => navigate("/predict")}
        >
          🔍 Start Prediction
        </Button>
      </div>

      {/* ================== FOOTER ================== */}
      <footer className="text-light py-4 mt-auto" style={{ backgroundColor: "#0d6efd" }}>
        <Container>
          <Row className="text-center text-md-start align-items-center">
            <Col md={6}>
              <h5 className="fw-bold">About Our Platform</h5>
              <p className="small mb-0">
                This system uses Machine Learning to assist early detection of breast cancer.  
                It provides hospital recommendations, preventive tips, and a smart chatbot for awareness.
              </p>
            </Col>

            <Col md={6} className="mt-3 mt-md-0 text-md-end">
              <h6 className="fw-semibold mb-2">Contact Us</h6>
              <p className="mb-1"><FaEnvelope className="me-2" /> support@bcdetect.ai</p>
              <p className="mb-1"><FaPhoneAlt className="me-2" /> +91 98765 43210</p>
              <p className="mb-0"><FaHospitalUser className="me-2" /> BreastCare Solutions Pvt. Ltd.</p>
            </Col>
          </Row>

          <hr className="my-3" style={{ opacity: 0.2 }} />
          <div className="text-center small">
            © {new Date().getFullYear()} Breast Cancer Detection System — All Rights Reserved.
          </div>
        </Container>
      </footer>

    </div>
  );
}
