import jwt from 'jsonwebtoken';
import Cookies from 'js-cookie';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider?: 'local' | 'google';
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

interface GoogleUser {
  id: string;
  name: string;
  email: string;
  picture?: string;
}

class AuthService {
  private readonly JWT_SECRET = 'your-secret-key-here'; // In production, use environment variable
  private readonly TOKEN_COOKIE_NAME = 'blog_auth_token';
  private readonly USER_COOKIE_NAME = 'blog_user_data';

  // Simulate user database
  private users: User[] = [
    {
      id: '1',
      name: 'Demo User',
      email: 'demo@example.com',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      provider: 'local'
    }
  ];

  // Initialize Google Identity Services
  initializeGoogleAuth(): Promise<void> {
    return new Promise((resolve, reject) => {
      // Load Google Identity Services script
      if (document.getElementById('google-identity-script')) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.id = 'google-identity-script';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      
      script.onload = () => {
        // Initialize Google Sign-In
        if (window.google) {
          window.google.accounts.id.initialize({
            client_id: '724058506851-r1k7p2b3v4t8n7m2c4x6s9q1w5e8r3t.apps.googleusercontent.com', // Replace with your actual Google Client ID
            callback: this.handleGoogleCallback.bind(this),
            auto_select: false,
            cancel_on_tap_outside: true,
          });
          resolve();
        } else {
          reject(new Error('Google Identity Services failed to load'));
        }
      };

      script.onerror = () => {
        reject(new Error('Failed to load Google Identity Services'));
      };

      document.head.appendChild(script);
    });
  }

  // Handle Google Sign-In callback
  private handleGoogleCallback = async (response: any) => {
    try {
      const payload = jwt.decode(response.credential) as any;
      
      if (!payload || !payload.email) {
        throw new Error('Invalid Google token');
      }

      const googleUser: GoogleUser = {
        id: payload.sub,
        name: payload.name,
        email: payload.email,
        picture: payload.picture
      };

      // Check if user exists or create new user
      let user = this.users.find(u => u.email === googleUser.email);
      
      if (!user) {
        user = {
          id: `google_${googleUser.id}`,
          name: googleUser.name,
          email: googleUser.email,
          avatar: googleUser.picture,
          provider: 'google'
        };
        this.users.push(user);
      }

      // Generate JWT token
      const token = this.generateToken(user);
      
      // Store token and user data
      this.storeAuthData(token, user);

      // Dispatch custom event to notify app of successful login
      window.dispatchEvent(new CustomEvent('googleLoginSuccess', { 
        detail: { user, token } 
      }));

      return { user, token };
    } catch (error) {
      console.error('Google login error:', error);
      window.dispatchEvent(new CustomEvent('googleLoginError', { 
        detail: { error: error.message } 
      }));
      throw error;
    }
  };

  // Traditional email/password login
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // For demo purposes, accept any email/password combination
    // In production, validate against your backend
    const user: User = {
      id: '1',
      name: credentials.email.split('@')[0],
      email: credentials.email,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      provider: 'local'
    };

    // Check if user exists in our mock database
    let existingUser = this.users.find(u => u.email === credentials.email);
    if (!existingUser) {
      existingUser = user;
      this.users.push(user);
    }

    const token = this.generateToken(existingUser);
    this.storeAuthData(token, existingUser);

