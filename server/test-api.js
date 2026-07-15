const { connectDB, disconnectDB } = require('./config/db');
const { seedDatabaseIfEmpty } = require('./seed/initialNotes');
const { ApolloServer } = require('@apollo/server');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');

const runVerification = async () => {
  console.log('--- Starting Automated GraphQL Verification ---');
  await connectDB();
  await seedDatabaseIfEmpty();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // Test 1: Query getNotes
  const notesResult = await server.executeOperation({
    query: `
      query GetNotes($filter: NoteFilterInput) {
        getNotes(filter: $filter) {
          id
          title
          category
          colorTheme
          isPinned
        }
      }
    `,
    variables: { filter: { category: 'All' } },
  });

  if (notesResult.body.kind === 'single' && notesResult.body.singleResult.data?.getNotes) {
    const notes = notesResult.body.singleResult.data.getNotes;
    console.log(`✅ getNotes verification passed! Retrieved ${notes.length} notes.`);
  } else {
    console.error('❌ getNotes query failed:', notesResult);
    process.exit(1);
  }

  // Test 2: Query getNoteStats
  const statsResult = await server.executeOperation({
    query: `
      query GetNoteStats {
        getNoteStats {
          totalNotes
          pinnedNotes
          categoryBreakdown {
            category
            count
          }
        }
      }
    `,
  });

  if (statsResult.body.kind === 'single' && statsResult.body.singleResult.data?.getNoteStats) {
    const stats = statsResult.body.singleResult.data.getNoteStats;
    console.log(`✅ getNoteStats verification passed! Total: ${stats.totalNotes}, Pinned: ${stats.pinnedNotes}`);
  } else {
    console.error('❌ getNoteStats query failed:', statsResult);
    process.exit(1);
  }

  // Test 3: Mutation togglePin
  const firstNoteId = notesResult.body.singleResult.data.getNotes[0].id;
  const pinResult = await server.executeOperation({
    query: `
      mutation TogglePin($id: ID!) {
        togglePin(id: $id) {
          id
          isPinned
        }
      }
    `,
    variables: { id: firstNoteId },
  });

  if (pinResult.body.kind === 'single' && pinResult.body.singleResult.data?.togglePin) {
    console.log(`✅ togglePin mutation verification passed! Updated note ID ${firstNoteId} pin status.`);
  } else {
    console.error('❌ togglePin mutation failed:', pinResult);
    process.exit(1);
  }

  await disconnectDB();
  console.log('--- Automated Verification Complete: All tests passed! ---');
};

runVerification().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
