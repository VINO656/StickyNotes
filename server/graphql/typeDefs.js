const { gql } = require('graphql-tag');

const typeDefs = gql`
  type NotePosition {
    x: Float!
    y: Float!
  }

  input NotePositionInput {
    x: Float!
    y: Float!
  }

  type Note {
    id: ID!
    title: String!
    content: String!
    category: String!
    colorTheme: String!
    isPinned: Boolean!
    isArchived: Boolean!
    tags: [String!]!
    position: NotePosition!
    createdAt: String!
    updatedAt: String!
  }

  type CategoryStat {
    category: String!
    count: Int!
  }

  type ColorStat {
    colorTheme: String!
    count: Int!
  }

  type NoteStats {
    totalNotes: Int!
    pinnedNotes: Int!
    archivedNotes: Int!
    categoryBreakdown: [CategoryStat!]!
    colorBreakdown: [ColorStat!]!
  }

  input NoteFilterInput {
    category: String
    isPinned: Boolean
    isArchived: Boolean
    search: String
    tag: String
  }

  input CreateNoteInput {
    title: String!
    content: String!
    category: String
    colorTheme: String
    isPinned: Boolean
    tags: [String!]
    position: NotePositionInput
  }

  input UpdateNoteInput {
    title: String
    content: String
    category: String
    colorTheme: String
    isPinned: Boolean
    isArchived: Boolean
    tags: [String!]
    position: NotePositionInput
  }

  type Query {
    getNotes(filter: NoteFilterInput): [Note!]!
    getNoteById(id: ID!): Note
    getNoteStats: NoteStats!
  }

  type Mutation {
    createNote(input: CreateNoteInput!): Note!
    updateNote(id: ID!, input: UpdateNoteInput!): Note!
    deleteNote(id: ID!): Boolean!
    togglePin(id: ID!): Note!
    batchDeleteNotes(ids: [ID!]!): Boolean!
    updateNotePosition(id: ID!, position: NotePositionInput!): Note!
    importNotes(notes: [CreateNoteInput!]!): [Note!]!
  }
`;

module.exports = typeDefs;
