import { enhancedAuthService } from './enhancedAuthService';

// Google OAuth Configuration
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'demo-google-client-id';
const GOOGLE_REDIRECT_URI = import.meta.env.VITE_GOOGLE_REDIRECT_URI || 'http://localhost:5174/auth/google/callback';
const IS_DEVELOPMENT = import.meta.env.DEV || GOOGLE_CLIENT_ID === 'demo-google-client-id';

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
}

export interface GoogleAuthResponse {
  access_token: string;
  id_token: string;
  scope: string;
  token_type: string;
  expires_in: number;
}

class GoogleAuthHelper {
  constructor() {
    // No longer need AuthService constructor since we use enhancedAuthService directly
  }

  // Initialize Google OAuth - with development mode support
  initializeGoogleAuth(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined') {
        reject(new Error('Google Auth can only be initialized in browser environment'));
        return;
      }

      // In development mode, just resolve immediately
      if (IS_DEVELOPMENT) {
        console.log('🔧 Development Mode: Google Auth initialized with mock implementation');
        resolve();
        return;
      }

      // Load Google Identity Services script only in production
      if (!document.getElementById('google-identity-script')) {
        const script = document.createElement('script');
        script.id = 'google-identity-script';
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Google Identity Services'));
        document.head.appendChild(script);
      } else {
        resolve();
      }
    });
  }

  // Generate Google OAuth URL
  generateGoogleAuthUrl(): string {
    const params = new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      redirect_uri: GOOGLE_REDIRECT_URI,
      response_type: 'code',
      scope: 'openid email profile',
      access_type: 'offline',
      prompt: 'consent',
      state: this.generateState(),
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  }
  // Handle Google OAuth popup - with development mode support
  async signInWithGooglePopup(): Promise<{ user: any; token: string }> {
    try {
      await this.initializeGoogleAuth();

      // Development mode - simulate Google authentication
      if (IS_DEVELOPMENT) {
        return await this.simulateGoogleAuth();
      }

      // Production mode - use real Google authentication
      return new Promise((resolve, reject) => {
        if (typeof window === 'undefined' || !window.google) {
          reject(new Error('Google Identity Services not available'));
          return;
        }

        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: async (response: any) => {
            try {
              const userInfo = await this.decodeGoogleToken(response.credential);
              const authResult = await this.handleGoogleUser(userInfo);
              resolve(authResult);
            } catch (error) {
              reject(error);
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        window.google.accounts.id.prompt((notification: any) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            // Fallback to popup
            window.google.accounts.id.renderButton(
              document.createElement('div'),
              {
                theme: 'outline',
                size: 'large',
                click_listener: () => {
                  window.google.accounts.id.prompt();
                }
              }
            );
          }
        });
      });
    } catch (error) {
      throw new Error(`Google sign-in failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Simulate Google authentication for development
  private async simulateGoogleAuth(): Promise<{ user: any; token: string }> {
    // Show a confirmation dialog to simulate user consent
    const confirmAuth = confirm(
      '🔧 Development Mode: Simulate Google Authentication?\n\n' +
      'This will create a demo Google user account.\n\n' +
      'Click OK to proceed with mock authentication.'
    );

    if (!confirmAuth) {
      throw new Error('Google authentication cancelled by user');
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Create mock Google user
    const mockGoogleUser: GoogleUser = {
      id: 'google_' + Date.now(),
      email: 'demo.user@gmail.com',
      name: 'Demo Google User',
      picture: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      given_name: 'Demo',
      family_name: 'User'
    };

    // Handle the mock user through our auth system
    return await this.handleGoogleUser(mockGoogleUser);
  }

  // Handle Google OAuth redirect
  async handleGoogleCallback(code: string): Promise<{ user: any; token: string }> {
    try {
      // Exchange authorization code for tokens
      const tokenResponse = await this.exchangeCodeForTokens(code);
      
      // Get user info from Google
      const userInfo = await this.getGoogleUserInfo(tokenResponse.access_token);
      
      // Handle user authentication in our system
      return await this.handleGoogleUser(userInfo);
    } catch (error) {
      throw new Error(`Google callback handling failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Exchange authorization code for tokens
  private async exchangeCodeForTokens(code: string): Promise<GoogleAuthResponse> {
    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: GOOGLE_CLIENT_ID,
        client_secret: import.meta.env.VITE_GOOGLE_CLIENT_SECRET || '',
        code,
        grant_type: 'authorization_code',
        redirect_uri: GOOGLE_REDIRECT_URI,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to exchange code for tokens');
    }

    return await response.json();
  }

  // Get user info from Google API
  private async getGoogleUserInfo(accessToken: string): Promise<GoogleUser> {
    const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get user info from Google');
    }

    return await response.json();
  }

  // Decode Google JWT token (for popup flow)
  private async decodeGoogleToken(credential: string): Promise<GoogleUser> {
    try {
      // Parse JWT token (basic parsing for demo - in production use a proper JWT library)
      const payload = credential.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      
      return {
        id: decoded.sub,
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture,
        given_name: decoded.given_name,
        family_name: decoded.family_name,
      };
    } catch (error) {
      throw new Error('Failed to decode Google token');
    }
  }
  // Handle Google user in our auth system
  private async handleGoogleUser(googleUser: GoogleUser): Promise<{ user: any; token: string }> {
    try {
      // Check if user already exists by looking in the mock database
      const existingUser = await this.findUserByEmail(googleUser.email);
      
      if (existingUser) {
        // User exists, generate token
        const token = await this.generateTokenForUser(existingUser);
        return {
          user: existingUser,
          token
        };
      } else {
        // Create new user account
        const newUser = await enhancedAuthService.register({
          name: googleUser.name,
          email: googleUser.email,
          password: this.generateRandomPassword(), // Generate random password for Google users
          confirmPassword: this.generateRandomPassword() // Same password for confirmation
        });

        if (newUser.success && newUser.user && newUser.token) {
          return {
            user: newUser.user,
            token: newUser.token
          };
        } else {
          throw new Error('Failed to create user account');
        }
      }
    } catch (error) {
      throw new Error(`Failed to handle Google user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Helper method to find user by email (simulating database lookup)
  private async findUserByEmail(email: string): Promise<any> {
    try {
      // Try to login with a dummy password to check if user exists
      const loginResult = await enhancedAuthService.login({
        email: email,
        password: 'dummy-password-for-google-users',
        rememberMe: false
      });
      
      // If login succeeds, user exists (this is a hack for demo purposes)
      // In production, you'd have a proper getUserByEmail method
      return loginResult.success ? loginResult.user : null;
    } catch (error) {
      return null; // User doesn't exist
    }
  }

  // Helper method to generate token for existing user
  private async generateTokenForUser(user: any): Promise<string> {
    // Re-login the user to get a fresh token
    const loginResult = await enhancedAuthService.login({
      email: user.email,
      password: 'google-oauth-user', // Special password for Google users
      rememberMe: true
    });
    
    return loginResult.token || '';
  }

  // Generate random state for OAuth
  private generateState(): string {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  }

  // Generate random password for Google users
  private generateRandomPassword(): string {
    return Math.random().toString(36).slice(-12) + 
           Math.random().toString(36).slice(-12);
  }
  // Sign out from Google
  async signOutFromGoogle(): Promise<void> {
    try {
      if (IS_DEVELOPMENT) {
        console.log('🔧 Development Mode: Google sign-out simulated');
        return;
      }

      if (typeof window !== 'undefined' && window.google) {
        window.google.accounts.id.disableAutoSelect();
      }
    } catch (error) {
      console.warn('Failed to sign out from Google:', error);
    }
  }
}

// Extend Window interface for Google Identity Services
declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          prompt: (callback?: any) => void;
          renderButton: (element: HTMLElement, config: any) => void;
          disableAutoSelect: () => void;
        };
      };
    };
  }
}

export const googleAuthHelper = new GoogleAuthHelper();
export default GoogleAuthHelper;