import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useExam } from '../contexts/ExamContext'
import { AlertTriangle, CheckCircle, Eye, Calendar, User, BarChart3 } from 'lucide-react'
import { format } from 'date-fns'

const ProctoringReviewPage = () => {
  const { examId } = useParams()
  const { user } = useAuth()
  const { exams, submissions, proctoringIncidents } = useExam()
  const [selectedStudent, setSelectedStudent] = useState(null)

  const exam = exams.find(e => e.examId === examId)
  const examSubmissions = submissions.filter(s => s.examId === examId)

  if (!user || user.role !== 'educator') {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-text-secondary">Access denied. Educators only.</p>
      </div>
    )
  }

  if (!exam) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-text-secondary">Exam not found.</p>
      </div>
    )
  }

  // Generate mock incidents for demo
  const mockIncidents = examSubmissions.flatMap(submission => [
    {
      incidentId: '1',
      submissionId: submission.submissionId,
      timestamp: new Date(submission.startTime.getTime() + 300000), // 5 minutes after start
      type: 'tab_switch',
      severity: 'high',
      details: 'Student switched to another browser tab'
    },
    {
      incidentId: '2',
      submissionId: submission.submissionId,
      timestamp: new Date(submission.startTime.getTime() + 1800000), // 30 minutes after start
      type: 'eye_offscreen',
      severity: 'medium',
      details: 'Student looked away from screen for extended period'
    }
  ])

  const getIncidentIcon = (type) => {
    switch (type) {
      case 'tab_switch':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'eye_offscreen':
        return <Eye className="h-4 w-4 text-yellow-500" />
      case 'unauthorized_app':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const avgScore = examSubmissions.length > 0
    ? Math.round(examSubmissions.reduce((sum, sub) => sum + sub.score, 0) / examSubmissions.length)
    : 0

  const passRate = examSubmissions.length > 0
    ? Math.round((examSubmissions.filter(sub => sub.score >= exam.passingScore).length / examSubmissions.length) * 100)
    : 0

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">Proctoring Review</h1>
        <p className="text-lg text-text-secondary">{exam.title}</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Total Submissions</p>
              <p className="text-2xl font-bold text-text-primary">{examSubmissions.length}</p>
            </div>
            <User className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Average Score</p>
              <p className="text-2xl font-bold text-text-primary">{avgScore}%</p>
            </div>
            <BarChart3 className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Pass Rate</p>
              <p className="text-2xl font-bold text-text-primary">{passRate}%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Incidents</p>
              <p className="text-2xl font-bold text-text-primary">{mockIncidents.length}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Student Submissions */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Student Submissions</h2>
            <div className="space-y-4">
              {examSubmissions.map(submission => {
                const studentIncidents = mockIncidents.filter(i => i.submissionId === submission.submissionId)
                const hasIncidents = studentIncidents.length > 0
                
                return (
                  <div
                    key={submission.submissionId}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedStudent === submission.submissionId
                        ? 'border-primary bg-blue-50'
                        : 'border-border hover:bg-surface'
                    }`}
                    onClick={() => setSelectedStudent(submission.submissionId)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-text-primary">
                          Student {submission.submissionId.slice(0, 8)}
                        </h3>
                        <p className="text-sm text-text-secondary">
                          Submitted: {format(submission.endTime, 'MMM dd, yyyy - HH:mm')}
                        </p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-sm">
                            Score: <span className="font-medium">{submission.score}%</span>
                          </span>
                          <span className={`text-sm ${submission.score >= exam.passingScore ? 'text-green-600' : 'text-red-600'}`}>
                            {submission.score >= exam.passingScore ? 'Passed' : 'Failed'}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        {hasIncidents ? (
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                            <span className="text-sm text-red-600">
                              {studentIncidents.length} incident(s)
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span className="text-sm text-green-600">Clean</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
              {examSubmissions.length === 0 && (
                <p className="text-text-secondary text-center py-8">
                  No submissions yet.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Incident Details */}
        <div>
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Incident Details</h2>
            {selectedStudent ? (
              <div>
                <div className="mb-4">
                  <h3 className="font-medium text-text-primary mb-2">
                    Student {selectedStudent.slice(0, 8)}
                  </h3>
                </div>
                <div className="space-y-3">
                  {mockIncidents
                    .filter(incident => incident.submissionId === selectedStudent)
                    .map(incident => (
                      <div key={incident.incidentId} className="border border-border rounded-lg p-3">
                        <div className="flex items-start space-x-3">
                          {getIncidentIcon(incident.type)}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-text-primary">
                                {incident.type.replace('_', ' ').toUpperCase()}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded-full ${getSeverityColor(incident.severity)}`}>
                                {incident.severity}
                              </span>
                            </div>
                            <p className="text-sm text-text-secondary mb-2">
                              {incident.details}
                            </p>
                            <div className="flex items-center text-xs text-text-secondary">
                              <Calendar className="h-3 w-3 mr-1" />
                              {format(incident.timestamp, 'HH:mm:ss')}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  {mockIncidents.filter(i => i.submissionId === selectedStudent).length === 0 && (
                    <div className="text-center py-8">
                      <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                      <p className="text-text-secondary">No incidents reported</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Eye className="h-12 w-12 text-text-secondary mx-auto mb-2" />
                <p className="text-text-secondary">Select a student to view incident details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProctoringReviewPage