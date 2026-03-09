from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

model = joblib.load(open(r"C:\Users\Mustafa\Desktop\Student performance\Backend\student_model.pkl", "rb"))

@app.route("/predict", methods=["POST"])
def predict():

    data = request.json
    print(data)

    preparation_map = {
        "completed" : 0,
        "none" : 1
    }

    lunch_map = {
        "free" : 0,
        "standard" : 1
    }

    gender_map = {
        "female" : 0,
        "male" : 1
    }

    parents_education_map = {
        "associates degree" : 0,
        "bachelor's degree" : 1,
        "high school" : 2,
        "master's degree" : 3,
        "some college" : 4,
        "some high school" : 5
    }

    features = np.array([[
        int(data.get("reading score", 0)),
        int(data.get("writing score", 0)),
        preparation_map.get(data.get("Test preparation course"), 0),
        lunch_map.get(data.get("lunch"), 0),
        parents_education_map.get(data.get("Parental level of education"), 0),
        gender_map.get(data.get("gender"), 0)
    ]])

    prediction = model.predict(features)[0]

    return jsonify({
        "predicted_final_grade": round(float(prediction),2)
    })


if __name__ == "__main__":
    app.run(debug=True)