import React, { useState } from 'react';
import { Pin, Trash2, Edit3, Copy, Check, Clock } from 'lucide-react';
import { useMutation } from '@apollo/client/react';
import { TOGGLE_PIN, DELETE_NOTE } from '../graphql/mutations';
import { GET_NOTES, GET_NOTE_STATS } from '../graphql/queries';

const themeClassMap = {
  'Banana Yellow': 'theme-banana-yellow',
  'Bubblegum Pink': 'theme-bubblegum-pink',
  'Chalkboard Mint': 'theme-chalkboard-mint',
  'Recess Orange': 'theme-recess-orange',
  'Sky Blue': 'theme-sky-blue',
  'Grape Soda': 'theme-grape-soda',
  'Sunset Glow': 'theme-banana-yellow',
  'Cyber Neon': 'theme-bubblegum-pink',
  'Mint Glass': 'theme-chalkboard-mint',
  'Lavender Haze': 'theme-grape-soda',
  'Midnight Obsidian': 'theme-sky-blue',
  'Amber Gold': 'theme-recess-orange',
};

const NoteCard = ({ note, onEdit, isCanvas = false, onDragStart }) => {
  const [copied, setCopied] = useState(false);

  const [togglePinMutation] = useMutation(TOGGLE_PIN, {
    optimisticResponse: {
      togglePin: {
        __typename: 'Note',
        id: note.id,
        isPinned: !note.isPinned,
        updatedAt: new Date().toISOString(),
      },
    },
    update(cache, { data: { togglePin } }) {
      cache.modify({
        id: cache.identify(togglePin),
        fields: {
          isPinned() {
            return togglePin.isPinned;
          },
        },
      });
    },
    refetchQueries: [{ query: GET_NOTE_STATS }],
  });

  const [deleteNoteMutation] = useMutation(DELETE_NOTE, {
    update(cache) {
      cache.modify({
        fields: {
          getNotes(existingNotesRefs, { readField }) {
            return existingNotesRefs.filter(
              (noteRef) => readField('id', noteRef) !== note.id
            );
          },
        },
      });
    },
    refetchQueries: [{ query: GET_NOTE_STATS }],
  });

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTogglePin = (e) => {
    e.stopPropagation();
    togglePinMutation({ variables: { id: note.id } });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Throw "${note.title}" into the classroom trash bin? 🗑️`)) {
      deleteNoteMutation({ variables: { id: note.id } });
    }
  };

  const themeClass = themeClassMap[note.colorTheme] || 'theme-banana-yellow';
  const categoryBadgeClass = `badge-${(note.category || 'Homework').replace(/\s+/g, '-')}`;

  const formattedDate = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      className={`sticky-card ${themeClass} ${note.isPinned ? 'pinned' : ''}`}
      style={{
        position: isCanvas ? 'absolute' : 'relative',
        left: isCanvas ? `${note.position?.x || 100}px` : 'auto',
        top: isCanvas ? `${note.position?.y || 100}px` : 'auto',
        width: isCanvas ? '310px' : '100%',
        height: '290px', // ALL CARDS ARE EXACTLY THE SAME SIZE
        cursor: isCanvas ? 'grab' : 'default',
        zIndex: note.isPinned ? 10 : 1,
      }}
      onMouseDown={isCanvas ? (e) => onDragStart && onDragStart(e, note) : undefined}
    >
      {/* Card Header (School Desk Tape Vibe) */}
      <div style={{
        padding: '12px 14px',
        background: 'rgba(255, 255, 255, 0.4)',
        borderBottom: '2.5px solid #1e293b',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px'
      }}>
        <span className={categoryBadgeClass} style={{
          fontSize: '0.74rem',
          fontWeight: 700,
          padding: '3px 10px',
          borderRadius: '10px',
          textTransform: 'uppercase',
          letterSpacing: '0.03em',
          fontFamily: 'var(--font-main)'
        }}>
          {note.category || 'Homework'}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {/* Copy Button */}
          <button
            onClick={handleCopy}
            title="Copy Note Content"
            style={{
              background: 'transparent',
              border: 'none',
              color: copied ? '#059669' : '#1e293b',
              cursor: 'pointer',
              padding: '4px',
              transition: 'transform 0.15s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.15)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
          </button>

          {/* Edit Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(note);
            }}
            title="Edit Sticky Note"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#1e293b',
              cursor: 'pointer',
              padding: '4px',
              transition: 'transform 0.15s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.15)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Edit3 size={17} />
          </button>

          {/* Pin Button */}
          <button
            onClick={handleTogglePin}
            title={note.isPinned ? 'Unpin Note' : 'Pin Note'}
            style={{
              background: note.isPinned ? '#e11d48' : 'transparent',
              border: note.isPinned ? '2px solid #1e293b' : 'none',
              color: note.isPinned ? '#ffffff' : '#1e293b',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '8px',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              boxShadow: note.isPinned ? '2px 2px 0px #1e293b' : 'none'
            }}
          >
            <Pin size={16} style={{ transform: note.isPinned ? 'rotate(0deg)' : 'rotate(45deg)' }} />
          </button>
        </div>
      </div>

      {/* Card Body (Fixed scrollable height for uniform cards) */}
      <div style={{
        padding: '14px 16px',
        flex: '1 1 auto',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <h3 style={{
          fontSize: '1.18rem',
          fontWeight: 700,
          color: '#1e293b',
          lineHeight: 1.3,
          wordBreak: 'break-word'
        }}>
          {note.title}
        </h3>
        <p style={{
          fontSize: '0.94rem',
          color: '#334155',
          lineHeight: 1.5,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          fontFamily: note.category === 'Code Snippet' ? 'monospace' : 'var(--font-main)',
          background: note.category === 'Code Snippet' ? 'rgba(255,255,255,0.6)' : 'transparent',
          padding: note.category === 'Code Snippet' ? '8px' : '0',
          borderRadius: '8px',
          border: note.category === 'Code Snippet' ? '1.5px solid #1e293b' : 'none'
        }}>
          {note.content}
        </p>
      </div>

      {/* Card Footer */}
      <div style={{
        padding: '10px 14px',
        background: 'rgba(255, 255, 255, 0.45)',
        borderTop: '2.5px solid #1e293b',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px'
      }}>
        {/* Tags list */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', maxWidth: '78%' }}>
          {note.tags && note.tags.length > 0 ? (
            note.tags.slice(0, 3).map((t, idx) => (
              <span key={idx} className="tag-chip" style={{ background: '#ffffff', color: '#1e293b' }}>
                #{t}
              </span>
            ))
          ) : (
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>🎒 No tags</span>
          )}
        </div>

        {/* Delete button and date */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.74rem', color: '#475569', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
            <Clock size={12} /> {formattedDate}
          </span>
          <button
            onClick={handleDelete}
            title="Delete Sticky Note"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#e11d48',
              cursor: 'pointer',
              padding: '4px',
              transition: 'transform 0.15s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.2)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
