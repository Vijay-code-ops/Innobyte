import { jwtVerify, SignJWT } from 'jose';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  provider?: 'local' | 'google';
  isVerified?: boolean;
  role?: 'user' | 'admin';
  createdAt?: string;
  lastLogin?: string;
  bio?: string;
  location?: string;
  phone?: string;
  website?: string;
  profession?: string;
  company?: string;
  birthday?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
  error?: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
  exp: number;
  iat: number;
}

class EnhancedAuthService {
  private readonly JWT_SECRET = new TextEncoder().encode('your-super-secret-jwt-key-change-in-production');
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';
  private readonly REMEMBER_KEY = 'remember_me';

  // Mock user database (in production, this would be a real database)
  private users: (User & { password?: string })[] = [
    {
      id: '1',
      name: 'Demo User',
      email: 'demo@example.com',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      provider: 'local',
      password: this.hashPassword('password123'),
      isVerified: true,
      role: 'user',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  ];

  private generateUserId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  private async generateJWT(user: User): Promise<string> {
    const payload = {
      userId: user.id,
      email: user.email,
      exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days
      iat: Math.floor(Date.now() / 1000)
    };

    return await new SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('7d')
      .sign(this.JWT_SECRET);
  }
  private async verifyJWT(token: string): Promise<TokenPayload | null> {
    try {
      const { payload } = await jwtVerify(token, this.JWT_SECRET);
      return {
        userId: payload.userId as string,
        email: payload.email as string,
        exp: payload.exp as number,
        iat: payload.iat as number
      };
    } catch (error) {
      console.error('JWT verification failed:', error);
      return null;
    }
  }

  private hashPassword(password: string): string {
    // Simple hash for demo (use bcrypt in production)
    return btoa(password + 'salt');
  }

  private verifyPassword(password: string, hash: string): boolean {
    return this.hashPassword(password) === hash;
  }

  private saveToStorage(key: string, value: any, persistent: boolean = false): void {
    const storage = persistent ? localStorage : sessionStorage;
    storage.setItem(key, JSON.stringify(value));
  }

  private getFromStorage(key: string): any {
    const sessionValue = sessionStorage.getItem(key);
    const localValue = localStorage.getItem(key);
    
    if (sessionValue) {
      return JSON.parse(sessionValue);
    }
    if (localValue) {
      return JSON.parse(localValue);
    }
    return null;
  }

  private removeFromStorage(key: string): void {
    sessionStorage.removeItem(key);
    localStorage.removeItem(key);
  }

  async login(credentials: LoginCredentials & { provider?: 'local' | 'google'; googleId?: string }): Promise<AuthResponse> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const { email, password, rememberMe, provider = 'local', googleId } = credentials;

      // Find user by email
      const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        return {
          success: false,
          error: 'User not found. Please check your email address.'
        };
      }

      // Handle Google OAuth login
      if (provider === 'google' && googleId) {
        // For Google users, verify the googleId matches
        if ((user as any).googleId === googleId) {
          // Update last login
          user.lastLogin = new Date().toISOString();

          // Generate JWT token
          const token = await this.generateJWT(user);

          // Remove password from user object
          const { password: _, ...userWithoutPassword } = user;

          // Save to storage
          this.saveToStorage(this.TOKEN_KEY, token, rememberMe);
          this.saveToStorage(this.USER_KEY, userWithoutPassword, rememberMe);
          if (rememberMe) {
            this.saveToStorage(this.REMEMBER_KEY, true, true);
          }

          return {
            success: true,
            user: userWithoutPassword,
            token,
            message: 'Google login successful!'
          };
        } else {
          return {
            success: false,
            error: 'Google authentication failed.'
          };
        }
      }

      // Handle local login
      if (provider === 'local') {
        // Verify password
        if (!user.password || !this.verifyPassword(password, user.password)) {
          return {
            success: false,
            error: 'Invalid password. Please try again.'
          };
        }

        // Update last login
        user.lastLogin = new Date().toISOString();

        // Generate JWT token
        const token = await this.generateJWT(user);

        // Remove password from user object
        const { password: _, ...userWithoutPassword } = user;

        // Save to storage
        this.saveToStorage(this.TOKEN_KEY, token, rememberMe);
        this.saveToStorage(this.USER_KEY, userWithoutPassword, rememberMe);
        if (rememberMe) {
          this.saveToStorage(this.REMEMBER_KEY, true, true);
        }

        return {
          success: true,
          user: userWithoutPassword,
          token,
          message: 'Login successful!'
        };
      }

