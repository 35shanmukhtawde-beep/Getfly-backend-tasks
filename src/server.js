const app = require('./app');
const { connectDB, sequelize } = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  
  // Sync database (in production, use migrations)
  if (process.env.NODE_ENV === 'development') {
    await sequelize.sync({ alter: true });
    console.log('Database synced');
  }

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
