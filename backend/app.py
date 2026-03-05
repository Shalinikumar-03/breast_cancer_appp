# app.py
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import pandas as pd
import joblib
import io
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# ----------------------------
# Load ML model
MODEL_PATH = "model.pkl"
model = joblib.load(MODEL_PATH)
print("Model loaded successfully!")

FEATURES = [
    "Age", "Lump_Presence", "Lump_Location", "Pain", "Skin_Changes",
    "Nipple_Changes", "Lump_Size", "Duration", "Family_History", "Hormonal_Factors"
]

# ----------------------------
# Home route (test route)
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Breast Cancer Prediction API is running!"})

# ----------------------------
# Predict Endpoint
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        df = pd.DataFrame([data], columns=FEATURES)
        prediction = model.predict(df)[0]

        # Probability
        try:
            probability = float(model.predict_proba(df)[0][1])
        except Exception:
            probability = 0.0

        # Dynamic stage logic based on lump size & duration
        lump_size = data.get("Lump_Size", "").lower()
        duration = data.get("Duration", "")

        if prediction == "Malignant":
            if lump_size == "small" and duration in ["<1 month", "1-6 months"]:
                stage = "Stage I"
            elif lump_size == "medium" or duration in ["6-12 months", "1-6 months"]:
                stage = "Stage II"
            elif lump_size == "large" or duration in [">12 months", ">6 months"]:
                stage = "Stage III"
            else:
                stage = "Stage II"
        else:
            stage = "Not Applicable"

        # Suggestions in multiple languages
        suggestions_data = {
            "Malignant": {
                "en": [
                    "Consult an oncologist immediately.",
                    "Schedule a biopsy for confirmation.",
                    "Undergo mammogram or MRI scan.",
                    "Maintain a high-protein, low-sugar diet.",
                    "Avoid tobacco and alcohol.",
                    "Reduce stress through meditation or yoga."
                ],
                "hi": [
                    "तुरंत ऑन्कोलॉजिस्ट से परामर्श करें।",
                    "पुष्टि के लिए बायोप्सी निर्धारित करें।",
                    "मैमोग्राम या एमआरआई स्कैन करवाएं।",
                    "उच्च प्रोटीन, कम शुगर आहार बनाए रखें।",
                    "तंबाकू और शराब से बचें।",
                    "ध्यान या योग के माध्यम से तनाव कम करें।"
                ],
                "ta": [
                    "அன்காலஜிஸ்டை உடனடியாக சந்திக்கவும்.",
                    "உறுதிப்படுத்த பையாப்ஸி செய்யவும்.",
                    "மாமோக்ராம் அல்லது எம்ஆர்ஐ ஸ்கேன் செய்யவும்.",
                    "உயர் புரதம், குறைந்த சர்க்கரை உணவைக் கடைப்பிடிக்கவும்.",
                    "புகை மற்றும் மதுபானம் தவிர்க்கவும்.",
                    "மெடிடேஷன் அல்லது யோகா மூலம் மன அழுத்தத்தை குறைக்கவும்."
                ],
                "te": [
                    "త్వరితంగా ఆంకాలజిస్ట్ ను సంప్రదించండి.",
                    "ధృవీకరణ కోసం బయోప్సీ షెడ్యూల్ చేయండి.",
                    "మామోగ్రామ్ లేదా MRI స్కాన్ చేయండి.",
                    "హై-ప్రోటీన్, తక్కువ షుగర్ డైట్ పాటించండి.",
                    "తమ్మాకూ మరియు ఆల్కహాల్ నివారించండి.",
                    "ధ్యానం లేదా యోగా ద్వారా ఒత్తిడిని తగ్గించండి."
                ],
                "kn": [
                    "ತಕ್ಷಣ ಆಂಕಾಲಜಿಸ್ಟ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
                    " ದೃಢೀಕರಣಕ್ಕಾಗಿ ಬಯೋಪ್ಸಿ ಅನ್ನು ಶೆಡ್ಯೂಲ್ ಮಾಡಿ.",
                    "ಮಾಮೋಗ್ರಾಮ್ ಅಥವಾ ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನ್ ಮಾಡಿಸಿಕೊಳ್ಳಿ.",
                    "ಹೈ-ಪ್ರೋಟೀನ್, ಕಡಿಮೆ ಸಕ್ಕರೆ ಆಹಾರವನ್ನು ಅನುಸರಿಸಿ.",
                    "ತಂಬಾಕು ಮತ್ತು ಮದ್ಯವನ್ನು ತಪ್ಪಿಸಿ.",
                    "ಧ್ಯಾನ ಅಥವಾ ಯೋಗ ಮೂಲಕ ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡಿ."
                ]
            },
            "Benign": {
                "en": [
                    "Perform monthly self-breast exams.",
                    "Routine doctor visit every 6–12 months.",
                    "Maintain a balanced diet and regular exercise.",
                    "Avoid smoking and excess alcohol.",
                    "Manage stress and sleep well."
                ],
                "hi": [
                    "मासिक रूप से स्वयं-ब्रेस्ट परीक्षा करें।",
                    "6-12 महीने में नियमित डॉक्टर से मिलें।",
                    "संतुलित आहार और नियमित व्यायाम बनाए रखें।",
                    "धूम्रपान और अधिक शराब से बचें।",
                    "तनाव को नियंत्रित करें और अच्छी नींद लें।"
                ],
                "ta": [
                    "மாதம் ஒரு முறை தானாகப் புற்றுநோய் பரிசோதனை செய்யவும்.",
                    "6–12 மாதங்களில் ஒரு வழக்கமான மருத்துவர் சந்திப்பு செய்யவும்.",
                    "சமமான உணவு மற்றும் உடற்பயிற்சி செய்க.",
                    "புகை மற்றும் அதிக மதுபானம் தவிர்க்கவும்.",
                    "மன அழுத்தத்தை நிர்வகிக்கவும் மற்றும் நல்ல உறக்கம் உறுதி செய்யவும்."
                ],
                "te": [
                    "మాసికంగా స్వీయ బ्रेस్ట్ పరీక్ష చేయండి.",
                    "6–12 నెలలలో ఒక సారిగా డాక్టర్‌ను సంప్రదించండి.",
                    "సమతుల్య ఆహారం మరియు వ్యాయామం చేయండి.",
                    "పొగాకు మరియు ఎక్కువ మద్యం నివారించండి.",
                    "ఒత్తిడిని తగ్గించండి మరియు మంచి నిద్ర పొందండి."
                ],
                "kn": [
                    "ತಿಂಗಳೊಂದಿಗೊಂದು ಸ್ವಯಂ ವಕ್ಷಪಾತ ಪರೀಕ್ಷೆ ಮಾಡಿಕೊಳ್ಳಿ.",
                    "6–12 ತಿಂಗಳಿಗೊಮ್ಮೆ ಡಾಕ್ಟರ್ ಭೇಟಿಯಾಗಿ.",
                    "ಸಮತೋಲನ ಆಹಾರ ಮತ್ತು ನಿಯಮಿತ ವ್ಯಾಯಾಮ ಮಾಡಿ.",
                    "ಧೂಮಪಾನ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಮದ್ಯವನ್ನು ತಪ್ಪಿಸಿ.",
                    " ಒತ್ತಡವನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಉತ್ತಮ ನಿದ್ದೆ ಪಡೆಯಿರಿ."
                ]
            }
        }

        lang = data.get("lang", "en")
        suggestions = suggestions_data.get(prediction, suggestions_data["Benign"]).get(lang, [])

        return jsonify({
            "prediction": prediction,
            "probability": probability,
            "stage": stage,
            "suggestions": suggestions
        })
    except Exception as e:
        print("❌ Predict Error:", e)
        return jsonify({"error": str(e)}), 500

