import { useAuthSession } from './hooks/useAuthSession';
import AppRoutes from './routes/AppRoutes';

// Componente raiz: resolve a sessão do usuário e delega a renderização das
// telas para a árvore de rotas.
function App() {
  const session = useAuthSession();
  return <AppRoutes session={session} />;
}

export default App;
