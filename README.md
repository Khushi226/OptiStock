# OptiStock – Full-Stack Dairy Inventory Management

## Project Structure

```
OptiStock/
├── frontend/          ← React app (Create React App)
└── backend/           ← Spring Boot app (Maven)
```

---

## System Requirements

| Layer      | Tech                    | Port  |
|-----------|-------------------------|-------|
| Frontend  | React 18 + CRA          | 3000  |
| Backend   | Spring Boot 3 + Maven   | 8080  |
| ML Model  | Flask (Python)          | 5000  |
| Database  | MySQL                   | 3306  |

---

## Quick Start

### 1. MySQL Database

Create the database before starting the backend:

```sql
CREATE DATABASE optistock;
```

Update credentials in `backend/src/main/resources/application.properties` if needed:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/optistock
spring.datasource.username=root
spring.datasource.password=1234
```

---

### 2. Flask ML Service (must run on port 5000)

```bash
# In your Flask project folder:
python app.py
```

The Spring Boot backend calls two Flask endpoints:
- `POST http://localhost:5000/predict` — daily demand
- `POST http://localhost:5000/predict-weekly` — 7-day forecast

---

### 3. Spring Boot Backend

```bash
cd backend
./mvnw spring-boot:run
```

Backend runs at: **http://localhost:8080**

#### API Endpoints

| Method | URL                          | Description                        |
|--------|------------------------------|------------------------------------|
| POST   | /api/inventory/input         | Submit inventory + get ML prediction |
| GET    | /api/dashboard/stats         | Total products, predicted demand, low-stock count |
| GET    | /api/dashboard/forecast      | All predicted demand values        |
| GET    | /api/dashboard/stock-status  | Understock / Optimal / Overstock counts |
| POST   | /auth/signup                 | Register new user                  |
| POST   | /auth/login                  | Login user                         |
| GET    | /auth/{id}                   | Get user by ID                     |

#### Request Body: POST /api/inventory/input

```json
{
  "product": "Full Cream Milk",
  "brand": "Amul",
  "opening_stock": 500,
  "units_sold": 120,
  "selling_price_inr": 32.0,
  "production_date": "2026-04-10"
}
```

#### Response:

```json
{
  "daily_prediction": 145,
  "weekly_predictions": [145, 138, 152, 161, 170, 188, 175]
}
```

---

### 4. React Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at: **http://localhost:3000**

---

## Integration Flow

```
User → React (port 3000)
         ↓
     Spring Boot (port 8080)  →  MySQL (port 3306)
         ↓
     Flask ML (port 5000)
         ↓
     Returns daily + weekly predictions
         ↓
     React displays results in ML Predictions page
```

---

## Pages & Backend Connections

| Page            | Backend Data                                    |
|-----------------|-------------------------------------------------|
| Dashboard       | `/api/dashboard/stats` + `/api/dashboard/stock-status` |
| ML Predictions  | `/api/inventory/input` (live prediction form)   |
| Inventory       | Static data (extend with your product endpoints)|
| Orders          | Static data (extend with your order endpoints)  |
| Suppliers       | Static data (extend with your supplier endpoints)|
| Alerts          | Static data (extend with your alert endpoints)  |
| Reports         | Static data (extend with reporting endpoints)   |

---

## Troubleshooting

**CORS errors?**
- The `CorsConfig.java` allows both `localhost:3000` and `localhost:5173`
- All controllers also have `@CrossOrigin(origins = "*")`

**Backend can't reach Flask?**
- Make sure Flask is running on port 5000 before submitting a prediction
- Check Flask logs for errors

**"Backend offline" warning on Dashboard?**
- Spring Boot isn't running — start it first
- The frontend shows cached/static data gracefully when backend is down
