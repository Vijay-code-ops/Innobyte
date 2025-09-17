import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarFuturistic from './components/NavbarFuturistic';
import FuturisticBackground from './components/FuturisticBackground';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import MyPosts from './pages/MyPosts';
import Profile from './pages/Profile';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { BlogProvider } from './context/BlogContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Toast from './components/Toast';

function AppContent() {
  const { isDarkMode } = useTheme();
  
  return (
    <Router>
      <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-black' : 'bg-white'
      }`}>
        {/* Futuristic Background - only show in dark mode */}
        {isDarkMode && <FuturisticBackground />}
        
        {/* Scan Lines Effect - only show in dark mode */}
        {isDarkMode && <div className="fixed inset-0 scan-lines pointer-events-none z-10"></div>}
        
        {/* Digital Noise Overlay - only show in dark mode */}
        {isDarkMode && <div className="fixed inset-0 digital-noise pointer-events-none z-10"></div>}
        
        {/* Main Content */}
        <div className={`relative z-20 min-h-screen transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-slate-900/90 via-blue-900/90 to-purple-900/90 backdrop-blur-sm'
            : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
        }`}>
          <NavbarFuturistic />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/post/:id" element={<PostDetail />} />
              <Route path="/create" element={<CreatePost />} />
              <Route path="/edit/:id" element={<EditPost />} />
              <Route path="/my-posts" element={<MyPosts />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <Toast />
        </div>
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BlogProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </BlogProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;