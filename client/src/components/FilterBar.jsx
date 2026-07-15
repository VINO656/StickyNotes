import React from 'react';
import { Pin, Filter } from 'lucide-react';

const categories = ['All', 'Homework', 'Detention', 'Cafeteria', 'Recess', 'Exam Prep', 'Doodles'];

const FilterBar = ({
  selectedCategory,
  onSelectCategory,
  onlyPinned,
  onTogglePinned,
  totalNotesCount = 0,
}) => {
  return (
    <div className="filter-bar-container">
      {/* Category Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1e293b', marginRight: '4px' }}>
          <Filter size={16} />
          <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Subject:
          </span>
        </div>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              style={{
                background: isActive ? '#fde047' : '#ffffff',
                color: '#1e293b',
                border: '2.5px solid #1e293b',
                padding: '6px 14px',
                borderRadius: '12px',
                fontSize: '0.86rem',
                fontWeight: isActive ? 700 : 600,
                cursor: 'pointer',
                boxShadow: isActive ? '3px 3px 0px #1e293b' : '1.5px 1.5px 0px #1e293b',
                transform: isActive ? 'translateY(-2px)' : 'none',
                transition: 'all 0.15s',
                fontFamily: 'var(--font-main)'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Pinned Switch & Total Count */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
        <button
          onClick={() => onTogglePinned(!onlyPinned)}
          style={{
            background: onlyPinned ? '#e11d48' : '#ffffff',
            color: onlyPinned ? '#ffffff' : '#1e293b',
            border: '2.5px solid #1e293b',
            padding: '6px 14px',
            borderRadius: '12px',
            fontSize: '0.86rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: onlyPinned ? '3px 3px 0px #1e293b' : '1.5px 1.5px 0px #1e293b',
            transform: onlyPinned ? 'translateY(-2px)' : 'none',
            transition: 'all 0.15s',
            fontFamily: 'var(--font-main)'
          }}
        >
          <Pin size={15} style={{ transform: onlyPinned ? 'rotate(0deg)' : 'rotate(45deg)' }} />
          📌 Pinned Notes Only
        </button>

        <div style={{
          fontSize: '0.86rem',
          color: '#1e293b',
          background: '#fef08a',
          padding: '6px 14px',
          borderRadius: '12px',
          border: '2px solid #1e293b',
          fontWeight: 700,
          boxShadow: '2px 2px 0px #1e293b'
        }}>
          Show and Tell: <strong>{totalNotesCount}</strong> notes
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
