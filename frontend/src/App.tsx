import React, { useEffect, useState } from 'react';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { SubjectsPage } from './pages/SubjectsPage';
import { LoginPage } from './pages/LoginPage';
import { initializeDemoData } from './api/demoStorage';
import { RotateCcw, Sparkles, X } from 'lucide-react';

type Tab = 'dashboard' | 'subjects';

function getTabFromHash(): Tab {
  return window.location.hash === '#/materias' ? 'subjects' : 'dashboard';
}

export const AppContent: React.FC = () => {
  const { user, loading, isDemo } = useAuth();
  const [activeTab, setActiveTabState] = useState<Tab>(getTabFromHash);
  const [metrics, setMetrics] = useState({ upcoming: 0, pending: 0, overdue: 0 });
  const [demoBannerDismissed, setDemoBannerDismissed] = useState(false);

  const setActiveTab = (tab: Tab) => {
    setActiveTabState(tab);
    const targetHash = tab === 'subjects' ? '#/materias' : '#/inicio';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      setActiveTabState(getTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleResetDemo = () => {
    localStorage.removeItem('estuplani_demo_subjects');
    localStorage.removeItem('estuplani_demo_dates');
    localStorage.removeItem('estuplani_demo_tasks');
    localStorage.removeItem('estuplani_demo_links');
    localStorage.removeItem('estuplani_demo_initialized');
    initializeDemoData();
    window.location.reload();
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: '3px solid rgba(99, 102, 241, 0.2)',
            borderTopColor: '#6366f1',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Iniciando EstuPlani...
        </span>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} metrics={metrics} />
      <main className="main-content">
        {isDemo && !demoBannerDismissed && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
              padding: '10px 14px',
              marginBottom: '18px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} color="#818cf8" style={{ flexShrink: 0 }} />
              <span>
                <strong>Modo Demo interactivo:</strong> los cambios se guardan localmente en tu navegador. Probá filtrar fechas, tildar tareas o entrar a <em>Materias</em> para editar notas.
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleResetDemo}
                title="Restaurar datos iniciales de demostración"
              >
                <RotateCcw size={13} />
                <span>Reiniciar datos</span>
              </button>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setDemoBannerDismissed(true)}
                aria-label="Ocultar aviso de modo demo"
              >
                <X size={15} />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' ? (
          <Dashboard onMetricsUpdate={setMetrics} />
        ) : (
          <SubjectsPage />
        )}
      </main>
    </div>
  );
};

export const App: React.FC = () => {
  return <AppContent />;
};

export default App;
