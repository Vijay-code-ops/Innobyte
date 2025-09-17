import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PenTool, Home, User, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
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
      { path: '/create', label: 'Create Post', icon: PenTool }
    ] : [])
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 glass-morphism border-b border-cyan-400/20 z-50 shadow-2xl">
      {/* Holographic background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-holographic"></div>
      
      {/* Neon scan line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-line"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Enhanced Logo */}
          <Link 
            to="/" 
            className="group flex items-center space-x-3 text-2xl font-bold transition-all duration-300"
          >
            <div className="relative">
              <PenTool className="h-10 w-10 text-cyan-400 group-hover:text-purple-400 transition-colors duration-300 animate-cyber-glow" />
              <div className="absolute inset-0 h-10 w-10 bg-cyan-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span className="hologram-effect group-hover:animate-neon-flicker font-black text-3xl">
              BlogSpace
            </span>
            <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full animate-cyber-glow"></div>
          </Link>

          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map(({ path, label, icon: Icon }, index) => (
              <Link
                key={path}
                to={path}
                className={`group relative flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  isActive(path)
                    ? 'glass-morphism text-cyan-400 shadow-lg neon-border'
                    : 'text-gray-300 hover:text-cyan-400 hover:glass-morphism'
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
            {isAuthenticated ? (
              <div className="flex items-center space-x-3 animate-slide-in-right">
                <div className="group flex items-center space-x-3 px-3 py-2 rounded-xl glass-morphism hover:neon-border transition-all duration-300 border border-cyan-400/30">
                  <div className="relative">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="h-9 w-9 rounded-full object-cover border-2 border-cyan-400/50 shadow-md group-hover:border-purple-400/50 transition-colors duration-300 animate-cyber-glow"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-black animate-pulse shadow-lg shadow-green-400/50"></div>
                  </div>
                  <span className="text-sm font-semibold text-cyan-400 group-hover:text-purple-400 transition-colors duration-300 glow-text">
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

      {/* Enhanced Mobile Menu */}
      <div className={`md:hidden relative transition-all duration-500 ease-out ${
        isMobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
      } overflow-hidden glass-morphism border-t border-cyan-400/20 shadow-lg`}>
        {/* Futuristic background */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-holographic"></div>
        
        <div className="relative px-4 py-6 space-y-3">
          {navLinks.map(({ path, label, icon: Icon }, index) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`group flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 transform hover:scale-[1.02] animate-slide-in-left ${
                isActive(path)
                  ? 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 shadow-md'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50'
              }`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="relative">
                <Icon className={`h-5 w-5 ${isActive(path) ? 'animate-scale-pulse' : 'group-hover:animate-bounce'}`} />
                {isActive(path) && (
                  <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-md animate-pulse"></div>
                )}
              </div>
              <span className="relative">
                {label}
                {isActive(path) && (
                  <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                )}
              </span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          ))}
          
          <div className="pt-4 border-t border-gray-200/50 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            {isAuthenticated ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200/50">
                  <div className="relative">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-gray-800">{user?.name}</span>
                    <div className="text-xs text-gray-500">Online</div>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="group w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium text-red-600 hover:text-white bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-600 hover:to-red-700 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02] border border-red-200/50"
                >
                  <LogOut className="h-4 w-4 group-hover:animate-rotate" />
                  <span>Logout</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 rounded-xl transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium text-gray-600 hover:text-blue-600 bg-gradient-to-r from-gray-50 to-blue-50 hover:from-blue-50 hover:to-purple-50 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02] border border-gray-200/50"
                >
                  <LogIn className="h-4 w-4 group-hover:animate-slide-in-right" />
                  <span>Login</span>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group relative overflow-hidden w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-purple-600 hover:via-indigo-600 hover:to-blue-600 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] animate-gradient"
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Sign Up</span>
                    <span className="group-hover:animate-bounce">✨</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center space-x-1 px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-all duration-200"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-blue-600 rounded-lg transition-all duration-200 shadow-md"
                >
                  Sign Up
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