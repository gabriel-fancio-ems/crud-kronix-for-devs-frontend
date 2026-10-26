import { Plus } from 'lucide-react';
import * as ui from '../styles/ui';

// Formulário controlado: todos os valores vêm da página de Medicamentos e
// cada alteração ou envio é comunicado de volta por callbacks.
function MedicineForm({
  form,
  editing,
  saving,
  error,
  notice,
  minExpirationDate,
  operationCenters,
  onFieldChange,
  onSubmit,
  onCancel,
}) {
  return (
    <section className={ui.card}>
      <div className={ui.sectionHeading}>
        <div>
          <h2 className={ui.sectionTitle}>
            {editing ? 'Editar medicamento' : 'Cadastrar medicamento'}
          </h2>
          <p className={ui.sectionDescription}>Preencha os dados do produto.</p>
        </div>
        {editing && (
          <button className={ui.buttonSecondary} onClick={onCancel}>
            Cancelar edição
          </button>
        )}
      </div>
      <form onSubmit={onSubmit}>
        <div className={ui.formGrid}>
          <label className={ui.field}>
            <span>Nome</span>
            <input
              name="nome"
              className={ui.input}
              value={form.nome}
              onChange={onFieldChange}
              required
            />
          </label>
          <label className={ui.field}>
            <span>Princípio ativo</span>
            <input
              name="principioAtivo"
              className={ui.input}
              value={form.principioAtivo}
              onChange={onFieldChange}
              required
            />
          </label>
          <label className={ui.field}>
            <span>Preço (R$)</span>
            <input
              name="preco"
              type="number"
              min="0.01"
              step="0.01"
              className={ui.input}
              value={form.preco}
              onChange={onFieldChange}
              required
            />
          </label>
          <label className={ui.field}>
            <span>Quantidade em estoque</span>
            <input
              name="quantidadeEstoque"
              type="number"
              min="0"
              step="1"
              className={ui.input}
              value={form.quantidadeEstoque}
              onChange={onFieldChange}
              required
            />
          </label>
          <label className={ui.field}>
            <span>
              Data de validade <small className={ui.fieldHint}>(opcional)</small>
            </span>
            <input
              name="dataValidade"
              type="date"
              min={minExpirationDate}
              className={ui.input}
              value={form.dataValidade}
              onChange={onFieldChange}
            />
          </label>
          <label className={ui.field}>
            <span>Centro de operação</span>
            <select
              name="centroOperacaoId"
              className={ui.input}
              value={form.centroOperacaoId}
              onChange={onFieldChange}
              required
            >
              <option value="" disabled>
                {operationCenters.length ? 'Selecione' : 'Nenhum centro ativo cadastrado'}
              </option>
              {operationCenters.map((center) => (
                <option key={center.id} value={center.id}>
                  {center.descricao}
                  {center.status !== 'Active' ? ' (inativo)' : ''}
                </option>
              ))}
            </select>
          </label>
        </div>
        {error && <p className={ui.messageError}>{error}</p>}
        {notice && <p className={ui.messageSuccess}>{notice}</p>}
        <div className={ui.formActions}>
          <button className={ui.buttonPrimary} disabled={saving}>
            <Plus size={18} aria-hidden="true" />
            {saving ? 'Salvando...' : editing ? 'Salvar alterações' : 'Cadastrar medicamento'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default MedicineForm;
