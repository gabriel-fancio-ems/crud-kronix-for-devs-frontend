import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

// Estrutura comum das telas autenticadas: menu lateral + conteúdo da rota ativa.
function AuthenticatedLayout({ userEmail, userName, onLogout }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar userEmail={userEmail} userName={userName} onLogout={onLogout} />
      <main className="w-full min-w-0 px-4 pt-6 pb-10 md:px-[clamp(24px,4vw,58px)] md:pt-10 md:pb-14">
        <Outlet />
      </main>
    </div>
  );
}

export default AuthenticatedLayout;
