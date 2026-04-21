import React, { useState, useEffect } from 'react'
import { apiFetch } from '../api'

const mockFooterData = {
  contactText: 'For support, contact us at support@fundx.gov.in | Phone: 1800-FUND-001'
}

export default function Footer(){
  const [footerData, setFooterData] = useState(mockFooterData)

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const response = await apiFetch('/public/settings')
        const data = await response.json()
        if (data && data.footer) {
          setFooterData({
            contactText: data.footer.contactText || mockFooterData.contactText
          })
        }
      } catch (error) {
        console.error('Error fetching footer data:', error)
        setFooterData(mockFooterData)
      }
    }

    fetchFooterData()
  }, [])

  return (
    <footer className="bg-white dark:bg-gray-800 border-t dark:border-gray-700 mt-6">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {footerData.contactText}
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-500">
          © {new Date().getFullYear()} FUND-X — Built with ❤️
        </div>
      </div>
    </footer>
  )
}
