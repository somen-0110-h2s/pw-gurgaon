# WanderAI — Travel Planning & Experience Engine

A hackathon-grade MERN stack application designed to plan trips dynamically with preferences, constraints, and real-time updates.

## 🚀 Key Features

- **AI-Powered Itinerary Generation**: Day-by-day travel plans based on budget, style, and destination.
- **Dynamic Content**: Destination-specific activities, accommodation recommendations, and travel tips.
- **Rich UI/UX**: Premium dark-mode design with glassmorphism, fluid animations, and responsive layouts.
- **Trip Management**: Save, view, and manage your planned journeys.
- **Budget Optimization**: Automated cost estimation and budget categorization (Economy/Moderate/Luxury).
- **Responsive Design**: Fully functional on mobile, tablet, and desktop.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), React Router, Axios, Vanilla CSS (Custom Design System).
- **Backend**: Node.js, Express, Mongoose (MongoDB).
- **Architecture**: REST API with monorepo structure.

## 🏁 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local instance or Atlas)

### Installation

1. **Install all dependencies**:
   ```bash
   npm run install:all
   ```

2. **Configure Environment Variables**:
   - Create a `.env` file in the `backend/` directory (already pre-configured with defaults).

3. **Run the application**:
   ```bash
   npm run dev
   ```
   - Frontend will run on [http://localhost:5173](http://localhost:5173)
   - Backend will run on [http://localhost:5000](http://localhost:5000)

## 📁 Project Structure

- `frontend/`: React application with custom design system.
- `backend/`: Express server with itinerary generation logic and MongoDB models.
- `package.json`: Root manager for concurrent execution.

## ☁️ Cloud Run Deployment

To deploy this application to Google Cloud Run:

1. **Build and push the Docker image**:
   ```bash
   gcloud builds submit --tag gcr.io/[PROJECT_ID]/travel-engine
   ```

2. **Deploy to Cloud Run**:
   ```bash
   gcloud run deploy travel-engine \
     --image gcr.io/[PROJECT_ID]/travel-engine \
     --platform managed \
     --allow-unauthenticated \
     --set-env-vars="MONGO_URI=mongodb+srv://[USER]:[PASS]@[HOST]/[DB]?retryWrites=true&w=majority,NODE_ENV=production"
   ```

---
Built with ❤️ for the Hackathon.
