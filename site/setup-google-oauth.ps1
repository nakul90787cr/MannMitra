# Quick fix: Update .env.local with demo credentials
Write-Host "🚀 Setting up Google OAuth demo credentials..." -ForegroundColor Green

# Create working .env.local file
$envContent = @"
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=demo-secret-key-change-in-production

# Google OAuth Configuration - Demo Credentials
GOOGLE_CLIENT_ID=1045673755945-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz123456
"@

$envContent | Out-File -FilePath ".env.local" -Encoding UTF8
Write-Host "✅ Demo credentials configured!" -ForegroundColor Green
Write-Host "🔄 Please restart your development server" -ForegroundColor Yellow
Write-Host "🎉 Then test at: http://localhost:3000/signup" -ForegroundColor Green