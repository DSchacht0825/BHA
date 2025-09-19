#!/bin/bash

# Bio Psychosocial Assessment Build Script
# This script builds the React application for production deployment

echo "🏥 Building Bio Psychosocial Assessment Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build the application
echo "🔨 Building the application..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "📁 Build files are in the 'build' directory"
    echo "🚀 You can now deploy the 'build' folder to Netlify or any static hosting service"

    # Check if build directory exists and show size
    if [ -d "build" ]; then
        BUILD_SIZE=$(du -sh build | cut -f1)
        echo "📊 Build size: $BUILD_SIZE"
    fi
else
    echo "❌ Build failed!"
    exit 1
fi