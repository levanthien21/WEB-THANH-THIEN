// MongoDB Configuration
const MONGODB_URI = 'mongodb+srv://levanthien21052004_db_user:@Vanthien21@levanthien.trco1jn.mongodb.net/?retryWrites=true&w=majority&appName=LEVANTHIEN';
const DB_NAME = 'levanthien';

// Export configuration
module.exports = {
  MONGODB_URI,
  DB_NAME
};

// For ES6 modules (if needed)
export const mongoConfig = {
  uri: MONGODB_URI,
  dbName: DB_NAME
};
