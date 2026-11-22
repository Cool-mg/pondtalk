# Rebuilds the web app, packs it into the Android app, and installs it in BlueStacks.
# Run from the froggy folder:  powershell -ExecutionPolicy Bypass -File .\build-apk.ps1
# Needs: JDK 17 (JAVA_HOME), Android SDK, BlueStacks running with ADB turned on.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$adb = "C:\Program Files\BlueStacks_nxt\HD-Adb.exe"

Write-Host "1/4 Building web app..." -ForegroundColor Cyan
npm run build | Out-Null
Write-Host "2/4 Syncing into the Android project..." -ForegroundColor Cyan
npx cap sync android | Out-Null
Write-Host "3/4 Building APK (Gradle)..." -ForegroundColor Cyan
Push-Location android
.\gradlew.bat assembleDebug --no-daemon -q
if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Gradle build failed" }
Pop-Location
$apk = "android\app\build\outputs\apk\debug\app-debug.apk"

# Find the BlueStacks adb port (defaults to 5555).
$conf = "C:\ProgramData\BlueStacks_nxt\bluestacks.conf"
$adbPort = "5555"
if (Test-Path $conf) {
  $m = Select-String -Path $conf -Pattern 'bst\.instance\.[^.]+\.adb_port="(\d+)"' | Select-Object -First 1
  if ($m) { $adbPort = $m.Matches[0].Groups[1].Value }
}
$dev = "127.0.0.1:$adbPort"
& $adb connect $dev | Out-Null
if ((& $adb -s $dev get-state 2>$null) -ne "device") { & $adb kill-server | Out-Null; Start-Sleep 2; & $adb connect $dev | Out-Null; Start-Sleep 3 }

Write-Host "4/4 Installing into BlueStacks ($dev)..." -ForegroundColor Cyan
# -r keeps your saved progress; it is stored inside the app and survives updates.
& $adb -s $dev install -r $apk
& $adb -s $dev shell monkey -p com.pondtalk.app -c android.intent.category.LAUNCHER 1 | Out-Null
Write-Host "Done. Pondtalk is installed and open in BlueStacks." -ForegroundColor Green
