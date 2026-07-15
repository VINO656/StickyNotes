import React, { useState, useRef } from 'react';
import NoteCard from './NoteCard';
import { useMutation } from '@apollo/client/react';
import { UPDATE_NOTE_POSITION } from '../graphql/mutations';
import { Move, Info } from 'lucide-react';

const CanvasBoard = ({ notes = [], onEditNote }) => {
  const boardRef = useRef(null);
  const [activeDrag, setActiveDrag] = useState(null); // { noteId, startX, startY, origX, origY }

  const [updatePositionMutation] = useMutation(UPDATE_NOTE_POSITION);

  const handleDragStart = (e, note) => {
    // Only drag if left click and not clicking on button/icon
    if (e.button !== 0 || e.target.closest('button')) return;

    setActiveDrag({
      noteId: note.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: note.position?.x || 100,
      origY: note.position?.y || 100,
    });
  };

  const handleMouseMove = (e) => {
    if (!activeDrag) return;

    const deltaX = e.clientX - activeDrag.startX;
    const deltaY = e.clientY - activeDrag.startY;

    const newX = Math.max(20, activeDrag.origX + deltaX);
    const newY = Math.max(20, activeDrag.origY + deltaY);

    // Update live DOM position for smooth 60fps drag without re-rendering everything
    const cardEl = document.getElementById(`canvas-card-${activeDrag.noteId}`);
    if (cardEl) {
      cardEl.style.left = `${newX}px`;
      cardEl.style.top = `${newY}px`;
    }
  };

  const handleMouseUp = (e) => {
    if (!activeDrag) return;

    const deltaX = e.clientX - activeDrag.startX;
    const deltaY = e.clientY - activeDrag.startY;

    const finalX = Math.max(20, Math.round(activeDrag.origX + deltaX));
    const finalY = Math.max(20, Math.round(activeDrag.origY + deltaY));

    // Persist to GraphQL backend if position changed considerably
    if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
      updatePositionMutation({
        variables: {
          id: activeDrag.noteId,
          position: { x: finalX, y: finalY },
        },
      });
    }

    setActiveDrag(null);
  };

  return (
    <div style={{ position: 'relative', margin: '0 28px 60px 28px' }}>
      {/* Helper Banner */}
      <div style={{
        padding: '10px 18px',
        background: 'rgba(0, 242, 254, 0.08)',
        border: '1px solid rgba(0, 242, 254, 0.22)',
        borderRadius: '14px',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        color: 'var(--text-secondary)',
        fontSize: '0.84rem'
      }}>
        <Info size={16} color="#00f2fe" />
        <span>
          <strong>Canvas Mode:</strong> Click and drag sticky notes to reposition them anywhere across the workspace.
        </span>
      </div>

      {/* Infinite Canvas Surface */}
      <div
        ref={boardRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          width: '100%',
          minHeight: '850px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 40px rgba(0,0,0,0.4)',
          cursor: activeDrag ? 'grabbing' : 'default',
          paddingBottom: '200px'
        }}
      >
        {notes.map((note) => (
          <div
            key={note.id}
            id={`canvas-card-${note.id}`}
            style={{
              position: 'absolute',
              left: `${note.position?.x || 100}px`,
              top: `${note.position?.y || 100}px`,
              transition: activeDrag && activeDrag.noteId === note.id ? 'none' : 'left 0.2s, top 0.2s',
              zIndex: activeDrag && activeDrag.noteId === note.id ? 99 : note.isPinned ? 10 : 1,
            }}
          >
            <NoteCard
              note={note}
              onEdit={onEditNote}
              isCanvas={true}
              onDragStart={handleDragStart}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CanvasBoard;
