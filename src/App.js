import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingSpinner from './components/LoadingSpinner';
import Home from './pages/Dashboard/Home';
import Watchlist from './pages/Dashboard/Watchlist';
import Trading from './pages/Dashboard/Trading';
import Marketplace from './pages/Dashboard/Marketplace';
import More from './pages/Dashboard/More';

function App() {
  const { isLoading } = useSelector((state) => state.loading);

  return (
    <Router>
      {isLoading && <LoadingSpinner />}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="watchlist" element={<Watchlist />} />
          <Route path="trading" element={<Trading />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="more" element={<More />} />
        </Route>
        
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;