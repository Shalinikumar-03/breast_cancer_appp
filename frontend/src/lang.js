// Language translations
const translations = {
  en: {
    title: "Breast Cancer Detection",
    predict: "Predict",
    viewTips: "Tips",
    findHospitals: "Hospitals",
    chatbot: "Chatbot",
    startPrediction: "🔍 Start Prediction",
    submitFeedback: "Submit Feedback",
    downloadReport: "📄 Download Report",
  },
  ta: {
    title: "மூட்டு புற்றுநோய் கண்டறிதல்",
    predict: "முன்னறிவிப்பு",
    viewTips: "உடல் நலம் குறிப்புகள்",
    findHospitals: "மருத்துவமனைகள்",
    chatbot: "சாட்பாட்",
    startPrediction: "🔍 முன்னறிவிப்பைத் தொடங்கு",
    submitFeedback: "கருத்துக்களை அனுப்பு",
    downloadReport: "📄 அறிக்கையை பதிவிறக்குக",
  },
  hi: {
    title: "स्तन कैंसर पहचान",
    predict: "पूर्वानुमान",
    viewTips: "सलाह",
    findHospitals: "अस्पताल",
    chatbot: "चैटबॉट",
    startPrediction: "🔍 पूर्वानुमान शुरू करें",
    submitFeedback: "प्रतिक्रिया भेजें",
    downloadReport: "📄 रिपोर्ट डाउनलोड करें",
  },
  te: {
    title: "స్థన కేన్సర్ గుర్తింపు",
    predict: "ముందస్తు అంచనా",
    viewTips: "సలహాలు",
    findHospitals: "హాస్పిటల్స్",
    chatbot: "చాట్‌బాట్",
    startPrediction: "🔍 అంచనాను ప్రారంభించండి",
    submitFeedback: "ఫీడ్‌బ్యాక్ పంపండి",
    downloadReport: "📄 నివేదిక డౌన్‌లోడ్ చేయండి",
  },
  kn: {
    title: "स्तನ ಕ್ಯಾನ್ಸರ್ ಪತ್ತೆ",
    predict: "ಭವಿಷ್ಯವಾಣಿ",
    viewTips: "ಸೂಚನೆಗಳು",
    findHospitals: "ಆಸ್ಪತ್ರೆಗಳು",
    chatbot: "ಚಾಟ್‌ಬಾಟ್",
    startPrediction: "🔍 ಭವಿಷ್ಯವಾಣಿ ಪ್ರಾರಂಭಿಸಿ",
    submitFeedback: "ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಲ್ಲಿಸಿ",
    downloadReport: "📄 ವರದಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
  },
};

let currentLang = localStorage.getItem("lang") || "en";

export const t = (key) => translations[currentLang][key] || key;

export const setLanguage = (lang) => {
  currentLang = lang;
  localStorage.setItem("lang", lang);
};

export const getLanguage = () => currentLang;
