@echo off
echo ==============================================
echo Building Web App...
echo ==============================================
call npm run build

echo.
echo ==============================================
echo Installing @capacitor/android...
echo ==============================================
call npm install @capacitor/android

echo.
echo ==============================================
echo Adding Android Platform...
echo ==============================================
call npx cap add android

echo.
echo ==============================================
echo Syncing Assets...
echo ==============================================
call npx cap sync

echo.
echo ==============================================
echo Building APK with Gradle...
echo ==============================================
cd android
call gradlew.bat assembleDebug
cd ..

echo.
echo ==============================================
echo Build Process Complete!
echo ==============================================
echo Your APK should be located at:
echo android\app\build\outputs\apk\debug\app-debug.apk
pause
