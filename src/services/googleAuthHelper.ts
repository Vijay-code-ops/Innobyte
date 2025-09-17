import { enhancedAuthService } from './enhancedAuthService';

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
}

class GoogleAuthHelper {
  private clientId: string;
  private isInitialized = false;

  constructor() {
    this.clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    console.log('🔧 Google Client ID:', this.clientId ? 'Set' : 'Not set');
    if (!this.clientId) {
      throw new Error('Google Client ID not configured. Please set VITE_GOOGLE_CLIENT_ID in your .env file.');
    }
  }

  // Initialize Google OAuth
  async initializeGoogleAuth(): Promise<void> {
    if (this.isInitialized) return;

    return new Promise((resolve, reject) => {
      // Check if Google script is already loaded
      if (window.google && window.google.accounts) {
        try {
          // Initialize Google Identity Services
          window.google.accounts.id.initialize({
            client_id: this.clientId,
            callback: this.handleGoogleCredentialResponse.bind(this),
            auto_select: false,
            cancel_on_tap_outside: true
          });
          this.isInitialized = true;
          console.log('🔧 Google OAuth initialized successfully');
          resolve();
        } catch (error) {
          console.error('Failed to initialize Google OAuth:', error);
          reject(error);
        }
        return;
      }

      // Load Google Identity Services script
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;

      script.onload = () => {
        if (window.google) {
          try {
            // Initialize Google Identity Services
            window.google.accounts.id.initialize({
              client_id: this.clientId,
              callback: this.handleGoogleCredentialResponse.bind(this),
              auto_select: false,
              cancel_on_tap_outside: true
            });
            this.isInitialized = true;
            console.log('🔧 Google OAuth initialized successfully');
            resolve();
          } catch (error) {
            console.error('Failed to initialize Google OAuth:', error);
            reject(error);
          }
        } else {
          reject(new Error('Google Identity Services not loaded'));
        }
      };

      script.onerror = () => {
        reject(new Error('Failed to load Google Identity Services script'));
      };

      document.head.appendChild(script);
    });
  }

  // Handle Google OAuth credential response
  private async handleGoogleCredentialResponse(response: any) {
    try {
      if (!response.credential) {
        throw new Error('No credential received from Google');
      }

      // Decode the JWT token to get user info
      const payload = JSON.parse(atob(response.credential.split('.')[1]));

      const googleUser = {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        given_name: payload.given_name,
        family_name: payload.family_name,
      };

      // Authenticate with our backend using the Google user info
      const result = await this.authenticateWithBackend(googleUser);

      if (result.success && result.user && result.token) {
        // Dispatch custom event for AuthContext to handle
        window.dispatchEvent(new CustomEvent('google-auth-success', {
          detail: {
            user: result.user,
            token: result.token
          }
        }));
      } else {
        throw new Error(result.error || 'Authentication failed');
      }
    } catch (error) {
      console.error('Google authentication error:', error);
      window.dispatchEvent(new CustomEvent('google-auth-error', {
        detail: { error: error instanceof Error ? error.message : 'Authentication failed' }
      }));
    }
  }

