import React, { useState, useEffect } from 'react'
import { indiaStates } from '../constants/indiaStates'
import { biharDistricts } from '../constants/biharDistricts'
import { biharBlocks } from '../constants/biharBlocks'
import { useNavigate } from 'react-router-dom'

export default function FundDetails() {
  const [data, setData] = useState({
    stateFunds: [],
    districtFunds: [],
    blockFunds: [],
    panchayatFunds: []
  })

  useEffect(() => {
    // Generate dummy fund data for states, districts, blocks, and panchayats
    const stateFunds = indiaStates.map(state => ({
      name: state,
      amount: 1000000 + Math.floor(Math.random() * 49000000)
    }))

    const districtFunds = biharDistricts.map(district => ({
      name: district,
      amount: 100000 + Math.floor(Math.random() * 4900000)
    }))

    const blockFunds = biharBlocks.map(block => ({
      name: block,
      amount: 10000 + Math.floor(Math.random() * 490000)
    }))

    // For Panchayats, using blocks as proxy to generate dummy names and data
    const panchayatFunds = biharBlocks.map(block => ({
      name: `Panchayat ${block}`,
      amount: 1000 + Math.floor(Math.random() * 49000)
    }))

    setData({ stateFunds, districtFunds, blockFunds, panchayatFunds })
  }, [])

  // Simple bar chart component for each group
  const BarChart = ({ title, data }) => {
    const maxAmount = Math.max(...data.map(d => d.amount))
    return (
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">{title}</h2>
        <div className="max-h-64 overflow-y-auto border border-gray-300 rounded p-4 bg-white dark:bg-gray-800 dark:border-gray-700">
          {data.map((item, index) => (
            <div key={index} className="mb-2">
              <div className="flex justify-between mb-1 text-sm text-gray-700 dark:text-gray-300">
                <span>{item.name}</span>
                <span>₹{(item.amount / 100000).toFixed(1)}L</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded h-4">
                <div
                  className="bg-blue-500 h-4 rounded dark:bg-blue-400"
                  style={{ width: `${(item.amount / maxAmount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const navigate = useNavigate()

  return (
    <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      <button
        onClick={() => navigate('/dashboard')}
        className="mb-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Back to Dashboard
      </button>
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Detailed Fund Allocation
      </h1>
      <BarChart title="State Funds" data={data.stateFunds} />
      <BarChart title="District Funds" data={data.districtFunds} />
      <BarChart title="Block Funds" data={data.blockFunds} />
      <BarChart title="Panchayat Funds" data={data.panchayatFunds} />
    </div>
  )
}
