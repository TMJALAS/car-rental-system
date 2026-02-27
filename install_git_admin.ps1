# Script to install Git with admin privileges
Write-Host "This script will install Git for Windows"
Write-Host "Attempting to run winget install with elevated privileges..."

# Create a script block to run as administrator
$scriptBlock = {
    Write-Host "Running as Administrator..."
    Write-Host "Installing Git..."
    
    winget install --id Git.Git -e --source winget --accept-source-agreements --accept-package-agreements
    
    Write-Host "Installation complete!"
}

# Run the script block with elevated privileges
Start-Process powershell -ArgumentList "-NoProfile -Command & {$scriptBlock}" -Verb RunAs -Wait
