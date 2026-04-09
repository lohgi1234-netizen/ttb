@echo off
REM TTB Workout App Deployment Script for Windows
REM This script helps deploy the app to Railway

echo 🚀 TTB Workout App Deployment Script
echo ====================================
echo.

REM Check if Railway CLI is installed
railway --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Railway CLI not found. Installing...
    npm install -g @railway/cli
)

REM Login to Railway
echo 🔐 Logging into Railway...
railway login

REM Check if project exists, create if not
railway list | findstr "ttb-workout-app" >nul
if %errorlevel% neq 0 (
    echo 📁 Creating Railway project...
    railway create ttb-workout-app --team personal
)

REM Link to project
echo 🔗 Linking to Railway project...
railway link

REM Set environment variables
echo ⚙️ Setting environment variables...
echo.

set /p mongodb_uri="Enter your MongoDB Atlas connection string: "
railway variables set MONGODB_URI="%mongodb_uri%"

set /p jwt_secret="Enter your JWT secret (press enter for auto-generated): "
if "%jwt_secret%"=="" (
    REM Generate random JWT secret
    set jwt_secret=%random%%random%%random%%random%
    echo Generated JWT secret: %jwt_secret%
)
railway variables set JWT_SECRET="%jwt_secret%"

set /p maps_key="Enter your Google Maps API key: "
railway variables set GOOGLE_MAPS_API_KEY="%maps_key%"

railway variables set NODE_ENV="production"

REM Deploy
echo 🚀 Deploying to Railway...
railway up

REM Get the URL
echo 🌐 Getting deployment URL...
railway domain

echo ✅ Deployment complete!
echo 🎉 Your TTB Workout App is now live!
echo 📱 Share the URL with friends and family!
echo.
pause