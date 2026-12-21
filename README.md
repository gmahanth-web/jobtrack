# JobTrack – Job Application Tracker

A full-stack MERN application that helps job seekers organize, manage, and track their job applications from one place.

## Live Demo

- **Frontend:** https://jobtrack-kohl-xi.vercel.app/
- **Backend API:** https://jobtrack-m38p.onrender.com/
- **GitHub Repository:** https://github.com/gmahanth-web/jobtrack

## Project Overview

JobTrack was developed to solve the problem of managing multiple job applications across different companies. It provides a centralized dashboard to record applications, update their status, monitor progress, and view application analytics.

The project follows a frontend-backend architecture with MongoDB as the database.

## Features

- **Dashboard:** View an overview of job application activity.
- **Application Management:** Add, edit, view, and delete job applications.
- **Status Tracking:** Track applications using Applied, Interviewing, Offer, Rejected, and Hired statuses.
- **Analytics:** Visualize application statistics and status distribution.
- **Notifications:** View and manage application-related notifications.
- **Settings:** Customize available application preferences and appearance.
- **Form Validation:** Validate application details before submission.
- **Error Handling:** Handle API and application errors.
- **Persistent Storage:** Store job application records in MongoDB Atlas.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- React Router DOM
- Axios
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Zod
- CORS
- dotenv

### Tools and Deployment
- Visual Studio Code
- Code0 VS Code Extension
- Git and GitHub
- Vercel
- Render
- MongoDB Atlas

## Architecture

```text
                 USER
                   |
                   v
          REACT FRONTEND
             (Vite)
                   |
             Axios / REST API
                   |
                   v
          EXPRESS BACKEND
                   |
          ROUTES AND VALIDATION
                   |
                   v
             MONGOOSE
                   |
                   v
             MONGODB ATLAS
```

## Project Structure

```text
jobtrack/
|
|-- backend/
|   |-- models/
|   |-- routes/
|   |-- middlewares/
|   |-- app.js
|   |-- index.js
|   |-- package.json
|   |-- .env.example
|
|-- frontend/
|   |-- public/
|   |   |-- screenshots/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- App.jsx
|   |-- package.json
|   |-- .env.example
|
|-- README.md
```

## Screenshots

The following screenshots are stored in `frontend/public/screenshots/`.

### Dashboard
![Dashboard](frontend/public/screenshots/Screenshot%202026-12-22%20022311.png)

### Applications
![Applications](frontend/public/screenshots/Screenshot%202026-12-22%20022425.png)

### Application Details
![Application Details](frontend/public/screenshots/Screenshot%202026-12-22%20022456.png)

### Analytics
![Analytics](frontend/public/screenshots/Screenshot%202026-12-22%20022505.png)

### Application Form
![Application Form](frontend/public/screenshots/Screenshot%202026-12-22%20022514.png)

### Notifications
![Notifications](frontend/public/screenshots/Screenshot%202026-12-22%20022526.png)

### Settings
![Settings](frontend/public/screenshots/Screenshot%202026-12-22%20022535.png)

### Application Status
![Application Status](frontend/public/screenshots/Screenshot%202026-12-22%20022546.png)

### Additional View
![Additional View](frontend/public/screenshots/Screenshot%202026-12-22%20022559.png)

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or a MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/gmahanth-web/jobtrack.git
cd jobtrack
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local development URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

Base URL: `/api/job-applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all applications |
| GET | `/:id` | Retrieve an application by ID |
| POST | `/` | Create an application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

### Example Application Data

```json
{
  "company": "Example Company",
  "title": "Software Developer Intern",
  "position": "Software Developer Intern",
  "status": "applied",
  "appliedDate": "2026-12-20",
  "notes": "Application submitted",
  "jobUrl": "https://example.com/careers"
}
```

## Application Workflow

1. Open the JobTrack dashboard.
2. Navigate to the Applications section.
3. Add a new application by entering the company, role, date, status, and other details.
4. Submit the form to save the application in MongoDB.
5. Edit application information whenever an update is required.
6. Change the application status as the recruitment process progresses.
7. Delete applications when they are no longer needed.
8. View analytics to understand application progress and status distribution.

## Testing and Validation

The following workflows were checked during development:

- Backend startup and MongoDB connection.
- Frontend-to-backend API communication.
- Creating a job application.
- Editing an existing job application.
- Displaying application records.
- Settings page functionality.
- Notifications page functionality.
- Backend health endpoint.

The backend health endpoint returns a JSON response confirming that the API is running.

## Bugs Identified and Fixed

- **Frontend and backend field mismatch:** Updated the application data structure to use consistent fields between the frontend, validation schema, and MongoDB model.
- **API configuration:** Updated the frontend to use an environment-based backend API URL.
- **Cross-origin requests:** Configured backend CORS to allow the frontend origin.
- **Backend deployment configuration:** Corrected the backend deployment root directory and startup configuration.
- **Database connectivity:** Configured MongoDB Atlas network access so the deployed backend could connect to the database.

## Known Limitations

- Authentication and multi-user account support are not currently implemented.
- Automated unit and integration test coverage can be expanded.
- Final end-to-end testing of every deployed workflow should be completed.
- Notifications currently use browser local storage rather than a separate notification service.

## Code0 Development Experience

Code0, the VS Code extension, was used during development to support repository understanding and implementation planning.

### Activity 1: Repository Analysis

- **How Code0 helped:** Assisted in understanding the existing repository structure, frontend components, backend files, and application flow.
- **Independent verification:** Reviewed the relevant source files and checked how the frontend and backend were organized.
- **Outcome:** Gained a clearer understanding of the project architecture and identified the areas involved in implementation.

### Activity 2: Development Planning

- **How Code0 helped:** Supported planning the application workflow and identifying the components and backend functionality needed for the JobTrack application.
- **Independent verification:** Compared the suggested plan with the existing project files and the required application features.
- **Outcome:** Established a clearer implementation plan for the application features and frontend-backend integration.

### Activity 3: API Integration Review

- **How Code0 helped:** Document this activity only if Code0 was actually used to review or troubleshoot the frontend-backend API integration. Add the actual prompt or task performed.
- **Independent verification:** Record the API requests and application workflow that were personally tested.
- **Outcome:** Record the actual issue identified or improvement made.

*Note: The third activity must be updated with the actual Code0 interaction before submission. Do not claim an activity that was not performed.*

## Future Enhancements

- User authentication and personalized dashboards.
- Email and interview reminders.
- Resume and document management.
- Advanced search and filtering.
- Automated testing.
- Export application records to CSV or PDF.

## Conclusion

JobTrack provides a centralized solution for tracking job applications and monitoring recruitment progress. The project demonstrates full-stack development using React, Node.js, Express, and MongoDB, along with REST API integration, validation, deployment, and version control.

---

**Developed as a MERN stack project for a Software Developer Internship assessment.**
