import { Search } from 'lucide-react';
import * as ui from '../styles/ui';
import { formatDate } from '../utils/formatDate';
import { getOperationCenterStatusLabel } from '../utils/operationCenterStatus';

const columns = [
  ['descricao', 'Descrição'],
  ['status', 'Status'],
  ['createdAt', 'Cadastrado em'],
];

const statusBadge =
  'inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold';
const statusActive = `${statusBadge} bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300`;
const statusInactive = `${statusBadge} bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400`;

// Apresenta a lista recebida da página. Busca, ordenação e ações são delegadas
// ao componente pai para manter a tabela focada somente na apresentação.
function OperationCenterTable({
  operationCenters,
  visibleOperationCenters,
  search,
  loading,
  error,
  sort,
  onSearch,
  onSort,
  onEdit,
  onDelete,
}) {
  return (
    <section className={`${ui.card} pb-3.5!`}>
      <div className={`${ui.sectionHeading} max-md:flex-col`}>
        <div>
          <h2 className={ui.sectionTitle}>Centros de operação cadastrados</h2>
          <p className={ui.sectionDescription}>Consulte, ordene ou atualize os registros.</p>
        </div>
        <label className={ui.searchField}>
          <Search size={18} aria-hidden="true" />
          <input
            className={ui.searchInput}
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Buscar centro de operação"
            aria-label="Buscar centro de operação"
          />
        </label>
      </div>
      {error && !loading && <p className={ui.messageError}>{error}</p>}
      <div className={ui.tableWrap}>
        <table className={ui.table}>
          <thead>
            <tr className={ui.tableHeadRow}>
              {columns.map(([key, label]) => (
                <th key={key}>
                  <button
                    className={ui.sortButton}
                    onClick={() => onSort(key)}
                    aria-label={`Ordenar por ${label}`}
                  >
                    {label}
                    <span>{sort.key === key ? (sort.direction === 'asc' ? '↑' : '↓') : '↕'}</span>
                  </button>
                </th>
              ))}
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr className={ui.tableRow}>
                <td className={ui.emptyState} colSpan={4}>
                  Carregando centros de operação...
                </td>
              </tr>
            ) : visibleOperationCenters.length === 0 ? (
              <tr className={ui.tableRow}>
                <td className={ui.emptyState} colSpan={4}>
                  {search
                    ? 'Nenhum centro de operação encontrado.'
                    : 'Nenhum centro de operação cadastrado ainda.'}
                </td>
              </tr>
            ) : (
              visibleOperationCenters.map((operationCenter, index) => (
                <tr key={operationCenter.id ?? index} className={ui.tableRow}>
                  <td className={ui.cellHighlight}>{operationCenter.descricao}</td>
                  <td>
                    <span
                      className={
                        operationCenter.status === 'Active' ? statusActive : statusInactive
                      }
                    >
                      {getOperationCenterStatusLabel(operationCenter.status)}
                    </span>
                  </td>
                  <td>{formatDate(operationCenter.createdAt)}</td>
                  <td>
                    {operationCenter.id ? (
                      <div className={ui.rowActions}>
                        <button className={ui.textAction} onClick={() => onEdit(operationCenter)}>
                          Editar
                        </button>
                        <button
                          className={ui.textActionDanger}
                          onClick={() => onDelete(operationCenter)}
                        >
                          Excluir
                        </button>
                      </div>
                    ) : (
                      <span title="A API não retornou o identificador">Indisponível</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className={ui.tableFooter}>
        Exibindo {visibleOperationCenters.length} de {operationCenters.length} centros de operação
      </p>
    </section>
  );
}

export default OperationCenterTable;
