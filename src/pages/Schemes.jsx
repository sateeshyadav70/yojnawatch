import React, { useState, useEffect } from 'react'
import { apiFetch } from '../api'
import { useNavigate } from 'react-router-dom'
import { useScheme } from '../context/SchemeContext'

export default function Schemes() {
  const [schemes, setSchemes] = useState([])
  const [filteredSchemes, setFilteredSchemes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    type: '',
    department: '',
    status: ''
  })
  const { setSelectedCentralScheme } = useScheme()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true)
        const response = await apiFetch('/public/schemes')
        if (!response.ok) {
          throw new Error('Failed to fetch schemes')
        }
        const data = await response.json()
        setSchemes(data)
        setFilteredSchemes(data)
      } catch (error) {
        console.error('Error fetching schemes:', error)
        setError('Failed to load schemes. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    fetchSchemes()
  }, [])

  useEffect(() => {
    let filtered = schemes.filter(scheme =>
      scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    if (filters.type) {
      filtered = filtered.filter(s => s.type === filters.type)
      if (filters.type === 'Central' && filtered.length > 0) {
        setSelectedCentralScheme(filtered[0])
      } else {
        setSelectedCentralScheme(null)
      }
    } else {
      setSelectedCentralScheme(null)
    }
    if (filters.department) {
      filtered = filtered.filter(s => s.department === filters.department)
    }
    if (filters.status) {
      filtered = filtered.filter(s => s.status === filters.status)
    }
    setFilteredSchemes(filtered)
  }, [filters, schemes, searchTerm, setSelectedCentralScheme])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const viewDetails = (scheme) => {
    navigate(`/schemes/${scheme.id}`)
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Schemes (Yojana)</h1>

      {/* Search and Filter Options */}
      <div className="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 dark:text-gray-100">Search & Filter</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search schemes..."
            className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">All Types</option>
            <option value="Central">Central Scheme</option>
            <option value="State">State Scheme</option>
            <option value="District">District Scheme</option>
            <option value="Block">Block Scheme</option>
            <option value="Panchayat">Panchayat Scheme</option>
          </select>
          <select
            className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
            value={filters.department}
            onChange={(e) => handleFilterChange('department', e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="Rural Development">Rural Development</option>
            <option value="Education">Education</option>
            <option value="Health">Health</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Infrastructure">Infrastructure</option>
          </select>
          <select
            className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Scheme Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredSchemes.map(scheme => (
          <div key={scheme.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{scheme.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2"><strong>Budget:</strong> {scheme.budget}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Department:</strong> {scheme.department}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Status:</strong> 
              <span className={`ml-1 px-2 py-1 rounded text-xs ${
                scheme.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200' :
                scheme.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200' :
                'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200'
              }`}>
                {scheme.status}
              </span>
            </p>
            <button
              onClick={() => viewDetails(scheme)}
              className="mt-4 bg-blue-500 dark:bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

    </div>
  )
}
