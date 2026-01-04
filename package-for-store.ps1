# Package Distill Extension for Chrome Web Store

Write-Host "`n🎯 Packaging Distill Extension for Chrome Web Store...`n" -ForegroundColor Cyan

# Check if dist folder exists
if (-not (Test-Path "dist")) {
    Write-Host "❌ dist folder not found. Running build first...`n" -ForegroundColor Red
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "`n❌ Build failed. Fix errors and try again.`n" -ForegroundColor Red
        exit 1
    }
}

# Create zip file
$zipPath = "distill-extension-v0.1.0.zip"
Write-Host "📦 Creating $zipPath..." -ForegroundColor Yellow

# Remove old zip if it exists
if (Test-Path $zipPath) {
    Remove-Item $zipPath
}

# Create zip from dist folder contents
Compress-Archive -Path "dist\*" -DestinationPath $zipPath

Write-Host "`n✅ Package created successfully!`n" -ForegroundColor Green
Write-Host "📦 File: $zipPath" -ForegroundColor Cyan
Write-Host "📊 Size: $((Get-Item $zipPath).Length / 1KB) KB`n" -ForegroundColor Cyan

Write-Host "🚀 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Go to https://chrome.google.com/webstore/devconsole"
Write-Host "   2. Click 'New Item'"
Write-Host "   3. Upload: $zipPath"
Write-Host "   4. Fill in store listing (see CHROME_STORE_PREP.md)"
Write-Host "   5. Submit for review`n"

Write-Host "📝 Don't forget:" -ForegroundColor Magenta
Write-Host "   • Take 3-5 screenshots of the extension in action"
Write-Host "   • Write a compelling description"
Write-Host "   • Add a privacy policy statement`n"
