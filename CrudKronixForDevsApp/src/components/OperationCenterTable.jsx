import { Search } from 'lucide-react';
import { formatDate } from '../utils/formatDate';
import { getOperationCenterStatusLabel } from '../utils/operationCenterStatus';

const columns = [
  ['descricao', 'Descrição'],
  ['status', 'Status'],
  ['createdAt', 'Cadastrado em'],
];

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
    <section className="card table-card">
      <div className="section-heading table-heading">
        <div>
          <h2>Centros de operação cadastrados</h2>
          <p>Consulte, ordene ou atualize os registros.</p>
        </div>
        <label className="search-field">
          <Search size={18} aria-hidden="true" />
          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Buscar centro de operação"
            aria-label="Buscar centro de operação"
          />
        </label>
      </div>
      {error && !loading && <p className="message message-error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map(([key, label]) => (
                <th key={key}>
                  <button
                    className="sort-button"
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
              <tr>
                <td className="empty-state" colSpan={4}>
                  Carregando centros de operação...
                </td>
              </tr>
            ) : visibleOperationCenters.length === 0 ? (
              <tr>
                <td className="empty-state" colSpan={4}>
                  {search
                    ? 'Nenhum centro de operação encontrado.'
                    : 'Nenhum centro de operação cadastrado ainda.'}
                </td>
              </tr>
            ) : (
              visibleOperationCenters.map((operationCenter, index) => (
                <tr key={operationCenter.id ?? index}>
                  <td className="medicine-name">{operationCenter.descricao}</td>
                  <td>
                    <span
                      className={`status-badge ${operationCenter.status === 'Active' ? 'status-active' : 'status-inactive'}`}
                    >
                      {getOperationCenterStatusLabel(operationCenter.status)}
                    </span>
                  </td>
                  <td>{formatDate(operationCenter.createdAt)}</td>
                  <td>
                    {operationCenter.id ? (
                      <div className="row-actions">
                        <button className="text-action" onClick={() => onEdit(operationCenter)}>
                          Editar
                        </button>
                        <button
                          className="text-action text-danger"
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
      <p className="table-footer">
        Exibindo {visibleOperationCenters.length} de {operationCenters.length} centros de operação
      </p>
    </section>
  );
}

export default OperationCenterTable;
