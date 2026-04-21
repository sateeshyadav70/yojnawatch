import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { biharDistricts } from '../constants/biharDistricts'
import { indiaStates } from '../constants/indiaStates'
import FundsCharts from '../components/charts/FundsCharts'
import { apiFetch } from '../api'

export default function Dashboard() {
  const [analyticsData, setAnalyticsData] = useState({})
  const [notifications, setNotifications] = useState([])
  const [latestSchemes, setLatestSchemes] = useState([])
  const [fundSummary, setFundSummary] = useState({ received: 0, spent: 0 })
  const [activeProjects, setActiveProjects] = useState([])
  const [activityLog, setActivityLog] = useState([])

  const navigate = useNavigate()

  const fetchNotifications = async () => {
    try {
      const response = await apiFetch('/public/notifications');
      const data = await response.json();
      setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const fetchLatestSchemes = async () => {
    try {
      const response = await apiFetch('/public/schemes/latest');
      const data = await response.json();
      setLatestSchemes(data);
    } catch (error) {
      console.error('Error fetching latest schemes:', error);
    }
  };

  const fetchFundSummary = async () => {
    try {
      const response = await apiFetch('/public/funds/summary');
      const data = await response.json();
      setFundSummary(data);
    } catch (error) {
      console.error('Error fetching fund summary:', error);
    }
  };

  const fetchActiveProjects = async () => {
    try {
      const response = await apiFetch('/projects/recent');
      const data = await response.json();
      setActiveProjects(data);
    } catch (error) {
      console.error('Error fetching active projects:', error);
    }
  };

  const fetchActivityLog = async () => {
    // Placeholder: assuming endpoint or mock data since not specified
    try {
      const response = await apiFetch('/activity-log/latest'); // Assuming endpoint
      const data = await response.json();
      setActivityLog(data.slice(0, 5)); // Last 5 updates
    } catch (error) {
      console.error('Error fetching activity log:', error);
      // Mock data if endpoint fails
      setActivityLog([
        'User logged in',
        'Project updated',
        'Fund released',
        'Complaint resolved',
        'Scheme approved'
      ]);
    }
  };

  useEffect(() => {
    const districtPerformance = biharDistricts.map(district => ({
      district,
      performance: 60 + Math.floor(Math.random() * 41)  // 60 to 100%
    }))

    const topFundedDistricts = biharDistricts.map(district => ({
      district,
      funds: 1000000 + Math.floor(Math.random() * 49000000)  // 1M to 50M
    })).sort((a, b) => b.funds - a.funds)

    // Mock analytics data with Bihar districts and india states funding
    const stateFunds = indiaStates.map(state => ({
      state,
      funds: 1000000 + Math.floor(Math.random() * 49000000) // 1M to 50M
    }))

    const deptDistribution = stateFunds.map(sf => ({
      dept: sf.state,
      percentage: 0 // placeholder, will be calculated dynamically
    }))

    // Calculate total funds for percentage calculation
    const totalStateFunds = stateFunds.reduce((sum, sf) => sum + sf.funds, 0)

    // Calculate percentages for deptDistribution based on funds
    const deptDistributionWithPercentages = stateFunds.map(sf => ({
      dept: sf.state,
      percentage: Number(((sf.funds / totalStateFunds) * 100).toFixed(2))
    }))

    const mockData = {
      quickStats: {
        totalFunds: '₹12,50,00,000',
        totalProjects: 245,
        totalComplaints: 12,
        projectsCompleted: 89
      },
      fundsReleased: [
        { month: 'Jan', amount: 5000000 },
        { month: 'Feb', amount: 5500000 },
        { month: 'Mar', amount: 6000000 },
        { month: 'Apr', amount: 6500000 },
        { month: 'May', amount: 7000000 },
        { month: 'Jun', amount: 7500000 }
      ],
      deptDistribution: deptDistributionWithPercentages,
      districtPerformance,
      topFundedDistricts,
      topSchemes: [
        { scheme: 'Rural Development', percentage: 35 },
        { scheme: 'Education', percentage: 25 },
        { scheme: 'Health', percentage: 20 },
        { scheme: 'Infrastructure', percentage: 15 },
        { scheme: 'Agriculture', percentage: 5 }
      ],
      complaintsTrend: [
        { month: 'Jan', count: 5 },
        { month: 'Feb', count: 8 },
        { month: 'Mar', count: 6 },
        { month: 'Apr', count: 12 },
        { month: 'May', count: 9 },
        { month: 'Jun', count: 7 }
      ],
      auditAlerts: [
        'Audit pending for Rural Development Scheme in Araria',
        'Documentation missing for Education project in Patna',
        'Fund utilization report overdue for Health scheme'
      ]
    }
    setAnalyticsData(mockData)

    // Fetch new data
    fetchNotifications();
    fetchLatestSchemes();
    fetchFundSummary();
    fetchActiveProjects();
    fetchActivityLog();

    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchNotifications();
      fetchLatestSchemes();
      fetchFundSummary();
      fetchActiveProjects();
      fetchActivityLog();
    }, 30000);

    return () => clearInterval(interval);
  }, [])

  const maxFunds = Math.max(...analyticsData.fundsReleased?.map(d => d.amount) || [])
  const maxPerformance = Math.max(...analyticsData.districtPerformance?.map(d => d.performance) || [])
  const maxTopFunds = Math.max(...analyticsData.topFundedDistricts?.map(d => d.funds) || [])
  const maxComplaints = Math.max(...analyticsData.complaintsTrend?.map(d => d.count) || [])

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100 text-center">Fund Management Analytics Dashboard</h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div
        className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
        onClick={() => navigate('/fund-details')}
      >
        <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Total Funds Released</h3>
        <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{analyticsData.quickStats?.totalFunds}</p>
      </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Total Projects</h3>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">{analyticsData.quickStats?.totalProjects}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Total Complaints</h3>
          <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-2">{analyticsData.quickStats?.totalComplaints}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Projects Completed</h3>
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">{analyticsData.quickStats?.projectsCompleted}</p>
        </div>
      </div>

      {/* New Charts: Department/Pie/Monthly */}
      <div className="mb-8">
        <FundsCharts />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Total Funds Released Line Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Total Funds Released</h3>
          <div className="h-64 flex items-end justify-between">
            {analyticsData.fundsReleased?.map((data, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div
                  className="bg-blue-500 dark:bg-blue-600 w-full mx-1 rounded-t"
                  style={{ height: `${(data.amount / maxFunds) * 200}px` }}
                ></div>
                <span className="text-xs mt-2 text-gray-600 dark:text-gray-300">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* State-wise Fund Distribution Pie Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">State-wise Fund Distribution</h3>
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48 mb-4" style={{ cursor: 'pointer' }}>
              <svg viewBox="0 0 32 32" width="192" height="192" className="transform -rotate-90" >
                {(() => {
                  const radius = 16;
                  const circumference = 2 * Math.PI * radius;
                  let cumulativePercent = 0;
                  const colors = [
                    '#3b82f6', '#10b981', '#fbbf24', '#ef4444', '#8b5cf6', '#f97316', '#14b8a6', '#6366f1',
                    '#ec4899', '#22c55e', '#facc15', '#db2777', '#0ea5e9', '#84cc16', '#f43f5e', '#2563eb',
                    '#22d3ee', '#4ade80', '#eab308', '#be185d', '#14b8a6', '#e11d48', '#6b7280', '#6366f1',
                    '#a855f7', '#f97316', '#14b8a6', '#4ade80', '#65a30d', '#7c3aed', '#ec4899', '#f87171'
                  ];
                  return analyticsData.deptDistribution?.map((dept, index) => {
                    const value = dept.percentage;
                    const strokeDasharray = `${(value / 100) * circumference} ${circumference}`;
                    const strokeDashoffset = circumference - (cumulativePercent / 100) * circumference;
                    cumulativePercent += value;
                    const strokeColor = colors[index % colors.length];
                    return (
                      <circle
                        key={index}
                        r={radius}
                        cx="16"
                        cy="16"
                        fill="transparent"
                        stroke={strokeColor}
                        strokeWidth="8"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        onClick={() => alert(`${dept.dept}: ${dept.percentage}%`)}
                        style={{ transition: 'stroke-dashoffset 0.6s ease 0s' }}
                      />
                    );
                  });
                })()}
              </svg>
            </div>
            <ul className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto w-full px-2">
              {analyticsData.deptDistribution?.map((dept, index) => {
                const colors = [
                  'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-purple-500', 'bg-orange-500',
                  'bg-teal-500', 'bg-indigo-500', 'bg-pink-500', 'bg-lime-500', 'bg-amber-500', 'bg-rose-500',
                  'bg-sky-500', 'bg-lime-400', 'bg-fuchsia-500', 'bg-blue-600', 'bg-cyan-500', 'bg-green-600',
                  'bg-yellow-400', 'bg-rose-400', 'bg-teal-600', 'bg-pink-600', 'bg-slate-600', 'bg-indigo-600',
                  'bg-violet-600', 'bg-orange-600', 'bg-teal-700', 'bg-lime-600', 'bg-green-700', 'bg-purple-600',
                  'bg-pink-700', 'bg-red-600'
                ];
                const colorClass = colors[index % colors.length];
                return (
                  <li key={index} className="flex items-center dark:text-gray-300">
                    <div className={`${colorClass} w-4 h-4 rounded mr-2`}></div>
                    <span>{dept.dept}: {dept.percentage}%</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* District Performance Comparison Bar Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md max-h-72 overflow-y-auto">
          <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-100">District Performance Comparison</h3>
          <div className="space-y-3">
            {analyticsData.districtPerformance?.map((district, index) => (
              <div key={index} className="flex items-center dark:text-gray-300 text-sm">
                <span className="w-24">{district.district}</span>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded h-3 ml-2">
                  <div
                    className="bg-green-500 dark:bg-green-400 h-3 rounded"
                    style={{ width: `${(district.performance / maxPerformance) * 100}%` }}
                  ></div>
                </div>
                <span className="ml-2">{district.performance}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Funded Districts Horizontal Bar */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md max-h-72 overflow-y-auto">
          <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-100">Top Funded Districts</h3>
          <div className="space-y-3">
            {analyticsData.topFundedDistricts?.map((district, index) => (
              <div key={index} className="flex items-center dark:text-gray-300 text-sm">
                <span className="w-32">{district.district}</span>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded h-3 ml-2">
                  <div
                    className="bg-purple-500 dark:bg-purple-400 h-3 rounded"
                    style={{ width: `${(district.funds / maxTopFunds) * 100}%` }}
                  ></div>
                </div>
                <span className="ml-2">₹{(district.funds / 100000).toFixed(0)}L</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Schemes Running Doughnut Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Top Schemes Running</h3>
          <div className="flex items-center justify-center h-64">
            <div className="relative w-48 h-48">
              <div className="absolute inset-2 rounded-full bg-white dark:bg-gray-800"></div>
              <div className="absolute inset-0 rounded-full border-8 border-blue-500 dark:border-blue-700" style={{ clipPath: 'polygon(0 0, 50% 0, 35% 100%, 0 100%)' }}></div>
              <div className="absolute inset-0 rounded-full border-8 border-green-500 dark:border-green-700" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 65%, 50% 35%)' }}></div>
              <div className="absolute inset-0 rounded-full border-8 border-yellow-500 dark:border-yellow-700" style={{ clipPath: 'polygon(35% 100%, 100% 65%, 100% 100%, 65% 100%)' }}></div>
              <div className="absolute inset-0 rounded-full border-8 border-red-500 dark:border-red-700" style={{ clipPath: 'polygon(0 100%, 65% 100%, 50% 35%, 0 65%)' }}></div>
              <div className="absolute inset-0 rounded-full border-8 border-purple-500 dark:border-purple-700" style={{ clipPath: 'polygon(0 65%, 50% 35%, 35% 100%, 0 100%)' }}></div>
            </div>
          </div>
          <ul className="mt-4 space-y-2 dark:text-gray-300">
            {analyticsData.topSchemes?.map((scheme, index) => (
              <li key={index} className="flex items-center">
                <div className={`w-4 h-4 rounded mr-2 ${
                  index === 0 ? 'bg-blue-500 dark:bg-blue-700' : index === 1 ? 'bg-green-500 dark:bg-green-700' : index === 2 ? 'bg-yellow-500 dark:bg-yellow-700' : index === 3 ? 'bg-red-500 dark:bg-red-700' : 'bg-purple-500 dark:bg-purple-700'
                }`}></div>
                <span>{scheme.scheme}: {scheme.percentage}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Complaints Trend Line Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Complaints Trend</h3>
          <div className="h-64 flex items-end justify-between">
            {analyticsData.complaintsTrend?.map((data, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div
                  className="bg-red-500 dark:bg-red-400 dark:border dark:border-red-600 w-full mx-1 rounded-t"
                  style={{ height: `${(data.count / maxComplaints) * 200}px` }}
                ></div>
                <span className="text-xs mt-2 text-gray-600 dark:text-gray-300">{data.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audit Alerts */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Audit Alerts</h3>
        <ul className="space-y-2 dark:text-gray-300">
          {analyticsData.auditAlerts?.map((alert, index) => (
            <li key={index} className="flex items-start">
              <span className="bg-yellow-100 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded text-xs mr-3 mt-1">Alert</span>
              <span>{alert}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* New Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Latest Notifications */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Latest Notifications (Super Admin)</h3>
          <ul className="space-y-2 dark:text-gray-300">
            {notifications.length > 0 ? notifications.map((notification, index) => (
              <li key={index} className="flex items-start">
                <span className="bg-blue-100 dark:bg-blue-700 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs mr-3 mt-1">Notification</span>
                <span>{notification.message || notification}</span>
              </li>
            )) : <li>No notifications available</li>}
          </ul>
        </div>

        {/* Latest Schemes */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Latest Schemes</h3>
          <div className="grid grid-cols-1 gap-4">
            {latestSchemes.length > 0 ? latestSchemes.map((scheme, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 dark:text-gray-100">{scheme.name || scheme.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{scheme.description || 'No description'}</p>
              </div>
            )) : <p>No schemes available</p>}
          </div>
        </div>

        {/* Fund Summary */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Fund Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Received:</span>
              <span className="font-bold text-green-600 dark:text-green-400">₹{fundSummary.received?.toLocaleString() || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Spent:</span>
              <span className="font-bold text-red-600 dark:text-red-400">₹{fundSummary.spent?.toLocaleString() || 0}</span>
            </div>
            <div className="flex justify-between border-t pt-2">
              <span className="text-gray-600 dark:text-gray-300">Balance:</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">₹{(fundSummary.received - fundSummary.spent)?.toLocaleString() || 0}</span>
            </div>
          </div>
        </div>

        {/* Active Projects List */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Active Projects List</h3>
          <ul className="space-y-2 dark:text-gray-300">
            {activeProjects.length > 0 ? activeProjects.map((project, index) => (
              <li key={index} className="flex items-start">
                <span className="bg-purple-100 dark:bg-purple-700 text-purple-800 dark:text-purple-200 px-2 py-1 rounded text-xs mr-3 mt-1">Project</span>
                <span>{project.name || project.title}</span>
              </li>
            )) : <li>No active projects</li>}
          </ul>
        </div>
      </div>

      {/* Last 5 Updates from Activity Log */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Last 5 Updates from Activity Log</h3>
        <ul className="space-y-2 dark:text-gray-300">
          {activityLog.length > 0 ? activityLog.map((update, index) => (
            <li key={index} className="flex items-start">
              <span className="bg-green-100 dark:bg-green-700 text-green-800 dark:text-green-200 px-2 py-1 rounded text-xs mr-3 mt-1">Update</span>
              <span>{update}</span>
            </li>
          )) : <li>No recent updates</li>}
        </ul>
      </div>
    </div>
  )
}
