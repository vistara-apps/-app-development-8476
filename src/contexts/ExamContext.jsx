import React, { createContext, useContext, useState } from 'react'

const ExamContext = createContext()

export const useExam = () => {
  const context = useContext(ExamContext)
  if (!context) {
    throw new Error('useExam must be used within an ExamProvider')
  }
  return context
}

export const ExamProvider = ({ children }) => {
  const [exams, setExams] = useState([
    {
      examId: 'exam-1',
      title: 'Computer Science Midterm',
      description: 'Midterm examination covering algorithms and data structures',
      startTime: new Date('2024-01-15T09:00:00'),
      endTime: new Date('2024-01-15T11:00:00'),
      duration: 120,
      proctoringSettings: {
        tabSwitchDetection: true,
        facialRecognition: true,
        screenRecording: true
      },
      passingScore: 70,
      questions: [
        {
          questionId: 'q1',
          text: 'What is the time complexity of binary search?',
          type: 'MCQ',
          options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
          correctAnswer: 'O(log n)',
          points: 10
        },
        {
          questionId: 'q2',
          text: 'Binary search requires the array to be sorted.',
          type: 'TRUE_FALSE',
          correctAnswer: 'true',
          points: 5
        }
      ]
    }
  ])

  const [submissions, setSubmissions] = useState([])
  const [proctoringIncidents, setProctoringIncidents] = useState([])

  const createExam = (examData) => {
    const newExam = {
      ...examData,
      examId: Math.random().toString(36),
      questions: examData.questions || []
    }
    setExams(prev => [...prev, newExam])
    return newExam
  }

  const submitExam = (examId, answers, studentId) => {
    const exam = exams.find(e => e.examId === examId)
    if (!exam) return null

    let score = 0
    exam.questions.forEach(question => {
      const answer = answers[question.questionId]
      if (answer === question.correctAnswer) {
        score += question.points
      }
    })

    const submission = {
      submissionId: Math.random().toString(36),
      examId,
      studentId,
      startTime: new Date(Date.now() - exam.duration * 60000),
      endTime: new Date(),
      score,
      answers
    }

    setSubmissions(prev => [...prev, submission])
    return submission
  }

  const addProctoringIncident = (submissionId, incident) => {
    const newIncident = {
      incidentId: Math.random().toString(36),
      submissionId,
      timestamp: new Date(),
      ...incident
    }
    setProctoringIncidents(prev => [...prev, newIncident])
  }

  const value = {
    exams,
    submissions,
    proctoringIncidents,
    createExam,
    submitExam,
    addProctoringIncident
  }

  return (
    <ExamContext.Provider value={value}>
      {children}
    </ExamContext.Provider>
  )
}