    return { user: existingUser, token };
  }

  // User registration
  async register(credentials: RegisterCredentials): Promise<{ user: User; token: string }> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check if user already exists
    const existingUser = this.users.find(u => u.email === credentials.email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    const user: User = {
      id: `local_${Date.now()}`,
      name: credentials.name,
      email: credentials.email,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      provider: 'local'
    };

    this.users.push(user);

    const token = this.generateToken(user);
    this.storeAuthData(token, user);

    return { user, token };
  }

  // Generate JWT token
  private generateToken(user: User): string {
    return jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        provider: user.provider 
      },
      this.JWT_SECRET,
      { expiresIn: '7d' }
    );
  }

  // Store authentication data
  private storeAuthData(token: string, user: User): void {
    // Store token in httpOnly-like cookie (secure in production)
    Cookies.set(this.TOKEN_COOKIE_NAME, token, { 
      expires: 7, 
      secure: false, // Set to true in production with HTTPS
      sameSite: 'strict' 
    });
    
    // Store user data in cookie
    Cookies.set(this.USER_COOKIE_NAME, JSON.stringify(user), { 
      expires: 7,
      secure: false, // Set to true in production with HTTPS
      sameSite: 'strict' 
    });

    // Also store in localStorage for backwards compatibility
    localStorage.setItem('blog_user', JSON.stringify(user));
    localStorage.setItem('blog_token', token);
  }

  // Get current user from stored data
  getCurrentUser(): User | null {
    try {
      // Try to get from cookie first
      const userCookie = Cookies.get(this.USER_COOKIE_NAME);
      if (userCookie) {
        return JSON.parse(userCookie);
      }

      // Fallback to localStorage
      const userLocalStorage = localStorage.getItem('blog_user');
      if (userLocalStorage) {
        return JSON.parse(userLocalStorage);
      }

      return null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  // Get current token
  getCurrentToken(): string | null {
    // Try to get from cookie first
    const tokenCookie = Cookies.get(this.TOKEN_COOKIE_NAME);
    if (tokenCookie) {
      return tokenCookie;
    }

    // Fallback to localStorage
    return localStorage.getItem('blog_token');
  }

  // Verify token validity
  isTokenValid(token?: string): boolean {
    try {
      const tokenToVerify = token || this.getCurrentToken();
      if (!tokenToVerify) return false;

      jwt.verify(tokenToVerify, this.JWT_SECRET);
      return true;
    } catch (error) {
      return false;
    }
  }

  // Logout user
  logout(): void {
    // Remove cookies
    Cookies.remove(this.TOKEN_COOKIE_NAME);
    Cookies.remove(this.USER_COOKIE_NAME);

    // Remove from localStorage
    localStorage.removeItem('blog_user');
    localStorage.removeItem('blog_token');

    // Sign out from Google if applicable
    if (window.google && window.google.accounts) {
      window.google.accounts.id.disableAutoSelect();
    }
  }

  // Forgot password functionality
  async forgotPassword(email: string): Promise<{ message: string }> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In production, this would send an email with reset link
    console.log(`Password reset email sent to: ${email}`);
    
    return { 
      message: 'If an account with this email exists, you will receive a password reset link shortly.' 
    };
  }

  // Reset password functionality
  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In production, verify the reset token and update password
    console.log(`Password reset successful for token: ${token}`);
    
    return { 
      message: 'Password has been reset successfully. You can now log in with your new password.' 
    };
  }

  // Get Google Sign-In button
  renderGoogleButton(element: HTMLElement): void {
    if (window.google && window.google.accounts) {
      window.google.accounts.id.renderButton(element, {
        theme: 'filled_black',
        size: 'large',
        width: '100%',
        text: 'signin_with',
        shape: 'rectangular',
        logo_alignment: 'left'
      });
    }
  }

  // Get user profile information
  async getUserProfile(userId: string): Promise<User | null> {
    // In production, this would fetch from your backend
    return this.users.find(u => u.id === userId) || null;
  }

  // Update user profile
  async updateProfile(userId: string, updates: Partial<User>): Promise<User> {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    this.users[userIndex] = { ...this.users[userIndex], ...updates };
    
    // Update stored user data
    const updatedUser = this.users[userIndex];
    const currentToken = this.getCurrentToken();
    if (currentToken) {
      this.storeAuthData(currentToken, updatedUser);
    }

    return updatedUser;
  }
}

// Global type definitions for Google Identity Services
declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          renderButton: (element: HTMLElement, config: any) => void;
          disableAutoSelect: () => void;
          prompt: (callback?: (notification: any) => void) => void;
        };
      };
    };
  }
}

export const authService = new AuthService();
export type { User, LoginCredentials, RegisterCredentials };
