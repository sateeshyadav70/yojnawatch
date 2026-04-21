import React from 'react'
import { NavLink } from 'react-router-dom'

const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

const links = [
  { to: '/notices', label: 'Notices' },
  { to: '/district-funds', label: 'My District Funds' },
  { to: '/projects', label: 'My Panchayat / Local Projects' },
  { to: '/complaints', label: 'Complaints' },
  { to: '/track-complaint', label: 'Track Complaint' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
  { to: isLoggedIn ? '/profile' : '/login', label: isLoggedIn ? 'Profile' : 'Login' },
]

export default function Sidebar(){
  return (
<aside className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 border-r border-gray-300 dark:border-gray-700 shadow-lg transform translate-x-0 transition-transform duration-300 ease-in-out z-20">
      <div className="p-4 space-y-2 text-gray-800 dark:text-gray-100 min-h-full bg-white dark:bg-gray-900">
        <div className="font-semibold mb-2">User Panel</div>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className={({isActive, isPending}) =>
            isActive
              ? 'block px-3 py-2 rounded-md bg-blue-100 dark:bg-blue-700 border-r-4 border-blue-500 dark:border-blue-600 transition-colors'
              : 'block px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'
          } aria-current={({isActive}) => (isActive ? 'page' : undefined)}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </aside>
  )
}
