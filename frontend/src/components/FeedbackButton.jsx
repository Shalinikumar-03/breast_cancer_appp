import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function FeedbackButton() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const sendFeedback = async () => {
    try {
      const res = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      alert(data.message);
      setShow(false);
      setForm({ name: "", email: "", message: "" });

    } catch (err) {
      alert("Error submitting feedback!");
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setShow(true)}
        className="btn btn-primary shadow-lg rounded-circle p-3"
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          zIndex: 9999
        }}
      >
        📝
      </button>

      {/* Feedback Modal */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Share Your Feedback</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Your Name (optional)</Form.Label>
              <Form.Control
                type="text"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Your Email (optional)</Form.Label>
              <Form.Control
                type="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Your Feedback</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setField("message", e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={sendFeedback}>
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
