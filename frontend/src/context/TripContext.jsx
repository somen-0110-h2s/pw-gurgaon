import { createContext, useContext, useState, useCallback } from 'react'

const TripContext = createContext(null)

export function TripProvider({ children }) {
  const [trips, setTrips] = useState([])
  const [currentItinerary, setCurrentItinerary] = useState(null)

  const saveTrip = useCallback((trip) => {
    const id = `trip-${Date.now()}`
    const newTrip = { ...trip, id, savedAt: new Date().toISOString() }
    setTrips(prev => [newTrip, ...prev])
    return id
  }, [])

  const deleteTrip = useCallback((id) => {
    setTrips(prev => prev.filter(t => t.id !== id))
  }, [])

  const getTripById = useCallback((id) => {
    return trips.find(t => t.id === id) || null
  }, [trips])

  return (
    <TripContext.Provider value={{ trips, currentItinerary, setCurrentItinerary, saveTrip, deleteTrip, getTripById }}>
      {children}
    </TripContext.Provider>
  )
}

export function useTrips() {
  return useContext(TripContext)
}
