import React from "react";
import { getLanguage, setLanguage } from "../lang.js";

export default function LanguageSelector() {
  const languages = [
    { code: "en", label: "English" },
    { code: "ta", label: "தமிழ்" },
    { code: "hi", label: "हिन्दी" },
    { code: "te", label: "తెలుగు" },
    { code: "kn", label: "ಕನ್ನಡ" },
  ];

  return (
    <select
      value={getLanguage()}
      onChange={(e) => setLanguage(e.target.value)}
      className="form-select"
    >
      {languages.map((lang) => (
        <option key={lang.code} value={lang.code}>{lang.label}</option>
      ))}
    </select>
  );
}
