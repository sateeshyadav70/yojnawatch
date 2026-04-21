import React from 'react'

export default function FAQ(){
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Frequently Asked Questions</h1>
      <div className="space-y-6">
        {/* Fund Release */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Fund Release</h2>
          <p className="text-gray-700 mb-2 dark:text-gray-300"><strong>Q: How are funds released from the state to panchayats?</strong></p>
          <p className="text-gray-700 dark:text-gray-300">Funds are allocated by the state government based on schemes and projects. They are released in tranches through the district administration to the panchayats. You can track the fund timeline in the project details on the Projects page.</p>
        </div>

        {/* Delay Reasons */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Delay Reasons</h2>
          <p className="text-gray-700 mb-2 dark:text-gray-300"><strong>Q: What are common reasons for delays in fund releases?</strong></p>
          <p className="text-gray-700 dark:text-gray-300">Delays can occur due to bureaucratic approvals, incomplete documentation, audits, or unforeseen circumstances like natural disasters. Check the project milestones and fund timeline for specific reasons.</p>
        </div>

        {/* How to Check Panchayat Funds */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">How to Check Panchayat Funds</h2>
          <p className="text-gray-700 mb-2 dark:text-gray-300"><strong>Q: How can I check funds allocated to my panchayat?</strong></p>
          <p className="text-gray-700 dark:text-gray-300">Go to the 'My Panchayat / Local Projects' section, select your district, block, and village from the filters. View project details to see fund allocations, releases, and usage.</p>
        </div>

        {/* How Complaints Are Resolved */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">How Complaints Are Resolved</h2>
          <p className="text-gray-700 mb-2 dark:text-gray-300"><strong>Q: How are complaints about fund management resolved?</strong></p>
          <p className="text-gray-700 dark:text-gray-300">File a complaint through the Complaints section. It will be reviewed by authorities, and you can track its status. Resolved complaints are updated with actions taken.</p>
        </div>
      </div>
    </div>
  )
}