# ----------------------------
# Tips Endpoint
@app.route("/tips", methods=["GET"])
def tips():
    tips_data = {
        "en": [
            "Maintain a healthy diet rich in antioxidants.",
            "Avoid excessive sugar, alcohol, and smoking.",
            "Perform monthly breast self-exams.",
            "Get regular mammogram screenings when recommended.",
            "Exercise regularly and maintain a healthy BMI.",
            "Reduce stress and ensure proper sleep."
        ],
        "hi": [
            "एंटीऑक्सिडेंट से भरपूर स्वस्थ आहार बनाए रखें।",
            "अत्यधिक चीनी, शराब और धूम्रपान से बचें।",
            "मासिक ब्रेस्ट स्वयं-परीक्षण करें।",
            "अनुशंसित होने पर नियमित मैमोग्राम करवाएं।",
            "नियमित व्यायाम और स्वस्थ BMI बनाए रखें।",
            "तनाव कम करें और पर्याप्त नींद लें।"
        ],
        "ta": [
            "ஆன்டிஓக்ஸிடன்ட் நிறைந்த ஆரோக்கியமான உணவு பழகுங்கள்.",
            "மிகவும் சர்க்கரை, மதுபானம் மற்றும் புகையிலை தவிர்க்கவும்.",
            "மாதம் ஒருமுறை மார்ப் சுய பரிசோதனை செய்யவும்.",
            "பரிந்துரைக்கப்பட்டால் மாமோக்ராம் சோதனை செய்யவும்.",
            "பரிதாபமான உடற்பயிற்சி மற்றும் ஆரோக்கிய BMI பராமரிக்கவும்.",
            "மன அழுத்தத்தை குறைத்து, நல்ல உறக்கத்தை உறுதி செய்யவும்."
        ],
        "te": [
            "ప్రతిరోజూ యాంటీ ఆక్సిడెంట్ రిచ్ ఆహారం తీసుకోండి.",
            "తక్కువ మధురం, మద్యం మరియు పొగాకు వాడకాన్ని నివారించండి.",
            "మాసిక స్వీయ బ्रेस్ట్ పరీక్ష చేయండి.",
            "ప్రతిసారి మామోగ్రామ్ స్క్రీనింగ్ చేయండి.",
            "వ్యాయామం మరియు ఆరోగ్యకరమైన BMI నిర్వహించండి.",
            " ఒత్తిడిని తగ్గించండి మరియు సరైన నిద్ర పొందండి."
        ],
        "kn": [
            "ಆಂಟಿಓಕ್ಸಿಡೆಂಟ್ ಸಮೃದ್ಧ ಆರೋಗ್ಯಕರ ಆಹಾರವನ್ನು ಸೇವಿಸಿ.",
            "ಅತಿಯಾಗಿ ಸಕ್ಕರೆ, ಮದ್ಯ ಮತ್ತು ಧೂಮಪಾನ ತಪ್ಪಿಸಿ.",
            "ತಿಂಗಳಿಗೊಮ್ಮೆ ಸ್ವಯಂ ವಕ್ಷಪಾತ ಪರೀಕ್ಷೆ ಮಾಡಿಕೊಳ್ಳಿ.",
            "ಪರಿಶೀಲನೆಗೆ ನಿಯಮಿತ ಮಮೋಗ್ರಾಮ್ ಮಾಡಿಸಿಕೊಳ್ಳಿ.",
            "ನಿಯಮಿತ ವ್ಯಾಯಾಮ ಮತ್ತು ಆರೋಗ್ಯಕರ BMI ಕಾಪಾಡಿಕೊಳ್ಳಿ.",
            " ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಉತ್ತಮ ನಿದ್ದೆ ಪಡೆಯಿರಿ."
        ]
    }
    lang = request.args.get("lang", "en")
    return jsonify({"tips": tips_data.get(lang, tips_data["en"])})

