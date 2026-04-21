import React, { useState, useEffect } from 'react'
import { useLocation } from '../context/LocationContext'
import { apiFetch } from '../api'

export default function LocationSelector({ isInPanel = false }) {
  const { selectedLocation, updateLocation } = useLocation()
  const [locations, setLocations] = useState({
    districts: [],
    blocks: {},
    panchayats: {}
  })
  const [loading, setLoading] = useState(false)

  // Fetch locations from API
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoading(true)
        const response = await apiFetch('/public/locations')
        if (!response.ok) {
          throw new Error('Failed to fetch locations')
        }
        const data = await response.json()
        setLocations(data)
        // Set first district as default
        if (data.districts && data.districts.length > 0) {
          updateLocation({
            district: data.districts[0],
            block: '',
            panchayat: ''
          })
        }
      } catch (error) {
        console.error('Error fetching locations:', error)
        // Use mock data if API fails
        const mockLocations = {
          districts: [
            'Araria',
            'Arwal',
            'Aurangabad',
            'Banka',
            'Begusarai',
            'Bhagalpur',
            'Bhojpur',
            'Buxar',
            'Darbhanga',
            'East Champaran',
            'Gaya',
            'Gopalganj',
            'Jamui',
            'Jehanabad',
            'Jha Jha',
            'Jitpur',
            'Kaimur',
            'Katihar',
            'Khagaria',
            'Kishanganj',
            'Kosi',
            'Lakhisarai',
            'Madhepura',
            'Madhubani',
            'Magadh',
            'Mahi',
            'Malda',
            'Munger',
            'Muzaffarpur',
            'Nalanda',
            'Naugachhia',
            'Nawada',
            'Nilokhen',
            'Padrauna',
            'Panagarh',
            'Pataliputra',
            'Patna',
            'Piro',
            'Purnia',
            'Rai',
            'Raigarh',
            'Raxaul',
            'Rosera',
            'Saharsa',
            'Samastipur',
            'Sambhal',
            'Sanganer',
            'Saran',
            'Sarlahi',
            'Satara',
            'Seohara',
            'Sheikhpura',
            'Shergarh',
            'Shimla',
            'Shivpuri',
            'Sikar',
            'Sitamahi',
            'Siwan',
            'Sohagpur',
            'Sonbhadra',
            'Sonipat',
            'Sora',
            'South 24 Parganas',
            'Sujapur',
            'Sujanpur',
            'Sukkur',
            'Sultanpur',
            'Sundarnagar',
            'Sundarpur',
            'Surendranagar',
            'Surin',
            'Surol',
            'Suron',
            'Sursand',
            'Sursawal',
            'Sursinagar',
            'Sursol',
            'Surup'
          ],
          blocks: {
            'Patna': ['Patliputra', 'Danapur', 'Patna City', 'Paliganj', 'Barh', 'Bihta', 'Phulwari'],
            'Nalanda': ['Biharsharif', 'Kawakol', 'Warisaliganj', 'Kalupur', 'Islampur', 'Chandi'],
            'Gaya': ['Gaya City', 'Wazirganj', 'Sherghati', 'Banke Bazar', 'Rampur', 'Tikari'],
            'Bhagalpur': ['Bhagalpur', 'Naugachhia', 'Jamdaha', 'Sathiya', 'Sutar', 'Godda'],
            'Araria': ['Araria', 'Forbesganj', 'Ranigunj', 'Madaripur'],
            'Begusarai': ['Begusarai', 'Barauni', 'Bakhri', 'Chhatapur'],
            'Darbhanga': ['Darbhanga', 'Singhwara', 'Alinagar', 'Biraul'],
            'Madhubani': ['Madhubani', 'Pandaul', 'Jitwarpur', 'Laukaha']
          },
          panchayats: {
            'Patna': {
              'Patliputra': ['Patliputra Gram 1', 'Patliputra Gram 2', 'Patliputra Gram 3', 'Patliputra Gram 4'],
              'Danapur': ['Danapur Gram 1', 'Danapur Gram 2', 'Danapur Gram 3'],
              'Patna City': ['Patna City Gram 1', 'Patna City Gram 2'],
              'Paliganj': ['Paliganj Gram 1', 'Paliganj Gram 2', 'Paliganj Gram 3', 'Paliganj Gram 4']
            },
            'Nalanda': {
              'Biharsharif': ['Biharsharif Gram 1', 'Biharsharif Gram 2', 'Biharsharif Gram 3'],
              'Kawakol': ['Kawakol Gram 1', 'Kawakol Gram 2'],
              'Warisaliganj': ['Warisaliganj Gram 1', 'Warisaliganj Gram 2', 'Warisaliganj Gram 3']
            }
          }
        }
        setLocations(mockLocations)
        if (mockLocations.districts.length > 0) {
          updateLocation({
            district: mockLocations.districts[0],
            block: '',
            panchayat: ''
          })
        }
      } finally {
        setLoading(false)
      }
    }

    fetchLocations()
  }, [])

  // Get blocks for selected district
  const getBlocksForDistrict = (district) => {
    return locations.blocks[district] || []
  }

  // Get panchayats for selected block
  const getPanchayatsForBlock = (block) => {
    if (!selectedLocation.district) return []
    const districtPanchayats = locations.panchayats[selectedLocation.district] || {}
    return districtPanchayats[block] || []
  }

  const handleDistrictChange = (e) => {
    const district = e.target.value
    updateLocation({
      district,
      block: '',
      panchayat: ''
    })
  }

  const handleBlockChange = (e) => {
    const block = e.target.value
    updateLocation({
      district: selectedLocation.district,
      block,
      panchayat: ''
    })
  }

  const handlePanchayatChange = (e) => {
    updateLocation({
      district: selectedLocation.district,
      block: selectedLocation.block,
      panchayat: e.target.value
    })
  }

  const blocksForSelectedDistrict = getBlocksForDistrict(selectedLocation.district)
  const panchayatsForSelectedBlock = getPanchayatsForBlock(selectedLocation.block)

  // Panel layout (compact)
  if (isInPanel) {
    return (
      <div className="space-y-2">
        {/* District Dropdown */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            District
          </label>
          <select
            value={selectedLocation.district}
            onChange={handleDistrictChange}
            disabled={loading || locations.districts.length === 0}
            className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <option value="">Select District</option>
            {locations.districts.map(district => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        {/* Block Dropdown */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            Block
          </label>
          <select
            value={selectedLocation.block}
            onChange={handleBlockChange}
            disabled={!selectedLocation.district || blocksForSelectedDistrict.length === 0}
            className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <option value="">Select Block</option>
            {blocksForSelectedDistrict.map(block => (
              <option key={block} value={block}>
                {block}
              </option>
            ))}
          </select>
        </div>

        {/* Panchayat Dropdown */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            Panchayat
          </label>
          <select
            value={selectedLocation.panchayat}
            onChange={handlePanchayatChange}
            disabled={!selectedLocation.block || panchayatsForSelectedBlock.length === 0}
            className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <option value="">Select Panchayat</option>
            {panchayatsForSelectedBlock.map(panchayat => (
              <option key={panchayat} value={panchayat}>
                {panchayat}
              </option>
            ))}
          </select>
        </div>

        {/* Selected Location Display */}
        {selectedLocation.district && (
          <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded text-xs text-blue-800 dark:text-blue-200">
            <strong>{selectedLocation.district}</strong>
            {selectedLocation.block && <> / {selectedLocation.block}</>}
            {selectedLocation.panchayat && <> / {selectedLocation.panchayat}</>}
          </div>
        )}
      </div>
    )
  }

  // Full page layout
  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 shadow-sm">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wide">
          📍 Select Location
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* District Dropdown */}
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              District
            </label>
            <select
              value={selectedLocation.district}
              onChange={handleDistrictChange}
              disabled={loading || locations.districts.length === 0}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="">Select District</option>
              {locations.districts.map(district => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          {/* Block Dropdown */}
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              Block
            </label>
            <select
              value={selectedLocation.block}
              onChange={handleBlockChange}
              disabled={!selectedLocation.district || blocksForSelectedDistrict.length === 0}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="">Select Block</option>
              {blocksForSelectedDistrict.map(block => (
                <option key={block} value={block}>
                  {block}
                </option>
              ))}
            </select>
          </div>

          {/* Panchayat Dropdown */}
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              Panchayat
            </label>
            <select
              value={selectedLocation.panchayat}
              onChange={handlePanchayatChange}
              disabled={!selectedLocation.block || panchayatsForSelectedBlock.length === 0}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="">Select Panchayat</option>
              {panchayatsForSelectedBlock.map(panchayat => (
                <option key={panchayat} value={panchayat}>
                  {panchayat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected Location Display */}
        {selectedLocation.district && (
          <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded text-xs text-blue-800 dark:text-blue-200">
            📌 Current Location: <strong>{selectedLocation.district}</strong>
            {selectedLocation.block && <> → <strong>{selectedLocation.block}</strong></>}
            {selectedLocation.panchayat && <> → <strong>{selectedLocation.panchayat}</strong></>}
          </div>
        )}
      </div>
    </div>
  )
}
