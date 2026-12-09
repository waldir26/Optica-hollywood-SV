import { Glasses, Shapes, Stethoscope, Store } from 'lucide-react';
import './BottomNav.css';

const NAV_TABS = [
  { id: 'catalogo', label: 'Catálogo', icon: Glasses },
  { id: 'aros', label: 'Tipos de Aro', icon: Shapes },
  { id: 'optometrista', label: 'Especialista', icon: Stethoscope },
  { id: 'local', label: 'La Óptica', icon: Store },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {NAV_TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          className={`nav-item ${activeTab === id ? 'active' : ''}`}
          onClick={() => onSelectTab(id)}
        >
          <Icon />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}