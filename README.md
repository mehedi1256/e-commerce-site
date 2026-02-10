# E-Commerce Platform

A full-featured single-vendor e-commerce platform built with Express.js, MySQL, and EJS templating engine.

## Features

### Customer Features

- Product browsing with categories and search
- Shopping cart functionality
- User registration and authentication
- Checkout process with address management
- Order history and tracking
- Product reviews and ratings
- Wishlist functionality
- Coupon/discount codes

### Admin Panel Features

- Dashboard with sales analytics
- Product management (CRUD operations)
- Category management
- Order management and status updates
- Customer management
- Coupon management
- Review moderation
- Role-based access control

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL with Sequelize ORM
- **Template Engine**: EJS
- **Session Store**: MySQL session store
- **Authentication**: Session-based with bcrypt
- **File Upload**: Multer
- **Validation**: Express-validator

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## Installation

1. **Clone the repository**

   ```bash
   cd /var/www/html/e-commerce-n
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and update the following:

   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=ecommerce_db
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   SESSION_SECRET=your_random_secret_key
   ```

4. **Create database**

   ```bash
   mysql -u root -p
   CREATE DATABASE ecommerce_db;
   exit;
   ```

5. **Run migrations**

   ```bash
   npm run db:migrate
   ```

6. **Seed database (optional)**

   ```bash
   npm run db:seed
   ```

7. **Start the application**

   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

8. **Access the application**
   - Customer site: http://localhost:3000
   - Admin panel: http://localhost:3000/admin
   - Default admin credentials (after seeding):
     - Email: admin@ecommerce.com
     - Password: admin123

## Project Structure

```
e-commerce-n/
├── src/
│   ├── config/          # Database and session configuration
│   ├── models/          # Sequelize models
│   ├── services/        # Business logic layer
│   ├── controllers/     # Request handlers
│   │   ├── customer/    # Customer-facing controllers
│   │   └── admin/       # Admin panel controllers
│   ├── routes/          # Route definitions
│   ├── middleware/      # Custom middleware
│   └── utils/           # Helper functions
├── views/               # EJS templates
│   ├── customer/        # Customer-facing views
│   └── admin/           # Admin panel views
├── public/              # Static assets
│   ├── css/
│   ├── js/
│   ├── images/
│   └── uploads/         # User-uploaded files
├── migrations/          # Database migrations
├── seeders/            # Database seeders
├── app.js              # Express app configuration
├── server.js           # Server entry point
└── package.json

```

## Database Schema

The application uses the following main tables:

- users, addresses
- categories, products, product_images, product_variants
- carts, cart_items
- orders, order_items
- coupons, coupon_usage
- reviews, wishlists
- payment_transactions, shipping_methods
- newsletter_subscribers, admin_users

## API Endpoints

### Customer Routes

- `GET /` - Homepage
- `GET /products` - Product listing
- `GET /products/:slug` - Product detail
- `GET /cart` - Shopping cart
- `POST /cart/add` - Add to cart
- `GET /checkout` - Checkout page
- `POST /checkout` - Process order
- `GET /login` - Login page
- `POST /login` - Login
- `GET /register` - Registration page
- `POST /register` - Register
- `GET /account` - User account dashboard
- `GET /account/orders` - Order history

### Admin Routes

- `GET /admin/login` - Admin login
- `GET /admin/dashboard` - Dashboard
- `GET /admin/products` - Product list
- `GET /admin/products/create` - Create product form
- `POST /admin/products` - Create product
- `GET /admin/products/:id/edit` - Edit product form
- `PUT /admin/products/:id` - Update product
- `DELETE /admin/products/:id` - Delete product
- `GET /admin/orders` - Order list
- `GET /admin/orders/:id` - Order detail
- `PUT /admin/orders/:id/status` - Update order status
- `GET /admin/customers` - Customer list
- `GET /admin/coupons` - Coupon list
- `GET /admin/reviews` - Review list

## Development

### Running in Development Mode

```bash
npm run dev
```

This will start the server with nodemon for auto-reloading.

### Database Migrations

Create a new migration:

```bash
# Migrations are in the migrations/ folder
# Run all pending migrations:
npm run db:migrate
```

### Database Seeding

```bash
npm run db:seed
```

## Environment Variables

| Variable       | Description                          | Default      |
| -------------- | ------------------------------------ | ------------ |
| NODE_ENV       | Environment (development/production) | development  |
| PORT           | Server port                          | 3000         |
| DB_HOST        | MySQL host                           | localhost    |
| DB_PORT        | MySQL port                           | 3306         |
| DB_NAME        | Database name                        | ecommerce_db |
| DB_USER        | Database user                        | root         |
| DB_PASSWORD    | Database password                    | -            |
| SESSION_SECRET | Session secret key                   | -            |
| SMTP_HOST      | Email SMTP host                      | -            |
| SMTP_PORT      | Email SMTP port                      | 587          |
| SMTP_USER      | Email username                       | -            |
| SMTP_PASSWORD  | Email password                       | -            |

## Security Features

- Password hashing with bcrypt
- Session-based authentication
- CSRF protection
- SQL injection protection (Sequelize ORM)
- XSS protection (EJS auto-escaping)
- Secure headers with Helmet
- File upload validation

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC

## Support

For issues and questions, please create an issue in the repository.
