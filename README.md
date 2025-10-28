✅ CCEP MACH Microservice Exercise

Candidate Name: PUNEETH H K

📌 Overview

This project is a Health Goals Microservice built using Node.js (Express) + MongoDB (Mongoose).
It follows MACH architectural principles:

  Microservices: Independent, deployable service

  API-first: Entire functionality exposed via REST APIs

  Cloud-native: Config driven, suitable for container/cloud deployment

  Headless: Backend only, any frontend can consume

The service allows users to:

  Create new health goals

  List all goals

  Update an existing goal

  Delete a goal

🚀 Setup Instructions

✅ Prerequisites

  Node.js v18+ installed

  MongoDB running locally or MongoDB Atlas connection string

✅ Clone repository
  git clone https://github.com/punith-hk/ccep-microservice.git
  cd ccep-microservice

✅ Install dependencies
  npm install

✅ Create environment file

  Copy .env.example to .env:

  PORT=3000
  MONGO_URI=mongodb://127.0.0.1:27017/ccep
  NODE_ENV=development

✅ Start server
  npm run dev

Server is live at:

http://localhost:3000

🧪 Running Tests

This project uses Jest + Supertest for API endpoint testing.

npm test


📡 API Reference

Base URL:

http://localhost:3000/goals

Method	Endpoint	Description
  POST	/goals	Create a new health goal
  GET	/goals	Get all health goals
  PUT	/goals/:id	Update a specific goal
  DELETE	/goals/:id	Delete a specific goal
  GET	/health	Health monitoring endpoint

📌 Example Request Body

{
  "title": "Daily Walking",
  "targetValue": 8000,
  "unit": "steps",
  "dueDate": "2025-12-31"
}

🏗️ Architecture Diagram
flowchart TD
Client[Mobile or Web App] -->|REST API| API[Health Goals Microservice]
API --> DB[(MongoDB)]
API --> HealthCheck[/ /health Endpoint /]


Tech Stack	Node.js + Express + MongoDB
Data schema	Flexible using Mongoose
Validation	Joi for input validation
Errors	Centralized error handler
API Style	Stateless REST architecture
Key Assumption


✅ MACH Principles Alignment

MACH Principle	Implementation
Microservices	Standalone deployable backend service
API-first	Fully functional through REST APIs
Cloud-native	.env configs, readiness probe /health
Headless	No UI. Any frontend can consume

📂 Folder Structure
src/
 ├─ controllers/
 ├─ routes/
 ├─ models/
 ├─ validators/
 ├─ middleware/
 ├─ app.ts
 └─ server.ts
tests/
.env.example
README.md
package.json



Thank you for taking the time to review my submission.
Please feel free to reach out for any clarifications.