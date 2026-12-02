import { useState } from 'react';
import EquipmentForm from '../components/EquipmentForm';
import PageHeader from '../components/PageHeader';
import { createEquipamento } from '../services/api';
import { getErrorMessage } from '../utils/errors';

const emptyEquipment = {
  codigo: '',
  descricao: '',
  status: 'Active',
};

// Controla a tela de cadastro de equipamentos: estado do formulário e envio
// do novo registro para a API.
function EquipmentsPage({ token }) {
  const [form, setForm] = useState(emptyEquipment);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Atualiza somente o campo alterado, identificando-o pelo atributo `name`
  // do input; os demais valores digitados são preservados.
  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  // Envia o cadastro. A API recusa (409) equipamentos duplicados; a mensagem
  // retornada é exibida no formulário.
  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    setSaving(true);
    const payload = {
      ...form,
      codigo: form.codigo.trim(),
      descricao: form.descricao.trim(),
    };

    try {
      await createEquipamento(payload, token);
      setNotice('Equipamento cadastrado com sucesso.');
      setForm(emptyEquipment);
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="CADASTROS"
        title="Equipamentos"
        description="Cadastre os equipamentos."
      />
      <EquipmentForm
        form={form}
        saving={saving}
        error={error}
        notice={notice}
        onFieldChange={updateField}
        onSubmit={handleSubmit}
      />
    </>
  );
}

export default EquipmentsPage;
