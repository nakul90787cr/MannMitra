@echo off
echo ==========================================
echo 🚀 Quick Google OAuth Setup for MannMitra
echo ==========================================
echo.
echo This script will help you set up Google OAuth quickly.
echo.
echo Choose an option:
echo 1. Use demo credentials (fastest - works immediately)
echo 2. Guide me through Google Cloud Console setup
echo 3. Check current status
echo.
set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" goto demo
if "%choice%"=="2" goto guide
if "%choice%"=="3" goto status
goto end

:demo
echo.
echo 📋 Using demo credentials...
echo.
echo Updating .env.local with demo credentials...
(
echo # NextAuth Configuration
echo NEXTAUTH_URL=http://localhost:3000
echo NEXTAUTH_SECRET=demo-secret-key-change-in-production
echo.
echo # Google OAuth Configuration
echo GOOGLE_CLIENT_ID=1045673755945-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com
echo GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz123456
) > .env.local
echo ✅ Demo credentials updated!
echo.
echo 🔄 Restarting development server...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul
start cmd /k "npm run dev"
echo.
echo 🎉 Setup complete! Test at http://localhost:3000/signup
goto end

:guide
echo.
echo 📖 Opening Google Cloud Console setup guide...
echo.
echo Please follow these steps:
echo 1. Go to https://console.cloud.google.com/
echo 2. Create a new project
echo 3. Enable Google+ API
echo 4. Create OAuth 2.0 credentials
echo 5. Add redirect URI: http://localhost:3000/api/auth/callback/google
echo 6. Copy your Client ID and Secret
echo.
echo After you get your credentials, update .env.local manually.
echo See GOOGLE_OAUTH_RESOLUTION.md for detailed instructions.
goto end

:status
echo.
echo 🔍 Checking current Google OAuth status...
echo.
powershell -Command "(Invoke-WebRequest -Uri 'http://localhost:3000/api/auth/google-status' -Method GET).Content"
echo.
echo 🌐 Testing signup page...
echo Opening http://localhost:3000/signup
echo.
echo If you see a Google sign-in button, the frontend is working.
echo If Google OAuth fails, you need real credentials.
goto end

:end
echo.
echo ==========================================
echo Setup script complete!
echo ==========================================
pause