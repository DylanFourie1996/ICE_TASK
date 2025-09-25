Write-Host "🔑 Generating SSL certificate with OpenSSL..." -ForegroundColor Yellow

# Set backend folder explicitly
$backendPath = "C:\ICE_TASK\Backend"

$certDir = "$backendPath\certs"
if (-Not (Test-Path $certDir)) {
    mkdir $certDir | Out-Null
}
cd $certDir

openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 -subj "/C=US/ST=CA/L=Dev/O=MyCompany/CN=localhost"

Write-Host " SSL certificate generated at $certDir (key.pem + cert.pem)" -ForegroundColor Green
