import React from 'react';
import { X, BarChart3, PieChart, Layers, Pin, Sparkles } from 'lucide-react';
import { useQuery } from '@apollo/client/react';
import { GET_NOTE_STATS } from '../graphql/queries';

const StatsModal = ({ isOpen, onClose }) => {
  const { data, loading, error } = useQuery(GET_NOTE_STATS, {
    skip: !isOpen,
    fetchPolicy: 'cache-and-network',
  });

  if (!isOpen) return null;

  const stats = data?.getNoteStats;

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'Homework': return '#fef08a';
      case 'Detention': return '#fbcfe8';
      case 'Cafeteria': return '#fed7aa';
      case 'Recess': return '#a7f3d0';
      case 'Exam Prep': return '#bae6fd';
      case 'Doodles': return '#e9d5ff';
      default: return '#fef08a';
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
      <div className="modal-panel-box animate-slide-up" style={{ maxWidth: '640px' }}>
        {/* Modal Header */}
        <div style={{
          padding: '16px 22px',
          borderBottom: '3.5px solid #1e293b',
          background: '#bae6fd',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={22} color="#1e293b" />
            Classroom Report Card & Stats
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

        {/* Modal Body */}
        <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '80vh', overflowY: 'auto' }}>
          {loading && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#1e293b' }}>
              <Sparkles size={24} className="animate-spin" color="#1e293b" style={{ margin: '0 auto 10px auto' }} />
              <p style={{ fontWeight: 700 }}>Grading the notes... Calculating analytics...</p>
            </div>
          )}

          {error && (
            <div style={{
              background: '#ffe4e6',
              border: '2.5px solid #e11d48',
              color: '#9f1239',
              padding: '12px 16px',
              borderRadius: '14px',
              fontSize: '0.88rem',
              fontWeight: 700
            }}>
              ⚠️ Failed to load classroom analytics: {error.message}
            </div>
          )}

          {stats && (
            <>
              {/* Top Summary KPI Cards */}
              <div className="stats-kpi-grid">
                <div style={{
                  background: '#fef08a',
                  border: '2.5px solid #1e293b',
                  padding: '16px',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: '3px 3px 0px #1e293b'
                }}>
                  <Layers size={22} color="#1e293b" style={{ marginBottom: '6px' }} />
                  <span style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1e293b' }}>
                    {stats.totalNotes}
                  </span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Total Sticky Notes</span>
                </div>

                <div style={{
                  background: '#fed7aa',
                  border: '2.5px solid #1e293b',
                  padding: '16px',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: '3px 3px 0px #1e293b'
                }}>
                  <Pin size={22} color="#1e293b" style={{ marginBottom: '6px' }} />
                  <span style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1e293b' }}>
                    {stats.pinnedNotes}
                  </span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Pinned to Board</span>
                </div>

                <div style={{
                  background: '#e9d5ff',
                  border: '2.5px solid #1e293b',
                  padding: '16px',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: '3px 3px 0px #1e293b'
                }}>
                  <Sparkles size={22} color="#1e293b" style={{ marginBottom: '6px' }} />
                  <span style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1e293b' }}>
                    {stats.categoryBreakdown.length}
                  </span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Active Subjects</span>
                </div>
              </div>

              {/* Category Breakdown Bars */}
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e293b', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <PieChart size={18} color="#1e293b" />
                  Subject Distribution
                </h3>

                {stats.categoryBreakdown.length === 0 ? (
                  <p style={{ fontSize: '0.88rem', color: '#475569', fontStyle: 'italic' }}>
                    No notes found yet. Post some school notes to see stats!
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {stats.categoryBreakdown.map((item) => {
                      const percentage = stats.totalNotes > 0
                        ? Math.round((item.count / stats.totalNotes) * 100)
                        : 0;
                      const barColor = getCategoryColor(item._id);

                      return (
                        <div key={item._id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                            <span style={{ fontWeight: 700, color: '#1e293b' }}>{item._id || 'Uncategorized'}</span>
                            <span style={{ fontWeight: 700, color: '#1e293b' }}>
                              {item.count} notes ({percentage}%)
                            </span>
                          </div>

                          <div style={{
                            width: '100%',
                            height: '14px',
                            background: '#ffffff',
                            borderRadius: '10px',
                            border: '2px solid #1e293b',
                            overflow: 'hidden',
                            boxShadow: '1.5px 1.5px 0px #1e293b'
                          }}>
                            <div style={{
                              width: `${percentage}%`,
                              height: '100%',
                              background: barColor,
                              transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                              borderRight: percentage > 0 && percentage < 100 ? '2px solid #1e293b' : 'none'
                            }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Tag Cloud */}
              {stats.tagsBreakdown && stats.tagsBreakdown.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e293b', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    🏷️ Popular School Tags
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {stats.tagsBreakdown.map((t) => (
                      <span
                        key={t._id}
                        className="tag-chip"
                        style={{
                          fontSize: '0.85rem',
                          background: '#a7f3d0'
                        }}
                      >
                        #{t._id} ({t.count})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Footer */}
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: '10px',
            paddingTop: '16px',
            borderTop: '2.5px solid #1e293b'
          }}>
            <button
              onClick={onClose}
              className="btn-primary"
              style={{ background: '#fde047' }}
            >
              Close Report Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsModal;
