import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Experts from './pages/Experts'
import DiseaseUpload from './pages/DiseaseUpload'
import ExpertProfile from './pages/ExpertProfile'
import BookingPage from './pages/BookingPage'
import FarmerDashboard from './pages/FarmerDashboard'
import ExpertDashboard from './pages/ExpertDashboard'
import Community from './pages/Community'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import CropProfitPrediction from './pages/CropProfitPrediction'
import OrchardAnalytics from './pages/OrchardAnalytics'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './contexts/AuthContext'

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-background">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/experts" element={<Experts />} />
              <Route path="/disease-upload" element={<DiseaseUpload />} />
              <Route path="/expert/:id" element={<ExpertProfile />} />
              <Route path="/booking/:expertId" element={<BookingPage />} />
              <Route path="/community" element={<Community />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/crop-profit-prediction" element={<CropProfitPrediction />} />
              <Route path="/orchard-analytics" element={<OrchardAnalytics />} />

              {/* Public auth routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Protected routes — require authentication */}
              <Route
                path="/dashboard/farmer"
                element={
                  <ProtectedRoute>
                    <FarmerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/expert"
                element={
                  <ProtectedRoute>
                    <ExpertDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  )
}
