import React, { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import NotificationCenter from './NotificationCenter'
import LocationSelector from './LocationSelector'

const mainLinks = [
  { to: '/', label: 'Home' },
  { to: '/district-funds', label: 'District Funds' },
  { to: '/schemes', label: 'Schemes' },
  { to: '/projects', label: 'Projects' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/documents', label: 'Documents' },
]

const userPanelLinks = [
  { to: '/profile', label: 'My Account' },
  { to: '/notices', label: 'Notices' },
  { to: '/complaints', label: 'Complaints' },
  { to: '/track-complaint', label: 'Track Complaint' },
  { to: '/district-funds', label: 'My District Funds' },
  { to: '/projects', label: 'My Panchayat / Local Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
  { to: '/login', label: 'Login' },
]

function ThemeToggle() {
  const [theme, setTheme] = React.useState('light')

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setTheme(savedTheme)
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', newTheme)
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
      aria-label="Toggle Dark Mode"
      title="Toggle Dark/Light Mode"
    >
      {theme === 'dark' ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 12.728l-.707-.707M6.343 17.657l-.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z"/>
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3c.35 0 .69.02 1.03.06a7 7 0 008.25 8.25c.04.34.06.68.06 1.03z"/>
        </svg>
      )}
    </button>
  )
}

export default function Navbar(){
  const [isUserPanelOpen, setIsUserPanelOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // Placeholder for login state

  const toggleUserPanel = () => {
    setIsUserPanelOpen(!isUserPanelOpen)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center h-16 relative">
          <div className="text-xl font-semibold text-black dark:text-white pl-4">FUND-X</div>
          {/* Desktop Navigation */}
          <div className="hidden md:flex fixed top-0 right-1 h-16 items-center space-x-2 bg-gray-100 dark:bg-gray-800 rounded-l-lg shadow-md z-50 overflow-x-auto">
            {mainLinks.map(l => (
              <NavLink key={l.to} to={l.to} end className={({isActive}) =>
                isActive ? 'px-3 py-2 rounded-md text-sm font-medium bg-gray-200 dark:bg-gray-700' : 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700'
              }>
                {l.label}
              </NavLink>
            ))}
            {/* Notification Center */}
            <NotificationCenter />
            {/* Theme toggle button */}
            <ThemeToggle />
          </div>
          {/* Mobile Hamburger Menu Button */}
          <button onClick={toggleMobileMenu} className="md:hidden fixed top-0 right-1 mt-3 mr-3 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 focus:outline-none z-50 p-2 rounded">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
<button onClick={toggleUserPanel} className="fixed top-0 left-0 mt-3 ml-3 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 focus:outline-none z-50 p-2 rounded">
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
</button>
        </div>
      </div>
      <div className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 border-r shadow-lg transform ${isUserPanelOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out z-20`}>
        <div className="p-4 space-y-4 mt-12">
          {/* Location Selector Section */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wide">
              📍 Location
            </h3>
            <LocationSelector isInPanel={true} />
          </div>

          {/* Settings Section */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wide">
              ⚙️ Settings
            </h3>
            <div className="space-y-2">
              <NotificationCenter />
              <ThemeToggle />
            </div>
          </div>

          {/* User Panel Links */}
          <div>
            <div className="font-semibold mb-2 text-gray-900 dark:text-gray-100 text-sm">User Panel</div>
            <div className="space-y-1">
              {userPanelLinks.map(l => (
                <NavLink key={l.to} to={l.to} onClick={() => setIsUserPanelOpen(false)} className={({isActive}) =>
                  isActive ? 'block px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm' : 'block px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm'
                }>
                  {l.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute top-16 left-0 right-0 bg-white dark:bg-gray-800 shadow-lg z-50">
            <div className="flex flex-col space-y-2 p-4">
              {mainLinks.map(l => (
                <NavLink key={l.to} to={l.to} onClick={() => setIsMobileMenuOpen(false)} end className={({isActive}) =>
                  isActive ? 'px-3 py-2 rounded-md text-sm font-medium bg-gray-200 dark:bg-gray-700' : 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700'
                }>
                  {l.label}
                </NavLink>
              ))}
              <div className="flex space-x-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                <NotificationCenter />
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      )}
      {isUserPanelOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-10" onClick={() => setIsUserPanelOpen(false)}></div>
      )}
      {/* Fixed User Panel toggle button at bottom left */}
      <button
        onClick={toggleUserPanel}
        className="fixed left-4 bottom-4 z-50 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 focus:outline-none"
        aria-label="Toggle User Panel"
        title="User Panel"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </button>
    </nav>
  )
}
