# BNCC Feedback CRUD Website
A simple CRUD system for collecting internal event feedback.  
Built using Express.js for the backend and plain HTML + JS for the frontend.

## Tech Stack
- Frontend: HTML + JavaScript
- Backend: Node.js + Express.js
- Data Storage: In-memory array (reset when server restarts)

## Features
- Submit feedback form (Create)
- Admin panel to:
  - View all feedback (Read)
  - Update status (Update)
  - Delete feedback (Delete)

## How to Run
1. Install dependencies
2. Start server
3. Open these pages manually:
- `frontend/index.html` → Feedback form (public)
- `frontend/admin.html` → Admin panel (no login)

## API Routes
| Method | Route | Description |
|--------|-------|-------------|
| POST   | /api/feedback      | Create a new feedback |
| GET    | /api/feedback      | Get all feedback |
| PUT    | /api/feedback/:id  | Update feedback |
| DELETE | /api/feedback/:id  | Delete feedback |

docum : https://docs.google.com/document/d/1AnqUu1zycMeL72dsFxz7nhSugcHWYyGnMYTCjCykJlY/edit?usp=sharing



