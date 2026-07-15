import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_NOTES } from './graphql/queries';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import NotesGrid from './components/NotesGrid';
import CanvasBoard from './components/CanvasBoard';
import NoteModal from './components/NoteModal';
import StatsModal from './components/StatsModal';
import { Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [onlyPinned, setOnlyPinned] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'canvas'

  // Modals state
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);

  // GraphQL Query for Notes
  const { data, loading, error, refetch } = useQuery(GET_NOTES, {
    variables: {
      filter: {
        category: selectedCategory === 'All' ? null : selectedCategory,
        isPinned: onlyPinned ? true : null,
        search: searchQuery.trim() !== '' ? searchQuery.trim() : null,
      },
    },
    fetchPolicy: 'cache-and-network',
  });

  const notes = data?.getNotes || [];

  const handleOpenNewNote = () => {
    setNoteToEdit(null);
    setIsNoteModalOpen(true);
  };

  const handleOpenEditNote = (note) => {
    setNoteToEdit(note);
    setIsNoteModalOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onOpenNewNote={handleOpenNewNote}
        onOpenStats={() => setIsStatsModalOpen(true)}
        notes={notes}
      />

      {/* Filter & Pinned Bar */}
      <FilterBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onlyPinned={onlyPinned}
        onTogglePinned={setOnlyPinned}
        totalNotesCount={notes.length}
      />

      {/* Main Board Content Area */}
      <main style={{ flex: '1 1 auto' }}>
        {loading && !data && (
          <div style={{
            margin: '80px auto',
            maxWidth: '400px',
            textAlign: 'center',
            padding: '40px',
            background: 'rgba(21, 25, 40, 0.6)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            <RefreshCw size={28} className="animate-spin" color="#00f2fe" style={{ animation: 'spin 1s linear infinite' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f0f4fc' }}>
              Connecting to GraphQL API...
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Querying `getNotes` from MongoDB (`http://localhost:5001/graphql`)
            </p>
          </div>
        )}

        {error && (
          <div style={{
            margin: '60px auto',
            maxWidth: '520px',
            background: 'rgba(255, 71, 87, 0.12)',
            border: '1px solid rgba(255, 71, 87, 0.4)',
            padding: '24px',
            borderRadius: '20px',
            color: '#ff6b81',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <AlertCircle size={32} />
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '6px' }}>
                GraphQL Connection Error
              </h4>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>
                Could not connect to Apollo Server on port `5001`. Ensure the backend server (`npm run dev:server`) is running. Error: {error.message}
              </p>
              <button
                onClick={() => refetch()}
                className="btn-secondary"
                style={{ marginTop: '12px', padding: '6px 14px', fontSize: '0.82rem' }}
              >
                Retry Connection
              </button>
            </div>
          </div>
        )}

        {!loading && !error && (
          <>
            {viewMode === 'grid' ? (
              <NotesGrid notes={notes} onEditNote={handleOpenEditNote} />
            ) : (
              <CanvasBoard notes={notes} onEditNote={handleOpenEditNote} />
            )}
          </>
        )}
      </main>

      {/* Note Creation / Editing Modal */}
      <NoteModal
        isOpen={isNoteModalOpen}
        onClose={() => setIsNoteModalOpen(false)}
        noteToEdit={noteToEdit}
      />

      {/* Live GraphQL Stats Modal */}
      <StatsModal
        isOpen={isStatsModalOpen}
        onClose={() => setIsStatsModalOpen(false)}
      />

      {/* Minimalist Footer */}
      <footer style={{
        padding: '24px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        color: 'var(--text-secondary)',
        fontSize: '0.82rem'
      }}>
        NoteBoard &middot; Built with React, Node.js &amp; Apollo GraphQL
      </footer>
    </div>
  );
}

export default App;
