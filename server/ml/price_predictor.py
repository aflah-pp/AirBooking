import pandas as pd
import pickle
from sklearn.ensemble import RandomForestRegressor
from django.utils import timezone
from transaction.models import Transaction
from flight.models import Flight

MODEL_PATH = "ml/flight_price_model.pkl"


def train_price_model():
    # Load transaction data
    transactions = Transaction.objects.select_related("flight").all()
    data = []
    for t in transactions:
        flight = t.flight
        data.append(
            {
                "depart_city": flight.depart_city,
                "arrival_city": flight.arrival_city,
                "depart_date_num": (flight.depart_date - timezone.now().date()).days,
                "stops": flight.stops,
                "amount": float(t.amount),
            }
        )
    df = pd.DataFrame(data)
    if df.empty:
        print("No transaction data to train on.")
        return

    # One-hot encode cities
    X = pd.get_dummies(
        df[["depart_city", "arrival_city", "depart_date_num", "stops"]],
        columns=["depart_city", "arrival_city"],
    )
    y = df["amount"]

    # Train model
    model = RandomForestRegressor(n_estimators=50)
    model.fit(X, y)

    # Save model
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(model, f)
    print("Flight price model trained and saved.")


def predict_price(flight: Flight):
    # Load model
    try:
        with open(MODEL_PATH, "rb") as f:
            model = pickle.load(f)
    except FileNotFoundError:
        print("Model not found. Train model first.")
        return None

    # Prepare features
    df = pd.DataFrame(
        [
            {
                "depart_city": flight.depart_city,
                "arrival_city": flight.arrival_city,
                "depart_date_num": (flight.depart_date - timezone.now().date()).days,
                "stops": flight.stops,
            }
        ]
    )

    # Align columns with training model
    X_train_cols = model.feature_names_in_
    X = pd.get_dummies(df, columns=["depart_city", "arrival_city"])
    for col in X_train_cols:
        if col not in X.columns:
            X[col] = 0  # missing columns
    X = X[X_train_cols]

    predicted = model.predict(X)[0]
    return round(predicted, 2)
