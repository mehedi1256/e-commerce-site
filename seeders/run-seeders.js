const {
    User,
    AdminUser,
    Category,
    Product,
    ProductImage,
    ShippingMethod,
    sequelize
} = require('../src/models');

async function runSeeders() {
    try {
        console.log('Starting database seeding...');

        // Create admin user
        const adminPassword = await AdminUser.hashPassword('admin123');
        await AdminUser.create({
            email: 'admin@ecommerce.com',
            password_hash: adminPassword,
            full_name: 'Admin User',
            role: 'super_admin',
            is_active: true
        });
        console.log('✓ Admin user created (email: admin@ecommerce.com, password: admin123)');

        // Create test customer
        const userPassword = await User.hashPassword('password123');
        await User.create({
            email: 'customer@example.com',
            password_hash: userPassword,
            first_name: 'John',
            last_name: 'Doe',
            phone: '1234567890',
            is_active: true,
            email_verified: true
        });
        console.log('✓ Test customer created (email: customer@example.com, password: password123)');

        // Create categories
        const electronics = await Category.create({
            name: 'Electronics',
            slug: 'electronics',
            description: 'Electronic devices and accessories',
            is_active: true,
            display_order: 1
        });

        const clothing = await Category.create({
            name: 'Clothing',
            slug: 'clothing',
            description: 'Fashion and apparel',
            is_active: true,
            display_order: 2
        });

        const homeGarden = await Category.create({
            name: 'Home & Garden',
            slug: 'home-garden',
            description: 'Home improvement and garden supplies',
            is_active: true,
            display_order: 3
        });

        console.log('✓ Categories created');

        // Create sample products
        const products = [
            {
                category_id: electronics.category_id,
                sku: 'ELEC-001',
                name: 'Wireless Headphones',
                slug: 'wireless-headphones',
                description: 'High-quality wireless headphones with noise cancellation',
                short_description: 'Premium wireless headphones',
                price: 99.99,
                compare_at_price: 149.99,
                cost_price: 50.00,
                stock_quantity: 50,
                is_active: true,
                is_featured: true
            },
            {
                category_id: electronics.category_id,
                sku: 'ELEC-002',
                name: 'Smart Watch',
                slug: 'smart-watch',
                description: 'Feature-rich smartwatch with fitness tracking',
                short_description: 'Advanced smartwatch',
                price: 199.99,
                compare_at_price: 299.99,
                cost_price: 100.00,
                stock_quantity: 30,
                is_active: true,
                is_featured: true
            },
            {
                category_id: clothing.category_id,
                sku: 'CLO-001',
                name: 'Cotton T-Shirt',
                slug: 'cotton-t-shirt',
                description: 'Comfortable 100% cotton t-shirt',
                short_description: 'Classic cotton tee',
                price: 19.99,
                compare_at_price: 29.99,
                cost_price: 8.00,
                stock_quantity: 100,
                is_active: true,
                is_featured: false
            },
            {
                category_id: clothing.category_id,
                sku: 'CLO-002',
                name: 'Denim Jeans',
                slug: 'denim-jeans',
                description: 'Classic fit denim jeans',
                short_description: 'Comfortable denim jeans',
                price: 49.99,
                compare_at_price: 79.99,
                cost_price: 25.00,
                stock_quantity: 75,
                is_active: true,
                is_featured: true
            },
            {
                category_id: homeGarden.category_id,
                sku: 'HOME-001',
                name: 'LED Desk Lamp',
                slug: 'led-desk-lamp',
                description: 'Adjustable LED desk lamp with multiple brightness levels',
                short_description: 'Modern LED desk lamp',
                price: 39.99,
                compare_at_price: 59.99,
                cost_price: 20.00,
                stock_quantity: 40,
                is_active: true,
                is_featured: true
            },
            {
                category_id: homeGarden.category_id,
                sku: 'HOME-002',
                name: 'Plant Pot Set',
                slug: 'plant-pot-set',
                description: 'Set of 3 ceramic plant pots',
                short_description: 'Decorative plant pots',
                price: 24.99,
                compare_at_price: 34.99,
                cost_price: 12.00,
                stock_quantity: 60,
                is_active: true,
                is_featured: false
            }
        ];

        for (const productData of products) {
            await Product.create(productData);
        }

        console.log('✓ Sample products created');

        // Create shipping methods
        await ShippingMethod.bulkCreate([
            {
                name: 'Standard Shipping',
                description: '5-7 business days',
                base_cost: 5.99,
                cost_per_kg: 0,
                estimated_days_min: 5,
                estimated_days_max: 7,
                is_active: true
            },
            {
                name: 'Express Shipping',
                description: '2-3 business days',
                base_cost: 14.99,
                cost_per_kg: 0,
                estimated_days_min: 2,
                estimated_days_max: 3,
                is_active: true
            },
            {
                name: 'Next Day Delivery',
                description: '1 business day',
                base_cost: 24.99,
                cost_per_kg: 0,
                estimated_days_min: 1,
                estimated_days_max: 1,
                is_active: true
            }
        ]);

        console.log('✓ Shipping methods created');

        console.log('\\n✓ Database seeding completed successfully!');
        console.log('\\nLogin credentials:');
        console.log('Admin: admin@ecommerce.com / admin123');
        console.log('Customer: customer@example.com / password123');

        process.exit(0);
    } catch (error) {
        console.error('✗ Seeding failed:', error);
        process.exit(1);
    }
}

runSeeders();
