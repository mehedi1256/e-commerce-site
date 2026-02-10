require('dotenv').config();
const app = require('./app');
const { testConnection, sequelize } = require('./src/config/database');

const PORT = process.env.PORT || 3000;

// Test database connection and start server
const startServer = async () => {
    try {
        // Test database connection
        await testConnection();

        // Sync database (use with caution in production)
        if (process.env.NODE_ENV === 'development') {
            await sequelize.sync({ alter: false });
            console.log('✓ Database synchronized');
        }

        // Start server
        app.listen(PORT, () => {
            console.log(`✓ Server running on http://localhost:${PORT}`);
            console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
            console.log(`✓ Admin panel: http://localhost:${PORT}/admin`);
        });
    } catch (error) {
        console.error('✗ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
