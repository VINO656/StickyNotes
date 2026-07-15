import { gql } from '@apollo/client';

export const GET_NOTES = gql`
  query GetNotes($filter: NoteFilterInput) {
    getNotes(filter: $filter) {
      id
      title
      content
      category
      colorTheme
      isPinned
      isArchived
      tags
      position {
        x
        y
      }
      createdAt
      updatedAt
    }
  }
`;

export const GET_NOTE_BY_ID = gql`
  query GetNoteById($id: ID!) {
    getNoteById(id: $id) {
      id
      title
      content
      category
      colorTheme
      isPinned
      isArchived
      tags
      position {
        x
        y
      }
      createdAt
      updatedAt
    }
  }
`;

export const GET_NOTE_STATS = gql`
  query GetNoteStats {
    getNoteStats {
      totalNotes
      pinnedNotes
      archivedNotes
      categoryBreakdown {
        category
        count
      }
      colorBreakdown {
        colorTheme
        count
      }
    }
  }
`;
