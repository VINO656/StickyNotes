import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useMutation } from '@apollo/client/react';
import { CREATE_NOTE, UPDATE_NOTE } from '../graphql/mutations';
import { GET_NOTES, GET_NOTE_STATS } from '../graphql/queries';

const categories = ['All', 'Homework', 'Detention', 'Cafeteria', 'Recess', 'Exam Prep', 'Doodles'];

const colorThemes = [
  { name: 'Banana Yellow', class: 'theme-banana-yellow', hex: '#fef08a' },
  { name: 'Bubblegum Pink', class: 'theme-bubblegum-pink', hex: '#fbcfe8' },
  { name: 'Chalkboard Mint', class: 'theme-chalkboard-mint', hex: '#a7f3d0' },
  { name: 'Recess Orange', class: 'theme-recess-orange', hex: '#fed7aa' },
  { name: 'Sky Blue', class: 'theme-sky-blue', hex: '#bae6fd' },
  { name: 'Grape Soda', class: 'theme-grape-soda', hex: '#e9d5ff' },
];

const NoteModal = ({ isOpen, onClose, noteToEdit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Homework');
  const [colorTheme, setColorTheme] = useState('Banana Yellow');
  const [isPinned, setIsPinned] = useState(false);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');

  // GraphQL Mutations
  const [createNote, { loading: creating }] = useMutation(CREATE_NOTE, {
    refetchQueries: [{ query: GET_NOTES }, { query: GET_NOTE_STATS }],
    onCompleted: () => {
      onClose();
    },
    onError: (err) => {
      setError(err.message);
    },
  });

  const [updateNote, { loading: updating }] = useMutation(UPDATE_NOTE, {
    refetchQueries: [{ query: GET_NOTES }, { query: GET_NOTE_STATS }],
    onCompleted: () => {
      onClose();
    },
    onError: (err) => {
      setError(err.message);
    },
  });

  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title || '');
      setContent(noteToEdit.content || '');
      setCategory(noteToEdit.category || 'Homework');
      setColorTheme(noteToEdit.colorTheme || 'Banana Yellow');
      setIsPinned(Boolean(noteToEdit.isPinned));
      setTags(Array.isArray(noteToEdit.tags) ? [...noteToEdit.tags] : []);
    } else {
      setTitle('');
      setContent('');
      setCategory('Homework');
      setColorTheme('Banana Yellow');
      setIsPinned(false);
      setTags([]);
    }
    setError('');
  }, [noteToEdit, isOpen]);

  if (!isOpen) return null;

  const handleAddTag = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      const trimmed = tagInput.trim();
      if (trimmed && !tags.includes(trimmed)) {
        if (tags.length >= 6) {
          setError('Maximum 6 tags allowed per note');
          return;
        }
        setTags([...tags, trimmed]);
        setTagInput('');
        setError('');
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Title and note content are required!');
      return;
    }

    const noteData = {
      title: title.trim(),
      content: content.trim(),
      category: category === 'All' ? 'Homework' : category,
      colorTheme,
      isPinned,
      tags,
      position: noteToEdit?.position || {
        x: Math.floor(Math.random() * 400) + 50,
        y: Math.floor(Math.random() * 300) + 50,
      },
    };

    if (noteToEdit) {
      await updateNote({
        variables: {
          id: noteToEdit.id,
          ...noteData,
        },
      });
    } else {
      await createNote({
        variables: noteData,
      });
    }
  };

  return (
    <div className="glass-modal-backdrop" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div className="modal-panel-box animate-slide-up">
        {/* Modal Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '3px solid #1e293b',
          background: '#fde047',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1e293b' }}>
            {noteToEdit ? '✏️ Edit School Note' : '🎒 Post School Note'}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: '#ffffff',
              border: '2.5px solid #1e293b',
              color: '#1e293b',
              borderRadius: '10px',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '2px 2px 0px #1e293b',
              fontWeight: 700
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '80vh', overflowY: 'auto' }}>
          {error && (
            <div style={{
              background: '#ffe4e6',
              border: '2px solid #e11d48',
              color: '#9f1239',
              padding: '10px 14px',
              borderRadius: '12px',
              fontSize: '0.86rem',
              fontWeight: 700
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* Title Input */}
          <div>
            <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              Note Title
            </label>
            <input
              type="text"
              placeholder="e.g., Math Quiz Revision, Gym Class Checklist..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: '100%',
                background: '#ffffff',
                border: '2.5px solid #1e293b',
                borderRadius: '12px',
                padding: '10px 14px',
                color: '#1e293b',
                fontSize: '0.94rem',
                fontWeight: 600,
                outline: 'none',
                boxShadow: '3px 3px 0px #1e293b',
                fontFamily: 'var(--font-main)'
              }}
            />
          </div>

          {/* Content Textarea */}
          <div>
            <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              School Notes Content
            </label>
            <textarea
              rows={4}
              placeholder="Write out your homework steps, doodles description, cafeteria menu ideas..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{
                width: '100%',
                background: '#ffffff',
                border: '2.5px solid #1e293b',
                borderRadius: '12px',
                padding: '10px 14px',
                color: '#1e293b',
                fontSize: '0.94rem',
                fontWeight: 500,
                outline: 'none',
                resize: 'vertical',
                boxShadow: '3px 3px 0px #1e293b',
                fontFamily: 'var(--font-main)',
              }}
            />
          </div>

          {/* Category & Pin Flex Row */}
          <div className="modal-form-grid-row">
            <div>
              <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                School Subject
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  width: '100%',
                  background: '#ffffff',
                  border: '2.5px solid #1e293b',
                  borderRadius: '12px',
                  padding: '10px 14px',
                  color: '#1e293b',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  outline: 'none',
                  boxShadow: '3px 3px 0px #1e293b'
                }}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ paddingTop: '20px' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                background: isPinned ? '#fde047' : '#ffffff',
                border: '2.5px solid #1e293b',
                padding: '10px 16px',
                borderRadius: '12px',
                fontSize: '0.88rem',
                fontWeight: 700,
                color: '#1e293b',
                boxShadow: isPinned ? '3px 3px 0px #1e293b' : '1.5px 1.5px 0px #1e293b',
                transition: 'all 0.15s'
              }}>
                <input
                  type="checkbox"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  style={{ width: '18px', height: '18px', accentColor: '#1e293b', cursor: 'pointer' }}
                />
                📌 Pin to Chalkboard
              </label>
            </div>
          </div>

          {/* Color Theme Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>
              Paper Color Theme
            </label>
            <div className="modal-color-grid">
              {colorThemes.map((theme) => {
                const isSelected = colorTheme === theme.name;
                return (
                  <button
                    key={theme.name}
                    type="button"
                    onClick={() => setColorTheme(theme.name)}
                    style={{
                      background: theme.hex,
                      border: isSelected ? '3px solid #1e293b' : '2px dashed #64748b',
                      padding: '8px 10px',
                      borderRadius: '12px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#1e293b',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '4px 4px 0px #1e293b' : 'none',
                      transform: isSelected ? 'translateY(-2px)' : 'none',
                      transition: 'all 0.15s',
                      textAlign: 'center'
                    }}
                  >
                    {isSelected && '✓ '}
                    {theme.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tags Section */}
          <div>
            <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              Tags ({tags.length}/6)
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                type="text"
                placeholder="Add tag and hit Enter..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                style={{
                  flex: 1,
                  background: '#ffffff',
                  border: '2.5px solid #1e293b',
                  borderRadius: '12px',
                  padding: '8px 12px',
                  color: '#1e293b',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  outline: 'none',
                  boxShadow: '2px 2px 0px #1e293b'
                }}
              />
              <button
                type="button"
                onClick={handleAddTag}
                style={{
                  background: '#a7f3d0',
                  border: '2.5px solid #1e293b',
                  color: '#1e293b',
                  padding: '0 14px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  boxShadow: '2px 2px 0px #1e293b'
                }}
              >
                <Plus size={16} /> Add
              </button>
            </div>

            {tags.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="tag-chip"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#475569',
                        cursor: 'pointer',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '12px',
            marginTop: '10px',
            paddingTop: '16px',
            borderTop: '2.5px solid #1e293b'
          }}>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating || updating}
              className="btn-primary"
              style={{ background: '#a7f3d0' }}
            >
              {creating || updating ? 'Saving...' : noteToEdit ? '💾 Update Note' : '📌 Post to Board'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteModal;
