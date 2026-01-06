Time: 50–60 minutes
Goal: Assess basic fullstack ability (API ↔ frontend connection, CRUD, clarity, composure).
1. Message to Send to Candidate
Live Coding Task (50 minutes)
Please build a small fullstack mini app:
Requirements
A Node.js/Express API (backend) that manages a list of payments (hardcoded/in-memory array; no DB required).
Endpoints required:
GET /payments → returns all payments
POST /payments → create a payment { id, amount, description, date } (accept JSON, append to in-memory array)
PATCH /payments/:id → update a payment’s amount and/or description
DELETE /payments/:id → delete a payment
Example response for GET /payments:
[
  { "id": 1, "amount": 500, "description": "Payment for invoice #123", "date": "2025-12-23" },
  { "id": 2, "amount": 1200, "description": "Subscription fee", "date": "2025-12-22" }
]

A React app (frontend) that connects to that API and provides a UI to:
List all payments on page load
Create a new payment (amount + description)
Edit an existing payment (inline or modal)
Delete a payment
You should use:
Node + Express for backend (hardcoded/mock in-memory array)
React with useState, useEffect, fetch() for frontend
Tailwind CSS for minimal styling
Goal: Make sure both backend and frontend run and communicate correctly. Focus on clarity, correctness, and organization — UI styling can be minimal.
Time: 50 minutes. Afterward, be ready to show the app and briefly explain what you built and what you’d improve with more time.









create server
create payment services;
routes