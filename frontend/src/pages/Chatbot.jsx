import React, { useState, useRef, useEffect } from "react";
import chatbotData from "./chatbotData";
import stringSimilarity from "string-similarity";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Hi! I'm your Breast Cancer Assistant. You can ask me about symptoms, stages, or treatments." },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  //  Smart fuzzy search for best response
  const getResponse = (userInput) => {
    const text = userInput.toLowerCase();

    const questions = chatbotData.map((item) => item.q.toLowerCase());
    const matches = stringSimilarity.findBestMatch(text, questions);
    const bestMatch = matches.bestMatch;

    if (bestMatch.rating > 0.4) {
      const matchedItem = chatbotData.find(
        (item) => item.q.toLowerCase() === bestMatch.target
      );
      return matchedItem ? matchedItem.a : "I'm not sure. Could you rephrase that?";
    }

    return "I'm not sure about that. Try asking about symptoms, treatments, or prevention 💡";
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    const botMsg = { from: "bot", text: getResponse(input) };
    setMessages((msgs) => [...msgs, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="container mt-4">
      <div
        className="card shadow-lg p-3"
        style={{
          height: "70vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          className="overflow-auto flex-grow-1 mb-3"
          style={{ maxHeight: "60vh" }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`d-flex mb-2 ${
                msg.from === "user" ? "justify-content-end" : ""
              }`}
            >
              <div
                className={`p-2 rounded-3 ${
                  msg.from === "user"
                    ? "bg-primary text-white"
                    : "bg-light text-dark"
                }`}
                style={{ maxWidth: "70%" }}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <form onSubmit={sendMessage} className="d-flex">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="btn btn-success">Send</button>
        </form>
      </div>
    </div>
  );
}
