import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthService } from '../services/enhancedAuthService';
import { googleAuthHelper } from '../services/googleAuthHelper';

// Import types from enhancedAuthService
export interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  role: 'admin' | 'user';
  isEmailVerified: boolean;
  createdAt: Date;
  lastLoginAt?: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

interface AuthContextType {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<AuthResponse>;
  register: (credentials: RegisterCredentials) => Promise<AuthResponse>;
  loginWithGoogle: () => Promise<AuthResponse>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  forgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  resetPassword: (token: string, newPassword: string) => Promise<{ success: boolean; message: string }>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ success: boolean; message: string }>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authService] = useState(() => new AuthService());

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setIsLoading(true);
        
        // Initialize Google Auth
        try {
          await googleAuthHelper.initializeGoogleAuth();
        } catch (error) {
          console.warn('Google Auth initialization failed:', error);
        }

        // Check for existing user session
        const currentUser = authService.getCurrentUser();
        if (currentUser) {
          setUser(currentUser);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        setError('Failed to initialize authentication');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, [authService]);

  const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await authService.login(credentials);
      
      if (result.success && result.user) {
        setUser(result.user);
        setError(null);
      } else {
        setError(result.message);
      }
      
      return result;
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = 'An unexpected error occurred during login';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await authService.register(credentials);
      
      if (result.success && result.user) {
        setUser(result.user);
        setError(null);
      } else {
        setError(result.message);
      }
      
      return result;
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = 'An unexpected error occurred during registration';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<AuthResponse> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await googleAuthHelper.signInWithGooglePopup();
      
      if (result && result.user) {
        setUser(result.user);
        setError(null);
        return {
          success: true,
          message: 'Google login successful',
          user: result.user,
          token: result.token
        };
      } else {
        const errorMessage = 'Google authentication was cancelled or failed';
        setError(errorMessage);
        return {
          success: false,
          message: errorMessage
        };
      }
    } catch (error) {
      console.error('Google login error:', error);
      const errorMessage = 'Google authentication failed';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setIsLoading(true);
      authService.logout();
      await googleAuthHelper.signOutFromGoogle();
      setUser(null);
      setError(null);
    } catch (error) {
      console.error('Logout error:', error);
      setError('An error occurred during logout');
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (email: string) => {
    try {
      setError(null);
      return await authService.forgotPassword(email);
    } catch (error) {
      console.error('Forgot password error:', error);
      const errorMessage = 'An error occurred while processing your request';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    try {
      setError(null);
      return await authService.resetPassword(token, newPassword);
    } catch (error) {
      console.error('Reset password error:', error);
      const errorMessage = 'An error occurred while resetting your password';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    try {
      setError(null);
      return await authService.changePassword(currentPassword, newPassword);
    } catch (error) {
      console.error('Change password error:', error);
      const errorMessage = 'An error occurred while changing your password';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    }
  };

  const updateProfile = async (updates: Partial<User>): Promise<void> => {
    try {
      setError(null);
      if (user) {
        const result = await authService.updateProfile(user.id, updates);
        if (result.success && result.user) {
          setUser(result.user);
        } else {
          setError(result.message);
        }
      }
    } catch (error) {
      console.error('Update profile error:', error);
      setError('An error occurred while updating your profile');
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    loginWithGoogle,
    logout,
    isAuthenticated: !!user,
    forgotPassword,
    resetPassword,
    changePassword,
    updateProfile,
    isLoading,
    error,
    clearError
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
