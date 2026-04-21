import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const dummyDepartmentData = {
  // year: departments with fund, work done, and embezzlement info (dummy)
  '2015': [
    { department: 'Education', fundAllocated: 2000000, workDone: 1800000, embezzled: 200000 },
    { department: 'Health', fundAllocated: 1500000, workDone: 1300000, embezzled: 200000 },
    { department: 'PWD', fundAllocated: 1500000, workDone: 1400000, embezzled: 100000 },
    { department: 'Agriculture', fundAllocated: 1000000, workDone: 900000, embezzled: 100000 },
  ],
  '2016': [
    { department: 'Education', fundAllocated: 2200000, workDone: 2100000, embezzled: 100000 },
    { department: 'Health', fundAllocated: 1700000, workDone: 1600000, embezzled: 100000 },
    { department: 'PWD', fundAllocated: 1600000, workDone: 1550000, embezzled: 50000 },
    { department: 'Agriculture', fundAllocated: 1200000, workDone: 1100000, embezzled: 100000 },
  ],
  // Add other years similarly or default to empty array
}

export default function FundYearDetails() {
  const { year } = useParams()
  const navigate = useNavigate()

  const departments = dummyDepartmentData[year] || []

  const handleDownload = () => {
    alert('Downloading document for year ' + year)
    // Implement actual download logic as needed
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Back
      </button>
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Fund Details for Year {year}
      </h1>

      <table className="min-w-full bg-white dark:bg-gray-800 rounded shadow-md">
        <thead>
          <tr className="w-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 uppercase text-sm leading-normal">
            <th className="py-3 px-6 text-left">Department</th>
            <th className="py-3 px-6 text-right">Fund Allocated (₹)</th>
            <th className="py-3 px-6 text-right">Work Done (₹)</th>
            <th className="py-3 px-6 text-right">Embezzled (₹)</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 dark:text-gray-200 text-sm font-light">
          {departments.length > 0 ? (
            departments.map((dept, index) => (
              <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-900">
                <td className="py-3 px-6 text-left whitespace-nowrap">{dept.department}</td>
                <td className="py-3 px-6 text-right">{dept.fundAllocated.toLocaleString()}</td>
                <td className="py-3 px-6 text-right">{dept.workDone.toLocaleString()}</td>
                <td className="py-3 px-6 text-right">{dept.embezzled.toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center py-6">
                No data available for this year.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="mt-6">
        <button
          onClick={handleDownload}
          className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Download Document
        </button>
      </div>
    </div>
  )
}
