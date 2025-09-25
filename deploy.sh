#!/bin/bash

# Repair Directory - Deployment Script
# This script helps you deploy the application to Vercel and set up the database

set -e

echo "🚀 Repair Directory - Deployment Script"
echo "======================================"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the repair-directory root directory"
    exit 1
fi

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "📦 Installing Supabase CLI..."
    npm install -g supabase
fi

echo ""
echo "🔧 Step 1: Environment Setup"
echo "-----------------------------"

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local not found. Creating from template..."
    cp .env.example .env.local
    echo "✅ Created .env.local from template"
    echo "📝 Please edit .env.local with your actual values:"
    echo "   - NEXT_PUBLIC_SUPABASE_URL"
    echo "   - NEXT_PUBLIC_SUPABASE_ANON_KEY"
    echo "   - SUPABASE_SERVICE_ROLE_KEY"
    echo ""
    read -p "Press Enter after configuring your environment variables..."
else
    echo "✅ Environment file found"
fi

echo ""
echo "🗄️  Step 2: Database Setup"
echo "---------------------------"

# Check if user wants to set up database
read -p "Do you want to set up the Supabase database? (y/n): " setup_db

if [ "$setup_db" = "y" ] || [ "$setup_db" = "Y" ]; then
    echo "🔧 Setting up Supabase database..."

    # Check if supabase config exists
    if [ ! -d "supabase" ]; then
        echo "📁 Initializing Supabase project..."
        supabase init
    fi

    echo "🔗 Linking to Supabase project..."
    echo "📝 Please provide your Supabase project reference:"
    read -p "Project Reference (from your Supabase dashboard URL): " project_ref

    supabase link --project-ref $project_ref

    echo "🗃️  Applying database schema..."
    supabase db push

    echo "✅ Database setup complete!"
else
    echo "⏭️  Skipping database setup"
fi

echo ""
echo "🧪 Step 3: Testing"
echo "------------------"

# Run tests
echo "🧪 Running tests..."
npm run test

echo "🔨 Building application..."
npm run build

echo ""
echo "🚀 Step 4: Deployment"
echo "---------------------"

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

echo ""
echo "🎉 Deployment Complete!"
echo "======================"
echo ""
echo "📋 Next Steps:"
echo "1. Set up your custom domain (optional)"
echo "2. Configure email/SMS notifications"
echo "3. Set up monitoring and analytics"
echo "4. Test all user flows"
echo ""
echo "📚 Documentation:"
echo "- README.md: Project overview"
echo "- DEPLOYMENT-README.md: Detailed deployment guide"
echo "- PWA-README.md: PWA setup and troubleshooting"
echo ""
echo "🔧 Useful Commands:"
echo "- npm run dev: Start development server"
echo "- npm run build: Build for production"
echo "- npm run test: Run test suite"
echo "- vercel --prod: Deploy to production"
echo ""
echo "Happy coding! 🚀"