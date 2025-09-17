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

  useEffect(() => {
    // Initialize authentication state
    const initializeAuth = async () => {
      try {
        setIsLoading(true);
        
        // Initialize Google Auth
        await googleAuthHelper.initialize();

        // Check for existing user session
        const currentUser = await enhancedAuthService.getCurrentUser();
        if (currentUser) {
          setUser(currentUser);
        }

        // Listen for Google login events
        const handleGoogleLoginSuccess = async (event: CustomEvent) => {
          try {
            const googleUser: GoogleUser = event.detail.user;
            const result = await enhancedAuthService.loginWithGoogle(event.detail.credential);
            
            if (result.success && result.user) {
              setUser(result.user);
              setError(null);
            } else {
              setError(result.message);
            }
          } catch (error) {
            console.error('Google login error:', error);
            setError('Google authentication failed');
          }
        };

        const handleGoogleLoginError = (event: CustomEvent) => {
          setError(event.detail.error);
        };

        window.addEventListener('googleAuthSuccess', handleGoogleLoginSuccess as EventListener);
        window.addEventListener('googleAuthError', handleGoogleLoginError as EventListener);

        return () => {
          window.removeEventListener('googleAuthSuccess', handleGoogleLoginSuccess as EventListener);
          window.removeEventListener('googleAuthError', handleGoogleLoginError as EventListener);
        };
      } catch (error) {
        console.error('Auth initialization error:', error);
        setError('Failed to initialize authentication');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await enhancedAuthService.login(credentials);
      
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
      
      const result = await enhancedAuthService.register(credentials);
      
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
      
      const googleUser = await googleAuthHelper.signIn();
      
      if (!googleUser) {
        const errorMessage = 'Google authentication was cancelled or failed';
        setError(errorMessage);
        return {
          success: false,
          message: errorMessage
        };
      }

      const result = await enhancedAuthService.loginWithGoogle('mock-google-token');
      
      if (result.success && result.user) {
        setUser(result.user);
        setError(null);
      } else {
        setError(result.message);
      }
      
      return result;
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
      await enhancedAuthService.logout();
      googleAuthHelper.signOut();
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
      return await enhancedAuthService.forgotPassword(email);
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
      return await enhancedAuthService.resetPassword(token, newPassword);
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
      return await enhancedAuthService.changePassword(currentPassword, newPassword);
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
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        // Store updated user in localStorage
        localStorage.setItem('user', JSON.stringify(updatedUser));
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

        const handleGoogleLoginError = (event: CustomEvent) => {
          console.error('Google login failed:', event.detail.error);
        };

        window.addEventListener('googleLoginSuccess', handleGoogleLoginSuccess as EventListener);
        window.addEventListener('googleLoginError', handleGoogleLoginError as EventListener);

        return () => {
          window.removeEventListener('googleLoginSuccess', handleGoogleLoginSuccess as EventListener);
          window.removeEventListener('googleLoginError', handleGoogleLoginError as EventListener);
        };
      } catch (error) {
        console.error('Failed to initialize auth:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const credentials: LoginCredentials = { email, password };
      const { user: loggedInUser } = await authService.login(credentials);
      setUser(loggedInUser);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const credentials: RegisterCredentials = { name, email, password };
      const { user: registeredUser } = await authService.register(credentials);
      setUser(registeredUser);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const forgotPassword = async (email: string) => {
    return await authService.forgotPassword(email);
  };

  const resetPassword = async (token: string, newPassword: string) => {
    return await authService.resetPassword(token, newPassword);
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) throw new Error('No user logged in');
    
    const updatedUser = await authService.updateProfile(user.id, updates);
    setUser(updatedUser);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    forgotPassword,
    resetPassword,
    updateProfile,
    isLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};