# ----------------------------
# Location Endpoint
@app.route("/location", methods=["POST"])
def location():
    try:
        data = request.get_json()
        place = data.get("place","").capitalize()
        filter_type = data.get("filter","All")
        sort_type = data.get("sort","Rating")
        hospitals = {
            "Chennai": [
                {"name": "Apollo Cancer Institute", "type": "Private", "emergency": True, "oncology": True, "rating": 4.7, "distance": 5},
                {"name": "Fortis Malar Hospital", "type": "Private", "emergency": True, "oncology": False, "rating": 4.4, "distance": 7},
                {"name": "Government Royapettah Hospital", "type": "Government", "emergency": True, "oncology": True, "rating": 4.1, "distance": 3},
            ],
            "Coimbatore": [
                {"name": "Ganga Medical Centre", "type": "Private", "emergency": True, "oncology": False, "rating": 4.6, "distance": 4},
                {"name": "KMCH Hospital", "type": "Private", "emergency": True, "oncology": True, "rating": 4.8, "distance": 6},
                {"name": "Coimbatore GH", "type": "Government", "emergency": True, "oncology": True, "rating": 4.0, "distance": 2},
            ],
        }

        city_hospitals = hospitals.get(place, [])

        if filter_type != "All":
            if filter_type == "Government":
                city_hospitals = [h for h in city_hospitals if h["type"] == "Government"]
            elif filter_type == "Private":
                city_hospitals = [h for h in city_hospitals if h["type"] == "Private"]
            elif filter_type == "24x7 Emergency":
                city_hospitals = [h for h in city_hospitals if h["emergency"]]
            elif filter_type == "Oncology Specialist":
                city_hospitals = [h for h in city_hospitals if h["oncology"]]

        if sort_type == "Rating":
            city_hospitals = sorted(city_hospitals, key=lambda x: x["rating"], reverse=True)
        elif sort_type == "Distance":
            city_hospitals = sorted(city_hospitals, key=lambda x: x["distance"])

        return jsonify({"place": place, "hospitals": city_hospitals})
    except Exception as e:
        print(" Location Error:", e)
        return jsonify({"error": str(e)}), 500

