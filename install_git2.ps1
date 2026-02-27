# Try using BITS to download Git
Write-Host "Attempting to download Git using BITS..."

try {
    Import-Module BitsTransfer
    
    $url = "https://github.com/git-for-windows/git/releases/download/v2.47.1.windows.2/Git-2.47.1.2-64-bit.exe"
    $output = "C:\git-installer.exe"
    
    Start-BitsTransfer -Source $url -Destination $output -DisplayName "Downloading Git" -Priority High
    
    Write-Host "Download complete!"
    Write-Host "File size: $((Get-Item $output).Length) bytes"
    
} catch {
    Write-Host "BITS transfer failed: $_"
    Write-Host "Trying alternative method..."
    
    # Alternative: Try with Invoke-WebRequest again but with different settings
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $ProgressPreference = 'SilentlyContinue'
    
    try {
        Invoke-WebRequest -Uri $url -OutFile $output -UseBasicParsing
        Write-Host "Download complete with alternative method!"
        Write-Host "File size: $((Get-Item $output).Length) bytes"
    } catch {
        Write-Host "Alternative method also failed: $_"
    }
}
