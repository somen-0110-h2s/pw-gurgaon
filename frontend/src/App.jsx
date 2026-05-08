import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import PlanPage from './pages/PlanPage'
import ItineraryPage from './pages/ItineraryPage'
import DestinationsPage from './pages/DestinationsPage'
import MyTripsPage from './pages/MyTripsPage'
import { ToastProvider } from './context/ToastContext'
import { TripProvider } from './context/TripContext'
import Toast from './components/Toast'

function App() {
  return (
    <ToastProvider>
      <TripProvider>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/plan" element={<PlanPage />} />
            <Route path="/itinerary/:id" element={<ItineraryPage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/my-trips" element={<MyTripsPage />} />
          </Routes>
          <Toast />
        </div>
      </TripProvider>
    </ToastProvider>
  )
}

export default App
