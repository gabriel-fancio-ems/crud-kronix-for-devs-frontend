import { useCallback, useEffect, useMemo, useState } from 'react';
import EquipmentForm from '../components/EquipmentForm';
import EquipmentTable from '../components/EquipmentTable';
import PageHeader from '../components/PageHeader';
import { createEquipamento, getEquipamentos } from '../services/api';
import * as ui from '../styles/ui';
import { getEquipmentStatusLabel } from '../utils/equipmentStatus';
import { getErrorMessage } from '../utils/errors';

const emptyEquipment = {
  codigo: '',
  descricao: '',
  status: 'Active',
};


// Consulta a API e valida o formato esperado antes de permitir que a página
// trate o resultado como uma lista de registros.
async function requestEquipments(token) {
  const result = await getEquipamentos(token);
  if (!Array.isArray(result)) {
    throw new Error('A API retornou uma lista de equipamentos inválida.');
  }
  return result;
}

// Controla a tela de equipamentos: dados da API, formulário de cadastro,
// filtro e ordenação da lista.
function EquipmentsPage({ token }) {
  const [equipments, setEquipments] = useState([]);
  const [form, setForm] = useState(emptyEquipment);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ key: 'codigo', direction: 'asc' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Reutiliza a consulta da lista após mudanças. `showLoading` permite exibir
  // o estado de carregamento nas atualizações disparadas por ações do usuário.
  const loadEquipments = useCallback(
    async (showLoading = false) => {
      if (showLoading) setLoading(true);
      try {
        setEquipments(await requestEquipments(token));
        setError('');
      } catch (loadError) {
        setError(getErrorMessage(loadError));
      } finally {
        setLoading(false);
      }
    },
    [token]
  );


  // Faz a consulta inicial quando a página é montada ou quando o token muda.
  // A flag impede atualizações de estado se a tela desmontar antes da resposta.
  useEffect(() => {
    let active = true;
    requestEquipments(token)
      .then((result) => {
        if (!active) return;
        setEquipments(result);
        setError('');
      })
      .catch((loadError) => {
        if (active) setError(getErrorMessage(loadError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  // Calcula uma cópia filtrada e ordenada, sem modificar a lista original.
  // A busca considera o código, a descrição e o rótulo traduzido do status.
  const visibleEquipments = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('pt-BR');
    return [...equipments]
      .filter((equipment) =>
        [equipment.codigo, equipment.descricao, getEquipmentStatusLabel(equipment.status)]
          .filter(Boolean)
          .some((value) => value.toLocaleLowerCase('pt-BR').includes(term))
      )
      .sort((first, second) => {
        const firstValue = first[sort.key] ?? '';
        const secondValue = second[sort.key] ?? '';
        const comparison = String(firstValue).localeCompare(String(secondValue), 'pt-BR', {
          numeric: true,
          sensitivity: 'base',
        });
        return sort.direction === 'asc' ? comparison : -comparison;
      });
  }, [equipments, search, sort]);

  // Alterna a direção da ordenação ao clicar novamente na mesma coluna;
  // ao escolher outra coluna, inicia a ordenação crescente.
  function toggleSort(key) {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  }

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
      await loadEquipments(true);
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
        description="Cadastre e consulte os equipamentos."
        trailing={<span className={ui.countBadge}>{equipments.length} itens</span>}
      />
      <EquipmentForm
        form={form}
        saving={saving}
        error={error}
        notice={notice}
        onFieldChange={updateField}
        onSubmit={handleSubmit}
      />
      <EquipmentTable
        equipments={equipments}
        visibleEquipments={visibleEquipments}
        search={search}
        loading={loading}
        error={error}
        sort={sort}
        onSearch={setSearch}
        onSort={toggleSort}
      />
    </>
  );
}

export default EquipmentsPage;
