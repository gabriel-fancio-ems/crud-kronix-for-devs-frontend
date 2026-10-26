import { Search } from 'lucide-react';
import * as ui from '../styles/ui';
import { formatDate } from '../utils/formatDate';

const columns = [
  ['nome', 'Medicamento'],
  ['principioAtivo', 'Princípio ativo'],
  ['preco', 'Preço'],
  ['quantidadeEstoque', 'Estoque'],
  ['dataValidade', 'Validade'],
  ['centroOperacao', 'Centro de operação'],
];

// Apresenta a lista recebida da página. Busca, ordenação e ações são delegadas
// ao componente pai para manter a tabela focada somente na apresentação.
function MedicineTable({
  medicines,
  visibleMedicines,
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
          <h2 className={ui.sectionTitle}>Medicamentos cadastrados</h2>
          <p className={ui.sectionDescription}>Consulte, ordene ou atualize os registros.</p>
        </div>
        <label className={ui.searchField}>
          <Search size={18} aria-hidden="true" />
          <input
            className={ui.searchInput}
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Buscar medicamento"
            aria-label="Buscar medicamento"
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
                <td className={ui.emptyState} colSpan={7}>
                  Carregando medicamentos...
                </td>
              </tr>
            ) : visibleMedicines.length === 0 ? (
              <tr className={ui.tableRow}>
                <td className={ui.emptyState} colSpan={7}>
                  {search
                    ? 'Nenhum medicamento encontrado.'
                    : 'Nenhum medicamento cadastrado ainda.'}
                </td>
              </tr>
            ) : (
              visibleMedicines.map((medicine, index) => (
                <tr key={medicine.id ?? index} className={ui.tableRow}>
                  <td className={ui.cellHighlight}>{medicine.nome}</td>
                  <td>{medicine.principioAtivo}</td>
                  <td>
                    {Number(medicine.preco).toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </td>
                  <td>{medicine.quantidadeEstoque}</td>
                  <td>{formatDate(medicine.dataValidade)}</td>
                  <td>{medicine.centroOperacao || '—'}</td>
                  <td>
                    {medicine.id ? (
                      <div className={ui.rowActions}>
                        <button className={ui.textAction} onClick={() => onEdit(medicine)}>
                          Editar
                        </button>
                        <button className={ui.textActionDanger} onClick={() => onDelete(medicine)}>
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
        Exibindo {visibleMedicines.length} de {medicines.length} medicamentos
      </p>
    </section>
  );
}

export default MedicineTable;
