import { Plus } from 'lucide-react';
import { operationCenterStatusOptions } from '../utils/operationCenterStatus';

// Formulário controlado: todos os valores vêm da página de Centros de operação e
// cada alteração ou envio é comunicado de volta por callbacks.
function OperationCenterForm({
  form,
  editing,
  saving,
  error,
  notice,
  onFieldChange,
  onSubmit,
  onCancel,
}) {
  return (
    <section className="card form-card">
      <div className="section-heading">
        <div>
          <h2>{editing ? 'Editar centro de operação' : 'Cadastrar centro de operação'}</h2>
          <p>Preencha os dados do centro de operação.</p>
        </div>
        {editing && (
          <button className="button button-secondary" onClick={onCancel}>
            Cancelar edição
          </button>
        )}
      </div>
      <form onSubmit={onSubmit}>
        <div className="form-grid">
          <label className="field">
            <span>Descrição</span>
            <input
              name="descricao"
              value={form.descricao}
              onChange={onFieldChange}
              maxLength={150}
              required
            />
          </label>
          <label className="field">
            <span>Status</span>
            <select name="status" value={form.status} onChange={onFieldChange} required>
              {operationCenterStatusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {error && <p className="message message-error">{error}</p>}
        {notice && <p className="message message-success">{notice}</p>}
        <div className="form-actions">
          <button className="button button-primary" disabled={saving}>
            <Plus size={18} aria-hidden="true" />
            {saving
              ? 'Salvando...'
              : editing
                ? 'Salvar alterações'
                : 'Cadastrar centro de operação'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default OperationCenterForm;
