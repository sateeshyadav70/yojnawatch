import React, { useEffect, useState } from 'react'
import { Bar, Pie, Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend)

function useFundsData() {
  const [funds, setFunds] = useState([])
  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const res = await import('../../api').then(m => m.apiFetch('/api/funds'))
        const data = await res.json()
        setFunds(data)
      } catch (err) {
        console.error('Failed to load funds for charts', err)
      }
    }
    fetchFunds()
  }, [])
  return funds
}

export default function FundsCharts() {
  const funds = useFundsData()

  // Prepare department-wise bar chart
  const deptMap = {}
  const monthlyMap = {}
  let totalReceived = 0
  let totalSpent = 0

  funds.forEach(f => {
    const dept = f.department || 'Unknown'
    deptMap[dept] = (deptMap[dept] || 0) + (f.amountReceived || 0)
    totalReceived += (f.amountReceived || 0)
    totalSpent += (f.amountSpent || 0)

    const month = new Date(f.date).toLocaleString('default', { month: 'short', year: 'numeric' })
    monthlyMap[month] = (monthlyMap[month] || 0) + (f.amountSpent || 0)
  })

  const barData = {
    labels: Object.keys(deptMap),
    datasets: [
      {
        label: 'Funds Received',
        data: Object.values(deptMap),
        backgroundColor: 'rgba(59,130,246,0.8)'
      }
    ]
  }

  const pieData = {
    labels: ['Received', 'Spent'],
    datasets: [
      {
        data: [totalReceived, totalSpent],
        backgroundColor: ['#10B981', '#EF4444']
      }
    ]
  }

  const lineData = {
    labels: Object.keys(monthlyMap),
    datasets: [
      {
        label: 'Monthly Spent',
        data: Object.values(monthlyMap),
        borderColor: '#F97316',
        backgroundColor: 'rgba(249,115,22,0.2)'
      }
    ]
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h4 className="font-semibold mb-2">Department-wise Funds</h4>
        <Bar data={barData} />
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h4 className="font-semibold mb-2">Received vs Spent</h4>
        <Pie data={pieData} />
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h4 className="font-semibold mb-2">Monthly Usage</h4>
        <Line data={lineData} />
      </div>
    </div>
  )
}
