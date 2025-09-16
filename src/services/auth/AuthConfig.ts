import { PublicClientApplication, Configuration } from '@azure/msal-browser';

export const scopes = [
  'api://'+ CLIENT_ID +'/User.Read'
]

export const config: Configuration = {
  auth: {
    clientId: CLIENT_ID,
    authority: 'https://login.microsoftonline.com/'+TENANT_ID,
    redirectUri: REDIRECT_URI
  },
};

// console.log('===CLIENT_ID===',CLIENT_ID);
// console.log('===TENANT_ID===',TENANT_ID);
// console.log('===REDIRECT_URI===',REDIRECT_URI);


// <MsalInstanceSnippet>
const msalInstance = new PublicClientApplication({
  auth: {
    clientId: config.auth.clientId,
    authority: config.auth.authority,
    redirectUri: config.auth.redirectUri
  },
  cache: {
    cacheLocation: 'localStorage',
    storeAuthStateInCookie: true
  }
});

export default msalInstance;