# EduForge - Student Learning & Career Platform

A full-stack MERN web application for students to track their learning journey, set goals, follow roadmaps, and discover career paths based on their interests.

## Features

- **Course Tracking** - Add, track progress, and manage courses across various domains
- **Goal Setting** - Create goals with milestones and track completion
- **Roadmaps** - Follow structured learning paths or create custom roadmaps
- **Career Explorer** - AI-powered career recommendations based on interests
- **Analytics** - Visualize learning progress and performance metrics

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Styling**: Custom CSS (roadmap.sh inspired dark theme)

## Project Structure

```
EDUForage/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── utils/
├── server/          # Express backend
│   ├── models/
│   ├── routes/
│   └── controllers/
└── package.json
```

## Prerequisites

- Node.js (v14+)
- MongoDB (local or cloud instance)

## Installation

1. **Clone the repository**
   ```bash
   cd EDUForage
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Configure MongoDB**
   
   Edit `server/.env`:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/eduforge
   ```
   
   Or use MongoDB Atlas cloud:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/eduforge
   ```

## Running the Application

### Option 1: Run both servers separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Option 2: Run both servers together

```bash
npm run dev
```

The frontend will run at `http://localhost:5173` and the backend at `http://localhost:5000`.

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/courses` | GET, POST | Get all courses / Add course |
| `/api/courses/:id` | PUT, DELETE | Update / Delete course |
| `/api/goals` | GET, POST | Get all goals / Add goal |
| `/api/goals/:id` | PUT, DELETE | Update / Delete goal |
| `/api/roadmaps` | GET, POST | Get all roadmaps / Add roadmap |
| `/api/roadmaps/:id` | PUT, DELETE | Update / Delete roadmap |
| `/api/careers/paths` | GET | Get all career paths |
| `/api/careers/recommend` | GET | Get recommendations by interests |
| `/api/careers/:pathId` | GET | Get specific career path |

## Career Domains

- AI & Data Science
- Web Development
- Cloud Computing
- Cybersecurity
- Blockchain
- Traditional Science
- Commerce
- Arts & Design

## Default Roadmaps

The app includes pre-built roadmaps:
- Frontend Developer (Web Development)
- Data Scientist (AI & Data Science)
- DevOps Engineer (Cloud Computing)

## License

MIT