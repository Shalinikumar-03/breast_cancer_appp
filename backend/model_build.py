import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
from imblearn.over_sampling import SMOTE
from catboost import CatBoostClassifier
import joblib

# 1️ Load dataset
df = pd.read_csv("symptom_based_breast_cancer_dataset.csv")

print(" Dataset loaded successfully!")
print("Rows:", df.shape[0], " Columns:", df.shape[1])
print("\nColumns:", df.columns.tolist())
print("\nDiagnosis value counts:\n", df["Diagnosis"].value_counts())

# 2️ Split features and target
X = df.drop("Diagnosis", axis=1)
y = df["Diagnosis"]

# 3️ Apply SMOTE — need to convert categorical columns temporarily
# Convert categorical to numeric indices for balancing only
X_encoded = X.copy()
for col in X.columns:
    X_encoded[col] = X[col].astype('category').cat.codes

sm = SMOTE(random_state=42)
X_res, y_res = sm.fit_resample(X_encoded, y)

# 4️ Map back encoded indices to strings after resampling
# Note: SMOTE only used to balance classes, model will train with real strings
balanced_df = pd.DataFrame(X_res, columns=X.columns)
for col in X.columns:
    categories = X[col].astype('category').cat.categories
    balanced_df[col] = balanced_df[col].round().astype(int).clip(0, len(categories)-1)
    balanced_df[col] = balanced_df[col].map(lambda i: categories[i])

balanced_df["Diagnosis"] = y_res

# 5️ Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    balanced_df.drop("Diagnosis", axis=1),
    balanced_df["Diagnosis"],
    test_size=0.2,
    random_state=42
)

# 6  Train CatBoost model (no encoding needed)
model = CatBoostClassifier(
    iterations=300,
    learning_rate=0.05,
    depth=6,
    cat_features=list(range(X.shape[1])),
    verbose=0,
    random_state=42
)

model.fit(X_train, y_train)

# 7️  Evaluate model
y_pred = model.predict(X_test)
acc = accuracy_score(y_test, y_pred)
cm = confusion_matrix(y_test, y_pred)
report = classification_report(y_test, y_pred)

print("\n Model Accuracy:", round(acc * 100, 2), "%")
print("\n Confusion Matrix:\n", cm)
print("\n Classification Report:\n", report)

# 8️  Save model
joblib.dump(model, "model.pkl")
print("\n Model saved as model.pkl successfully!")
