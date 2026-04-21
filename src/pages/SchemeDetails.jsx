import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function SchemeDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [scheme, setScheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchSchemeDetails = async () => {
      try {
        const response = await fetch(`/public/schemes/${id}`)
        if (!response.ok) {
          throw new Error('Failed to fetch scheme details')
        }
        const data = await response.json()
        setScheme(data)
      } catch (error) {
        console.error('Error fetching scheme details:', error)
        setError('Failed to load scheme details. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    fetchSchemeDetails()
  }, [id])

  const handleDownload = (url) => {
    window.open(url, '_blank')
  }

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-600 dark:text-gray-300">Loading scheme details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
        <div className="text-center py-8">
          <p className="text-red-600 dark:text-red-400">{error}</p>
          <button
            onClick={() => navigate('/schemes')}
            className="mt-4 bg-blue-500 dark:bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
          >
            Back to Schemes
          </button>
        </div>
      </div>
    )
  }

  if (!scheme) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-300">Scheme not found.</p>
          <button
            onClick={() => navigate('/schemes')}
            className="mt-4 bg-blue-500 dark:bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
          >
            Back to Schemes
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/schemes')}
          className="mb-6 bg-gray-500 dark:bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
        >
          ← Back to Schemes
        </button>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">{scheme.name}</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Scheme Information</h2>
              <div className="space-y-3">
                <p><strong>Description:</strong> {scheme.description}</p>
                <p><strong>Objective:</strong> {scheme.objective}</p>
                <p><strong>Total Budget:</strong> {scheme.totalBudget}</p>
                <p><strong>Department:</strong> {scheme.department}</p>
                <p><strong>Type:</strong> {scheme.type}</p>
                <p><strong>Status:</strong>
                  <span className={`ml-1 px-2 py-1 rounded text-xs ${
                    scheme.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200' :
                    scheme.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200' :
                    'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200'
                  }`}>
                    {scheme.status}
                  </span>
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Additional Details</h2>
              <div className="space-y-3">
                {scheme.eligibility && (
                  <div>
                    <strong>Eligibility:</strong>
                    <p className="mt-1">{scheme.eligibility}</p>
                  </div>
                )}
                {scheme.benefits && (
                  <div>
                    <strong>Benefits:</strong>
                    <p className="mt-1">{scheme.benefits}</p>
                  </div>
                )}
                {scheme.guidelines && (
                  <div>
                    <strong>Guidelines:</strong>
                    <p className="mt-1">{scheme.guidelines}</p>
                  </div>
                )}
                {scheme.guidelineFileUrl && (
                  <div>
                    <strong>Download Guidelines:</strong>
                    <button
                      onClick={() => handleDownload(scheme.guidelineFileUrl)}
                      className="mt-2 bg-green-500 dark:bg-green-600 text-white px-4 py-2 rounded hover:bg-green-600 dark:hover:bg-green-700 transition-colors"
                    >
                      Download PDF
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {scheme.districtAllocation && scheme.districtAllocation.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">District-wise Allocation</h2>
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse border border-gray-300 dark:border-gray-600">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700">
                      <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">District</th>
                      <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scheme.districtAllocation.map((alloc, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">{alloc.district}</td>
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">{alloc.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {scheme.projects && scheme.projects.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Projects</h2>
              <ul className="list-disc list-inside space-y-1">
                {scheme.projects.map((project, index) => (
                  <li key={index}>{project}</li>
                ))}
              </ul>
            </div>
          )}

          {scheme.fundReleaseHistory && scheme.fundReleaseHistory.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Fund Release History</h2>
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse border border-gray-300 dark:border-gray-600">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700">
                      <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Date</th>
                      <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scheme.fundReleaseHistory.map((release, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">{release.date}</td>
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">{release.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
