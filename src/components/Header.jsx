import { isOpticsOpen } from '../lib/businessHelpers';
import './Header.css';

export default function Header({ businessInfo }) {
  const openStatus = isOpticsOpen(businessInfo?.schedules);

  return (
    <header className="app-header">
      <div className="header-brand">
        <img src="/logo.png" alt="Hollywood Óptica" className="header-logo" />
      </div>

      {openStatus !== null && (
        <div className={`status-badge ${openStatus ? 'open' : 'closed'}`}>
          <span className="status-dot" />
          <span>{openStatus ? 'Abierto ahora' : 'Cerrado'}</span>
        </div>
      )}
    </header>
  );
}