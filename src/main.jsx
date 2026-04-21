import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRouter from './router'
import './index.css'
import { SchemeProvider } from './context/SchemeContext'
import { LocationProvider } from './context/LocationContext'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LocationProvider>
      <SchemeProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </SchemeProvider>
    </LocationProvider>
  </React.StrictMode>
)