      return {
        success: false,
        error: 'Invalid login method.'
      };

    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'An unexpected error occurred. Please try again.'
      };
    }
  }

  async register(credentials: RegisterCredentials & { provider?: 'local' | 'google'; googleId?: string; avatar?: string }): Promise<AuthResponse> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      const { name, email, password, confirmPassword, provider = 'local', googleId, avatar } = credentials;

      // For Google OAuth users, skip password validation
      if (provider === 'local') {
        // Validation
        if (password !== confirmPassword) {
          return {
            success: false,
            error: 'Passwords do not match.'
          };
        }

        if (password.length < 6) {
          return {
            success: false,
            error: 'Password must be at least 6 characters long.'
          };
        }
      }

      // Check if user already exists
      const existingUser = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existingUser) {
        return {
          success: false,
          error: 'An account with this email already exists.'
        };
      }

      // Create new user
      const newUser: User & { password?: string } = {
        id: this.generateUserId(),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        avatar: avatar || `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo-${Math.floor(Math.random() * 1000000)}.jpeg?auto=compress&cs=tinysrgb&w=400`,
        provider: provider,
        isVerified: provider === 'google', // Google users are pre-verified
        role: 'user',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      };

      // Only set password for local users
      if (provider === 'local' && password) {
        newUser.password = this.hashPassword(password);
      }

      // Set Google ID if provided
      if (googleId) {
        (newUser as any).googleId = googleId;
      }

      // Add to users array
      this.users.push(newUser);

      // Generate JWT token
      const token = await this.generateJWT(newUser);

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = newUser;

      // Save to storage
      this.saveToStorage(this.TOKEN_KEY, token, false);
      this.saveToStorage(this.USER_KEY, userWithoutPassword, false);

      return {
        success: true,
        user: userWithoutPassword,
        token,
        message: 'Account created successfully!'
      };

    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        error: 'An unexpected error occurred. Please try again.'
      };
    }
  }

  async logout(): Promise<void> {
    // Clear all auth-related storage
    this.removeFromStorage(this.TOKEN_KEY);
    this.removeFromStorage(this.USER_KEY);
    this.removeFromStorage(this.REMEMBER_KEY);
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const token = this.getFromStorage(this.TOKEN_KEY);
      const user = this.getFromStorage(this.USER_KEY);

      if (!token || !user) {
        return null;
      }

      // Verify token
      const payload = await this.verifyJWT(token);
      if (!payload) {
        // Token is invalid, clear storage
        await this.logout();
        return null;
      }

      // Check if token is expired
      if (payload.exp * 1000 < Date.now()) {
        await this.logout();
        return null;
      }

      return user;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!user) {
        // Don't reveal if email exists for security
        return {
          success: true,
          message: 'If an account with this email exists, you will receive a password reset link.'
        };
      }

      // In production, you would send an actual email
      console.log(`Password reset email would be sent to: ${email}`);

      return {
        success: true,
        message: 'Password reset instructions have been sent to your email.'
      };

    } catch (error) {
      console.error('Forgot password error:', error);
      return {
        success: false,
        message: 'An error occurred. Please try again.'
      };
    }
  }
  async resetPassword(token: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In production, you would verify the reset token
      console.log('Reset token received:', token);
      
      if (newPassword.length < 6) {
        return {
          success: false,
          message: 'Password must be at least 6 characters long.'
        };
      }

      return {
        success: true,
        message: 'Password has been reset successfully.'
      };

    } catch (error) {
      console.error('Reset password error:', error);
      return {
        success: false,
        message: 'An error occurred. Please try again.'
      };
    }
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          message: 'You must be logged in to change your password.'
        };
      }

      // Find user in database
      const dbUser = this.users.find(u => u.id === user.id);
      if (!dbUser || !dbUser.password) {
        return {
          success: false,
          message: 'User not found.'
        };
      }

      // Verify current password
      if (!this.verifyPassword(currentPassword, this.hashPassword(dbUser.password))) {
        return {
          success: false,
          message: 'Current password is incorrect.'
        };
      }

      if (newPassword.length < 6) {
        return {
          success: false,
          message: 'New password must be at least 6 characters long.'
        };
      }

      // Update password
      dbUser.password = this.hashPassword(newPassword);

      return {
        success: true,
        message: 'Password changed successfully.'
      };

    } catch (error) {
      console.error('Change password error:', error);
      return {
        success: false,
        message: 'An error occurred. Please try again.'
      };
    }
  }
  async updateProfile(updates: Partial<User>): Promise<User> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        throw new Error('User not found.');
      }

      // Find user in database
      const dbUser = this.users.find(u => u.id === user.id);
      if (!dbUser) {
        throw new Error('User not found.');
      }

      // Update user data
      Object.assign(dbUser, updates);
      
      // Update last modified timestamp
      dbUser.lastLogin = new Date().toISOString();

      // Remove password from user object for storage
      const { password: _, ...userWithoutPassword } = dbUser;

      // Update storage
      const rememberMe = this.getFromStorage(this.REMEMBER_KEY);
      this.saveToStorage(this.USER_KEY, userWithoutPassword, rememberMe);

      console.log('Profile updated successfully:', userWithoutPassword);
      return userWithoutPassword;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }

  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }
  getToken(): string | null {
    return this.getFromStorage(this.TOKEN_KEY);
  }
}

export const enhancedAuthService = new EnhancedAuthService();
export { EnhancedAuthService as AuthService };