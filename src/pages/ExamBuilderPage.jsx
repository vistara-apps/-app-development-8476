import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useExam } from '../contexts/ExamContext'
import { Plus, Trash2, Save, Settings } from 'lucide-react'

const ExamBuilderPage = () => {
  const { user } = useAuth()
  const { createExam } = useExam()
  const navigate = useNavigate()

  const [examData, setExamData] = useState({
    title: '',
    description: '',
    duration: 60,
    passingScore: 70,
    proctoringSettings: {
      tabSwitchDetection: true,
      facialRecognition: true,
      screenRecording: true
    }
  })

  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState({
    text: '',
    type: 'MCQ',
    options: ['', '', '', ''],
    correctAnswer: '',
    points: 10
  })

  if (!user || user.role !== 'educator') {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-text-secondary">Access denied. Educators only.</p>
      </div>
    )
  }

  const handleExamDataChange = (field, value) => {
    setExamData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleProctoringSettingChange = (setting, value) => {
    setExamData(prev => ({
      ...prev,
      proctoringSettings: {
        ...prev.proctoringSettings,
        [setting]: value
      }
    }))
  }

  const handleQuestionChange = (field, value) => {
    setCurrentQuestion(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleOptionChange = (index, value) => {
    setCurrentQuestion(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }))
  }

  const addQuestion = () => {
    if (!currentQuestion.text.trim()) return

    const question = {
      ...currentQuestion,
      questionId: Math.random().toString(36)
    }

    setQuestions(prev => [...prev, question])
    setCurrentQuestion({
      text: '',
      type: 'MCQ',
      options: ['', '', '', ''],
      correctAnswer: '',
      points: 10
    })
  }

  const removeQuestion = (questionId) => {
    setQuestions(prev => prev.filter(q => q.questionId !== questionId))
  }

  const saveExam = () => {
    if (!examData.title.trim() || questions.length === 0) {
      alert('Please provide exam title and at least one question')
      return
    }

    const exam = {
      ...examData,
      questions,
      startTime: new Date(),
      endTime: new Date(Date.now() + examData.duration * 60000),
      organizationId: user.organizationId
    }

    createExam(exam)
    navigate('/dashboard')
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">Create New Exam</h1>
        <p className="text-lg text-text-secondary">Build your exam with custom questions and proctoring settings</p>
      </div>

      <div className="space-y-8">
        {/* Basic Information */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Exam Title
              </label>
              <input
                type="text"
                value={examData.title}
                onChange={(e) => handleExamDataChange('title', e.target.value)}
                className="input-field"
                placeholder="Enter exam title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Duration (minutes)
              </label>
              <input
                type="number"
                value={examData.duration}
                onChange={(e) => handleExamDataChange('duration', parseInt(e.target.value))}
                className="input-field"
                min="1"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              value={examData.description}
              onChange={(e) => handleExamDataChange('description', e.target.value)}
              className="input-field h-24 resize-none"
              placeholder="Enter exam description"
            />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Passing Score (%)
            </label>
            <input
              type="number"
              value={examData.passingScore}
              onChange={(e) => handleExamDataChange('passingScore', parseInt(e.target.value))}
              className="input-field w-32"
              min="0"
              max="100"
            />
          </div>
        </div>

        {/* Proctoring Settings */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
            <Settings className="h-5 w-5 mr-2" />
            Proctoring Settings
          </h2>
          <div className="space-y-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={examData.proctoringSettings.tabSwitchDetection}
                onChange={(e) => handleProctoringSettingChange('tabSwitchDetection', e.target.checked)}
                className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary"
              />
              <span className="text-text-primary">Tab Switch Detection</span>
            </label>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={examData.proctoringSettings.facialRecognition}
                onChange={(e) => handleProctoringSettingChange('facialRecognition', e.target.checked)}
                className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary"
              />
              <span className="text-text-primary">Facial Recognition</span>
            </label>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={examData.proctoringSettings.screenRecording}
                onChange={(e) => handleProctoringSettingChange('screenRecording', e.target.checked)}
                className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary"
              />
              <span className="text-text-primary">Screen Recording</span>
            </label>
          </div>
        </div>

        {/* Question Builder */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Add Question</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Question Text
                </label>
                <textarea
                  value={currentQuestion.text}
                  onChange={(e) => handleQuestionChange('text', e.target.value)}
                  className="input-field h-24 resize-none"
                  placeholder="Enter your question"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Question Type
                </label>
                <select
                  value={currentQuestion.type}
                  onChange={(e) => handleQuestionChange('type', e.target.value)}
                  className="input-field"
                >
                  <option value="MCQ">Multiple Choice</option>
                  <option value="TRUE_FALSE">True/False</option>
                  <option value="ESSAY">Essay</option>
                </select>
              </div>
            </div>

            {currentQuestion.type === 'MCQ' && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Answer Options
                </label>
                <div className="space-y-2">
                  {currentQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={currentQuestion.correctAnswer === option}
                        onChange={() => handleQuestionChange('correctAnswer', option)}
                        className="w-4 h-4 text-primary"
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        className="input-field flex-1"
                        placeholder={`Option ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentQuestion.type === 'TRUE_FALSE' && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Correct Answer
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="trueFalseAnswer"
                      checked={currentQuestion.correctAnswer === 'true'}
                      onChange={() => handleQuestionChange('correctAnswer', 'true')}
                      className="w-4 h-4 text-primary"
                    />
                    <span>True</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="trueFalseAnswer"
                      checked={currentQuestion.correctAnswer === 'false'}
                      onChange={() => handleQuestionChange('correctAnswer', 'false')}
                      className="w-4 h-4 text-primary"
                    />
                    <span>False</span>
                  </label>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Points
                </label>
                <input
                  type="number"
                  value={currentQuestion.points}
                  onChange={(e) => handleQuestionChange('points', parseInt(e.target.value))}
                  className="input-field w-24"
                  min="1"
                />
              </div>
              <button
                onClick={addQuestion}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Question</span>
              </button>
            </div>
          </div>
        </div>

        {/* Questions List */}
        {questions.length > 0 && (
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">
              Questions ({questions.length})
            </h2>
            <div className="space-y-4">
              {questions.map((question, index) => (
                <div key={question.questionId} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="bg-primary text-white px-2 py-1 rounded text-sm">
                          Q{index + 1}
                        </span>
                        <span className="bg-surface px-2 py-1 rounded text-sm text-text-secondary">
                          {question.type}
                        </span>
                        <span className="bg-accent text-white px-2 py-1 rounded text-sm">
                          {question.points} pts
                        </span>
                      </div>
                      <p className="text-text-primary mb-2">{question.text}</p>
                      {question.type === 'MCQ' && (
                        <div className="text-sm text-text-secondary">
                          <p>Correct Answer: {question.correctAnswer}</p>
                        </div>
                      )}
                      {question.type === 'TRUE_FALSE' && (
                        <div className="text-sm text-text-secondary">
                          <p>Correct Answer: {question.correctAnswer}</p>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => removeQuestion(question.questionId)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Exam */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-outline"
          >
            Cancel
          </button>
          <button
            onClick={saveExam}
            className="btn-primary flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>Save Exam</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExamBuilderPage