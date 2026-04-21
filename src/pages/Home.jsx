import React, { useState, useEffect } from 'react'
import { apiFetch } from '../api'

const mockStateFundDistribution = [
  { category: 'Rural Development Department', percentage: 35 },
  { category: 'Education Department', percentage: 25 },
  { category: 'Health Department', percentage: 20 },
  { category: 'Public Works Department (PWD)', percentage: 10 },
  { category: 'Agriculture Department', percentage: 10 }
]

const mockDistrictFundDistribution = [
  { category: 'Rural Development Department', percentage: 40 },
  { category: 'Education Department', percentage: 30 },
  { category: 'Health Department', percentage: 15 },
  { category: 'Public Works Department (PWD)', percentage: 10 },
  { category: 'Agriculture Department', percentage: 5 }
]

const mockBannerData = {
  title: 'YojanaWatch',
  subtitle: 'Transparent Fund Management Portal',
  backgroundGradient: 'from-green-400 via-blue-500 to-purple-600'
}

export default function Home() {
  const [bannerData, setBannerData] = useState(mockBannerData)
  const [loading, setLoading] = useState(true)
  const [funds, setFunds] = useState([])
  const [schemes, setSchemes] = useState([])
  const [projects, setProjects] = useState([])
  const [fetchError, setFetchError] = useState(null)

  const colorClasses = [
    'bg-green-500', 'bg-blue-500', 'bg-red-500', 'bg-yellow-500', 'bg-purple-500',
    'bg-pink-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500', 'bg-cyan-500'
  ]

  // Fetch banner data from API
  useEffect(() => {
    const fetchBannerData = async () => {
      try {
        const response = await apiFetch('/public/settings')
        const data = await response.json()
        if (data && data.banner) {
          setBannerData({
            title: data.banner.title || mockBannerData.title,
            subtitle: data.banner.subtitle || mockBannerData.subtitle,
            backgroundGradient: data.banner.backgroundGradient || mockBannerData.backgroundGradient
          })
        }
      } catch (error) {
        console.error('Error fetching banner data:', error)
        setBannerData(mockBannerData)
      } finally {
        setLoading(false)
      }
    }

    fetchBannerData()
    // Fetch latest funds, schemes and completed projects for home
    const fetchAll = async () => {
      try {
        const [fundsRes, schemesRes, projectsRes] = await Promise.all([
          apiFetch('/api/funds'),
          apiFetch('/api/schemes'),
          apiFetch('/api/projects')
        ])
        if (!fundsRes.ok || !schemesRes.ok || !projectsRes.ok) throw new Error('API error')
        const [fundsData, schemesData, projectsData] = await Promise.all([fundsRes.json(), schemesRes.json(), projectsRes.json()])
        setFunds(fundsData || [])
        setSchemes(schemesData || [])
        // only keep latest completed projects for home
        setProjects((projectsData || []).filter(p => p.status === 'completed').slice(0, 6))
      } catch (err) {
        console.error('Error fetching home data:', err)
        setFetchError(err.message || 'Failed to fetch')
      }
    }

    fetchAll()
  }, [])

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <div className={`max-w-md mx-auto p-6 rounded-lg bg-gradient-to-r ${bannerData.backgroundGradient} bg-opacity-60 backdrop-filter backdrop-blur-md shadow-lg mb-8`}>
        <h1 className="text-3xl font-extrabold text-center text-white">
          {bannerData.title}
        </h1>
        {bannerData.subtitle && (
          <p className="text-sm text-center text-gray-100 mt-2">
            {bannerData.subtitle}
          </p>
        )}
      </div>

      {/* Top Cards Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-300">Fund Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400">State Fund</h3>
            <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">Manage state-level fund allocations and distributions.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-green-600 dark:text-green-400">District Fund</h3>
            <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">Oversee district-specific fund management and projects.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-yellow-600 dark:text-yellow-400">Block Fund</h3>
            <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">Handle block-level fund releases and monitoring.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400">Panchayat Fund</h3>
            <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">Track panchayat fund utilization and reports.</p>
          </div>
        </div>
      </section>

      {/* Quick Insights Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-300">Quick Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => window.location.href = '/fund-release-yearwise'}
            title="Click for detailed fund release insights"
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Total Fund Released (This Year)</h3>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">₹1,25,00,000</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Total Projects Running</h3>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">245</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Complaints Pending</h3>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">12</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Last Updated Date</h3>
            <p className="text-lg font-medium text-gray-600 dark:text-gray-300 mt-2">2023-10-15</p>
          </div>
        </div>

      </section>

      {/* Live Update Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-300">Live Updates</h2>
        <div className="space-y-4">
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Latest Fund Release Notifications</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">New fund releases for Q3 have been approved. Check your dashboard for details.</p>
          </div>
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Common Audit Warnings</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Ensure all expenditures are documented to avoid audit discrepancies.</p>
          </div>
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Top 5 Performing Districts</h3>
            <ul className="text-sm text-gray-600 dark:text-gray-300 mt-2 list-disc list-inside">
              <li>District A: 95% fund utilization</li>
              <li>District B: 92% fund utilization</li>
              <li>District C: 89% fund utilization</li>
              <li>District D: 87% fund utilization</li>
              <li>District E: 85% fund utilization</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-300">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="/complaints" className="p-6 bg-blue-500 dark:bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors text-center">
            <h3 className="text-lg font-semibold">File Complaint</h3>
            <p className="text-sm mt-2">Report issues or discrepancies in fund management.</p>
          </a>
          <a href="/track-complaint" className="p-6 bg-green-500 dark:bg-green-600 text-white rounded-lg shadow-md hover:bg-green-600 dark:hover:bg-green-700 transition-colors text-center">
            <h3 className="text-lg font-semibold">Track Complaint</h3>
            <p className="text-sm mt-2">Monitor the status of your submitted complaints.</p>
          </a>
          <a href="/projects" className="p-6 bg-purple-500 dark:bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-600 dark:hover:bg-purple-700 transition-colors text-center">
            <h3 className="text-lg font-semibold">View Projects</h3>
            <p className="text-sm mt-2">Browse ongoing and completed projects.</p>
          </a>
        </div>
      </section>
    </div>
  )
}
