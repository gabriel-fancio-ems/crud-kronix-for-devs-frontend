import { Pill, Warehouse, NotepadTextIcon, Wrench } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '../routes/paths';
import ThemeToggle from './ThemeToggle';

const menuItems = [
  { to: ROUTES.MEDICINES, label: 'Medicamentos', icon: Pill },
  { to: ROUTES.OPERATION_CENTERS, label: 'Centros de operação', icon: Warehouse },
  { to: ROUTES.OPERATIONS, label: 'Operações', icon: NotepadTextIcon },
  { to: ROUTES.EQUIPMENTS, label: 'Equipamentos', icon: Wrench },
];

// Renderiza os links das telas e identifica automaticamente a rota ativa.
// Em telas pequenas (abaixo de md) vira uma barra superior com rolagem.
function Sidebar({ userEmail, userName, onLogout }) {
  const displayName = userName || userEmail;

  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-brand-navy px-3.5 pt-3 pb-2.5 md:w-63 md:shrink-0 md:border-r md:border-b-0 md:px-4.5 md:pt-7 md:pb-5 dark:border-slate-800 dark:bg-brand-navy-dark">
      <div className="flex items-start justify-between gap-2">
        <div className="flex w-fit flex-col items-start px-1 pb-3 leading-none md:px-2.5 md:pt-1 md:pb-6">
          <span className="text-3xl font-black tracking-[-3px] text-brand-cyan md:text-4xl">
            GRUPO EMS
          </span>
          <span className="mt-1 text-[8px] font-bold tracking-[1.8px] text-slate-400">
            FARMACÊUTICA
          </span>
        </div>
        <ThemeToggle className="text-slate-300 hover:bg-white/10 hover:text-white md:hidden" />
      </div>
      <div className="mx-2.5 mt-4 mb-2.5 hidden text-[10px] font-bold tracking-wider text-slate-400 md:block">
        MENU PRINCIPAL
      </div>
      <nav aria-label="Menu principal" className="flex gap-1.5 overflow-x-auto md:grid">
        {menuItems.map(({ to, label, icon: MenuIcon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-h-[39px] min-w-max items-center gap-3 rounded-lg px-2.5 text-[11px] transition-colors md:min-h-[45px] md:w-full md:min-w-0 md:px-3 md:text-[13px] ${
                isActive
                  ? 'bg-slate-700 font-semibold text-brand-cyan'
                  : 'font-medium text-slate-400 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <MenuIcon className="size-[17px] md:size-5" aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <ThemeToggle className="mt-auto mb-3 hidden w-full text-slate-300 hover:bg-white/10 hover:text-white md:inline-flex" />
      <div className="hidden min-w-0 items-center gap-2.5 border-t border-white/10 px-2 pt-4 md:flex">
        <div className="grid size-[34px] shrink-0 place-items-center rounded-full bg-red-100 text-[13px] font-bold text-red-800">
          {displayName.slice(0, 1).toUpperCase()}
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          {userName && (
            <span className="truncate text-xs font-semibold text-white">{userName}</span>
          )}
          <span className="truncate text-[11px] text-brand-cyan">{userEmail}</span>
          <button
            className="w-fit cursor-pointer text-[11px] text-red-400 hover:underline"
            onClick={onLogout}
          >
            Sair
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
