require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { connectDB } = require('./config/db');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');
const { seedDatabaseIfEmpty } = require('./seed/initialNotes');

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  const app = express();

  // Connect Database & Seed if empty
  await connectDB();
  await seedDatabaseIfEmpty();

  // Apollo Server initialization
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    formatError: (formattedError) => {
      console.error('GraphQL Error:', formattedError.message);
      return formattedError;
    },
  });

  await server.start();

  app.use(
    cors({
      origin: true,
      credentials: true,
    })
  );

  app.use(express.json({ limit: '10mb' }));

  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async ({ req }) => ({ req }),
    })
  );

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'Sticky Notes GraphQL API',
      timestamp: new Date().toISOString(),
    });
  });

  // Production: serve built client SPA static files if client/dist exists
  const path = require('path');
  const fs = require('fs');
  const clientDistPath = path.join(__dirname, '../client/dist');
  if (fs.existsSync(clientDistPath)) {
    app.use(express.static(clientDistPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(clientDistPath, 'index.html'));
    });
    console.log(`[Server] Serving production static files from ${clientDistPath}`);
  }

  app.listen(PORT, () => {
    console.log(`[Server] GraphQL API active at http://localhost:${PORT}/graphql`);
    console.log(`[Server] Healthcheck active at http://localhost:${PORT}/api/health`);
  });
};

startServer().catch((err) => {
  console.error('Fatal server boot error:', err);
});
