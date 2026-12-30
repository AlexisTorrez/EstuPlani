import React, { useEffect, useRef, useState } from 'react';
import { Subject } from '../types';
import { Check, FileText, List } from 'lucide-react';

interface Props {
  subject: Subject;
  onSaveNotes: (subjectId: string, notes: string) => Promise<void>;
  onError: (message: string) => void;
}

export const SubjectNotesPanel: React.FC<Props> = ({ subject, onSaveNotes, onError }) => {
  const [notesText, setNotesText] = useState<string>(subject.notes || '');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'dirty' | null>('saved');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setNotesText(subject.notes || '');
    setSaveStatus('saved');
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [subject.id]);

  const handleNotesChange = (newText: string) => {
    setNotesText(newText);
    setSaveStatus('dirty');

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const targetId = subject.id;
    timeoutRef.current = setTimeout(async () => {
      try {
        setSaveStatus('saving');
        await onSaveNotes(targetId, newText);
        setSaveStatus('saved');
      } catch (err) {
        console.error('Error al guardar notas:', err);
        setSaveStatus('dirty');
        onError('No se pudieron guardar las notas');
      }
    }, 600);
  };

  const insertBullet = () => {
    const bullet = '• ';
    const updated = notesText
      ? notesText.endsWith('\n')
        ? `${notesText}${bullet}`
        : `${notesText}\n${bullet}`
      : bullet;
    handleNotesChange(updated);
  };

  const lineCount = notesText.trim() ? notesText.split('\n').filter(Boolean).length : 0;

  return (
    <section
      className="dashboard-panel panel-notes"
      style={{ borderTop: `3px solid ${subject.color}` }}
    >
      <div className="panel-header" style={{ marginBottom: '14px' }}>
        <div className="panel-title-group">
          <div
            className="panel-icon-badge panel-icon-notes"
            style={{
              background: `${subject.color}18`,
              color: subject.color,
              borderColor: `${subject.color}40`,
            }}
          >
            <FileText size={18} />
          </div>
          <div>
            <h3
              className="panel-title"
              style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
            >
              <span>Notas y Recordatorios</span>
              {saveStatus === 'saving' && (
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Guardando...
                </span>
              )}
              {saveStatus === 'saved' && (
                <span
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--success)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontWeight: 600,
                  }}
                >
                  <Check size={13} /> Guardado
                </span>
              )}
              {saveStatus === 'dirty' && (
                <span style={{ fontSize: '0.74rem', color: 'var(--warning)', fontWeight: 500 }}>
                  Escribiendo...
                </span>
              )}
            </h3>
          </div>
        </div>
        <button
          className="btn btn-secondary btn-sm"
          onClick={insertBullet}
          title="Insertar viñeta rápida"
          type="button"
        >
          <List size={13} style={{ marginRight: 4 }} />
          <span>+ Viñeta</span>
        </button>
      </div>

      <div style={{ position: 'relative' }}>
        <textarea
          className="form-input"
          value={notesText}
          onChange={(e) => handleNotesChange(e.target.value)}
          placeholder="Escribí cosas importantes de esta materia (ej: No hablar fuerte en clase porque el profe se enoja, no llegar tarde, solo se permiten faltar 2 clases...)"
          rows={4}
          style={{
            width: '100%',
            minHeight: '100px',
            resize: 'vertical',
            fontFamily: 'inherit',
            fontSize: '0.9rem',
            lineHeight: 1.6,
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-main)',
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '8px',
          fontSize: '0.74rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>💡 Se guarda automáticamente a medida que escribís.</span>
        <span>
          {lineCount} {lineCount === 1 ? 'nota / regla' : 'notas / reglas'}
        </span>
      </div>
    </section>
  );
};
