import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Interns from "./pages/Interns";
import InternsArchive from "./pages/InternsArchive";
import Mentors from "./pages/Mentors";
import Branches from "./pages/Branches";
import InternsRating from "./pages/InternsRating";
import Rules from "./pages/Rules";
import MentorDebt from "./pages/MentorDebt";
import ViolationsPage from "./pages/ViolationsPage";
import ComplaintsPage from "./pages/ComplaintsPage";
import InactiveInterns from "./pages/InactiveInterns";
import AttendancePage from "./pages/AttendancePage";
import GradeConfig from "./pages/GradeConfig";
import Settings from "./pages/Settings";
import LessonCriteria from "./pages/LessonCriteria";
import MentorQuality from "./pages/MentorQuality";
import StuckFeedbacks from "./pages/StuckFeedbacks";
import Applications from "./pages/Applications";
import InternRequests from "./pages/InternRequests";
import Interviews from "./pages/Interviews";
import LiveInterview from "./pages/LiveInterview";
import InterviewBank from "./pages/InterviewBank";
import QuestionBankView from "./pages/QuestionBankView";
import InterviewSets from "./pages/InterviewSets";
import MarsIdReturn from "./pages/MarsIdReturn";
import ReceptionBadges from "./pages/ReceptionBadges";
import BadgeReport from "./pages/BadgeReport";
import AuditLog from "./pages/AuditLog";

const Layout = ({ children }) => {
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        <Header />
        <main className="flex-1 bg-base-200 min-h-screen">{children}</main>
      </div>
      <Sidebar />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div data-theme="corporate" className="min-h-screen">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/auth/marsid/return" element={<MarsIdReturn />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Dashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interns/rating"
              element={
                <ProtectedRoute>
                  <Layout>
                    <InternsRating />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interns"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Interns />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interns/archive"
              element={
                <ProtectedRoute>
                  <Layout>
                    <InternsArchive />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/mentors"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Mentors />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/branches"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Branches />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/rules"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Rules />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/mentor-debt"
              element={
                <ProtectedRoute>
                  <Layout>
                    <MentorDebt />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/violations"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ViolationsPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/complaints"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ComplaintsPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interns/inactive"
              element={
                <ProtectedRoute>
                  <Layout>
                    <InactiveInterns />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/attendance"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AttendancePage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/grade-config"
              element={
                <ProtectedRoute>
                  <Layout>
                    <GradeConfig />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Settings />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/lesson-criteria"
              element={
                <ProtectedRoute>
                  <Layout>
                    <LessonCriteria />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/mentor-quality"
              element={
                <ProtectedRoute>
                  <Layout>
                    <MentorQuality />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/stuck-feedbacks"
              element={
                <ProtectedRoute>
                  <Layout>
                    <StuckFeedbacks />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/intern-requests"
              element={
                <ProtectedRoute>
                  <Layout>
                    <InternRequests />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/applications"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Applications />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interviews"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Interviews />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interviews/:id/live"
              element={
                <ProtectedRoute>
                  <LiveInterview />
                </ProtectedRoute>
              }
            />
            <Route
              path="/interview-bank"
              element={
                <ProtectedRoute>
                  <Layout>
                    <InterviewBank />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/question-bank"
              element={
                <ProtectedRoute>
                  <Layout>
                    <QuestionBankView />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/interview-sets"
              element={
                <ProtectedRoute>
                  <Layout>
                    <InterviewSets />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/badges/reception"
              element={
                <ProtectedRoute allowReception>
                  <Layout>
                    <ReceptionBadges />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/badges/report"
              element={
                <ProtectedRoute>
                  <Layout>
                    <BadgeReport />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/audit-log"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AuditLog />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
