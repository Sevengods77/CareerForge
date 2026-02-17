import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';
import { Toaster } from 'react-hot-toast';

// Public Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NotFoundPage from './pages/NotFoundPage';

// Protected Pages
import DashboardPage from './pages/DashboardPage';
import JobTrackerPage from './pages/JobTrackerPage';
import PlacementPage from './pages/PlacementPage';
import ResumePage from './pages/ResumePage';
import ResumeEditorPage from './pages/ResumeEditorPage';
import ProfilePage from './pages/ProfilePage';

// Sub Pages - Placement
import PlacementDashboard from './components/placement/PlacementDashboard';
import JDAnalyzer from './pages/placement/JDAnalyzer';
import History from './pages/placement/History';
import Results from './pages/placement/Results';
import Practice from './pages/placement/Practice';
import Resources from './pages/placement/Resources';

// Sub Pages - Job Tracker
import JobTrackerDashboard from './components/job-tracker/JobTrackerDashboard';
import Digest from './pages/job-tracker/Digest';
import Settings from './pages/job-tracker/Settings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardPage />} />

            {/* Job Tracker Sub-module */}
            <Route path="jobs" element={<JobTrackerPage />}>
              <Route index element={<JobTrackerDashboard />} />
              <Route path="digest" element={<Digest />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Placement Prep Sub-module */}
            <Route path="placement" element={<PlacementPage />}>
              <Route index element={<PlacementDashboard />} />
              <Route path="analyzer" element={<JDAnalyzer />} />
              <Route path="history" element={<History />} />
              <Route path="results" element={<Results />} />
              <Route path="practice" element={<Practice />} />
              <Route path="resources" element={<Resources />} />
            </Route>

            <Route path="resume" element={<ResumePage />} />
            <Route path="resume/:id" element={<ResumeEditorPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
