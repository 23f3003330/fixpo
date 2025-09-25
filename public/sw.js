// Service Worker for Repair Directory PWA
const CACHE_NAME = 'repair-directory-v1'
const STATIC_CACHE_NAME = 'repair-directory-static-v1'
const DYNAMIC_CACHE_NAME = 'repair-directory-dynamic-v1'

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/offline',
  '/_next/static/css/',
  '/_next/static/js/',
]

// API endpoints to cache
const API_CACHE_PATTERNS = [
  /\/api\/auth/,
  /\/api\/technicians/,
  /\/api\/bookings/,
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...')

  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching static assets')
        return cache.addAll(STATIC_ASSETS)
      })
      .then(() => {
        console.log('Service Worker: Static assets cached successfully')
        return self.skipWaiting()
      })
      .catch((error) => {
        console.error('Service Worker: Error caching static assets', error)
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...')

  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && cacheName !== DYNAMIC_CACHE_NAME) {
              console.log('Service Worker: Deleting old cache', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        console.log('Service Worker: Activated successfully')
        return self.clients.claim()
      })
  )
})

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-HTTP requests
  if (!request.url.startsWith('http')) {
    return
  }

  // Handle API requests with network-first strategy
  if (API_CACHE_PATTERNS.some(pattern => pattern.test(request.url))) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Clone the response for caching
          const responseToCache = response.clone()

          caches.open(DYNAMIC_CACHE_NAME)
            .then((cache) => {
              cache.put(request, responseToCache)
            })

          return response
        })
        .catch(() => {
          // Fallback to cache if network fails
          return caches.match(request)
            .then((cachedResponse) => {
              if (cachedResponse) {
                return cachedResponse
              }
              // Return offline fallback for API requests
              return new Response(
                JSON.stringify({
                  error: 'Offline',
                  message: 'You are currently offline. Please check your connection.'
                }),
                {
                  status: 503,
                  statusText: 'Service Unavailable',
                  headers: { 'Content-Type': 'application/json' }
                }
              )
            })
        })
    )
    return
  }

  // Handle static assets with cache-first strategy
  if (STATIC_ASSETS.some(asset => request.url.includes(asset))) {
    event.respondWith(
      caches.match(request)
        .then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse
          }
          return fetch(request)
            .then((response) => {
              const responseToCache = response.clone()
              caches.open(STATIC_CACHE_NAME)
                .then((cache) => {
                  cache.put(request, responseToCache)
                })
              return response
            })
        })
    )
    return
  }

  // Handle navigation requests with network-first strategy
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // If successful, return the response and cache it
          if (response && response.status === 200) {
            const responseToCache = response.clone()
            caches.open(DYNAMIC_CACHE_NAME)
              .then((cache) => {
                cache.put(request, responseToCache)
              })
          }
          return response
        })
        .catch(() => {
          // If network fails, try to serve from cache
          return caches.match(request)
            .then((cachedResponse) => {
              if (cachedResponse) {
                return cachedResponse
              }
              // Return offline page for navigation requests
              return caches.match('/offline')
                .then((offlineResponse) => {
                  if (offlineResponse) {
                    return offlineResponse
                  }
                  // Return a basic offline page if no cached version exists
                  return new Response(
                    `
                    <!DOCTYPE html>
                    <html>
                    <head>
                      <title>Offline - Repair Directory</title>
                      <meta name="viewport" content="width=device-width, initial-scale=1">
                      <style>
                        body {
                          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                          display: flex;
                          align-items: center;
                          justify-content: center;
                          min-height: 100vh;
                          margin: 0;
                          background: #f8fafc;
                          color: #334155;
                        }
                        .offline-container {
                          text-align: center;
                          padding: 2rem;
                          max-width: 400px;
                        }
                        .offline-icon {
                          width: 64px;
                          height: 64px;
                          margin: 0 auto 1rem;
                          background: #e2e8f0;
                          border-radius: 50%;
                          display: flex;
                          align-items: center;
                          justify-content: center;
                          font-size: 24px;
                          color: #64748b;
                        }
                        h1 { margin: 0 0 0.5rem; color: #1e293b; }
                        p { margin: 0 0 1.5rem; line-height: 1.6; }
                        button {
                          background: #3b82f6;
                          color: white;
                          border: none;
                          padding: 0.75rem 1.5rem;
                          border-radius: 0.5rem;
                          font-size: 0.875rem;
                          cursor: pointer;
                        }
                        button:hover { background: #2563eb; }
                      </style>
                    </head>
                    <body>
                      <div class="offline-container">
                        <div class="offline-icon">📱</div>
                        <h1>You're Offline</h1>
                        <p>It looks like you're not connected to the internet. Please check your connection and try again.</p>
                        <button onclick="window.location.reload()">Try Again</button>
                      </div>
                    </body>
                    </html>
                    `,
                    {
                      headers: { 'Content-Type': 'text/html' }
                    }
                  )
                })
            })
        })
    )
    return
  }

  // Default fetch behavior for other requests
  event.respondWith(
    fetch(request)
      .catch(() => caches.match(request))
  )
})

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync triggered', event.tag)

  if (event.tag === 'background-sync-bookings') {
    event.waitUntil(
      // Handle background sync for booking requests
      handleBackgroundSync()
    )
  }
})

// Handle background sync
async function handleBackgroundSync() {
  try {
    // In a real app, this would sync pending actions with the server
    console.log('Service Worker: Handling background sync for bookings')

    // Get pending bookings from IndexedDB or local storage
    const pendingBookings = await getPendingBookings()

    for (const booking of pendingBookings) {
      try {
        // Attempt to sync with server
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(booking),
        })

        if (response.ok) {
          // Remove from pending if successful
          await removePendingBooking(booking.id)
          console.log('Service Worker: Booking synced successfully', booking.id)
        }
      } catch (error) {
        console.error('Service Worker: Failed to sync booking', booking.id, error)
      }
    }
  } catch (error) {
    console.error('Service Worker: Background sync failed', error)
  }
}

// Push notification handling
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push notification received', event)

  const options = {
    body: event.data ? event.data.text() : 'New notification from Repair Directory',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'View Details',
        icon: '/icons/icon-96x96.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/icons/icon-96x96.png'
      }
    ]
  }

  event.waitUntil(
    self.registration.showNotification('Repair Directory', options)
  )
})

// Notification click handling
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked', event)

  event.notification.close()

  if (event.action === 'explore') {
    // Open the app when notification is clicked
    event.waitUntil(
      clients.openWindow('/')
    )
  }
})

// Helper functions for background sync
async function getPendingBookings() {
  // In a real app, this would get data from IndexedDB
  return JSON.parse(localStorage.getItem('pendingBookings') || '[]')
}

async function removePendingBooking(id) {
  // In a real app, this would remove from IndexedDB
  const pendingBookings = JSON.parse(localStorage.getItem('pendingBookings') || '[]')
  const updated = pendingBookings.filter((booking) => booking.id !== id)
  localStorage.setItem('pendingBookings', JSON.stringify(updated))
}

// Message handling from main thread
self.addEventListener('message', (event) => {
  console.log('Service Worker: Message received', event.data)

  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }

  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME })
  }
})