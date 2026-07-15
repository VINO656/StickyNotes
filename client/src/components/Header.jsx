import React, { useRef } from 'react';
import { 
  Search, 
  Plus, 
  LayoutGrid, 
  Move, 
  BarChart3, 
  Download, 
  Upload
} from 'lucide-react';
import { useMutation } from '@apollo/client/react';
import { IMPORT_NOTES } from '../graphql/mutations';
import { GET_NOTES, GET_NOTE_STATS } from '../graphql/queries';

const Header = ({
  searchQuery,
  setSearchQuery,
  viewMode,
  setViewMode,
  onOpenNewNote,
  onOpenStats,
  notes = [],
}) => {
  const fileInputRef = useRef(null);

  const [importNotesMutation] = useMutation(IMPORT_NOTES, {
    refetchQueries: [{ query: GET_NOTES }, { query: GET_NOTE_STATS }],
  });

  // Export Notes to JSON
  const handleExport = () => {
    const dataToExport = notes.map(({ id, __typename, ...rest }) => rest);
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noteboard-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Import Notes from JSON
  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed) && parsed.length > 0) {
          await importNotesMutation({
            variables: {
              notes: parsed.map((n) => ({
                title: n.title || 'Imported School Note',
                content: n.content || 'No content provided',
                category: n.category || 'Homework',
                colorTheme: n.colorTheme || 'Banana Yellow',
                isPinned: Boolean(n.isPinned),
                tags: Array.isArray(n.tags) ? n.tags : ['imported'],
                position: n.position || { x: 100, y: 100 },
              })),
            },
          });
          alert(`Successfully imported ${parsed.length} notes.`);
        } else {
          alert('Invalid JSON file format: Expected an array of note objects.');
        }
      } catch (err) {
        alert(`Error importing JSON: ${err.message}`);
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <header className="header-container">
      {/* Title Only - Cartoon School Style */}
      <div>
        <h1 style={{ 
          fontFamily: "var(--font-title)",
          fontSize: '2.2rem', 
          fontWeight: 700, 
          letterSpacing: '-0.02em',
          color: '#1e293b',
          textShadow: '3px 3px 0px #fde047',
          transform: 'rotate(-2deg)',
          display: 'inline-block',
          margin: 0
        }}>
          sticky notes 🎒
        </h1>
      </div>

      {/* Search Bar */}
      <div style={{ 
        flex: '1 1 260px', 
        maxWidth: '440px', 
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        width: '100%'
      }}>
        <Search size={18} style={{ 
          position: 'absolute', 
          left: '14px', 
          color: '#475569' 
        }} />
        <input
          type="text"
          placeholder="Search homework, doodles, tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            background: '#ffffff',
            border: '2.5px solid #1e293b',
            borderRadius: '14px',
            padding: '10px 14px 10px 42px',
            color: '#1e293b',
            fontSize: '0.92rem',
            fontWeight: 600,
            outline: 'none',
            boxShadow: '3px 3px 0px #1e293b',
            transition: 'all 0.2s'
          }}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            style={{
              position: 'absolute',
              right: '12px',
              background: '#fde047',
              border: '2px solid #1e293b',
              color: '#1e293b',
              cursor: 'pointer',
              borderRadius: '50%',
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 700
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Action Buttons & View Switcher */}
      <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        {/* View Mode Switcher */}
        <div style={{
          background: '#ffffff',
          padding: '4px',
          borderRadius: '14px',
          border: '2.5px solid #1e293b',
          display: 'flex',
          alignItems: 'center',
          boxShadow: '2.5px 2.5px 0px #1e293b',
          gap: '4px'
        }}>
          <button
            onClick={() => setViewMode('grid')}
            title="Grid Board View"
            style={{
              background: viewMode === 'grid' ? '#fde047' : 'transparent',
              color: '#1e293b',
              border: viewMode === 'grid' ? '2px solid #1e293b' : '2px solid transparent',
              padding: '6px 12px',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.82rem',
              fontWeight: 700,
              transition: 'all 0.15s'
            }}
          >
            <LayoutGrid size={15} />
            Grid
          </button>
          <button
            onClick={() => setViewMode('canvas')}
            title="Freeform Corkboard Canvas"
            style={{
              background: viewMode === 'canvas' ? '#fde047' : 'transparent',
              color: '#1e293b',
              border: viewMode === 'canvas' ? '2px solid #1e293b' : '2px solid transparent',
              padding: '6px 12px',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.82rem',
              fontWeight: 700,
              transition: 'all 0.15s'
            }}
          >
            <Move size={15} />
            Canvas
          </button>
        </div>

        {/* JSON Import/Export Buttons */}
        <input
          type="file"
          accept=".json"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleImport}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="btn-secondary"
          title="Import Notes JSON"
        >
          <Upload size={16} /> Import
        </button>

        <button
          onClick={handleExport}
          className="btn-secondary"
          title="Export Notes to JSON"
        >
          <Download size={16} /> Export
        </button>

        {/* Analytics Button */}
        <button
          onClick={onOpenStats}
          className="btn-secondary"
          style={{ background: '#bae6fd' }}
          title="Classroom Report Card & Analytics"
        >
          <BarChart3 size={16} /> Report Card
        </button>

        {/* New Note Button */}
        <button
          onClick={onOpenNewNote}
          className="btn-primary"
          title="Create New School Note"
        >
          <Plus size={18} strokeWidth={3} /> Post Note
        </button>
      </div>
    </header>
  );
};

export default Header;
