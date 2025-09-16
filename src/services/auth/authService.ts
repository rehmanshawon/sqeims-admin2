import { AuthenticationResult, PublicClientApplication } from '@azure/msal-browser';
import { config, scopes } from './AuthConfig';

const msalInstance = new PublicClientApplication(config);

class AuthService {
  
  static async getAccesToken(): Promise<AuthenticationResult> {
    await msalInstance.initialize();
    const result = await msalInstance.loginPopup({
      scopes: scopes,
      prompt: 'select_account'
    });
    return result;
  }
}

export default AuthService;