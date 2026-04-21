import React, { useState, useEffect } from 'react'

export default function DistrictFunds() {
  const [selectedDistrict, setSelectedDistrict] = useState(null)
  const [districtData, setDistrictData] = useState({})
  const [searchQuery, setSearchQuery] = useState('')

  const biharDistricts = [
    "Araria",
    "Arwal",
    "Aurangabad",
    "Banka",
    "Begusarai",
    "Bhagalpur",
    "Bhojpur",
    "Buxar",
    "Darbhanga",
    "East Champaran (Motihari)",
    "Gaya",
    "Gopalganj",
    "Jamui",
    "Jehanabad",
    "Kaimur (Bhabua)",
    "Katihar",
    "Khagaria",
    "Kishanganj",
    "Lakhisarai",
    "Madhepura",
    "Madhubani",
    "Munger",
    "Muzaffarpur",
    "Nalanda",
    "Nawada",
    "Patna",
    "Purnia",
    "Rohtas",
    "Saharsa",
    "Samastipur",
    "Saran (Chhapra)",
    "Sheikhpura",
    "Sheohar",
    "Sitamarhi",
    "Siwan",
    "Supaul",
    "Vaishali",
    "West Champaran (Bettiah)"
  ];

  // Filtered district list based on search query, case insensitive
  const districts = biharDistricts.filter(district =>
    district.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    // Mock data for districts
    const mockData = {
      'Agra': {
        totalFundYTD: '₹2,50,00,000',
        blockWiseFunds: [
          { block: 'Block A', amount: '₹50,00,000' },
          { block: 'Block B', amount: '₹75,00,000' },
          { block: 'Block C', amount: '₹1,25,00,000' }
        ],
        schemeWiseFunds: [
          { scheme: 'Rural Development', amount: '₹1,00,00,000' },
          { scheme: 'Education', amount: '₹1,00,00,000' },
          { scheme: 'Health', amount: '₹50,00,000' }
        ],
        fundDistribution: [
          { category: 'Rural Development', percentage: 40 },
          { category: 'Education', percentage: 40 },
          { category: 'Health', percentage: 20 }
        ],
        monthlyReleases: [
          { month: 'Jan', amount: '₹20,00,000' },
          { month: 'Feb', amount: '₹25,00,000' },
          { month: 'Mar', amount: '₹30,00,000' },
          { month: 'Apr', amount: '₹35,00,000' },
          { month: 'May', amount: '₹40,00,000' },
          { month: 'Jun', amount: '₹45,00,000' }
        ],
        activeProjects: ['Road Construction', 'School Building', 'Hospital Upgrade'],
        officerContact: { name: 'John Doe', phone: '+91-9876543210', email: 'john.doe@district.gov.in' },
        lastUpdate: '2023-10-15 14:30:00'
      },
      ...districts.slice(1).reduce((acc, district) => {
        acc[district] = {
          totalFundYTD: '₹2,50,00,000',
          blockWiseFunds: [
            { block: 'Block A', amount: '₹50,00,000' },
            { block: 'Block B', amount: '₹75,00,000' },
            { block: 'Block C', amount: '₹1,25,00,000' }
          ],
          schemeWiseFunds: [
            { scheme: 'Rural Development', amount: '₹1,00,00,000' },
            { scheme: 'Education', amount: '₹1,00,00,000' },
            { scheme: 'Health', amount: '₹50,00,000' }
          ],
          fundDistribution: [
            { category: 'Rural Development', percentage: 40 },
            { category: 'Education', percentage: 40 },
            { category: 'Health', percentage: 20 }
          ],
          monthlyReleases: [
            { month: 'Jan', amount: '₹20,00,000' },
            { month: 'Feb', amount: '₹25,00,000' },
            { month: 'Mar', amount: '₹30,00,000' },
            { month: 'Apr', amount: '₹35,00,000' },
            { month: 'May', amount: '₹40,00,000' },
            { month: 'Jun', amount: '₹45,00,000' }
          ],
          activeProjects: ['Road Construction', 'School Building', 'Hospital Upgrade'],
          officerContact: { name: 'Jane Smith', phone: '+91-9876543211', email: 'jane.smith@district.gov.in' },
          lastUpdate: '2023-10-15 14:30:00'
        }
        return acc
      }, {})
    }
    setDistrictData(mockData)
    setSelectedDistrict('Agra') // Default selection
  }, [])

  const selectedData = districtData[selectedDistrict]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Left Sidebar - District List */}
      <div className="w-1/4 bg-white dark:bg-gray-800 border-r border-gray-300 dark:border-gray-700 shadow-lg overflow-y-auto">
        <h2 className="text-xl font-bold p-4 border-b dark:border-gray-700 dark:text-gray-100">Districts</h2>
        <div className="p-4 border-b dark:border-gray-700">
          <input
            type="text"
            className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
            placeholder="Search districts..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {districts.map(district => (
            <li
              key={district}
              className={`p-4 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-600 transition-colors ${
                selectedDistrict === district ? 'bg-blue-100 dark:bg-blue-700 border-r-4 border-blue-500 dark:border-blue-600' : ''
              } dark:text-gray-100`}
              onClick={() => setSelectedDistrict(district)}
            >
              {district}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Panel - District Data */}
      <div className="flex-1 p-6 overflow-y-auto">
        {selectedData ? (
          <>
            <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">My District Funds - {selectedDistrict}</h1>

            {/* Total Fund Received YTD */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
              <h2 className="text-2xl font-semibold mb-2 dark:text-gray-100">Total Fund Received (YTD)</h2>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">{selectedData.totalFundYTD}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Block-wise Fund Table */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">Block-wise Funds</h3>
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700">
                      <th className="px-4 py-2 text-left dark:text-gray-100">Block</th>
                      <th className="px-4 py-2 text-left dark:text-gray-100">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedData.blockWiseFunds.map((block, index) => (
                      <tr key={index} className="border-b border-gray-200 dark:border-gray-700">
                        <td className="px-4 py-2 dark:text-gray-100">{block.block}</td>
                        <td className="px-4 py-2 dark:text-gray-100">{block.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Scheme-wise Fund Table */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">Scheme-wise Funds</h3>
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700">
                      <th className="px-4 py-2 text-left dark:text-gray-100">Scheme</th>
                      <th className="px-4 py-2 text-left dark:text-gray-100">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedData.schemeWiseFunds.map((scheme, index) => (
                      <tr key={index} className="border-b border-gray-200 dark:border-gray-700">
                        <td className="px-4 py-2 dark:text-gray-100">{scheme.scheme}</td>
                        <td className="px-4 py-2 dark:text-gray-100">{scheme.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Pie Chart - Fund Distribution */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">Fund Distribution</h3>
                <div className="flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    {/* Simple pie chart representation using divs */}
                    <div className="absolute inset-0 rounded-full border-8 border-green-500" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}></div>
                    <div className="absolute inset-0 rounded-full border-8 border-blue-500" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}></div>
                    <div className="absolute inset-0 rounded-full border-8 border-red-500" style={{ clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)' }}></div>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {selectedData.fundDistribution.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <div className={`w-4 h-4 rounded mr-2 ${
                        index === 0 ? 'bg-green-500' : index === 1 ? 'bg-blue-500' : 'bg-red-500'
                      }`}></div>
                      <span className="dark:text-gray-100">{item.category}: {item.percentage}%</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bar Chart - Monthly Fund Release */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">Monthly Fund Release</h3>
                <div className="space-y-2">
                  {selectedData.monthlyReleases.map((release, index) => (
                    <div key={index} className="flex items-center">
                      <span className="w-12 text-sm dark:text-gray-100">{release.month}</span>
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded h-4 ml-2">
                        <div
                          className="bg-blue-500 dark:bg-blue-400 h-4 rounded"
                          style={{ width: `${(parseInt(release.amount.replace(/[^\d]/g, '')) / 5000000) * 100}%` }}
                        ></div>
                      </div>
                      <span className="ml-2 text-sm dark:text-gray-100">{release.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Projects */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
              <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">Active Projects</h3>
              <ul className="list-disc list-inside space-y-2 dark:text-gray-100">
                {selectedData.activeProjects.map((project, index) => (
                  <li key={index}>{project}</li>
                ))}
              </ul>
            </div>

            {/* District Officer Contact */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6 dark:text-gray-100">
              <h3 className="text-xl font-semibold mb-4">District Officer Contact</h3>
              <p className="dark:text-gray-100"><strong>Name:</strong> {selectedData.officerContact.name}</p>
              <p className="dark:text-gray-100"><strong>Phone:</strong> {selectedData.officerContact.phone}</p>
              <p className="dark:text-gray-100"><strong>Email:</strong> {selectedData.officerContact.email}</p>
            </div>

            {/* Last Update Timestamp */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">Last Updated</h3>
              <p className="text-gray-700 dark:text-gray-300">{selectedData.lastUpdate}</p>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-xl text-gray-500 dark:text-gray-400">Select a district to view details</p>
          </div>
        )}
      </div>
    </div>
  )
}
