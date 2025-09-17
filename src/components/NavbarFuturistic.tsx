import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PenTool, Home, User, LogOut, LogIn, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { isDarkMode } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };
  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    ...(isAuthenticated ? [
      { path: '/my-posts', label: 'My Posts', icon: User },
      { path: '/create', label: 'Create Post', icon: PenTool },
      { path: '/profile', label: 'Profile', icon: User }
    ] : [])
  ];

  const isActive = (path: string) => location.pathname === path;
  return (
    <nav className={`fixed top-0 left-0 right-0 border-b z-50 shadow-2xl transition-all duration-300 ${
      isDarkMode 
        ? 'glass-morphism border-cyan-400/20' 
        : 'bg-white/90 backdrop-blur-md border-gray-200'
    }`}>
      {/* Holographic background gradient - only in dark mode */}
      {isDarkMode && (
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-holographic"></div>
      )}
      
      {/* Neon scan line - only in dark mode */}
      {isDarkMode && (
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-line"></div>
      )}
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Enhanced Logo */}          <Link 
            to="/" 
            className="group flex items-center space-x-3 text-2xl font-bold transition-all duration-300"
          >
            <div className="relative">
              <PenTool className={`h-10 w-10 transition-colors duration-300 ${
                isDarkMode 
                  ? 'text-cyan-400 group-hover:text-purple-400 animate-cyber-glow' 
                  : 'text-blue-600 group-hover:text-purple-600'
              }`} />
              <div className={`absolute inset-0 h-10 w-10 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                isDarkMode ? 'bg-cyan-400/20' : 'bg-blue-600/20'
              }`}></div>
            </div>
            <span className={`font-black text-3xl ${
              isDarkMode 
                ? 'hologram-effect group-hover:animate-neon-flicker' 
                : 'text-gray-800 group-hover:text-blue-600'
            }`}>
              BlogSpace
            </span>
            <div className={`absolute -bottom-1 left-0 right-0 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full ${
              isDarkMode 
                ? 'bg-gradient-to-r from-cyan-400 to-purple-400 animate-cyber-glow' 
                : 'bg-gradient-to-r from-blue-600 to-purple-600'
            }`}></div>
          </Link>

          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map(({ path, label, icon: Icon }, index) => (
              <Link
                key={path}
                to={path}                className={`group relative flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  isActive(path)
                    ? isDarkMode
                      ? 'glass-morphism text-cyan-400 shadow-lg neon-border'
                      : 'bg-blue-100 text-blue-800 shadow-lg border border-blue-300'
                    : isDarkMode
                      ? 'text-gray-300 hover:text-cyan-400 hover:glass-morphism'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                }`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <Icon className={`h-4 w-4 transition-all duration-300 ${isActive(path) ? 'animate-cyber-glow' : 'group-hover:animate-bounce'}`} />
                <span className="relative glow-text">
                  {label}
                  {isActive(path) && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-cyber-glow"></div>
                  )}
                </span>
                {!isActive(path) && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                )}
              </Link>
            ))}
          </div>

          {/* Enhanced Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (              <div className="flex items-center space-x-3 animate-slide-in-right">
                <div className={`group flex items-center space-x-3 px-3 py-2 rounded-xl transition-all duration-300 ${
                  isDarkMode 
                    ? 'glass-morphism hover:neon-border border border-cyan-400/30' 
                    : 'bg-gray-100 hover:bg-gray-200 border border-gray-300'
                }`}>
                  <div className="relative">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className={`h-9 w-9 rounded-full object-cover border-2 shadow-md transition-colors duration-300 ${
                        isDarkMode 
                          ? 'border-cyan-400/50 group-hover:border-purple-400/50 animate-cyber-glow' 
                          : 'border-blue-400/50 group-hover:border-purple-400/50'
                      }`}
                    />
                    <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      isDarkMode 
                        ? 'bg-gradient-to-br from-cyan-500/20 to-purple-500/20' 
                        : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'
                    }`}></div>
                    <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 animate-pulse shadow-lg ${
                      isDarkMode 
                        ? 'bg-green-400 border-black shadow-green-400/50' 
                        : 'bg-green-500 border-white shadow-green-500/50'
                    }`}></div>
                  </div>
                  <span className={`text-sm font-semibold transition-colors duration-300 ${
                    isDarkMode 
                      ? 'text-cyan-400 group-hover:text-purple-400 glow-text' 
                      : 'text-gray-700 group-hover:text-purple-600'
                  }`}>
                    {user?.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="group relative overflow-hidden flex items-center space-x-2 px-4 py-2 text-sm font-medium text-red-400 hover:text-white glass-morphism hover:bg-gradient-to-r hover:from-red-600 hover:to-red-700 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 border border-red-400/30 hover:border-red-400/50"
                >
                  <LogOut className="h-4 w-4 group-hover:animate-rotate relative z-10" />
                  <span className="relative z-10 glow-text">Logout</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 animate-slide-in-right">
                <Link
                  to="/login"
                  className="group relative flex items-center space-x-2 px-4 py-2 text-sm font-medium text-cyan-400 hover:text-purple-400 glass-morphism hover:neon-border rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 border border-cyan-400/30"
                >
                  <LogIn className="h-4 w-4 group-hover:animate-slide-in-right" />
                  <span className="glow-text">Login</span>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                <Link
                  to="/register"
                  className="group relative overflow-hidden px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 hover:from-purple-600 hover:via-pink-600 hover:to-cyan-600 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 animate-holographic neon-border"
                >
                  <span className="relative z-10 flex items-center space-x-1 glow-text">
                    <span>Sign Up</span>
                    <span className="group-hover:animate-bounce">⚡</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                </Link>
              </div>
            )}
          </div>

          {/* Enhanced Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden group relative p-3 rounded-xl text-cyan-400 hover:text-purple-400 glass-morphism hover:neon-border transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 border border-cyan-400/30"
          >
            <div className="relative">
              {isMobileMenuOpen ? 
                <X className="h-5 w-5 group-hover:animate-rotate glow-text" /> : 
                <Menu className="h-5 w-5 group-hover:animate-bounce glow-text" />
              }
            </div>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      {/* Enhanced Mobile Menu */}
      <div className={`md:hidden relative transition-all duration-500 ease-out ${
        isMobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
      } overflow-hidden glass-morphism border-t border-cyan-400/20 shadow-lg`}>
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-holographic"></div>
        
        <div className="relative px-4 py-6 space-y-3">
          {navLinks.map(({ path, label, icon: Icon }, index) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`group flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 transform hover:scale-[1.02] animate-slide-in-left ${
                isActive(path)
                  ? 'glass-morphism text-cyan-400 shadow-lg neon-border'
                  : 'text-gray-300 hover:text-cyan-400 hover:glass-morphism'
              }`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <Icon className={`h-5 w-5 glow-text ${isActive(path) ? 'animate-cyber-glow' : 'group-hover:animate-bounce'}`} />
              <span className="relative glow-text">{label}</span>
            </Link>
          ))}
          
          <div className="pt-4 border-t border-cyan-400/20">
            {isAuthenticated ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 px-4 py-3 glass-morphism rounded-xl border border-cyan-400/30">
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="h-10 w-10 rounded-full object-cover border-2 border-cyan-400/50 shadow-md animate-cyber-glow"
                  />
                  <span className="text-sm font-semibold text-cyan-400 glow-text">{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="group w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium text-red-400 hover:text-white glass-morphism rounded-xl transition-all duration-300 border border-red-400/30"
                >
                  <LogOut className="h-4 w-4 glow-text" />
                  <span className="glow-text">Logout</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium text-cyan-400 glass-morphism rounded-xl transition-all duration-300 border border-cyan-400/30"
                >
                  <LogIn className="h-4 w-4 glow-text" />
                  <span className="glow-text">Login</span>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 rounded-xl transition-all duration-300 shadow-lg neon-border animate-holographic"
                >
                  <span className="glow-text">Sign Up</span>
                  <span className="group-hover:animate-bounce">⚡</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
