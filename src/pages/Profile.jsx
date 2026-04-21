import React, { useState, useEffect } from 'react'
import { apiFetch } from '../api'

const mockUserProfile = {
  id: 'USR001',
  name: 'Rajesh Kumar Singh',
  email: 'rajesh.singh@govportal.in',
  phone: '+91-9876543210',
  designation: 'District Fund Manager',
  department: 'Finance Department',
  assignedDistrict: {
    id: 'DT001',
    name: 'Patna',
    blocks: [
      { id: 'BK001', name: 'Patna Sadar' },
      { id: 'BK002', name: 'Danapur' },
      { id: 'BK003', name: 'Pataliputra' },
      { id: 'BK004', name: 'Maner' }
    ]
  },
  assignedBlock: {
    id: 'BK001',
    name: 'Patna Sadar'
  },
  joinDate: '2022-06-15',
  lastLogin: '2024-12-01T10:30:00Z',
  role: 'District Manager',
  permissions: ['view_funds', 'track_projects', 'file_complaints', 'view_schemes'],
  status: 'Active'
}

export default function Profile() {
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await apiFetch('/user/profile')
        const data = await response.json()
        setUserProfile(data || mockUserProfile)
      } catch (err) {
        console.error('Error fetching user profile:', err)
        setUserProfile(mockUserProfile)
      } finally {
        setLoading(false)
      }
    }

    fetchUserProfile()
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!userProfile) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded">
            Failed to load user profile. Please try again later.
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">My Account</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your profile and account settings</p>
        </div>

        {/* Status Badge */}
        <div className="mb-6">
          <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
            userProfile.status === 'Active' 
              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
              : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
          }`}>
            🟢 {userProfile.status}
          </span>
        </div>

        {/* Profile Header Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                {userProfile.name.charAt(0)}{userProfile.name.split(' ')[1]?.charAt(0)}
              </div>
            </div>

            {/* Basic Info */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{userProfile.name}</h2>
              <p className="text-lg text-blue-600 dark:text-blue-400 mt-1">{userProfile.designation}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{userProfile.department}</p>
              <div className="mt-3 flex flex-wrap gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wide">Member Since</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{formatDate(userProfile.joinDate)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wide">Last Login</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{formatDateTime(userProfile.lastLogin)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
            📧 Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">Email Address</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-1 break-all">{userProfile.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">Phone Number</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-1">{userProfile.phone}</p>
            </div>
          </div>
        </div>

        {/* Assignment Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
            📍 Assignment Details
          </h3>
          
          {/* District Assignment */}
          <div className="mb-6 pb-6 border-b dark:border-gray-700">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-3">
              Assigned District
            </h4>
            <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
              <p className="text-lg font-bold text-blue-900 dark:text-blue-100">{userProfile.assignedDistrict?.name}</p>
              <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">ID: {userProfile.assignedDistrict?.id}</p>
            </div>
          </div>

          {/* Block Assignment */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-3">
              Assigned Block
            </h4>
            <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg p-4">
              <p className="text-lg font-bold text-green-900 dark:text-green-100">{userProfile.assignedBlock?.name}</p>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">ID: {userProfile.assignedBlock?.id}</p>
            </div>
          </div>

          {/* Blocks Under District */}
          {userProfile.assignedDistrict?.blocks && (
            <div>
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-3">
                All Blocks in {userProfile.assignedDistrict.name}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {userProfile.assignedDistrict.blocks.map((block) => (
                  <div
                    key={block.id}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      block.id === userProfile.assignedBlock?.id
                        ? 'bg-green-100 dark:bg-green-900/50 border-green-400 dark:border-green-600'
                        : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    }`}
                  >
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{block.name}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{block.id}</p>
                    {block.id === userProfile.assignedBlock?.id && (
                      <p className="text-xs text-green-700 dark:text-green-300 font-semibold mt-1">✓ Currently Assigned</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Role & Permissions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
            🔐 Role & Permissions
          </h3>
          <div className="mb-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">Role</p>
            <p className="text-lg font-semibold mt-1 inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-900 dark:text-purple-200 rounded-full">
              {userProfile.role}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-3">Permissions</p>
            <div className="flex flex-wrap gap-2">
              {userProfile.permissions?.map((permission, index) => (
                <span
                  key={index}
                  className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 rounded-full text-sm"
                >
                  ✓ {permission.replace(/_/g, ' ').toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Account Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4 text-center">
            <p className="text-xs text-blue-700 dark:text-blue-300 uppercase tracking-wide">User ID</p>
            <p className="text-xl font-bold text-blue-900 dark:text-blue-100 mt-2">{userProfile.id}</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg p-4 text-center">
            <p className="text-xs text-green-700 dark:text-green-300 uppercase tracking-wide">Account Status</p>
            <p className="text-xl font-bold text-green-900 dark:text-green-100 mt-2">{userProfile.status}</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-700 rounded-lg p-4 text-center">
            <p className="text-xs text-purple-700 dark:text-purple-300 uppercase tracking-wide">Total Permissions</p>
            <p className="text-xl font-bold text-purple-900 dark:text-purple-100 mt-2">{userProfile.permissions?.length || 0}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-semibold">
            Edit Profile
          </button>
          <button className="px-6 py-3 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors font-semibold">
            Change Password
          </button>
          <button className="px-6 py-3 bg-red-600 dark:bg-red-700 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-600 transition-colors font-semibold ml-auto">
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
