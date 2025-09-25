"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wifi, WifiOff, RefreshCw, Home, Smartphone } from "lucide-react"

export default function OfflinePage() {
  const [isOnline, setIsOnline] = useState(false)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const checkOnlineStatus = () => {
      setIsOnline(navigator.onLine)
    }

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    // Check initial status
    checkOnlineStatus()

    // Add event listeners
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Cleanup
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const handleRetry = () => {
    setRetryCount(prev => prev + 1)
    window.location.reload()
  }

  const handleGoHome = () => {
    window.location.href = '/'
  }

  if (isOnline) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Wifi className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-800">You're Back Online!</CardTitle>
            <CardDescription>
              Your internet connection has been restored. You can now use all features of Repair Directory.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <Button onClick={handleGoHome} className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Go to Homepage
            </Button>
            <Button variant="outline" onClick={handleRetry} className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reload Page
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <WifiOff className="w-8 h-8 text-red-600" />
          </div>
          <CardTitle className="text-2xl text-gray-800">You're Offline</CardTitle>
          <CardDescription>
            It looks like you're not connected to the internet. Don't worry - you can still access some features!
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Offline Features */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900">Available Offline:</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>View cached technician profiles</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Browse your booking history</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Access saved searches</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Create new bookings (will sync when online)</span>
              </div>
            </div>
          </div>

          {/* PWA Info */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Smartphone className="w-5 h-5 text-blue-600" />
              <h3 className="font-medium text-blue-900">Mobile App Available</h3>
            </div>
            <p className="text-sm text-blue-700">
              Install Repair Directory on your device for the best experience. Works offline and provides quick access to all features.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button onClick={handleRetry} className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again ({retryCount})
            </Button>
            <Button variant="outline" onClick={handleGoHome} className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Go to Homepage
            </Button>
          </div>

          {/* Troubleshooting */}
          <div className="border-t pt-4">
            <h3 className="font-medium text-gray-900 mb-2">Having trouble connecting?</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>• Check your Wi-Fi or mobile data connection</p>
              <p>• Try switching between Wi-Fi and mobile data</p>
              <p>• Restart your router if using Wi-Fi</p>
              <p>• Check if other apps can access the internet</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}