import React, { createContext, useState, useContext } from 'react'

const SchemeContext = createContext()

export function SchemeProvider({ children }) {
  const [selectedCentralScheme, setSelectedCentralScheme] = useState(null)

  return (
    <SchemeContext.Provider value={{ selectedCentralScheme, setSelectedCentralScheme }}>
      {children}
    </SchemeContext.Provider>
  )
}

export function useScheme() {
  const context = useContext(SchemeContext)
  if (!context) {
    throw new Error('useScheme must be used within a SchemeProvider')
  }
  return context
}
