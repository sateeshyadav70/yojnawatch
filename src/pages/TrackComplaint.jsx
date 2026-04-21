import React, { useState } from 'react'

export default function TrackComplaint() {
  const [complaintId, setComplaintId] = useState('')
  const [complaintData, setComplaintData] = useState(null)
  const [error, setError] = useState('')

  // Mock complaint data
  const mockComplaints = {
    'CMP001': {
      id: 'CMP001',
      description: 'Fund misuse in rural development project',
      location: 'Agra District',
      status: 'Resolved',
      submittedDate: '2023-10-10',
      lastUpdated: '2023-10-20',
      details: 'Investigation completed. Funds have been recovered and corrective actions taken.'
    },
    'CMP002': {
      id: 'CMP002',
      description: 'Project delay in education scheme',
      location: 'Aligarh District',
      status: 'Under Verification',
      submittedDate: '2023-10-12',
      lastUpdated: '2023-10-18',
      details: 'Documents are being reviewed. Additional information requested.'
    },
    'CMP003': {
      id: 'CMP003',
      description: 'Misallocation of health funds',
      location: 'Allahabad District',
      status: 'Pending',
      submittedDate: '2023-10-15',
      lastUpdated: '2023-10-15',
      details: 'Complaint received. Initial review in progress.'
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setComplaintData(null)

    if (!complaintId.trim()) {
      setError('Please enter a complaint ID.')
      return
    }

    const data = mockComplaints[complaintId.toUpperCase()]
    if (data) {
      setComplaintData(data)
    } else {
      setError('Complaint ID not found. Please check and try again.')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-200'
      case 'Under Verification': return 'bg-blue-100 dark:bg-blue-700 text-blue-800 dark:text-blue-200'
      case 'Resolved': return 'bg-green-100 dark:bg-green-700 text-green-800 dark:text-green-200'
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 dark:text-gray-100">Track Your Complaint</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Check the status of your submitted complaint for accountability and transparency.
      </p>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-4">
          <input
            type="text"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
            placeholder="Enter Complaint ID (e.g., CMP001)"
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-200"
          />
          <button
            type="submit"
            className="bg-blue-600 dark:bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Track
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-100 dark:bg-red-700 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {complaintData && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 dark:text-gray-100">Complaint Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 dark:text-gray-200">
            <div>
              <span className="font-medium">Complaint ID:</span> {complaintData.id}
            </div>
            <div>
              <span className="font-medium">Status:</span>
              <span className={`ml-2 px-2 py-1 rounded-full text-sm ${getStatusColor(complaintData.status)}`}>
                {complaintData.status}
              </span>
            </div>
            <div>
              <span className="font-medium">Submitted Date:</span> {complaintData.submittedDate}
            </div>
            <div>
              <span className="font-medium">Last Updated:</span> {complaintData.lastUpdated}
            </div>
          </div>

          <div className="mb-4">
            <span className="font-medium">Location:</span> {complaintData.location}
          </div>

          <div className="mb-4">
            <span className="font-medium">Description:</span> {complaintData.description}
          </div>

          <div>
            <span className="font-medium">Details:</span> {complaintData.details}
          </div>
        </div>
      )}
    </div>
  )
}
