# QuantEdge Futures Trading Bot

## Overview

QuantEdge is a full-stack trading platform built with React, FastAPI, Python, and Binance integration.

Features include:

* Live BTC price monitoring
* Open position tracking
* Portfolio analytics dashboard
* Trade history visualization
* FastAPI backend services
* Binance Testnet integration
* Automated trading strategy module
* Unit testing with Pytest

---

## Tech Stack

### Frontend

* React
* TypeScript
* TailwindCSS
* Axios
* React Router

### Backend

* FastAPI
* Python
* Binance API
* SQLAlchemy (planned)

### Testing

* Pytest

---

## Features

### Dashboard

* Live BTC price updates
* Portfolio statistics
* Open positions
* Bot status monitoring

### Trading Engine

* Order validation
* Market orders
* Limit orders
* Stop market orders

### Analytics

* Moving average strategy
* Trading signals
* Performance tracking

---

## Screenshots

### Login Page

![Login](screenshots/login-page.png)

### Landing Page

![Landing](screenshots/landing-page.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Trade Overview

![Trade History](screenshots/trading-overview.png)

### Order-management

![Order Management](screenshots/order-management.png)

### Trading Analytics

![Trading Analytics](screenshots/trading-analytics.png)

### Trading Settings

![Trading Settings](screenshots/trading-settings.png)

### API Documentation

![Swagger](screenshots/api-docs.png)

### Tests

![Tests](screenshots/tests-passing.png)

---

## Installation

### Backend

```bash
pip install -r requirements.txt
python -m uvicorn backend.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Running Tests

```bash
pytest
```

---

## Future Improvements

* PostgreSQL integration
* JWT authentication
* Docker support
* Real Binance account integration
* Automated strategy execution
* Trade performance analytics

---

## Author

Rishi Shrivastava
