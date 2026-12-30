import React from 'react';
import { Subject } from '../types';
import { Edit2, Trash2 } from 'lucide-react';

interface Props {
  subjects: Subject[];
  selectedSubjectId: string | null;
  onSelect: (id: string) => void;
  onEdit: (subject: Subject) => void;
  onDelete: (id: string) => void;
}

export const SubjectSelectorBar: React.FC<Props> = ({
  subjects,
  selectedSubjectId,
  onSelect,
  onEdit,
  onDelete,
}) => {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        padding: '12px 16px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div
        style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'var(--text-muted)',
          letterSpacing: '0.05em',
          marginBottom: '10px',
        }}
      >
        SELECCIONAR MATERIA ({subjects.length}):
      </div>
      <div
        className="filter-bar"
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          marginBottom: 0,
        }}
      >
        {subjects.map((sub) => {
          const isSelected = sub.id === selectedSubjectId;
          return (
            <div
              key={sub.id}
              onClick={() => onSelect(sub.id)}
              style={{
                background: isSelected ? 'rgba(99, 102, 241, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                border: `1.5px solid ${isSelected ? sub.color : 'var(--border-subtle)'}`,
                borderRadius: 'var(--radius-full)',
                padding: '6px 10px 6px 14px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
                boxShadow: isSelected ? `0 0 10px ${sub.color}35` : undefined,
              }}
            >
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  backgroundColor: sub.color,
                  boxShadow: `0 0 6px ${sub.color}`,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontWeight: isSelected ? 700 : 600,
                  fontSize: '0.88rem',
                  color: isSelected ? 'var(--text-main)' : 'var(--text-secondary)',
                }}
              >
                {sub.name}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginLeft: '4px' }}>
                <button
                  className="btn-icon"
                  style={{ padding: '3px', borderRadius: '50%', background: 'none', border: 'none' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(sub);
                  }}
                  title="Editar materia"
                >
                  <Edit2 size={12} />
                </button>
                <button
                  className="btn-icon delete"
                  style={{ padding: '3px', borderRadius: '50%', background: 'none', border: 'none' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(sub.id);
                  }}
                  title="Eliminar materia"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
