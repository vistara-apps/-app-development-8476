import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Shield, Users, BookOpen, Eye, Lock, FileText } from 'lucide-react'

const HomePage = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: Eye,
      title: 'AI-Powered Proctoring',
      description: 'Real-time monitoring and automated detection of suspicious activities during exams.'
    },
    {
      icon: Lock,
      title: 'Lockdown Browser',
      description: 'Secure browser that restricts access to other applications and websites during exams.'
    },
    {
      icon: FileText,
      title: 'Exam Builder',
      description: 'Intuitive interface for creating and managing exams with multiple question types.'
    },
    {
      icon: Users,
      title: 'Accessibility Features',
      description: 'Text-to-speech, adjustable fonts, and screen reader compatibility for inclusive testing.'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-16 px-4">
        <div className="flex justify-center mb-6">
          <Shield className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-6xl font-extrabold text-text-primary mb-6">
          Secure Online Exam Proctoring
        </h1>
        <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto leading-7">
          ProctorSuite provides AI-powered proctoring solutions with customizable lockdown browser 
          and integrated exam builder for maintaining academic integrity in online assessments.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {user ? (
            <Link to="/dashboard" className="btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn-outline">
                Start Free Trial
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16">
        <h2 className="text-4xl font-bold text-center text-text-primary mb-12">
          Complete Proctoring Solution
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-xl p-8 shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
            <div className="text-text-secondary">Uptime Guarantee</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
            <div className="text-text-secondary">Exams Proctored</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-text-secondary">Educational Institutions</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center py-16">
        <h2 className="text-3xl font-semibold text-text-primary mb-6">
          Ready to secure your online exams?
        </h2>
        <p className="text-lg text-text-secondary mb-8">
          Join thousands of educators who trust ProctorSuite for academic integrity.
        </p>
        {!user && (
          <Link to="/login" className="btn-primary">
            Start Your Free Trial
          </Link>
        )}
      </div>
    </div>
  )
}

export default HomePage