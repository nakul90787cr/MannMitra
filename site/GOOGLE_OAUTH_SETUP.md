# Google OAuth Setup Guide for MannMitra

## 🔧 Fixing the "401 OAuth client was not found" Error

This error occurs when your Google OAuth credentials are not properly configured. Follow these steps to resolve it:

### Step 1: Get Your Google OAuth Credentials

1. **Go to Google Cloud Console**: https://console.cloud.google.com/
2. **Create/Select Project**: Create a new project or select an existing one
3. **Enable Required APIs**:
   - Go to "APIs & Services" → "Library"
   - Search and enable "Google+ API" (or "People API" for newer projects)
   - Also enable "Google OAuth 2.0 API"

4. **Create OAuth Credentials**:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - If prompted, configure the OAuth consent screen first

5. **Configure OAuth Consent Screen**:
   - Choose "External" for testing (or "Internal" if you're using Google Workspace)
   - Fill in:
     - App name: "MannMitra" (or your app name)
     - User support email: Your email
     - Developer contact: Your email
   - Add scopes:
     - `.../auth/userinfo.email`
     - `.../auth/userinfo.profile`
   - Add test users if in testing mode

6. **Set Up Client ID**:
   - Application type: "Web application"
   - Name: "MannMitra Web Client"
   - **Important**: Add these Authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google` (for development)
     - `https://yourdomain.com/api/auth/callback/google` (for production)

7. **Copy Your Credentials**:
   - Client ID: Copy this value
   - Client Secret: Copy this value (keep it secure!)

### Step 2: Update Your Environment File

Replace the placeholder values in your `.env.local` file:

```env
# Replace these with your actual credentials
GOOGLE_CLIENT_ID=your-actual-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-actual-client-secret
```

### Step 3: Verify Your Setup

After updating your credentials:

1. **Restart your development server**:
   ```bash
   npm run dev
   ```

2. **Check the status**:
   Visit: http://localhost:3000/api/auth/google-status
   
   You should see:
   ```json
   {
     "enabled": true,
     "hasClientId": true,
     "hasClientSecret": true
   }
   ```

3. **Test the sign-in**:
   - Go to http://localhost:3000/signup
   - Click "Sign up with Google"
   - You should be redirected to Google's OAuth page

### Common Issues and Solutions

#### 1. "401 OAuth client was not found"
**Cause**: Invalid or missing Client ID
**Solution**: 
- Verify your Client ID is correct (ends with `.apps.googleusercontent.com`)
- Check that you've enabled the Google+ API or People API
- Ensure the credentials are saved in `.env.local`

#### 2. "redirect_uri_mismatch"
**Cause**: Wrong redirect URI configured
**Solution**:
- In Google Cloud Console, verify your redirect URIs include:
  - `http://localhost:3000/api/auth/callback/google`
- Make sure there are no typos in the URI

#### 3. "This app isn't verified"
**Cause**: OAuth consent screen not verified
**Solution**:
- For development: Add your email as a test user
- For production: Complete the verification process in Google Cloud Console

#### 4. API Not Enabled
**Cause**: Required APIs not enabled
**Solution**:
- Enable Google+ API (or People API)
- Enable Google OAuth 2.0 API

### Security Best Practices

1. **Never commit credentials to git**
2. **Use different credentials for production**
3. **Set up proper domain verification for production**
4. **Use environment variables, never hardcode credentials**
5. **Regularly rotate your client secrets**

### Next Steps

Once you have your Google OAuth working:

1. Test the complete user flow
2. Set up proper session handling
3. Configure user profile creation
4. Add error handling for edge cases
5. Set up monitoring and logging

### Need Help?

If you're still experiencing issues:

1. Check the browser console for detailed error messages
2. Verify your credentials are correctly copied
3. Ensure all required APIs are enabled
4. Check that your redirect URIs match exactly
5. Review the NextAuth.js documentation: https://next-auth.js.org/providers/google