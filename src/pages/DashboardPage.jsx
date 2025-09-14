import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useExam } from '../contexts/ExamContext'
import { Plus, Calendar, Users, FileText, AlertTriangle, CheckCircle } from 'lucide-react'
import { format } from 'date-fns'

const DashboardPage = () => {
  const { user } = useAuth()
  const { exams, submissions } = useExam()

  if (!user) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-text-secondary">Please log in to access your dashboard.</p>
      </div>
    )
  }

  const isEducator = user.role === 'educator'

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">
          Welcome back, {user.email}
        </h1>
        <p className="text-lg text-text-secondary">
          {isEducator ? 'Manage your exams and review student performance' : 'View your upcoming exams and results'}
        </p>
      </div>

      {isEducator ? (
        <EducatorDashboard exams={exams} submissions={submissions} />
      ) : (
        <StudentDashboard exams={exams} submissions={submissions} user={user} />
      )}
    </div>
  )
}

const EducatorDashboard = ({ exams, submissions }) => {
  const totalExams = exams.length
  const totalSubmissions = submissions.length
  const avgScore = submissions.length > 0 
    ? Math.round(submissions.reduce((sum, sub) => sum + sub.score, 0) / submissions.length)
    : 0

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Total Exams</p>
              <p className="text-2xl font-bold text-text-primary">{totalExams}</p>
            </div>
            <FileText className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Submissions</p>
              <p className="text-2xl font-bold text-text-primary">{totalSubmissions}</p>
            </div>
            <Users className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Avg Score</p>
              <p className="text-2xl font-bold text-text-primary">{avgScore}%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Incidents</p>
              <p className="text-2xl font-bold text-text-primary">0</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/exam-builder" className="btn-primary flex items-center justify-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create New Exam</span>
          </Link>
          <button className="btn-secondary">Import Questions</button>
          <button className="btn-outline">View Analytics</button>
        </div>
      </div>

      {/* Recent Exams */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Your Exams</h2>
        <div className="space-y-4">
          {exams.map(exam => (
            <div key={exam.examId} className="border border-border rounded-lg p-4 hover:bg-surface transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-text-primary">{exam.title}</h3>
                  <p className="text-sm text-text-secondary mt-1">{exam.description}</p>
                  <p className="text-sm text-text-secondary mt-2">
                    {format(exam.startTime, 'MMM dd, yyyy - HH:mm')} - {format(exam.endTime, 'HH:mm')}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Link 
                    to={`/proctoring-review/${exam.examId}`}
                    className="btn-outline text-sm px-4 py-2"
                  >
                    Review Results
                  </Link>
                  <Link 
                    to={`/exam/${exam.examId}`}
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Preview Exam
                  </Link>
                </div>
              </div>
            </div>
          ))}
          {exams.length === 0 && (
            <p className="text-text-secondary text-center py-8">
              No exams created yet. <Link to="/exam-builder" className="text-primary hover:underline">Create your first exam</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

const StudentDashboard = ({ exams, submissions, user }) => {
  const userSubmissions = submissions.filter(sub => sub.studentId === user.userId)
  const avgScore = userSubmissions.length > 0 
    ? Math.round(userSubmissions.reduce((sum, sub) => sum + sub.score, 0) / userSubmissions.length)
    : 0

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Exams Taken</p>
              <p className="text-2xl font-bold text-text-primary">{userSubmissions.length}</p>
            </div>
            <FileText className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Average Score</p>
              <p className="text-2xl font-bold text-text-primary">{avgScore}%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Available Exams</p>
              <p className="text-2xl font-bold text-text-primary">{exams.length}</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Available Exams */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Available Exams</h2>
        <div className="space-y-4">
          {exams.map(exam => {
            const hasSubmitted = userSubmissions.some(sub => sub.examId === exam.examId)
            return (
              <div key={exam.examId} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-text-primary">{exam.title}</h3>
                    <p className="text-sm text-text-secondary mt-1">{exam.description}</p>
                    <p className="text-sm text-text-secondary mt-2">
                      Duration: {exam.duration} minutes | Passing Score: {exam.passingScore}%
                    </p>
                  </div>
                  <div>
                    {hasSubmitted ? (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        Completed
                      </span>
                    ) : (
                      <Link 
                        to={`/exam/${exam.examId}`}
                        className="btn-primary text-sm px-4 py-2"
                      >
                        Take Exam
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
          {exams.length === 0 && (
            <p className="text-text-secondary text-center py-8">
              No exams available at this time.
            </p>
          )}
        </div>
      </div>

      {/* Recent Results */}
      {userSubmissions.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Results</h2>
          <div className="space-y-4">
            {userSubmissions.map(submission => {
              const exam = exams.find(e => e.examId === submission.examId)
              return (
                <div key={submission.submissionId} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-text-primary">{exam?.title}</h3>
                      <p className="text-sm text-text-secondary mt-1">
                        Submitted: {format(submission.endTime, 'MMM dd, yyyy - HH:mm')}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-text-primary">{submission.score}%</div>
                      <div className={`text-sm ${submission.score >= (exam?.passingScore || 70) ? 'text-green-600' : 'text-red-600'}`}>
                        {submission.score >= (exam?.passingScore || 70) ? 'Passed' : 'Failed'}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardPage