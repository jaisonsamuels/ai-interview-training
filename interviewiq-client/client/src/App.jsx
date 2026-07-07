import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicLayout from "./components/layout/PublicLayout";
import DashboardLayout from "./components/layout/DashboardLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CategorySelection from "./pages/CategorySelection";
import DifficultySelection from "./pages/DifficultySelection";
import InterviewRoom from "./pages/InterviewRoom";
import Result from "./pages/Result";
import History from "./pages/History";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Small helper to wrap a protected page in both the auth guard and the
// dashboard chrome (sidebar + navbar) in one place.
const withDashboard = (Page) => (
  <ProtectedRoute>
    <DashboardLayout>
      <Page />
    </DashboardLayout>
  </ProtectedRoute>
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
            <Route path="/signup" element={<PublicLayout><Signup /></PublicLayout>} />

            {/* Protected / app routes */}
            <Route path="/dashboard" element={withDashboard(Dashboard)} />
            <Route path="/categories" element={withDashboard(CategorySelection)} />
            <Route path="/difficulty" element={withDashboard(DifficultySelection)} />
            <Route path="/interview/:interviewId" element={withDashboard(InterviewRoom)} />
            <Route path="/result/:interviewId" element={withDashboard(Result)} />
            <Route path="/history" element={withDashboard(History)} />
            <Route path="/profile" element={withDashboard(Profile)} />

            {/* 404 */}
            <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
