import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { StudentDashboard } from './components/Student/StudentDashboard';
import { TeacherDashboard } from './components/Teacher/TeacherDashboard';

function AppContent() {
  const { user, login, register, logout, isLoading } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Sparkles className="w-12 h-12 text-white" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 flex items-center justify-center p-8">
        <div className="w-full max-w-6xl flex gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 text-white hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="mb-6"
            >
              <Sparkles className="w-16 h-16 mb-4" />
            </motion.div>
            <h1 className="text-5xl font-bold mb-6">
              AI-Driven Gamified Learning Platform
            </h1>
            <p className="text-xl mb-4 text-blue-100">
              Fostering Entrepreneurial Mindset in Students
            </p>
            <ul className="space-y-3 text-lg">
              <li className="flex items-center gap-3">
                <span className="text-2xl">🎯</span>
                <span>Interactive Learning Modules</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                <span>Gamified Progress Tracking</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <span>AI-Powered Feedback</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">📊</span>
                <span>Teacher Dashboard & Analytics</span>
              </li>
            </ul>
          </motion.div>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              {authMode === 'login' ? (
                <LoginForm
                  key="login"
                  onLogin={login}
                  onSwitchToRegister={() => setAuthMode('register')}
                />
              ) : (
                <RegisterForm
                  key="register"
                  onRegister={register}
                  onSwitchToLogin={() => setAuthMode('login')}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  if (user.role === 'student') {
    return <StudentDashboard user={user} onLogout={logout} />;
  }

  return <TeacherDashboard user={user} onLogout={logout} />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
