import React, { useState, useEffect } from 'react'
import socket from '../socket'
import { apiFetch } from '../api'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useLocation } from '../context/LocationContext'

export default function NotificationCenter() {
  const { selectedLocation } = useLocation()
  const [notifications, setNotifications] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [previousLocation, setPreviousLocation] = useState(null)

  // Fetch notifications from API
  const fetchNotifications = async () => {
    try {
      setLoading(true)
      const response = await apiFetch('/public/notifications')
      if (!response.ok) {
        throw new Error('Failed to fetch notifications')
      }
      const data = await response.json()
      setNotifications(data)
      // Count unread notifications
      const unread = data.filter(n => !n.read).length
      setUnreadCount(unread)
    } catch (error) {
      console.error('Error fetching notifications:', error)
      // Use mock data if API fails
      const mockNotifications = [
        { id: 1, message: 'New scheme "Rural Development" has been launched', read: false, timestamp: new Date().toISOString(), type: 'scheme' },
        { id: 2, message: 'Your complaint #C123 has been resolved', read: true, timestamp: new Date(Date.now() - 3600000).toISOString(), type: 'complaint' },
        { id: 3, message: 'Fund release of ₹50,00,000 approved for District A', read: false, timestamp: new Date(Date.now() - 7200000).toISOString(), type: 'fund' },
        { id: 4, message: 'Project "School Building" status updated to 75% complete', read: true, timestamp: new Date(Date.now() - 86400000).toISOString(), type: 'project' },
        { id: 5, message: 'New audit alert: Documentation pending for Health scheme', read: false, timestamp: new Date(Date.now() - 172800000).toISOString(), type: 'alert' }
      ]
      setNotifications(mockNotifications)
      const unread = mockNotifications.filter(n => !n.read).length
      setUnreadCount(unread)
    } finally {
      setLoading(false)
    }
  }

  // Fetch notifications on component mount
  useEffect(() => {
    fetchNotifications()
  }, [])

  // Auto-refresh notifications every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchNotifications()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // Listen to realtime socket events for fund updates
  useEffect(() => {
    const handler = (data) => {
      try {
        const newNotif = {
          id: Date.now(),
          message: data.fund && data.fund.title ? `${data.action === 'created' ? 'New fund added' : 'Fund updated'}: ${data.fund.title}` : 'Fund updated',
          read: false,
          timestamp: new Date().toISOString(),
          type: 'fund'
        }
        setNotifications(prev => [newNotif, ...prev])
        setUnreadCount(prev => prev + 1)
        // Show toast
        toast.info(newNotif.message, { position: 'top-right', autoClose: 5000 })
      } catch (err) {
        console.error('Error handling socket notification', err)
      }
    }

    if (socket && socket.on) {
      socket.on('fundUpdated', handler)
    }

    return () => {
      if (socket && socket.off) socket.off('fundUpdated', handler)
    }
  }, [])

  // Listen for location changes and create notifications
  useEffect(() => {
    if (previousLocation && (
      previousLocation.district !== selectedLocation.district ||
      previousLocation.block !== selectedLocation.block ||
      previousLocation.panchayat !== selectedLocation.panchayat
    )) {
      const locationParts = []
      if (selectedLocation.district) locationParts.push(selectedLocation.district)
      if (selectedLocation.block) locationParts.push(selectedLocation.block)
      if (selectedLocation.panchayat) locationParts.push(selectedLocation.panchayat)

      const locationString = locationParts.join(' → ')
      const newNotif = {
        id: Date.now(),
        message: `Location updated to: ${locationString}`,
        read: false,
        timestamp: new Date().toISOString(),
        type: 'location'
      }
      setNotifications(prev => [newNotif, ...prev])
      setUnreadCount(prev => prev + 1)
      // Show toast
      toast.info(newNotif.message, { position: 'top-right', autoClose: 5000 })
    }
    setPreviousLocation(selectedLocation)
  }, [selectedLocation])

  const markAsRead = async (notificationId) => {
    try {
      // Update local state
      setNotifications(prev =>
        prev.map(n =>
          n.id === notificationId ? { ...n, read: true } : n
        )
      )
      // Recalculate unread count
      const unread = notifications.filter(n => !n.read && n.id !== notificationId).length
      setUnreadCount(unread)

      // Optional: Send to API if endpoint exists
      // await fetch(`/public/notifications/${notificationId}/read`, { method: 'PATCH' })
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  const deleteNotification = async (notificationId) => {
    try {
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
    } catch (error) {
      console.error('Error deleting notification:', error)
    }
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'scheme':
        return '📋'
      case 'complaint':
        return '✓'
      case 'fund':
        return '💰'
      case 'project':
        return '🔨'
      case 'alert':
        return '⚠️'
      case 'location':
        return '📍'
      default:
        return '📬'
    }
  }

  const getNotificationColor = (type) => {
    switch (type) {
      case 'scheme':
        return 'bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-500'
      case 'complaint':
        return 'bg-green-50 dark:bg-green-900 border-l-4 border-green-500'
      case 'fund':
        return 'bg-green-50 dark:bg-green-900 border-l-4 border-green-500'
      case 'project':
        return 'bg-purple-50 dark:bg-purple-900 border-l-4 border-purple-500'
      case 'alert':
        return 'bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-500'
      case 'location':
        return 'bg-orange-50 dark:bg-orange-900 border-l-4 border-orange-500'
      default:
        return 'bg-gray-50 dark:bg-gray-800 border-l-4 border-gray-500'
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="relative">
      {/* Bell Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 focus:outline-none transition"
        aria-label="Notifications"
        title="Notifications"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1 -translate-y-1 bg-red-500 rounded-full">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="fixed md:absolute top-16 md:top-auto left-0 md:left-auto right-0 md:right-0 mt-0 md:mt-2 w-full max-w-sm md:w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-50 border border-gray-200 dark:border-gray-700 md:transform-none">
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Notifications</h3>
            {unreadCount > 0 && (
              <span className="text-xs bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-1 rounded-full">
                {unreadCount} new
              </span>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {loading && notifications.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Loading...</p>
              </div>
            ) : notifications.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">No notifications</p>
              </div>
            ) : (
              notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`${getNotificationColor(notification.type)} p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-opacity-75 transition ${
                    !notification.read ? 'font-semibold' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3 flex-1">
                      <span className="text-xl mt-0.5">{getNotificationIcon(notification.type)}</span>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-gray-100">{notification.message}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {formatTime(notification.timestamp)}
                        </p>
                      </div>
                    </div>
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-xs whitespace-nowrap"
                        title="Mark as read"
                      >
                        ✓
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400"
                      title="Delete"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Toast container for realtime popups */}
          <ToastContainer />

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 text-center">
              <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                View All Notifications
              </button>
            </div>
          )}
        </div>
      )}

      {/* Overlay to close dropdown */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  )
}