# ----------------------------
# Chatbot Endpoint
@app.route("/chatbot", methods=["POST"])
def chatbot():
    try:
        data = request.get_json()
        msg = data.get("message","").lower()

        responses = {
            "what is breast cancer": "Breast cancer is the uncontrolled growth of breast tissue cells forming a lump or tumor.",
            "symptoms": "Symptoms include lumps, nipple discharge, skin dimpling, redness, or breast pain.",
            "stages": "There are 4 stages from early (I) to advanced (IV).",
            "treatment": "Treatment may include surgery, chemotherapy, radiation, or hormone therapy.",
            "diet": "Eat antioxidant-rich foods, avoid excessive sugar and fried foods, and stay hydrated.",
            "cause": "Causes include genetics, hormonal imbalance, obesity, and lifestyle factors.",
            "self exam": "Use the pads of your fingers to feel for lumps and note changes in size, shape or texture.",
            "biopsy": "A biopsy removes tissue to confirm diagnosis; it is the definitive test for cancer.",
            "cure": "Early-stage breast cancer is often treatable; prognosis depends on stage and treatment plan.",
            "prevent": "Maintain a healthy weight, exercise, limit alcohol, and attend regular screenings."
        }

        reply = None
        for key, val in responses.items():
            if key in msg:
                reply = val
                break

        if reply is None:
            reply = "I’m not sure about that exact question. Please consult a doctor for personalized medical advice."

        return jsonify({"response": reply})
    except Exception as e:
        print(" Chatbot Error:", e)
        return jsonify({"error": str(e)}), 500

# ----------------------------
# Feedback Endpoint
@app.route("/feedback", methods=["POST"])
def feedback():
    try:
        data = request.get_json()
        print("Feedback received:", data)
        return jsonify({"message":"Feedback received. Thank you!"})
    except Exception as e:
        print(" Feedback Error:", e)
        return jsonify({"error": str(e)}), 500

# ----------------------------
# Download Report Endpoint
@app.route("/download_report", methods=["POST"])
def download_report():
    try:
        data = request.get_json()
        buffer = io.BytesIO()
        c = canvas.Canvas(buffer, pagesize=A4)
        width, height = A4

        c.setFont("Helvetica-Bold", 16)
        c.drawString(40, height - 50, "Breast Cancer Prediction Report")

        c.setFont("Helvetica", 12)
        y = height - 90
        c.drawString(40, y, f"Prediction: {data.get('prediction','N/A')}")
        y -= 20
        c.drawString(40, y, f"Probability: {round(data.get('probability',0),3)}")
        y -= 20
        c.drawString(40, y, f"Stage: {data.get('stage','N/A')}")
        y -= 30

        c.drawString(40, y, "Suggestions:")
        y -= 20
        tips = data.get("tips", [])
        for tip in tips:
            c.drawString(50, y, "- " + tip)
            y -= 18
            if y < 60:
                c.showPage()
                y = height - 60

        c.save()
        buffer.seek(0)
        return send_file(buffer, as_attachment=True, download_name="Breast_Cancer_Report.pdf", mimetype="application/pdf")
    except Exception as e:
        print(" Download Error:", e)
        return jsonify({"error": str(e)}), 500

# ---------------------------------------------
if __name__ == "__main__":
    app.run(debug=True)
