# Quick Start Guide

This guide will help you get the e-commerce application up and running quickly.

## Prerequisites

- Node.js v14+ installed
- MySQL v5.7+ installed and running
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies

\`\`\`bash
cd /var/www/html/e-commerce-n
npm install
\`\`\`

### 2. Configure Environment

Copy the example environment file and edit it:

\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` and update these values:

\`\`\`env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ecommerce_db
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
SESSION_SECRET=your_random_secret_key_here
\`\`\`

### 3. Create Database

Login to MySQL and create the database:

\`\`\`bash
mysql -u root -p
\`\`\`

Then run:

\`\`\`sql
CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
\`\`\`

### 4. Run Migrations

Create all database tables:

\`\`\`bash
npm run db:migrate
\`\`\`

### 5. Seed Database (Optional but Recommended)

Add sample data including admin user and test products:

\`\`\`bash
npm run db:seed
\`\`\`

This will create:

- Admin user: `admin@ecommerce.com` / `admin123`
- Test customer: `customer@example.com` / `password123`
- Sample categories and products
- Shipping methods

### 6. Start the Application

Development mode (with auto-reload):

\`\`\`bash
npm run dev
\`\`\`

Production mode:

\`\`\`bash
npm start
\`\`\`

### 7. Access the Application

- **Customer Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## Default Login Credentials

After seeding:

**Admin Panel:**

- Email: admin@ecommerce.com
- Password: admin123

**Customer Account:**

- Email: customer@example.com
- Password: password123

## Project Structure Overview

\`\`\`
e-commerce-n/
├── src/
│ ├── config/ # Database and session config
│ ├── models/ # Sequelize models (18 models)
│ ├── services/ # Business logic layer
│ ├── controllers/ # Request handlers
│ │ ├── customer/ # Customer controllers
│ │ └── admin/ # Admin controllers
│ ├── routes/ # Route definitions
│ ├── middleware/ # Auth, validation, upload
│ └── utils/ # Helper functions
├── views/ # EJS templates (to be created)
├── public/ # Static files
│ ├── css/
│ ├── js/
│ └── uploads/ # User uploads
├── migrations/ # Database migrations
├── seeders/ # Database seeders
├── app.js # Express app
└── server.js # Entry point
\`\`\`

## Next Steps

### Create Views

The backend is complete, but you'll need to create EJS view templates. Start with:

1. **Customer Layout**: \`views/customer/layouts/main.ejs\`
2. **Admin Layout**: \`views/admin/layouts/main.ejs\`
3. **Home Page**: \`views/customer/pages/home.ejs\`
4. **Admin Login**: \`views/admin/pages/login.ejs\`

### Add Static Assets

Add CSS and JavaScript files to:

- \`public/css/\` - Stylesheets
- \`public/js/\` - Client-side JavaScript
- \`public/images/\` - Static images

## Troubleshooting

### Database Connection Error

- Verify MySQL is running: \`sudo systemctl status mysql\`
- Check credentials in \`.env\` file
- Ensure database exists: \`SHOW DATABASES;\`

### Port Already in Use

Change the PORT in \`.env\` file:

\`\`\`env
PORT=3001
\`\`\`

### Session Errors

Make sure the sessions table is created. The MySQL session store will create it automatically on first run.

## Development Tips

1. **Auto-reload**: Use \`npm run dev\` for automatic server restart on file changes
2. **Logging**: Check console for SQL queries in development mode
3. **Error Messages**: Flash messages are available in views via \`error\` and \`success\` variables

## API Endpoints

### Customer Routes

- \`GET /\` - Homepage
- \`GET /products\` - Product listing
- \`GET /products/:slug\` - Product detail
- \`GET /cart\` - Shopping cart
- \`POST /cart/add\` - Add to cart
- \`GET /checkout\` - Checkout
- \`GET /login\` - Login page
- \`POST /login\` - Login
- \`GET /register\` - Registration
- \`POST /register\` - Register
- \`GET /account\` - Account dashboard

### Admin Routes

- \`GET /admin/login\` - Admin login
- \`GET /admin/dashboard\` - Dashboard
- \`GET /admin/products\` - Product management
- \`GET /admin/orders\` - Order management
- \`GET /admin/customers\` - Customer management
- \`GET /admin/coupons\` - Coupon management
- \`GET /admin/reviews\` - Review moderation

## Support

For issues or questions:

1. Check the main README.md
2. Review error logs in the console
3. Verify all dependencies are installed
4. Ensure database is properly configured

Happy coding! 🚀
