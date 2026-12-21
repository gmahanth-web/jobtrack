# JobTrack – MERN Job Application Tracker

JobTrack is a full-stack web application that helps job seekers manage and track their job applications from one workspace.

## Features

- Dashboard with application statistics.
- Add, edit and delete job applications.
- Track application statuses.
- Search and filter applications.
- Analytics dashboard with visual insights.
- Notifications for application activity.
- Customisable themes and appearance modes.
- MongoDB database integration.
- Form validation and error handling.

## Technology Stack

**Frontend**
- React
- Vite
- React Router
- Recharts
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Zod validation

## Project Structure

```text
jobtrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── app.js
│   └── index.js
└── frontend/
    └── src/
        ├── components/
        ├── pages/
        ├── App.jsx
        └── App.css
```

## Installation

Clone the repository:

```bash
git clone https://github.com/gmahanth-web/jobtrack.git
cd jobtrack
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
npm run dev
```

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/job-applications | Get applications |
| GET | /api/job-applications/:id | Get one application |
| POST | /api/job-applications | Create application |
| PUT | /api/job-applications/:id | Update application |
| DELETE | /api/job-applications/:id | Delete application |

## Testing

- Application creation and validation
- Application editing and deletion
- MongoDB persistence
- Dashboard and analytics
- Settings and notifications

## Code0 Experience

Document 3–5 genuine development activities performed using the Code0 VS Code extension. For each activity, describe:
- What Code0 helped with.
- What was independently verified.
- The final outcome.

## Screenshots and Demo

Screenshots and live demo link will be added after deployment.

## Author

JobTrack – MERN Stack Assessment Project
