import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield, AlertCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LoginCredentials } from '../context/AuthContext';

interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface ForgotPasswordForm {
  email: string;
}

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);
  
  const { login, loginWithGoogle, forgotPassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<LoginForm>();

  const {
    register: registerForgot,
    handleSubmit: handleSubmitForgot,
    formState: { errors: forgotErrors },
    reset: resetForgot
  } = useForm<ForgotPasswordForm>();

  // Initialize Google Sign-In
  useEffect(() => {
    const initGoogle = async () => {
      try {
        // Google Auth is now handled by the AuthContext and googleAuthHelper
        console.log('Google Auth initialized via AuthContext');
      } catch (error) {
        console.error('Failed to initialize Google Sign-In:', error);
      }
    };

    const timer = setTimeout(initGoogle, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Listen for Google authentication events
  useEffect(() => {
    const handleGoogleSuccess = () => {
      showToast('Welcome! Successfully signed in with Google.', 'success');
      navigate('/');
    };

    const handleGoogleError = () => {
      showToast('Google sign-in failed. Please try again.', 'error');
    };

    window.addEventListener('googleLoginSuccess', handleGoogleSuccess as EventListener);
    window.addEventListener('googleLoginError', handleGoogleError as EventListener);

    return () => {
      window.removeEventListener('googleLoginSuccess', handleGoogleSuccess as EventListener);
      window.removeEventListener('googleLoginError', handleGoogleError as EventListener);
    };
  }, [navigate, showToast]);

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    try {
      const credentials: LoginCredentials = {
        email: data.email,
        password: data.password,
        rememberMe: data.rememberMe
      };
      
      const result = await login(credentials);
      
      if (result.success) {
        showToast('Access granted! Welcome back to the cyber realm.', 'success');
        navigate('/');
      } else {
        showToast(result.message || 'Access denied. Invalid credentials detected.', 'error');
      }
    } catch (error) {
      showToast('Access denied. System malfunction detected.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const onForgotPasswordSubmit = async (data: ForgotPasswordForm) => {
    setForgotPasswordLoading(true);
    try {
      const response = await forgotPassword(data.email);
      showToast(response.message, response.success ? 'success' : 'error');
      if (response.success) {
        setShowForgotPassword(false);
        resetForgot();
      }
    } catch (error) {
      showToast('Failed to send reset instructions. Please try again.', 'error');
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      const result = await loginWithGoogle();
      
      if (result.success) {
        showToast('Access granted! Welcome back via Google Auth.', 'success');
        navigate('/');
      } else {
        showToast(result.message || 'Google authentication failed.', 'error');
      }
    } catch (error) {
      showToast('Google authentication system error.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced Futuristic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Matrix digital rain */}
        <div className="absolute inset-0 opacity-20">
          <div className="matrix-rain"></div>
        </div>
        
        {/* Cyber grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="cyber-grid"></div>
        </div>
        
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400/60 rounded-full animate-particle-float"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-purple-400/60 rounded-full animate-particle-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-1/3 w-1.5 h-1.5 bg-pink-400/60 rounded-full animate-particle-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-60 right-1/4 w-1 h-1 bg-blue-400/60 rounded-full animate-particle-float" style={{animationDelay: '2s'}}></div>
        
        {/* Animated orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Neon circuit lines */}
        <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent animate-neon-flicker"></div>
        <div className="absolute bottom-0 right-1/3 w-px h-24 bg-gradient-to-t from-transparent via-purple-400/50 to-transparent animate-neon-flicker" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/3 right-0 w-24 h-px bg-gradient-to-l from-transparent via-pink-400/50 to-transparent animate-neon-flicker" style={{animationDelay: '2s'}}></div>
        
        {/* Hexagonal grid overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="hexagonal-grid"></div>
        </div>
      </div>
      
      <div className="max-w-md w-full relative z-10">
        {/* Enhanced form container with cyber aesthetics */}
        <div className="relative group">
          {/* Cyber glow border */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
          
          {/* Glass morphism container */}
          <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-500 cyber-glow">
            {/* Animated scan line */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-line"></div>
            
            <div className="text-center mb-8 animate-fade-in-up">
              <div className="mb-4 relative group/icon">
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl cyber-glow animate-gradient">
                  <span className="text-2xl text-white animate-neon-flicker">🔐</span>
                </div>
                {/* Icon glow effect */}
                <div className="absolute inset-0 w-16 h-16 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full opacity-30 blur-lg group-hover/icon:opacity-50 transition-opacity duration-300"></div>
              </div>
              
              <h2 className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2 animate-text-glow">
                ACCESS PORTAL
              </h2>
              <p className="text-cyan-200/80">Enter the digital realm</p>
              
              {/* Enhanced decorative line */}
              <div className="flex items-center justify-center space-x-2 mt-4">
                <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-cyan-400 animate-shimmer"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 animate-shimmer"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-purple-400 to-transparent animate-shimmer"></div>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animate-fade-in-up delay-200">
              <div className="group">
                <label className="flex items-center space-x-2 text-sm font-medium text-cyan-200 mb-2">
                  <span>📧</span>
                  <span>EMAIL ADDRESS</span>
                </label>
                <div className="relative">
                  {/* Cyber border effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                  
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400/60 h-5 w-5 group-focus-within:text-cyan-400 transition-colors duration-200 z-10" />
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    type="email"
                    className={`relative w-full pl-11 pr-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 text-white placeholder-cyan-300/50 hover:bg-slate-800/50 ${
                      errors.email ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-cyan-500/30 hover:border-cyan-400/50'
                    }`}
                    placeholder="user@cyberspace.net"
                  />
                  
                  {/* Input glow effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                    <span>⚠️</span>
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>

              <div className="group">
                <label className="flex items-center space-x-2 text-sm font-medium text-cyan-200 mb-2">
                  <span>🔒</span>
                  <span>ACCESS CODE</span>
                </label>
                <div className="relative">
                  {/* Cyber border effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                  
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400/60 h-5 w-5 group-focus-within:text-cyan-400 transition-colors duration-200 z-10" />
                  <input
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      }
                    })}
                    type={showPassword ? 'text' : 'password'}
                    className={`relative w-full pl-11 pr-11 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 text-white placeholder-cyan-300/50 hover:bg-slate-800/50 ${
                      errors.password ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-cyan-500/30 hover:border-cyan-400/50'
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400/60 hover:text-cyan-400 transition-all duration-200 hover:scale-110 z-10"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                  
                  {/* Input glow effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                    <span>⚠️</span>
                    <span>{errors.password.message}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center group cursor-pointer">
                  <div className="relative">
                    <input
                      {...register('rememberMe')}
                      type="checkbox"
                      className="sr-only"
                    />
                    <div className="w-4 h-4 border border-cyan-500/50 rounded bg-slate-800/50 group-hover:border-cyan-400 transition-colors duration-200 flex items-center justify-center">
                      {watch('rememberMe') && (
                        <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-sm"></div>
                      )}
                    </div>
                  </div>
                  <span className="ml-2 text-sm text-cyan-200/80">Remember access</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sm text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-200 hover:underline"
                >
                  Reset access?
                </button>
              </div>

              {/* Enhanced submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full overflow-hidden py-3 px-4 bg-gradient-to-r from-cyan-600 via-purple-600 to-cyan-600 hover:from-purple-600 hover:via-cyan-600 hover:to-purple-600 rounded-xl shadow-2xl text-white font-medium transition-all duration-500 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed cyber-glow animate-gradient"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>ACCESSING...</span>
                    </>
                  ) : (
                    <>
                      <span>INITIATE ACCESS</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </>
                  )}
                </span>
                
                {/* Button shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300"></div>
              </button>
            </form>

            {/* Google Sign-In Button */}
            <div className="mt-6">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-16 h-px bg-gradient-to-r from-transparent to-cyan-400/50"></div>
                <span className="text-cyan-300/60 text-sm font-medium">OR CONTINUE WITH</span>
                <div className="w-16 h-px bg-gradient-to-l from-transparent to-cyan-400/50"></div>
              </div>
              
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="group relative w-full overflow-hidden py-3 px-4 bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 hover:border-cyan-400/50 rounded-xl shadow-lg text-white font-medium transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800/80 cyber-glow-subtle"
              >
                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Sign in with Google</span>
                </span>
                
                {/* Subtle hover effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              </button>
            </div>

            <div className="mt-8 text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-cyan-400/50"></div>
                <span className="text-cyan-300/60 text-sm">NEW USER?</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-cyan-400/50"></div>
              </div>
              
              <p className="text-cyan-200/80">
                Need access credentials?{' '}
                <Link
                  to="/register"
                  className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors duration-200 hover:underline"
                >
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="relative group max-w-md w-full">
            {/* Modal glow border */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-sm animate-pulse"></div>
            
            {/* Modal container */}
            <div className="relative bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-cyan-500/30 cyber-glow">
              {/* Close button */}
              <button
                onClick={() => setShowForgotPassword(false)}
                className="absolute top-4 right-4 text-cyan-400/60 hover:text-cyan-400 transition-colors duration-200"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg cyber-glow mb-4">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Reset Access Code
                </h3>
                <p className="text-cyan-200/80 text-sm mt-2">
                  Enter your email to receive reset instructions
                </p>
              </div>

              <form onSubmit={handleSubmitForgot(onForgotPasswordSubmit)} className="space-y-4">
                <div className="group">
                  <label className="flex items-center space-x-2 text-sm font-medium text-cyan-200 mb-2">
                    <Mail className="h-4 w-4" />
                    <span>Email Address</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400/60 h-5 w-5 group-focus-within:text-cyan-400 transition-colors duration-200" />
                    <input
                      {...registerForgot('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      type="email"
                      className={`w-full pl-11 pr-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 text-white placeholder-cyan-300/50 ${
                        forgotErrors.email ? 'border-red-400/50' : 'border-cyan-500/30'
                      }`}
                      placeholder="your.email@domain.com"
                    />
                  </div>
                  {forgotErrors.email && (
                    <p className="mt-2 text-sm text-red-400 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{forgotErrors.email.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(false)}
                    className="flex-1 py-2 px-4 border border-cyan-500/30 text-cyan-400 rounded-xl hover:bg-cyan-500/10 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={forgotPasswordLoading}
                    className="flex-1 py-2 px-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-xl hover:from-purple-600 hover:to-cyan-600 transition-all duration-300 disabled:opacity-50 cyber-glow"
                  >
                    {forgotPasswordLoading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      'Send Reset Link'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;