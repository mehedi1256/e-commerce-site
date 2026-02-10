#!/bin/bash

# E-Commerce Project Setup Script
# This script automates the initial setup process

echo "🚀 E-Commerce Project Setup"
echo "============================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js version: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✓ npm version: $(npm --version)"

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL first."
    exit 1
fi

echo "✓ MySQL is installed"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✓ Dependencies installed successfully"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "✓ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Please edit .env file and configure your database credentials"
    echo "   Required settings:"
    echo "   - DB_HOST"
    echo "   - DB_PORT"
    echo "   - DB_NAME"
    echo "   - DB_USER"
    echo "   - DB_PASSWORD"
    echo "   - SESSION_SECRET"
    echo ""
    read -p "Press Enter after you've configured the .env file..."
else
    echo "✓ .env file already exists"
fi

echo ""

# Prompt for database creation
echo "📊 Database Setup"
echo "-----------------"
read -p "Do you want to create the database now? (y/n): " create_db

if [ "$create_db" = "y" ] || [ "$create_db" = "Y" ]; then
    # Read database credentials from .env
    source .env
    
    echo "Creating database: $DB_NAME"
    mysql -u $DB_USER -p$DB_PASSWORD -e "CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
    
    if [ $? -eq 0 ]; then
        echo "✓ Database created successfully"
    else
        echo "❌ Failed to create database. Please create it manually:"
        echo "   mysql -u root -p"
        echo "   CREATE DATABASE ecommerce_db;"
        exit 1
    fi
fi

echo ""

# Run migrations
echo "🔄 Running database migrations..."
npm run db:migrate

if [ $? -ne 0 ]; then
    echo "❌ Failed to run migrations"
    exit 1
fi

echo "✓ Migrations completed successfully"
echo ""

# Prompt for seeding
read -p "Do you want to seed the database with sample data? (y/n): " seed_db

if [ "$seed_db" = "y" ] || [ "$seed_db" = "Y" ]; then
    echo "🌱 Seeding database..."
    npm run db:seed
    
    if [ $? -eq 0 ]; then
        echo "✓ Database seeded successfully"
        echo ""
        echo "📋 Default Login Credentials:"
        echo "   Admin: admin@ecommerce.com / admin123"
        echo "   Customer: customer@example.com / password123"
    else
        echo "❌ Failed to seed database"
    fi
fi

echo ""
echo "✅ Setup Complete!"
echo ""
echo "🎯 Next Steps:"
echo "   1. Start the development server: npm run dev"
echo "   2. Access customer site: http://localhost:3000"
echo "   3. Access admin panel: http://localhost:3000/admin"
echo "   4. Create view templates in views/ directory"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Full project documentation"
echo "   - QUICKSTART.md - Quick start guide"
echo "   - IMPLEMENTATION.md - Implementation details"
echo ""
echo "Happy coding! 🚀"
