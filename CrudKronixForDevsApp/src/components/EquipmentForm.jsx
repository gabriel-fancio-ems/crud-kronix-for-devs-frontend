import { Plus } from 'lucide-react';
import * as ui from '../styles/ui';
import { equipmentStatusOptions } from '../utils/equipmentStatus';

// Formulário controlado: todos os valores vêm da página de Equipamentos e
// cada alteração ou envio é comunicado de volta por callbacks.
function EquipmentForm({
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
    <section className={`${ui.card} form-card`}>
      <div className={ui.sectionHeading}>
        <div>
          <h2 className={ui.sectionTitle}>
            {editing ? 'Editar equipamento' : 'Cadastrar equipamento'}
          </h2>
          <p className={ui.sectionDescription}>Preencha os dados do equipamento.</p>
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
            <span>Código</span>
            <input
              name="codigo"
              className={ui.input}
              value={form.codigo}
              onChange={onFieldChange}
              maxLength={50}
              required
            />
          </label>
          <label className={ui.field}>
            <span>Descrição</span>
            <input
              name="descricao"
              className={ui.input}
              value={form.descricao}
              onChange={onFieldChange}
              maxLength={150}
              required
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
            >
              {equipmentStatusOptions.map((option) => (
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
            {saving ? 'Salvando...' : editing ? 'Salvar alterações' : 'Cadastrar equipamento'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default EquipmentForm;
