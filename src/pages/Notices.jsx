import React, { useState, useEffect } from 'react'

export default function Notices() {
  const [updates, setUpdates] = useState({
    govtFunds: [],
    schemes: [],
    projects: [],
    alerts: []
  })

  useEffect(() => {
    // Mock real-time updates data
    const mockUpdates = {
      govtFunds: [
        { id: 1, title: 'Additional ₹500 Cr allocated for Rural Development', description: 'New funds released for infrastructure projects in rural areas.', timestamp: '2023-10-15 10:30 AM' },
        { id: 2, title: 'Education Fund Increase', description: '₹200 Cr additional funds for school infrastructure.', timestamp: '2023-10-14 2:15 PM' }
      ],
      schemes: [
        { id: 1, title: 'New Health Scheme Launched', description: 'Ayushman Bharat extension for senior citizens.', timestamp: '2023-10-15 9:00 AM' },
        { id: 2, title: 'Agriculture Subsidy Update', description: 'Increased subsidy rates for organic farming.', timestamp: '2023-10-13 4:45 PM' }
      ],
      projects: [
        { id: 1, title: 'Smart City Project Phase 2', description: 'New phase includes AI-driven traffic management.', timestamp: '2023-10-15 11:00 AM' },
        { id: 2, title: 'Renewable Energy Initiative', description: 'Solar panel installation in 100 villages.', timestamp: '2023-10-14 1:30 PM' }
      ],
      alerts: [
        { id: 1, title: 'Urgent: Fund Application Deadline Extended', description: 'Last date for scheme applications extended to Nov 30.', timestamp: '2023-10-15 8:00 AM', urgent: true },
        { id: 2, title: 'System Maintenance Alert', description: 'Portal will be down for maintenance from 12 AM to 2 AM.', timestamp: '2023-10-14 6:00 PM', urgent: true }
      ]
    }
    setUpdates(mockUpdates)
  }, [])

  const UpdateSection = ({ title, items, bgColor }) => (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map(item => (
          <div key={item.id} className={`p-4 rounded-lg shadow dark:bg-gray-700 ${bgColor} ${item.urgent ? 'border-l-4 border-red-500' : ''}`}>
            <h3 className="font-semibold dark:text-gray-100">{item.title}</h3>
            <p className="text-sm mt-2 dark:text-gray-300">{item.description}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{item.timestamp}</p>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">Real-Time Updates</h1>
      
      <UpdateSection title="Govt Fund Updates" items={updates.govtFunds} bgColor="bg-blue-50 dark:bg-gray-800" />
      <UpdateSection title="Scheme Updates" items={updates.schemes} bgColor="bg-green-50 dark:bg-gray-800" />
      <UpdateSection title="New Project Announcements" items={updates.projects} bgColor="bg-yellow-50 dark:bg-gray-800" />
      <UpdateSection title="Urgent Alerts" items={updates.alerts} bgColor="bg-red-50 dark:bg-gray-800" />
    </div>
  )
}
