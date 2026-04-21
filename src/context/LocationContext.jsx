import React, { createContext, useState, useContext, useEffect } from 'react'

const LocationContext = createContext()

export function LocationProvider({ children }) {
  const [selectedLocation, setSelectedLocation] = useState({
    district: '',
    block: '',
    panchayat: ''
  })

  // Load location from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('selectedLocation')
    if (saved) {
      try {
        setSelectedLocation(JSON.parse(saved))
      } catch (error) {
        console.error('Error loading location from storage:', error)
      }
    }
  }, [])

  // Save location to localStorage whenever it changes
  const updateLocation = (newLocation) => {
    setSelectedLocation(newLocation)
    localStorage.setItem('selectedLocation', JSON.stringify(newLocation))
  }

  return (
    <LocationContext.Provider value={{ selectedLocation, updateLocation }}>
      {children}
    </LocationContext.Provider>
  )
}

export function useLocation() {
  const context = useContext(LocationContext)
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider')
  }
  return context
}
