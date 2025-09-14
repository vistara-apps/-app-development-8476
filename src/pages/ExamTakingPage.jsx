import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useExam } from '../contexts/ExamContext'
import LockdownBrowser from '../components/LockdownBrowser'
import AIStatusIndicator from '../components/AIStatusIndicator'
import { Clock, Camera, Monitor, AlertTriangle } from 'lucide-react'

const ExamTakingPage = () => {
  const { examId } = useParams()
  const { user } = useAuth()
  const { exams, submitExam, addProctoringIncident } = useExam()
  const navigate = useNavigate()

  const [exam, setExam] = useState(null)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [proctoringActive, setProctoringActive] = useState(false)
  const [aiStatus, setAiStatus] = useState('analyzing')
  const [incidents, setIncidents] = useState(0)
  const [examStarted, setExamStarted] = useState(false)
  const [webcamPermission, setWebcamPermission] = useState(false)

  useEffect(() => {
    const foundExam = exams.find(e => e.examId === examId)
    if (foundExam) {
      setExam(foundExam)
      setTimeRemaining(foundExam.duration * 60) // Convert to seconds
    }
  }, [examId, exams])

  useEffect(() => {
    if (examStarted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [examStarted, timeRemaining])

  // Simulate AI monitoring
  useEffect(() => {
    if (proctoringActive) {
      const interval = setInterval(() => {
        // Randomly simulate incidents for demo
        if (Math.random() < 0.1) { // 10% chance
          const incidentTypes = ['tab_switch', 'eye_offscreen', 'unauthorized_app']
          const incidentType = incidentTypes[Math.floor(Math.random() * incidentTypes.length)]
          
          setIncidents(prev => prev + 1)
          setAiStatus('suspicious')
          
          setTimeout(() => setAiStatus('analyzing'), 3000)
        }
      }, 5000)

      return () => clearInterval(interval)
    }
  }, [proctoringActive])

  const requestWebcamPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      setWebcamPermission(true)
      return true
    } catch (error) {
      alert('Webcam access is required for this exam. Please allow camera permission and try again.')
      return false
    }
  }

  const startExam = async () => {
    const hasWebcam = await requestWebcamPermission()
    if (hasWebcam) {
      setExamStarted(true)
      setProctoringActive(true)
    }
  }

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleProctoringIncident = (incident) => {
    setIncidents(prev => prev + 1)
    addProctoringIncident('demo-submission', incident)
  }

  const handleSubmit = () => {
    if (!user) return

    const submission = submitExam(examId, answers, user.userId)
    setProctoringActive(false)
    
    alert(`Exam submitted successfully! Your score: ${submission.score}%`)
    navigate('/dashboard')
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  if (!exam) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-text-secondary">Exam not found.</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-text-secondary">Please log in to take this exam.</p>
      </div>
    )
  }

  if (!examStarted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <h1 className="text-3xl font-bold text-text-primary mb-4">{exam.title}</h1>
          <p className="text-lg text-text-secondary mb-6">{exam.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-surface p-4 rounded-lg">
              <Clock className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="text-sm text-text-secondary">Duration</div>
              <div className="font-semibold">{exam.duration} minutes</div>
            </div>
            <div className="bg-surface p-4 rounded-lg">
              <Camera className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="text-sm text-text-secondary">Webcam</div>
              <div className="font-semibold">Required</div>
            </div>
            <div className="bg-surface p-4 rounded-lg">
              <Monitor className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="text-sm text-text-secondary">Questions</div>
              <div className="font-semibold">{exam.questions.length}</div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div className="text-left">
                <h3 className="font-medium text-yellow-800 mb-2">Important Instructions</h3>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• This exam is proctored with AI monitoring</li>
                  <li>• Do not switch tabs or leave the exam window</li>
                  <li>• Keep your face visible to the camera at all times</li>
                  <li>• Any suspicious activity will be logged</li>
                  <li>• Once started, the timer cannot be paused</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            onClick={startExam}
            className="btn-primary text-lg px-8 py-4"
          >
            Start Exam
          </button>
        </div>
      </div>
    )
  }

  return (
    <LockdownBrowser isActive={proctoringActive} onIncident={handleProctoringIncident}>
      <div className="max-w-4xl mx-auto p-6 bg-white min-h-screen text-black">
        {/* Exam Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-2xl font-bold">{exam.title}</h1>
            <p className="text-gray-600">{exam.description}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-red-600">
              Time Remaining: {formatTime(timeRemaining)}
            </div>
            <div className="text-sm text-gray-600">
              Question {Object.keys(answers).length} of {exam.questions.length} answered
            </div>
          </div>
        </div>

        {/* AI Status */}
        <div className="mb-6">
          <AIStatusIndicator status={aiStatus} incidents={incidents} />
        </div>

        {/* Questions */}
        <div className="space-y-8">
          {exam.questions.map((question, index) => (
            <div key={question.questionId} className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-medium">
                  Question {index + 1}
                </h3>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  {question.points} points
                </span>
              </div>
              
              <p className="text-gray-800 mb-4">{question.text}</p>

              {question.type === 'MCQ' && (
                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name={question.questionId}
                        value={option}
                        checked={answers[question.questionId] === option}
                        onChange={(e) => handleAnswerChange(question.questionId, e.target.value)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-gray-800">{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {question.type === 'TRUE_FALSE' && (
                <div className="space-y-2">
                  <label className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name={question.questionId}
                      value="true"
                      checked={answers[question.questionId] === 'true'}
                      onChange={(e) => handleAnswerChange(question.questionId, e.target.value)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-gray-800">True</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name={question.questionId}
                      value="false"
                      checked={answers[question.questionId] === 'false'}
                      onChange={(e) => handleAnswerChange(question.questionId, e.target.value)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-gray-800">False</span>
                  </label>
                </div>
              )}

              {question.type === 'ESSAY' && (
                <textarea
                  value={answers[question.questionId] || ''}
                  onChange={(e) => handleAnswerChange(question.questionId, e.target.value)}
                  className="w-full h-32 p-3 border border-gray-300 rounded-md resize-none"
                  placeholder="Type your answer here..."
                />
              )}
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="mt-8 text-center">
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Submit Exam
          </button>
        </div>
      </div>
    </LockdownBrowser>
  )
}

export default ExamTakingPage