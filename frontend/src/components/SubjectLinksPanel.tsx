import React from 'react';
import { Link } from '../types';
import { Edit2, ExternalLink, Link2, Plus, Trash2 } from 'lucide-react';

interface Props {
  links: Link[];
  onAdd: () => void;
  onEdit: (link: Link) => void;
  onDelete: (id: string) => void;
}

export const SubjectLinksPanel: React.FC<Props> = ({ links, onAdd, onEdit, onDelete }) => {
  return (
    <section className="dashboard-panel panel-links">
      <div className="panel-header">
        <div className="panel-title-group">
          <div className="panel-icon-badge panel-icon-links">
            <Link2 size={18} />
          </div>
          <div>
            <h3 className="panel-title">
              Enlaces de Interés
              <span className="panel-count">{links.length}</span>
            </h3>
          </div>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={onAdd}>
          <Plus size={14} />
          Agregar Enlace
        </button>
      </div>

      {links.length === 0 ? (
        <div className="empty-state" style={{ padding: '24px' }}>
          <div className="empty-title">Sin enlaces guardados</div>
          <p className="empty-desc">
            Guardá links a Google Drive, carpetas compartidas, campus virtual o apuntes.
          </p>
        </div>
      ) : (
        <div className="links-grid">
          {links.map((link) => (
            <div key={link.id} className="link-card">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-info"
                style={{ flex: 1, textDecoration: 'none' }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: 'rgba(99, 102, 241, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent)',
                    flexShrink: 0,
                  }}
                >
                  <ExternalLink size={16} />
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <div className="link-title">{link.title}</div>
                  <div className="link-url">{link.url}</div>
                </div>
              </a>

              <div style={{ display: 'flex', gap: '4px' }}>
                <button
                  className="btn-icon"
                  onClick={() => onEdit(link)}
                  style={{ padding: '6px' }}
                  title="Editar enlace"
                >
                  <Edit2 size={12} />
                </button>
                <button
                  className="btn-icon delete"
                  onClick={() => onDelete(link.id)}
                  style={{ padding: '6px' }}
                  title="Eliminar enlace"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
