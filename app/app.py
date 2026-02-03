from flask import Flask, render_template, request
import pickle
import numpy as np

app = Flask(__name__)

model = pickle.load(open("model/car_price_model.pkl", "rb"))

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    features = [
        float(request.form["present_price"]),
        float(request.form["kms_driven"]),
        float(request.form["owner"])
    ]

    final_input = np.array([features])
    prediction = model.predict(final_input)

    return render_template(
        "result.html",
        prediction_text=f"Estimated Car Price: ₹ {round(prediction[0], 2)} Lakhs"
    )

if __name__ == "__main__":
    app.run(debug=True)
