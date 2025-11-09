# Simple Google OAuth Setup Script
# This script helps you set up Google OAuth credentials

Write-Host "🚀 Google OAuth Setup Utility" -ForegroundColor Green
Write-Host "=============================" -ForegroundColor Green
Write-Host ""

# Check if .env.local exists
if (Test-Path ".env.local") {
    Write-Host "✅ Found .env.local file" -ForegroundColor Green
} else {
    Write-Host "❌ .env.local file not found. Creating one..." -ForegroundColor Yellow
    New-Item -ItemType File -Path ".env.local" -Force
}

Write-Host ""
Write-Host "🔧 Google OAuth Setup Options:" -ForegroundColor Cyan
Write-Host "1. I have my own Google OAuth credentials" -ForegroundColor White
Write-Host "2. I need to create Google OAuth credentials (guide)" -ForegroundColor White
Write-Host "3. Check current status" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-3)"

if ($choice -eq "1") {
    Write-Host ""
    Write-Host "📋 Enter your Google OAuth credentials:" -ForegroundColor Cyan
    $clientId = Read-Host "Google Client ID"
    $clientSecret = Read-Host "Google Client Secret"
    
    if ($clientId -and $clientSecret) {
        # Create backup
        if (Test-Path ".env.local") {
            Copy-Item ".env.local" ".env.local.backup" -Force
            Write-Host "✅ Created backup: .env.local.backup" -ForegroundColor Green
        }
        
        # Create new .env.local
        $envContent = @"
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=demo-secret-key-change-in-production

# Google OAuth Configuration
GOOGLE_CLIENT_ID=$clientId
GOOGLE_CLIENT_SECRET=$clientSecret
"@
        $envContent | Out-File -FilePath ".env.local" -Encoding UTF8
        
        Write-Host ""
        Write-Host "✅ Google OAuth credentials updated!" -ForegroundColor Green
        Write-Host "🔄 Please restart your development server" -ForegroundColor Yellow
    } else {
        Write-Host "❌ Invalid credentials provided" -ForegroundColor Red
    }
} elseif ($choice -eq "2") {
    Write-Host ""
    Write-Host "📖 Google OAuth Setup Guide:" -ForegroundColor Cyan
    Write-Host "1. Go to https://console.cloud.google.com/" -ForegroundColor White
    Write-Host "2. Create a new project or select existing one" -ForegroundColor White
    Write-Host "3. Enable Google+ API and Google OAuth 2.0 API" -ForegroundColor White
    Write-Host "4. Go to APIs and Services - Credentials" -ForegroundColor White
    Write-Host "5. Click 'Create Credentials' - 'OAuth 2.0 Client ID'" -ForegroundColor White
    Write-Host "6. Set Application type to 'Web application'" -ForegroundColor White
    Write-Host "7. Add redirect URI: http://localhost:3000/api/auth/callback/google" -ForegroundColor White
    Write-Host "8. Copy your Client ID and Client Secret" -ForegroundColor White
    Write-Host ""
    Write-Host "After getting your credentials, run this script again and choose option 1" -ForegroundColor Yellow
} elseif ($choice -eq "3") {
    Write-Host ""
    Write-Host "📊 Current Status:" -ForegroundColor Cyan
    
    if (Test-Path ".env.local") {
        $content = Get-Content ".env.local" -Raw
        if ($content -match "GOOGLE_CLIENT_ID=.*your-google-client-id.*") {
            Write-Host "❌ Using placeholder credentials" -ForegroundColor Red
        } elseif ($content -match "GOOGLE_CLIENT_ID=.*demo.*") {
            Write-Host "⚠️  Using demo credentials (not real)" -ForegroundColor Yellow
        } elseif ($content -match "GOOGLE_CLIENT_ID=.*apps\.googleusercontent\.com") {
            Write-Host "✅ Using real Google OAuth credentials" -ForegroundColor Green
        } else {
            Write-Host "❓ Unknown credential status" -ForegroundColor Gray
        }
    } else {
        Write-Host "❌ No .env.local file found" -ForegroundColor Red
    }
    
    # Test server status
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000/api/auth/google-status" -Method GET -UseBasicParsing
        $status = $response.Content | ConvertFrom-Json
        Write-Host "Server Status: $($response.StatusCode)" -ForegroundColor $(if ($status.enabled) { "Green" } else { "Red" })
        Write-Host "Google Auth Enabled: $($status.enabled)" -ForegroundColor $(if ($status.enabled) { "Green" } else { "Red" })
    } catch {
        Write-Host "❌ Development server not running" -ForegroundColor Red
        Write-Host "Start it with: npm run dev" -ForegroundColor Yellow
    }
} else {
    Write-Host "❌ Invalid choice" -ForegroundColor Red
}

Write-Host ""
Write-Host "Setup complete!" -ForegroundColor Green