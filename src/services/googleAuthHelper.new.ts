import { enhancedAuthService } from './enhancedAuthService';

// Development mode detection
const IS_DEVELOPMENT = import.meta.env.DEV || 
  import.meta.env.VITE_GOOGLE_CLIENT_ID === 'demo-google-client-id' ||
  !import.meta.env.VITE_GOOGLE_CLIENT_ID;

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
}

class GoogleAuthHelper {
  // Initialize Google OAuth
  async initializeGoogleAuth(): Promise<void> {
    if (IS_DEVELOPMENT) {
      console.log('🔧 Development Mode: Google Auth mock initialization');
      return Promise.resolve();
    }
    
    // Production Google Auth initialization would go here
    return Promise.resolve();
  }

  // Handle Google OAuth sign-in
  async signInWithGooglePopup(): Promise<{ user: any; token: string }> {
    if (IS_DEVELOPMENT) {
      return await this.simulateGoogleAuth();
    }
    
    // Production Google Auth would go here
    throw new Error('Google OAuth not configured for production');
  }

  // Simulate Google authentication for development
  private async simulateGoogleAuth(): Promise<{ user: any; token: string }> {
    // Show a confirmation dialog to simulate user consent
    const userChoice = confirm(
      '🚀 CyberBlog Demo Mode\n\n' +
      'Simulate Google Authentication?\n\n' +
      '✅ This will create a demo Google user account\n' +
      '🔧 Development mode - no real Google account needed\n\n' +
      'Click OK to proceed with mock authentication.'
    );

    if (!userChoice) {
      throw new Error('Google authentication cancelled by user');
    }

    // Simulate loading time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Create mock Google user data
    const mockGoogleUser = {
      name: 'Cyber Demo User',
      email: `demo.google.${Date.now()}@cyberblog.dev`,
      password: 'google-oauth-generated-password',
      confirmPassword: 'google-oauth-generated-password'
    };

    try {
      // Register the mock user through our auth system
      const result = await enhancedAuthService.register(mockGoogleUser);
      
      if (result.success && result.user && result.token) {
        // Update user to indicate Google provider
        const updatedUser = {
          ...result.user,
          provider: 'google',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
        };

        return {
          user: updatedUser,
          token: result.token
        };
      } else {
        throw new Error(result.error || 'Failed to create Google user account');
      }
    } catch (error) {
      // If user already exists, try to login instead
      if (error instanceof Error && error.message.includes('already exists')) {
        try {
          const loginResult = await enhancedAuthService.login({
            email: mockGoogleUser.email,
            password: mockGoogleUser.password,
            rememberMe: true
          });

          if (loginResult.success && loginResult.user && loginResult.token) {
            return {
              user: { ...loginResult.user, provider: 'google' },
              token: loginResult.token
            };
          }
        } catch (loginError) {
          console.error('Google auth fallback failed:', loginError);
        }
      }

      throw new Error(`Google authentication simulation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Sign out from Google
  async signOutFromGoogle(): Promise<void> {
    if (IS_DEVELOPMENT) {
      console.log('🔧 Development Mode: Google sign-out completed');
      return;
    }
    
    // Production Google sign-out would go here
  }

  // Check if Google Auth is available
  isGoogleAuthAvailable(): boolean {
    return IS_DEVELOPMENT || (typeof window !== 'undefined' && window.google);
  }
}

// Extend Window interface for Google Identity Services (for production)
declare global {
  interface Window {
    google?: {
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
