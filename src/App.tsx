import { Routes, Route, Navigate } from 'react-router-dom';
import { HealthcarePlatform } from './components/HealthcarePlatform';
import { LoginPage } from './features/auth/pages/LoginPage';
import { RegisterPage } from './features/auth/pages/RegisterPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { DocumentDetailPage } from './pages/DocumentDetailPage';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Home / Verification Portal */}
      <Route path="/" element={<HealthcarePlatform />} />

      {/* Authentication Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected Clinical Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* Direct Shareable Document Verification URL */}
      <Route path="/documents/:id" element={<DocumentDetailPage />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
