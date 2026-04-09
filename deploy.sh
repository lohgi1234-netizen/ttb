#!/bin/bash

# TTB Workout App Deployment Script
# This script helps deploy the app to Railway

echo "🚀 TTB Workout App Deployment Script"
echo "===================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Login to Railway
echo "🔐 Logging into Railway..."
railway login

# Check if project exists, create if not
if ! railway list | grep -q "ttb-workout-app"; then
    echo "📁 Creating Railway project..."
    railway create ttb-workout-app --team personal
fi

# Link to project
echo "🔗 Linking to Railway project..."
railway link

# Set environment variables
echo "⚙️ Setting environment variables..."
echo "Enter your MongoDB Atlas connection string:"
read -r mongodb_uri
railway variables set MONGODB_URI="$mongodb_uri"

echo "Enter your JWT secret (press enter for auto-generated):"
read -r jwt_secret
if [ -z "$jwt_secret" ]; then
    jwt_secret=$(openssl rand -hex 32)
    echo "Generated JWT secret: $jwt_secret"
fi
railway variables set JWT_SECRET="$jwt_secret"

echo "Enter your Google Maps API key:"
read -r maps_key
railway variables set GOOGLE_MAPS_API_KEY="$maps_key"

railway variables set NODE_ENV="production"

# Deploy
echo "🚀 Deploying to Railway..."
railway up

# Get the URL
echo "🌐 Getting deployment URL..."
railway domain

echo "✅ Deployment complete!"
echo "🎉 Your TTB Workout App is now live!"
echo "📱 Share the URL with friends and family!"