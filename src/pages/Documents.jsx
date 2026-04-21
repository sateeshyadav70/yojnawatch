import React, { useState, useEffect } from 'react'
import { apiFetch } from '../api'

export default function Documents() {
  const [documents, setDocuments] = useState([])
  const [filteredDocuments, setFilteredDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [previewFile, setPreviewFile] = useState(null)

  // Fetch documents from API
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true)
        const response = await apiFetch('/public/files')
        if (!response.ok) {
          throw new Error('Failed to fetch documents')
        }
        const data = await response.json()
        setDocuments(data)
        setFilteredDocuments(data)
      } catch (error) {
        console.error('Error fetching documents:', error)
        // Use mock data if API fails
        const mockDocuments = [
          {
            id: 1,
            name: 'Budget Allocation Guidelines 2023-24',
            category: 'Guidelines',
            size: '2.5 MB',
            uploadDate: '2023-11-15',
            fileUrl: '/documents/budget-guidelines.pdf',
            description: 'Comprehensive guidelines for budget allocation across different schemes'
          },
          {
            id: 2,
            name: 'Fund Release Process Manual',
            category: 'Procedure',
            size: '1.8 MB',
            uploadDate: '2023-11-10',
            fileUrl: '/documents/fund-release-manual.pdf',
            description: 'Step-by-step procedure for fund release and tracking'
          },
          {
            id: 3,
            name: 'Rural Development Scheme Details',
            category: 'Scheme',
            size: '3.2 MB',
            uploadDate: '2023-10-30',
            fileUrl: '/documents/rural-dev-scheme.pdf',
            description: 'Detailed documentation of rural development scheme'
          },
          {
            id: 4,
            name: 'Project Monitoring Framework',
            category: 'Framework',
            size: '2.1 MB',
            uploadDate: '2023-10-25',
            fileUrl: '/documents/monitoring-framework.pdf',
            description: 'Framework for monitoring and evaluation of projects'
          },
          {
            id: 5,
            name: 'Complaint Resolution SOP',
            category: 'Procedure',
            size: '1.4 MB',
            uploadDate: '2023-10-20',
            fileUrl: '/documents/complaint-sop.pdf',
            description: 'Standard Operating Procedure for complaint resolution'
          },
          {
            id: 6,
            name: 'Financial Audit Checklist',
            category: 'Guidelines',
            size: '1.9 MB',
            uploadDate: '2023-10-15',
            fileUrl: '/documents/audit-checklist.pdf',
            description: 'Checklist for financial audits of funded projects'
          },
          {
            id: 7,
            name: 'Education Scheme Eligibility Criteria',
            category: 'Scheme',
            size: '2.3 MB',
            uploadDate: '2023-10-10',
            fileUrl: '/documents/education-eligibility.pdf',
            description: 'Eligibility criteria for education schemes'
          },
          {
            id: 8,
            name: 'District Administrator Handbook',
            category: 'Handbook',
            size: '4.5 MB',
            uploadDate: '2023-09-30',
            fileUrl: '/documents/da-handbook.pdf',
            description: 'Comprehensive handbook for district administrators'
          },
          {
            id: 9,
            name: 'Health Infrastructure Development Guide',
            category: 'Framework',
            size: '3.8 MB',
            uploadDate: '2023-09-25',
            fileUrl: '/documents/health-infra-guide.pdf',
            description: 'Guidelines for health infrastructure development'
          },
          {
            id: 10,
            name: 'Performance Indicators Report 2023',
            category: 'Report',
            size: '5.2 MB',
            uploadDate: '2023-09-20',
            fileUrl: '/documents/performance-report-2023.pdf',
            description: 'Annual performance indicators report'
          }
        ]
        setDocuments(mockDocuments)
        setFilteredDocuments(mockDocuments)
      } finally {
        setLoading(false)
      }
    }

    fetchDocuments()
  }, [])

  // Filter documents based on category and search
  useEffect(() => {
    let filtered = documents

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(doc => doc.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(doc =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredDocuments(filtered)
  }, [selectedCategory, searchTerm, documents])

  // Get unique categories
  const categories = [...new Set(documents.map(doc => doc.category))].sort()

  // Download file
  const handleDownload = (fileUrl, fileName) => {
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Preview file
  const handlePreview = (file) => {
    setPreviewFile(file)
  }

  // Close preview
  const closePreview = () => {
    setPreviewFile(null)
  }

  const getCategoryColor = (category) => {
    const colors = {
      'Guidelines': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Procedure': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Scheme': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Framework': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Handbook': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      'Report': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    }
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">Documents & Resources</h1>

        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Results Count */}
            <div className="flex items-center justify-end text-gray-600 dark:text-gray-400">
              <span>{filteredDocuments.length} document(s)</span>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading documents...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Documents Table */}
        {!loading && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            {filteredDocuments.length === 0 ? (
              <div className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16 mx-auto mb-4 text-gray-400 dark:text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p>No documents found matching your criteria.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800 dark:text-gray-100">Document Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800 dark:text-gray-100">Category</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800 dark:text-gray-100">Size</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800 dark:text-gray-100">Upload Date</th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-800 dark:text-gray-100">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocuments.map((doc, index) => (
                      <tr
                        key={doc.id}
                        className={`border-b border-gray-200 dark:border-gray-700 ${
                          index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-750'
                        } hover:bg-gray-100 dark:hover:bg-gray-700 transition`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-start gap-3">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 text-red-500 mt-0.5"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path d="M8.5 3.5a2 2 0 012 2V14a2 2 0 11-4 0V5.5a2 2 0 012-2zm6 0a.5.5 0 01.5.5v8.5a.5.5 0 01-1 0V4a.5.5 0 01.5-.5z" />
                              <path d="M6 14.5a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z" />
                            </svg>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-gray-100">{doc.name}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{doc.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(doc.category)}`}>
                            {doc.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {doc.size}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(doc.uploadDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handlePreview(doc)}
                              className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 transition"
                              title="Preview"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDownload(doc.fileUrl, doc.name)}
                              className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 hover:bg-green-200 dark:hover:bg-green-800 transition"
                              title="Download"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* PDF Preview Modal */}
        {previewFile && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-screen overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{previewFile.name}</h2>
                <button
                  onClick={closePreview}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition"
                  title="Close"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-8 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-16 w-16 mx-auto mb-4 text-red-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M8.5 3.5a2 2 0 012 2V14a2 2 0 11-4 0V5.5a2 2 0 012-2zm6 0a.5.5 0 01.5.5v8.5a.5.5 0 01-1 0V4a.5.5 0 01.5-.5z" />
                    <path d="M6 14.5a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z" />
                  </svg>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">PDF Preview</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
                    To view the full document, please download it.
                  </p>
                  <button
                    onClick={() => handleDownload(previewFile.fileUrl, previewFile.name)}
                    className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    Download PDF
                  </button>
                </div>

                {/* Document Info */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{previewFile.category}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-500 dark:text-gray-400">File Size</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{previewFile.size}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Upload Date</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {new Date(previewFile.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{previewFile.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
