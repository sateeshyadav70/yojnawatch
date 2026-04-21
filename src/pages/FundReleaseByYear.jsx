import React from 'react'
import { useNavigate } from 'react-router-dom'
import YearlyFundLineChart from '../components/YearlyFundLineChart'
import DepartmentFundBarChart from '../components/DepartmentFundBarChart'

const FundReleaseByYear = () => {
  const navigate = useNavigate()

  // Extended data structure with major departments and fund/work done from 2015 to 2025
  const fundData = {
    2015: [
      { department: 'Education', fundAllocated: 2000000, workDone: 1800000 },
      { department: 'Health', fundAllocated: 1500000, workDone: 1300000 },
      { department: 'PWD', fundAllocated: 1500000, workDone: 1400000 },
      { department: 'Agriculture', fundAllocated: 1000000, workDone: 900000 },
    ],
    2016: [
      { department: 'Education', fundAllocated: 2200000, workDone: 2100000 },
      { department: 'Health', fundAllocated: 1700000, workDone: 1600000 },
      { department: 'PWD', fundAllocated: 1600000, workDone: 1550000 },
      { department: 'Agriculture', fundAllocated: 1200000, workDone: 1100000 },
    ],
    2017: [
      { department: 'Education', fundAllocated: 2300000, workDone: 2150000 },
      { department: 'Health', fundAllocated: 1750000, workDone: 1650000 },
      { department: 'PWD', fundAllocated: 1650000, workDone: 1600000 },
      { department: 'Agriculture', fundAllocated: 1250000, workDone: 1150000 },
    ],
    2018: [
      { department: 'Education', fundAllocated: 2400000, workDone: 2250000 },
      { department: 'Health', fundAllocated: 1800000, workDone: 1700000 },
      { department: 'PWD', fundAllocated: 1700000, workDone: 1650000 },
      { department: 'Agriculture', fundAllocated: 1300000, workDone: 1200000 },
    ],
    2019: [
      { department: 'Education', fundAllocated: 2500000, workDone: 2350000 },
      { department: 'Health', fundAllocated: 1850000, workDone: 1750000 },
      { department: 'PWD', fundAllocated: 1750000, workDone: 1700000 },
      { department: 'Agriculture', fundAllocated: 1350000, workDone: 1250000 },
    ],
    2020: [
      { department: 'Education', fundAllocated: 2600000, workDone: 2450000 },
      { department: 'Health', fundAllocated: 1900000, workDone: 1800000 },
      { department: 'PWD', fundAllocated: 1800000, workDone: 1750000 },
      { department: 'Agriculture', fundAllocated: 1400000, workDone: 1300000 },
    ],
    2021: [
      { department: 'Education', fundAllocated: 2650000, workDone: 2500000 },
      { department: 'Health', fundAllocated: 1950000, workDone: 1850000 },
      { department: 'PWD', fundAllocated: 1850000, workDone: 1800000 },
      { department: 'Agriculture', fundAllocated: 1450000, workDone: 1350000 },
    ],
    2022: [
      { department: 'Education', fundAllocated: 2700000, workDone: 2550000 },
      { department: 'Health', fundAllocated: 2000000, workDone: 1900000 },
      { department: 'PWD', fundAllocated: 1900000, workDone: 1850000 },
      { department: 'Agriculture', fundAllocated: 1500000, workDone: 1400000 },
    ],
    2023: [
      { department: 'Education', fundAllocated: 2800000, workDone: 2650000 },
      { department: 'Health', fundAllocated: 2100000, workDone: 2000000 },
      { department: 'PWD', fundAllocated: 2000000, workDone: 1950000 },
      { department: 'Agriculture', fundAllocated: 1600000, workDone: 1500000 },
    ],
    2024: [
      { department: 'Education', fundAllocated: 2900000, workDone: 2750000 },
      { department: 'Health', fundAllocated: 2200000, workDone: 2100000 },
      { department: 'PWD', fundAllocated: 2100000, workDone: 2050000 },
      { department: 'Agriculture', fundAllocated: 1700000, workDone: 1600000 },
    ],
    2025: [
      { department: 'Education', fundAllocated: 3000000, workDone: 2850000 },
      { department: 'Health', fundAllocated: 2300000, workDone: 2200000 },
      { department: 'PWD', fundAllocated: 2200000, workDone: 2150000 },
      { department: 'Agriculture', fundAllocated: 1800000, workDone: 1700000 },
    ],
  }

  // Color mapping for departments
  const departmentColors = {
    Education: 'bg-red-500 dark:bg-red-400',
    Health: 'bg-yellow-500 dark:bg-yellow-400',
    PWD: 'bg-blue-500 dark:bg-blue-400',
    Agriculture: 'bg-green-500 dark:bg-green-400',
  }

  // Extract years sorted ascending
  const years = Object.keys(fundData).map(Number).sort((a, b) => a - b)

  // Calculate maximum value among all fundAllocated and workDone for normalization
  const maxVal = Math.max(
    ...years.flatMap(year =>
      fundData[year].flatMap(({ fundAllocated, workDone }) => Math.max(fundAllocated, workDone))
    )
  )

  // Calculate total fundAllocated and workDone per year for totals row
  const totalPerYear = {}
  years.forEach(year => {
    let totalFund = 0
    let totalWork = 0
    fundData[year].forEach(({ fundAllocated, workDone }) => {
      totalFund += fundAllocated
      totalWork += workDone
    })
    totalPerYear[year] = { totalFund, totalWork }
  })

  // Prepare data for the line chart
  const lineChartData = years.map(year => ({
    year,
    TotalFund: totalPerYear[year].totalFund,
    TotalWork: totalPerYear[year].totalWork,
  }))

  // Aggregate total fundAllocated by department across all years for bar chart
  const departmentTotals = {}
  years.forEach(year => {
    fundData[year].forEach(({ department, fundAllocated }) => {
      if (!departmentTotals[department]) {
        departmentTotals[department] = 0
      }
      departmentTotals[department] += fundAllocated
    })
  })
  const departmentFundData = Object.entries(departmentTotals).map(([department, totalFund]) => ({
    department,
    totalFund,
  }))

  // Navigation to year details page on year click
  const onYearClick = (year) => {
    navigate("/funds/" + year)
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Fund and Work Done by Major Departments (2015-2025)
      </h1>

      <div className="max-w-7xl bg-white dark:bg-gray-800 rounded p-6 shadow overflow-x-auto mb-8">
        <table className="w-full table-fixed border-collapse border border-gray-300 dark:border-gray-600">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
              <th className="sticky top-0 border border-gray-300 dark:border-gray-600 p-2 text-left w-24 cursor-pointer">
                Year
              </th>
              {Object.keys(departmentColors).map((dept) => (
                <th key={dept} className="border border-gray-300 dark:border-gray-600 p-2 text-center">
                  {dept}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {years.map((year) => (
              <tr key={year} className="hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer" onClick={() => onYearClick(year)}>
                <td className="border border-gray-300 dark:border-gray-600 p-2 font-bold text-blue-600 dark:text-blue-400">
                  {year}
                </td>
                {fundData[year].map(({ department, fundAllocated, workDone }) => {
                  // Color base for department
                  const baseColor = departmentColors[department] || 'bg-gray-500'
                  const fundBarColor = baseColor.replace('500', '400')
                  const workBarColor = baseColor.replace('500', '700')

                  return (
                    <td key={department} className="border border-gray-300 dark:border-gray-600 p-2 align-top">
                      {/* Show fund amount next to department */}
                      <div className="mb-1 font-semibold text-sm text-gray-700 dark:text-gray-300 text-center">
                        {department}: ₹{fundAllocated.toLocaleString()}
                      </div>
                      {/* Fund allocated bar */}
                      <div className="text-xs text-gray-600 dark:text-gray-300 mb-1 text-center">Fund</div>
                      <div
                        className={fundBarColor + " h-4 rounded"}
                        style={{ width: (fundAllocated / maxVal) * 100 + '%' }}
                        title={department + ' Fund Allocated: ₹' + fundAllocated.toLocaleString()}
                      />
                      {/* Work done bar */}
                      <div className="text-xs text-gray-600 dark:text-gray-300 mt-1 mb-1 text-center">
                        Work
                        <br />
                        <span className="text-[10px]">{'₹' + workDone.toLocaleString() + ' (' + ((workDone / fundAllocated) * 100).toFixed(1) + '%)'}</span>
                      </div>
                      <div
                        className={workBarColor + " h-4 rounded"}
                        style={{ width: (workDone / maxVal) * 100 + '%' }}
                        title={department + ' Work Done: ₹' + workDone.toLocaleString() + ' (' + ((workDone / fundAllocated) * 100).toFixed(1) + '%)'}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New graph section: Yearly Fund Comparison */}
      <section className="max-w-7xl bg-white dark:bg-gray-800 rounded p-6 shadow mx-auto my-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100 text-center">
          Year-wise Total Fund Comparison
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 text-center">
          This chart shows the total fund allocated and work done for each year from 2015 to 2025.
        </p>
        <div className="w-full h-96">
          <YearlyFundLineChart data={lineChartData} />
        </div>
      </section>

      {/* New graph section: Department-wise Total Fund Allocation */}
      <section className="max-w-7xl bg-white dark:bg-gray-800 rounded p-6 shadow mx-auto my-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100 text-center">
          Department-wise Total Fund Allocation (2015-2025)
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 text-center">
          This bar chart shows the total fund allocated to each department over the years.
        </p>
        <div className="w-full h-96">
          <DepartmentFundBarChart data={departmentFundData} colors={{
            Education: '#ef4444', // red-500
            Health: '#f59e0b', // yellow-500
            PWD: '#3b82f6', // blue-500
            Agriculture: '#22c55e', // green-500
          }} />
        </div>
      </section>
    </div>
  )
}

export default FundReleaseByYear
