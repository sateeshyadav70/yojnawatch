import React from 'react'

export default function Contact(){
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Contact Us</h1>
      <div className="space-y-6">
        {/* Support Number */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Support Number</h2>
          <p className="text-gray-700 dark:text-gray-300">7250348807</p>
        </div>

        {/* Email */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Email</h2>
          <p className="text-gray-700 dark:text-gray-300">sateeshkumardoc@gmail.com</p>
        </div>

        {/* Office Address */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Office Address</h2>
          <p className="text-gray-700 dark:text-gray-300">Bettiah, Bihar</p>
        </div>

        {/* Social Links */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Social Links</h2>
          <p className="text-gray-700 dark:text-gray-300">Sateesh Yadav</p>
        </div>
      </div>
    </div>
  )
}
