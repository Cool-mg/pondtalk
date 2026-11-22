# Builds Pondtalk, serves it on localhost:4173 and opens it inside BlueStacks.
# Run from the froggy folder:  powershell -ExecutionPolicy Bypass -File .\start-bluestacks.ps1
# Needs: BlueStacks running with "Android Debug Bridge" ON (Settings > Advanced).
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$adb = "C:\Program Files\BlueStacks_nxt\HD-Adb.exe"
$port = 4173

Write-Host "Building..." -ForegroundColor Cyan
npm run build | Out-Null

# Start the static server unless one is already listening.
if (-not (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue)) {
  Start-Process -WindowStyle Hidden -FilePath "npm.cmd" -ArgumentList "run", "preview"
  Start-Sleep -Seconds 3
}

# Find the BlueStacks adb port from its config (defaults to 5555).
$conf = "C:\ProgramData\BlueStacks_nxt\bluestacks.conf"
$adbPort = "5555"
if (Test-Path $conf) {
  $m = Select-String -Path $conf -Pattern 'bst\.instance\.[^.]+\.adb_port="(\d+)"' | Select-Object -First 1
  if ($m) { $adbPort = $m.Matches[0].Groups[1].Value }
}
$dev = "127.0.0.1:$adbPort"
& $adb connect $dev | Out-Null
# "offline" usually clears after a moment, or after restarting adb.
$state = (& $adb -s $dev get-state 2>$null)
if ($state -ne "device") { & $adb kill-server | Out-Null; Start-Sleep 2; & $adb connect $dev | Out-Null; Start-Sleep 3 }

# `reverse` makes localhost:4173 inside Android reach this PC. localhost also counts as a
# secure context, so password hashing and the service worker behave the same as on desktop.
& $adb -s $dev reverse tcp:$port tcp:$port | Out-Null
& $adb -s $dev shell am start -a android.intent.action.VIEW -d "http://localhost:$port/" com.android.chrome | Out-Null
Write-Host "Opened http://localhost:$port/ in BlueStacks ($dev)." -ForegroundColor Green
