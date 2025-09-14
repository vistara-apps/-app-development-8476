import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ExamProvider } from './contexts/ExamContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ExamBuilderPage from './pages/ExamBuilderPage'
import ExamTakingPage from './pages/ExamTakingPage'
import ProctoringReviewPage from './pages/ProctoringReviewPage'

function App() {
  return (
    <AuthProvider>
      <ExamProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="exam-builder" element={<ExamBuilderPage />} />
            <Route path="exam/:examId" element={<ExamTakingPage />} />
            <Route path="proctoring-review/:examId" element={<ProctoringReviewPage />} />
          </Route>
        </Routes>
      </ExamProvider>
    </AuthProvider>
  )
}

export default App