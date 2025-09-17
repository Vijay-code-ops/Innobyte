import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register: registerUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<RegisterForm>();

  const password = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      await registerUser(data.name, data.email, data.password);
      showToast('Account created successfully!', 'success');
      navigate('/');
    } catch (error) {
      showToast('Registration failed. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced Futuristic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Matrix digital rain */}
        <div className="absolute inset-0 opacity-15">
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
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Neon circuit lines */}
        <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-indigo-400/50 to-transparent animate-neon-flicker"></div>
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
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
          
          {/* Glass morphism container */}
          <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-500 cyber-glow">
            {/* Animated scan line */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-scan-line"></div>
            
            <div className="text-center mb-8 animate-fade-in-up">
              <div className="mb-4 relative group/icon">
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl cyber-glow animate-gradient">
                  <span className="text-2xl text-white animate-neon-flicker">🚀</span>
                </div>
                {/* Icon glow effect */}
                <div className="absolute inset-0 w-16 h-16 mx-auto bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full opacity-30 blur-lg group-hover/icon:opacity-50 transition-opacity duration-300"></div>
              </div>
              
              <h2 className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2 animate-text-glow">
                SYSTEM REGISTRATION
              </h2>
              <p className="text-indigo-200/80">Initialize new user profile</p>
              
              {/* Enhanced decorative line */}
              <div className="flex items-center justify-center space-x-2 mt-4">
                <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-indigo-400 animate-shimmer"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
                <div className="w-12 h-0.5 bg-gradient-to-r from-indigo-400 to-cyan-400 animate-shimmer"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent animate-shimmer"></div>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animate-fade-in-up delay-200">
              {/* Name Field */}
              <div className="group">
                <label className="flex items-center space-x-2 text-sm font-medium text-indigo-200 mb-2">
                  <span>👤</span>
                  <span>USER IDENTITY</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                  
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-400/60 h-5 w-5 group-focus-within:text-indigo-400 transition-colors duration-200 z-10" />
                  <input
                    {...register('name', {
                      required: 'Name is required',
                      minLength: {
                        value: 2,
                        message: 'Name must be at least 2 characters'
                      }
                    })}
                    type="text"
                    className={`relative w-full pl-11 pr-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all duration-300 text-white placeholder-indigo-300/50 hover:bg-slate-800/50 ${
                      errors.name ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-indigo-500/30 hover:border-indigo-400/50'
                    }`}
                    placeholder="Neo Anderson"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                {errors.name && (
                  <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                    <span>⚠️</span>
                    <span>{errors.name.message}</span>
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="group">
                <label className="flex items-center space-x-2 text-sm font-medium text-indigo-200 mb-2">
                  <span>📧</span>
                  <span>COMMUNICATION CHANNEL</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                  
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-400/60 h-5 w-5 group-focus-within:text-indigo-400 transition-colors duration-200 z-10" />
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    type="email"
                    className={`relative w-full pl-11 pr-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all duration-300 text-white placeholder-indigo-300/50 hover:bg-slate-800/50 ${
                      errors.email ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-indigo-500/30 hover:border-indigo-400/50'
                    }`}
                    placeholder="neo@matrix.net"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                    <span>⚠️</span>
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="group">
                <label className="flex items-center space-x-2 text-sm font-medium text-indigo-200 mb-2">
                  <span>🔒</span>
                  <span>SECURITY PROTOCOL</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                  
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-400/60 h-5 w-5 group-focus-within:text-indigo-400 transition-colors duration-200 z-10" />
                  <input
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      }
                    })}
                    type={showPassword ? 'text' : 'password'}
                    className={`relative w-full pl-11 pr-11 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all duration-300 text-white placeholder-indigo-300/50 hover:bg-slate-800/50 ${
                      errors.password ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-indigo-500/30 hover:border-indigo-400/50'
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-indigo-400/60 hover:text-indigo-400 transition-all duration-200 hover:scale-110 z-10"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                    <span>⚠️</span>
                    <span>{errors.password.message}</span>
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="group">
                <label className="flex items-center space-x-2 text-sm font-medium text-indigo-200 mb-2">
                  <span>🔐</span>
                  <span>PROTOCOL VERIFICATION</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                  
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-400/60 h-5 w-5 group-focus-within:text-indigo-400 transition-colors duration-200 z-10" />
                  <input
                    {...register('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: value => value === password || 'Passwords do not match'
                    })}
                    type={showConfirmPassword ? 'text' : 'password'}
                    className={`relative w-full pl-11 pr-11 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all duration-300 text-white placeholder-indigo-300/50 hover:bg-slate-800/50 ${
                      errors.confirmPassword ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-indigo-500/30 hover:border-indigo-400/50'
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-indigo-400/60 hover:text-indigo-400 transition-all duration-200 hover:scale-110 z-10"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                    <span>⚠️</span>
                    <span>{errors.confirmPassword.message}</span>
                  </p>
                )}
              </div>

              {/* Enhanced submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full overflow-hidden py-3 px-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-cyan-600 hover:via-indigo-600 hover:to-purple-600 rounded-xl shadow-2xl text-white font-medium transition-all duration-500 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed cyber-glow animate-gradient"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>INITIALIZING...</span>
                    </>
                  ) : (
                    <>
                      <span>REGISTER TO SYSTEM</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </>
                  )}
                </span>
                
                {/* Button shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300"></div>
              </button>
            </form>

            <div className="mt-8 text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-indigo-400/50"></div>
                <span className="text-indigo-300/60 text-sm">OR</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-indigo-400/50"></div>
              </div>
              
              <p className="text-indigo-200/80">
                Already have access?{' '}
                <Link
                  to="/login"
                  className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200 hover:underline"
                >
                  Access portal
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
