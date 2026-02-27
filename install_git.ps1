# Download Git for Windows
$url = "https://github.com/git-for-windows/git/releases/download/v2.47.1.windows.2/Git-2.47.1.2-64-bit.exe"
$output = "C:\git-installer.exe"

Write-Host "Downloading Git..."

try {
    $webClient = New-Object System.Net.WebClient
    $webClient.DownloadFile($url, $output)
    Write-Host "Download complete. File saved to $output"
    
    if (Test-Path $output) {
        Write-Host "Starting Git installer..."
        Start-Process -FilePath $output -ArgumentList "/VERYSILENT /NORESTART" -Wait
        Write-Host "Git installation complete!"
    }
} catch {
    Write-Host "Error: $_"
}
