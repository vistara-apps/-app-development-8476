import React, { useState, useEffect } from 'react'
import { AlertTriangle, Shield, Monitor } from 'lucide-react'

const LockdownBrowser = ({ children, isActive, onIncident }) => {
  const [warnings, setWarnings] = useState([])
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    if (!isActive) return

    // Simulate lockdown browser restrictions
    const handleKeyDown = (e) => {
      // Block common key combinations
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault()
        addWarning('Alt+Tab blocked - Application switching disabled')
        onIncident?.({
          type: 'unauthorized_app',
          severity: 'medium',
          details: 'Attempted to switch applications using Alt+Tab'
        })
      }
      
      if (e.ctrlKey && (e.key === 't' || e.key === 'n')) {
        e.preventDefault()
        addWarning('Browser tab creation blocked')
        onIncident?.({
          type: 'tab_switch',
          severity: 'high',
          details: 'Attempted to open new browser tab'
        })
      }

      if (e.key === 'F11' || (e.key === 'Escape' && isFullscreen)) {
        e.preventDefault()
        addWarning('Fullscreen mode required for exam')
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        addWarning('Window focus lost - Please return to exam')
        onIncident?.({
          type: 'tab_switch',
          severity: 'high',
          details: 'Browser window lost focus'
        })
      }
    }

    const handleBeforeUnload = (e) => {
      e.preventDefault()
      e.returnValue = 'Leaving this page will end your exam. Are you sure?'
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('beforeunload', handleBeforeUnload)

    // Request fullscreen
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => addWarning('Unable to enter fullscreen mode'))
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('beforeunload', handleBeforeUnload)
      
      if (document.exitFullscreen && isFullscreen) {
        document.exitFullscreen()
      }
    }
  }, [isActive, isFullscreen, onIncident])

  const addWarning = (message) => {
    setWarnings(prev => [...prev, { id: Date.now(), message, time: new Date() }])
    setTimeout(() => {
      setWarnings(prev => prev.filter(w => w.id !== Date.now()))
    }, 5000)
  }

  if (!isActive) {
    return children
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white relative">
      {/* Lockdown Header */}
      <div className="bg-red-600 text-white p-2 flex items-center justify-center space-x-2 text-sm">
        <Shield className="h-4 w-4" />
        <span>SECURE LOCKDOWN MODE ACTIVE - Do not attempt to leave this window</span>
      </div>

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50 space-y-2">
          {warnings.map(warning => (
            <div key={warning.id} className="bg-yellow-500 text-black px-4 py-2 rounded-lg flex items-center space-x-2 animate-pulse">
              <AlertTriangle className="h-4 w-4" />
              <span>{warning.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {children}
      </div>

      {/* Lockdown Status */}
      <div className="fixed bottom-4 right-4 bg-gray-800 p-3 rounded-lg border border-gray-600">
        <div className="flex items-center space-x-2 text-sm">
          <Monitor className="h-4 w-4 text-green-400" />
          <span>Secure Browser Active</span>
        </div>
      </div>
    </div>
  )
}

export default LockdownBrowser