import { Sun, Moon } from 'lucide-react';
import { isOpticsOpen } from '../../lib/businessHelpers';
import { NAV_TABS } from '../../constants/navigation';
import './Header.css';

export default function Header({
  businessInfo,
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
}) {
  const openStatus = isOpticsOpen(businessInfo?.schedules);

  return (
    <header className="app-header">
      <div className="header-inner">
        <button
          type="button"
          onClick={() => onSelectTab('catalogo')}
          aria-label="Inicio Hollywood Óptica"
        >
          <img src="/logo.png" alt="Hollywood Óptica" className="header-logo" />
        </button>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {NAV_TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`desktop-nav-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => onSelectTab(id)}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {openStatus !== null && (
            <div className={`status-badge ${openStatus ? 'open' : 'closed'}`}>
              <span className="status-dot" />
              <span>{openStatus ? 'Abierto' : 'Cerrado'}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}