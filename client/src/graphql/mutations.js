import { gql } from '@apollo/client';

export const CREATE_NOTE = gql`
  mutation CreateNote($input: CreateNoteInput!) {
    createNote(input: $input) {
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

export const UPDATE_NOTE = gql`
  mutation UpdateNote($id: ID!, $input: UpdateNoteInput!) {
    updateNote(id: $id, input: $input) {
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

export const DELETE_NOTE = gql`
  mutation DeleteNote($id: ID!) {
    deleteNote(id: $id)
  }
`;

export const TOGGLE_PIN = gql`
  mutation TogglePin($id: ID!) {
    togglePin(id: $id) {
      id
      isPinned
      updatedAt
    }
  }
`;

export const BATCH_DELETE_NOTES = gql`
  mutation BatchDeleteNotes($ids: [ID!]!) {
    batchDeleteNotes(ids: $ids)
  }
`;

export const UPDATE_NOTE_POSITION = gql`
  mutation UpdateNotePosition($id: ID!, $position: NotePositionInput!) {
    updateNotePosition(id: $id, position: $position) {
      id
      position {
        x
        y
      }
    }
  }
`;

export const IMPORT_NOTES = gql`
  mutation ImportNotes($notes: [CreateNoteInput!]!) {
    importNotes(notes: $notes) {
      id
      title
      content
      category
      colorTheme
      isPinned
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
