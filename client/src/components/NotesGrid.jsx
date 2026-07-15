import React from 'react';
import NoteCard from './NoteCard';
import { Layers } from 'lucide-react';

const NotesGrid = ({ notes = [], onEditNote }) => {
  if (notes.length === 0) {
    return (
      <div style={{
        margin: '60px auto',
        maxWidth: '480px',
        textAlign: 'center',
        padding: '40px 24px',
        background: '#fffcf5',
        borderRadius: '24px',
        border: '3px dashed #1e293b',
        boxShadow: '6px 6px 0px #1e293b',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '20px',
          background: '#fde047',
          border: '2.5px solid #1e293b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#1e293b',
          boxShadow: '3px 3px 0px #1e293b'
        }}>
          <Layers size={32} />
        </div>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1e293b' }}>
          No School Notes Found 🎒
        </h3>
        <p style={{ fontSize: '0.94rem', color: '#475569', fontWeight: 600, lineHeight: 1.5 }}>
          No notes match your current subject or search filter. Click "Post Note" up in the header to pin a fresh homework or recess note!
        </p>
      </div>
    );
  }

  return (
    <div className="notes-grid-container">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEditNote}
          isCanvas={false}
        />
      ))}
    </div>
  );
};

export default NotesGrid;
