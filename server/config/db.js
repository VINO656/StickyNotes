const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer = null;

const connectDB = async () => {
  try {
    const dbName = process.env.MONGODB_DB_NAME || 'sticky_notes_studio';
    let uri = process.env.MONGODB_URI;

    if (!uri) {
      console.log(`[Database] MONGODB_URI not set. Starting in-memory instance for '${dbName}'...`);
      mongoServer = await MongoMemoryServer.create({
        instance: { dbName },
      });
      uri = mongoServer.getUri();
      console.log(`[Database] In-memory server listening at ${uri}`);
    } else {
      console.log(`[Database] Connecting to ${uri} (Target DB: '${dbName}')...`);
    }

    const conn = await mongoose.connect(uri, { dbName });
    console.log(`[Database] Connected successfully to host: ${conn.connection.host} (db: ${conn.connection.name})`);
    return conn;
  } catch (error) {
    console.error(`[Database] Connection failure: ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
};

module.exports = { connectDB, disconnectDB };
