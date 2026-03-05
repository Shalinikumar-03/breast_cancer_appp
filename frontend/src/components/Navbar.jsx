import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaSun, FaMoon, FaRibbon } from "react-icons/fa";
import { t, setLanguage, getLanguage } from "../lang.js";

export default function NavigationBar({ darkMode, setDarkMode }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const [lang, setLangState] = useState(getLanguage());

  const handleLanguageChange = (value) => {
    setLanguage(value);
    setLangState(value);
    window.location.reload();
  };

  return (
    <Navbar
      bg={darkMode ? "dark" : "light"}
      variant={darkMode ? "dark" : "light"}
      expand="lg"
      className="shadow-sm py-3 sticky-top border-bottom"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
          <FaRibbon className="me-2 text-danger" />
          {t("title")}
        </Navbar.Brand>

        <div className="d-flex align-items-center me-2">
          <select
            value={lang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="form-select form-select-sm me-2"
            style={{ width: 110 }}
          >
            <option value="en">English</option>
            <option value="ta">தமிழ்</option>
            <option value="hi">हिंदी</option>
            <option value="te">తెలుగు</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>

          <button
            className="btn btn-outline-primary me-2"
            onClick={() => setDarkMode(!darkMode)}
            style={{ borderRadius: 10 }}
            aria-label="Toggle theme"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Nav>
            <Nav.Link as={Link} to="/" className={isActive("/") ? "fw-semibold" : ""}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/predict" className={isActive("/predict") ? "fw-semibold" : ""}>
              {t("predict")}
            </Nav.Link>
            <Nav.Link as={Link} to="/tips" className={isActive("/tips") ? "fw-semibold" : ""}>
              {t("viewTips")}
            </Nav.Link>
            <Nav.Link as={Link} to="/location" className={isActive("/location") ? "fw-semibold" : ""}>
              {t("findHospitals")}
            </Nav.Link>
            <Nav.Link as={Link} to="/chatbot" className={isActive("/chatbot") ? "fw-semibold" : ""}>
              {t("chatbot")}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
