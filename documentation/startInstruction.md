# 🚀 How to Run the AIRBOOKING Project

### Full Setup Guide — Frontend (React) + Backend (Django) + ML + Celery

---

# 🖥️ Frontend Setup — React + Vite + TailwindCSS

## 1️⃣ Install Node.js

Download from: https://nodejs.org/en/

---

## 2️⃣ Clone the Repository

```bash
git clone https://github.com/aflah-pp/airbooking.git
cd frontend
```

## 3️⃣ Install Dependencies

```bash
npm install
```

## 4️⃣ Run the Frontend

```bash
npm run dev
```

Visit the frontend at:

```
http://localhost:5173/
```

## 5️⃣ React Dependencies Used

```bash
npm i axios
npm i jwt-decode
npm i lucide-react
npm i react-router-dom
npm i react-datepicker
npm i react-icons
npm i spinners-react
npm i swiper
npm i @headlessui/react
npm i @tailwindcss/vite
```

## 6️⃣ Create .env in /frontend

```
VITE_BASE_URL=http://127.0.0.1:8000/
```

---

# 🧠 Backend Setup — Django + REST API + ML + Celery

## 1️⃣ Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate      # Mac/Linux
venv\Scripts\activate         # Windows
```

## 2️⃣ Install Backend Requirements

```bash
pip install -r requirements.txt
```

### requirements.txt includes:

```
celery==5.5.3
Django==5.2.8
django-cors-headers==4.9.0
djangorestframework==3.16.1
djangorestframework_simplejwt==5.5.1
pandas==2.3.3
numpy==2.3.5
python-dotenv==1.2.1
redis==5.0.1
scikit-learn==1.7.2
```

## 3️⃣ Create .env inside /backend

```
SECRET_KEY=<your secret key>

CELERY_BROKER_URL=redis://localhost:<redis-port>/0
CELERY_RESULT_BACKEND=redis://localhost:<redis-port>/0

EMAIL_HOST=<smtp-host>
EMAIL_PORT=<smtp-port>
EMAIL_USE_TLS=True
EMAIL_HOST_USER=<your-email>
EMAIL_HOST_PASSWORD=<your-app-password>
```

## 4️⃣ Run Django Server

```
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

### 🔐 Create Django Admin User

```bash
python manage.py createsuperuser      # to_create_new_superuser
```

### or

### 🔐 Django Admin Users Credentials

```
email : admin@mail.com
password : 1234
```

### Admin panel Url:

```
http://127.0.0.1:8000/admin/
```

### Backend runs at:

```
http://127.0.0.1:8000/
```

## 🤖 ML Model Training (Celery)

The ML model is retrained every 24 hours using Celery Beat.

### Run training manually:

```bash
 celery -A server call transaction.tasks.train_price_model_task
```

Start scheduled training (24 hrs):

```bash
celery -A server beat -l info
```

# ⚙️ Celery + Redis Setup

## 1️⃣ Start Redis

Make sure Redis is running on:

```
localhost:6379
```

## 2️⃣ Start Celery Worker

```bash
celery -A server worker -l info
```

## 3️⃣ Start Celery Beat

```bash
celery -A backend beat -l info
```

# 🎉 Setup Complete!

Your **AIRBOOKING** application (Frontend + Backend + ML Pipeline + Celery Workers) is ready for development and production.
