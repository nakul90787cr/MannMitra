# Simple Google OAuth Setup - Manual Instructions
Write-Host "🚀 Google OAuth Setup Instructions" -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Green
Write-Host ""

Write-Host "❌ The issue: You're using demo/fake Google OAuth credentials" -ForegroundColor Red
Write-Host "✅ The solution: You need REAL Google OAuth credentials" -ForegroundColor Green
Write-Host ""

Write-Host "📋 Step-by-step to get real Google OAuth credentials:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Go to: https://console.cloud.google.com/" -ForegroundColor Yellow
Write-Host "2. Sign in with your Google account" -ForegroundColor Yellow
Write-Host "3. Create a new project (or select existing)" -ForegroundColor Yellow
Write-Host "4. Enable these APIs:" -ForegroundColor Yellow
Write-Host "   - Google+ API" -ForegroundColor White
Write-Host "   - Google OAuth 2.0 API" -ForegroundColor White
Write-Host "5. Go to: APIs & Services → Credentials" -ForegroundColor Yellow
Write-Host "6. Click: 'Create Credentials' → 'OAuth 2.0 Client ID'" -ForegroundColor Yellow
Write-Host "7. Configure OAuth consent screen if prompted" -ForegroundColor Yellow
Write-Host "8. Set Application type to 'Web application'" -ForegroundColor Yellow
Write-Host "9. Add Authorized redirect URI:" -ForegroundColor Yellow
Write-Host "   http://localhost:3000/api/auth/callback/google" -ForegroundColor White
Write-Host "10. Copy your Client ID and Client Secret" -ForegroundColor Yellow
Write-Host ""

Write-Host "📝 After getting your credentials:" -ForegroundColor Cyan
Write-Host "1. Open .env.local in your editor" -ForegroundColor White
Write-Host "2. Replace these lines:" -ForegroundColor White
Write-Host "   GOOGLE_CLIENT_ID=1045673755945-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com" -ForegroundColor Red
Write-Host "   GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz123456" -ForegroundColor Red
Write-Host "3. With your real credentials:" -ForegroundColor White
Write-Host "   GOOGLE_CLIENT_ID=YOUR_REAL_CLIENT_ID" -ForegroundColor Green
Write-Host "   GOOGLE_CLIENT_SECRET=YOUR_REAL_CLIENT_SECRET" -ForegroundColor Green
Write-Host "4. Save the file" -ForegroundColor White
Write-Host "5. Restart your development server" -ForegroundColor White
Write-Host ""

Write-Host "🔍 Current status check:" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/auth/google-status" -Method GET -UseBasicParsing
    $status = $response.Content | ConvertFrom-Json
    Write-Host "Server Status: $($status.enabled)" -ForegroundColor $(if ($status.enabled) { "Yellow" } else { "Red" })
    Write-Host "Note: Status shows 'true' but credentials are fake" -ForegroundColor Yellow
} catch {
    Write-Host "❌ Development server not running" -ForegroundColor Red
}

Write-Host ""
Write-Host "❗ IMPORTANT: The demo credentials I used are NOT real!" -ForegroundColor Red
Write-Host "❗ You MUST get your own Google OAuth credentials from Google Cloud Console" -ForegroundColor Red
Write-Host ""
Write-Host "Once you update with real credentials, Google OAuth will work properly!" -ForegroundColor Green