import { Search } from 'lucide-react';
import * as ui from '../styles/ui';
import { getEquipmentStatusLabel } from '../utils/equipmentStatus';
import { formatDate } from '../utils/formatDate';

const columns = [
  ['codigo', 'Código'],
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
function EquipmentTable({
  equipments,
  visibleEquipments,
  search,
  loading,
  error,
  sort,
  onSearch,
  onSort,
  onEdit,
  onDelete,
}) {
  const colSpan = columns.length + 1;

  return (
    <section className={`${ui.card} pb-3.5!`}>
      <div className={`${ui.sectionHeading} max-md:flex-col`}>
        <div>
          <h2 className={ui.sectionTitle}>Equipamentos cadastrados</h2>
          <p className={ui.sectionDescription}>Consulte e ordene os registros.</p>
        </div>
        <label className={ui.searchField}>
          <Search size={18} aria-hidden="true" />
          <input
            className={ui.searchInput}
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Buscar equipamento"
            aria-label="Buscar equipamento"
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
                <td className={ui.emptyState} colSpan={colSpan}>
                  Carregando equipamentos...
                </td>
              </tr>
            ) : visibleEquipments.length === 0 ? (
              <tr className={ui.tableRow}>
                <td className={ui.emptyState} colSpan={colSpan}>
                  {search
                    ? 'Nenhum equipamento encontrado.'
                    : 'Nenhum equipamento cadastrado ainda.'}
                </td>
              </tr>
            ) : (
              visibleEquipments.map((equipment, index) => (
                <tr key={equipment.id ?? index} className={ui.tableRow}>
                  <td className={ui.cellHighlight}>{equipment.codigo}</td>
                  <td>{equipment.descricao}</td>
                  <td>
                    <span
                      className={equipment.status === 'Active' ? statusActive : statusInactive}
                    >
                      {getEquipmentStatusLabel(equipment.status)}
                    </span>
                  </td>
                  <td>{formatDate(equipment.createdAt)}</td>
                  <td>
                    {equipment.id ? (
                      <div className={ui.rowActions}>
                        <button className={ui.textAction} onClick={() => onEdit(equipment)}>
                          Editar
                        </button>
                        <button
                          className={ui.textActionDanger}
                          onClick={() => onDelete(equipment)}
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
        Exibindo {visibleEquipments.length} de {equipments.length} equipamentos
      </p>
    </section>
  );
}

export default EquipmentTable;
