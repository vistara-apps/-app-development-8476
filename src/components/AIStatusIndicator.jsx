import React from 'react'
import { Eye, AlertTriangle, CheckCircle } from 'lucide-react'

const AIStatusIndicator = ({ status, incidents = 0 }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'analyzing':
        return {
          icon: Eye,
          color: 'text-blue-500',
          bgColor: 'bg-blue-50',
          text: 'AI Monitoring Active',
          description: 'Analyzing behavior patterns...'
        }
      case 'suspicious':
        return {
          icon: AlertTriangle,
          color: 'text-red-500',
          bgColor: 'bg-red-50',
          text: 'Suspicious Activity Detected',
          description: `${incidents} incident(s) logged`
        }
      case 'clear':
        return {
          icon: CheckCircle,
          color: 'text-green-500',
          bgColor: 'bg-green-50',
          text: 'All Clear',
          description: 'No suspicious activity detected'
        }
      default:
        return {
          icon: Eye,
          color: 'text-gray-500',
          bgColor: 'bg-gray-50',
          text: 'Monitoring Inactive',
          description: 'AI proctoring not active'
        }
    }
  }

  const { icon: Icon, color, bgColor, text, description } = getStatusConfig()

  return (
    <div className={`flex items-center space-x-3 p-4 rounded-lg ${bgColor} border`}>
      <Icon className={`h-6 w-6 ${color} ${status === 'analyzing' ? 'animate-pulse-slow' : ''}`} />
      <div>
        <div className={`font-medium ${color}`}>{text}</div>
        <div className="text-sm text-text-secondary">{description}</div>
      </div>
    </div>
  )
}

export default AIStatusIndicator