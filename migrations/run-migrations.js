// Import models to register them with Sequelize
const models = require('../src/models');
const { sequelize } = models;

async function runMigrations() {
    try {
        console.log('Starting database migrations...');
        console.log('Importing models...');

        // Sync all models (this will create tables based on model definitions)
        await sequelize.sync({ force: false, alter: true });

        console.log('✓ All tables created/updated successfully');
        process.exit(0);
    } catch (error) {
        console.error('✗ Migration failed:', error);
        process.exit(1);
    }
}

runMigrations();
