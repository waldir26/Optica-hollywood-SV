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

        <nav className="desktop-nav" aria-label="Navegación de escritorio">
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

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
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