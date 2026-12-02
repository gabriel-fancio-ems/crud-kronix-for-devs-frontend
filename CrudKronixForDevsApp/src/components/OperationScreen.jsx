import { Search } from 'lucide-react';
import * as ui from '../styles/ui';
import { formatDate } from '../utils/formatDate';
import { getOperationStatusLabel } from '../utils/operationStatus';

const columns = [
  ['productionOrderId', 'ID da ordem'],
  ['operation', 'Operação'],
  ['workCenterId', 'ID do centro'],
  ['status', 'Status'],
  ['createdAt', 'Cadastrada em'],
];

function OperationScreen({
  operations,
  visibleOperations,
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
          <h2 className={ui.sectionTitle}>Operações cadastradas</h2>
          <p className={ui.sectionDescription}>Consulte, ordene ou atualize os registros.</p>
        </div>
        <label className={ui.searchField}>
          <Search size={18} aria-hidden="true" />
          <input
            className={ui.searchInput}
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Buscar operação"
            aria-label="Buscar operação"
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
                    type="button"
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
                <td className={ui.emptyState} colSpan={6}>
                  Carregando operações...
                </td>
              </tr>
            ) : visibleOperations.length === 0 ? (
              <tr className={ui.tableRow}>
                <td className={ui.emptyState} colSpan={6}>
                  {search
                    ? 'Nenhuma operação encontrada.'
                    : 'Nenhuma operação cadastrada ainda.'}
                </td>
              </tr>
            ) : (
              visibleOperations.map((operation) => (
                <tr key={operation.id} className={ui.tableRow}>
                  <td className={ui.cellHighlight}>{operation.productionOrderId}</td>
                  <td>{operation.operation}</td>
                  <td>{operation.workCenterId}</td>
                  <td>{getOperationStatusLabel(operation.status)}</td>
                  <td>{formatDate(operation.createdAt)}</td>
                  <td>
                    <div className={ui.rowActions}>
                      <button
                        type="button"
                        className={ui.textAction}
                        onClick={() => onEdit(operation)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className={ui.textActionDanger}
                        onClick={() => onDelete(operation)}
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className={ui.tableFooter}>
        Exibindo {visibleOperations.length} de {operations.length} operações
      </p>
    </section>
  );
}

export default OperationScreen;
