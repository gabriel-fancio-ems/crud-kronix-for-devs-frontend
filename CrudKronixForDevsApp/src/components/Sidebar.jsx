import { FileText, Paperclip, Pill, Warehouse } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const menuItems = [
  { to: '/medicamentos', label: 'Medicamentos', icon: Pill },
  { to: '/centros-operacao', label: 'Centros de operação', icon: Warehouse }
];

// Renderiza os links das telas e identifica automaticamente a rota ativa.
function Sidebar({ userEmail, userName, onLogout }) {
  const displayName = userName || userEmail;

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">GRUPO EMS</span>
        <span className="brand-caption">FARMACÊUTICA</span>
      </div>
      <div className="sidebar-label">MENU PRINCIPAL</div>
      <nav aria-label="Menu principal">
        {menuItems.map(({ to, label, icon: MenuIcon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <MenuIcon size={20} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="user-avatar">{displayName.slice(0, 1).toUpperCase()}</div>
        <div className="user-info">
          {userName && <span className="user-name">{userName}</span>}
          <span className="user-email">{userEmail}</span>
          <button className="logout-button" onClick={onLogout}>
            Sair
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
