const app = require('../server');
const connectDB = require('../config/db');

let dbConnection;

module.exports = async (req, res) => {
  if (!dbConnection) {
    dbConnection = connectDB().catch((error) => {
      dbConnection = null;
      throw error;
    });
  }

  try {
    await dbConnection;
  } catch (error) {
    console.error('Database connection failed:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }

  return app(req, res);
};