  // Authenticate with backend using Google user info
  private async authenticateWithBackend(googleUser: GoogleUser): Promise<{ success: boolean; user?: any; token?: string; error?: string }> {
    try {
      // Check if user exists, if not create them
      const userData = {
        name: googleUser.name,
        email: googleUser.email,
        password: `google-oauth-${googleUser.id}`, // Generate a unique password for Google users
        confirmPassword: `google-oauth-${googleUser.id}`,
        provider: 'google' as const,
        avatar: googleUser.picture,
        googleId: googleUser.id
      };

      // Try to register first
      let result = await enhancedAuthService.register(userData);

      // If user already exists, try to login
      if (!result.success && result.error?.includes('already exists')) {
        result = await enhancedAuthService.login({
          email: googleUser.email,
          password: userData.password,
          rememberMe: true
        });
      }

      if (result.success && result.user && result.token) {
        // Update user with Google provider info
        const updatedUser = {
          ...result.user,
          provider: 'google',
          avatar: googleUser.picture,
          googleId: googleUser.id
        };

        return {
          success: true,
          user: updatedUser,
          token: result.token
        };
      } else {
        return {
          success: false,
          error: result.error || 'Authentication failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Authentication failed'
      };
    }
  }

  // Handle Google OAuth sign-in popup
  async signInWithGooglePopup(): Promise<{ user: any; token: string }> {
    if (!this.isInitialized) {
      await this.initializeGoogleAuth();
    }

    return new Promise((resolve, reject) => {
      // Set up event listeners for authentication result
      const handleSuccess = (event: CustomEvent) => {
        window.removeEventListener('google-auth-success', handleSuccess as EventListener);
        window.removeEventListener('google-auth-error', handleError as EventListener);
        resolve(event.detail);
      };

      const handleError = (event: CustomEvent) => {
        window.removeEventListener('google-auth-success', handleSuccess as EventListener);
        window.removeEventListener('google-auth-error', handleError as EventListener);
        reject(new Error(event.detail.error));
      };

      window.addEventListener('google-auth-success', handleSuccess as EventListener);
      window.addEventListener('google-auth-error', handleError as EventListener);

      // Trigger Google sign-in using renderButton with a hidden element
      try {
        // Create a temporary hidden element for the Google button
        const tempButton = document.createElement('div');
        tempButton.style.display = 'none';
        document.body.appendChild(tempButton);

        // Render the Google button and immediately click it
        window.google.accounts.id.renderButton(tempButton, {
          theme: 'outline',
          size: 'large',
          type: 'standard',
          text: 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'left'
        });

        // Find the rendered button and click it
        setTimeout(() => {
          const googleButton = tempButton.querySelector('div[role="button"]') as HTMLElement;
          if (googleButton) {
            googleButton.click();
          } else {
            // Fallback: try to find any clickable element
            const clickableElement = tempButton.querySelector('*') as HTMLElement;
            if (clickableElement) {
              clickableElement.click();
            }
          }

          // Clean up the temporary element
          setTimeout(() => {
            document.body.removeChild(tempButton);
          }, 1000);
        }, 100);

      } catch (error) {
        console.error('Failed to trigger Google sign-in:', error);
        reject(new Error('Failed to initiate Google sign-in'));
      }

      // Timeout after 30 seconds
      setTimeout(() => {
        window.removeEventListener('google-auth-success', handleSuccess as EventListener);
        window.removeEventListener('google-auth-error', handleError as EventListener);
        reject(new Error('Google authentication timeout'));
      }, 30000);
    });
  }

  // Sign out from Google
  async signOutFromGoogle(): Promise<void> {
    if (window.google && window.google.accounts) {
      window.google.accounts.id.disableAutoSelect();
      // Note: Google doesn't provide a direct sign-out method for Identity Services
      // The user will need to sign out from their Google account separately
    }
  }

  // Check if Google Auth is available
  isGoogleAuthAvailable(): boolean {
    return !!(typeof window !== 'undefined' && window.google && this.clientId);
  }

  // Render Google sign-in button
  renderGoogleButton(elementId: string, options: any = {}): void {
    if (!this.isInitialized) {
      this.initializeGoogleAuth().then(() => {
        this.doRenderButton(elementId, options);
      });
    } else {
      this.doRenderButton(elementId, options);
    }
  }

  private doRenderButton(elementId: string, options: any = {}): void {
    const element = document.getElementById(elementId);
    if (element && window.google) {
      window.google.accounts.id.renderButton(element, {
        theme: options.theme || 'outline',
        size: options.size || 'large',
        type: options.type || 'standard',
        text: options.text || 'signin_with',
        shape: options.shape || 'rectangular',
        logo_alignment: options.logo_alignment || 'left',
        ...options
      });
    }
  }
}

export const googleAuthHelper = new GoogleAuthHelper();
export default GoogleAuthHelper;
