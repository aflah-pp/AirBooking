from celery import shared_task
from ml.price_predictor import train_price_model


@shared_task
def train_price_model_task():
    print("Starting daily flight price model retraining...")
    train_price_model()
    print("Flight price model retrained successfully.")


# celery -A server call transaction.tasks.train_price_model_task - for manually
#   celery -A server beat -l info   -for - scheduled 24hrs
