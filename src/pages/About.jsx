import React from 'react'

export default function About(){
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">About Us</h1>
      <div className="space-y-6">
        {/* Platform Info */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Platform Info</h2>
          <p className="text-gray-700 leading-relaxed dark:text-gray-300">
            “State Fund Monitor is a transparent public portal designed to help citizens track government funds from the state level down to the panchayat level. Our platform shows all fund releases, project updates, scheme details, and district-wise allocations in a clean and easy-to-understand format. We built this system to make sure that every rupee released by the government is visible to the people, without technical complexity. Whether you’re a student, villager, officer, or researcher — this portal empowers you with verified, real-time financial data.”
          </p>
        </div>


         {/* Mission */}
         <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
           <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Our Mission</h2>
           <p className="text-gray-700 leading-relaxed dark:text-gray-300">
             “Our mission is simple — bring transparency, accountability, and accessibility to public fund management.
             Every citizen should know where government money comes from, where it goes, and how it is being used.
             We aim to create a digital bridge between the government and the public, reducing corruption, speeding up information, and promoting trust in development work.”
           </p>
         </div>

         {/* Transparency Message */}
         <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
           <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Transparency Message</h2>
           <p className="text-gray-700 leading-relaxed dark:text-gray-300">
             “We believe that transparency is the strongest tool against corruption.
             Every project, every fund release, every update — available openly for every citizen.
             No hidden data. No delayed information. Just clean, open, and real-time public transparency.”
           </p>
         </div>
      </div>
    </div>
  )
}
