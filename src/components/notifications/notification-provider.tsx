"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import { createClientComponentClient } from "@/lib/supabase"
import { toast } from "sonner"

interface Notification {
  id: string
  type: "booking_request" | "booking_accepted" | "booking_rejected" | "booking_completed" | "message" | "system"
  title: string
  message: string
  data?: any
  read: boolean
  created_at: string
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  clearNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const supabase = createClientComponentClient()

  const unreadCount = notifications.filter(n => !n.read).length

  useEffect(() => {
    // Load existing notifications from localStorage (in a real app, this would be from the database)
    const savedNotifications = localStorage.getItem("notifications")
    if (savedNotifications) {
      try {
        setNotifications(JSON.parse(savedNotifications))
      } catch (error) {
        console.error("Error parsing saved notifications:", error)
      }
    }

    // Set up real-time subscription for new notifications
    // In a real app, this would listen to Supabase real-time updates
    const interval = setInterval(() => {
      // Simulate random notifications for demo purposes
      if (Math.random() < 0.2) { // 20% chance every 20 seconds
        const notificationTypes = [
          { type: "booking_request", title: "New Booking Request", message: "You have a new repair request to review." },
          { type: "booking_accepted", title: "Booking Accepted", message: "Your booking request has been accepted by the technician." },
          { type: "booking_completed", title: "Service Completed", message: "Your repair service has been completed successfully." },
          { type: "message", title: "New Message", message: "You have received a new message from a customer." },
        ] as const

        const randomType = notificationTypes[Math.floor(Math.random() * notificationTypes.length)]

        const newNotification: Notification = {
          id: `notif_${Date.now()}`,
          type: randomType.type,
          title: randomType.title,
          message: randomType.message,
          read: false,
          created_at: new Date().toISOString(),
        }

        setNotifications(prev => [newNotification, ...prev])

        // Show toast notification
        toast.info(newNotification.title, {
          description: newNotification.message,
          action: {
            label: "View",
            onClick: () => {
              // In a real app, this would navigate to the relevant page
              console.log("Navigate to notification:", newNotification)
            },
          },
        })
      }
    }, 20000) // Check every 20 seconds

    return () => clearInterval(interval)
  }, [supabase])

  useEffect(() => {
    // Save notifications to localStorage
    localStorage.setItem("notifications", JSON.stringify(notifications))
  }, [notifications])

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    )
  }

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}