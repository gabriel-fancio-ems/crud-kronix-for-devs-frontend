import { Plus } from 'lucide-react';
import * as ui from '../styles/ui';
import { operationStatusOptions } from '../utils/operationStatus';

function OperationForm({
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
    <section className={`${ui.card} operation-form`}>
      <div className={ui.sectionHeading}>
        <div>
          <h2 className={ui.sectionTitle}>{editing ? 'Editar operação' : 'Cadastrar operação'}</h2>
          <p className={ui.sectionDescription}>Informe os identificadores e os dados da operação.</p>
        </div>
        {editing && (
          <button type="button" className={ui.buttonSecondary} onClick={onCancel}>
            Cancelar edição
          </button>
        )}
      </div>
      <form onSubmit={onSubmit}>
        <div className={ui.formGrid}>
          <label className={ui.field}>
            <span>ID da ordem de produção</span>
            <input
              name="productionOrderId"
              className={ui.input}
              value={form.productionOrderId}
              onChange={onFieldChange}
              placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
              pattern="[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"
              title="Informe um GUID válido."
              required
              disabled={saving}
            />
          </label>
          <label className={ui.field}>
            <span>Operação</span>
            <input
              name="operation"
              className={ui.input}
              value={form.operation}
              onChange={onFieldChange}
              maxLength={150}
              required
              disabled={saving}
            />
          </label>
          <label className={ui.field}>
            <span>ID do centro de trabalho</span>
            <input
              name="workCenterId"
              className={ui.input}
              value={form.workCenterId}
              onChange={onFieldChange}
              placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
              pattern="[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"
              title="Informe um GUID válido."
              required
              disabled={saving}
            />
          </label>
          <label className={ui.field}>
            <span>Status</span>
            <select
              name="status"
              className={ui.input}
              value={form.status}
              onChange={onFieldChange}
              required
              disabled={saving}
            >
              <option value="" disabled>
                Selecione
              </option>
              {operationStatusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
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
            {saving ? 'Salvando...' : editing ? 'Salvar alterações' : 'Cadastrar operação'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default OperationForm;
