import { useCallback, useEffect, useMemo, useState } from 'react';
import OperationCenterForm from '../components/OperationCenterForm';
import OperationCenterTable from '../components/OperationCenterTable';
import PageHeader from '../components/PageHeader';
import {
  createCentroOperacao,
  deleteCentroOperacao,
  getCentrosOperacao,
  updateCentroOperacao,
} from '../services/api';
import * as ui from '../styles/ui';
import { getErrorMessage } from '../utils/errors';
import { getOperationCenterStatusLabel } from '../utils/operationCenterStatus';

const emptyOperationCenter = {
  descricao: '',
  status: 'Active',
};

// Consulta a API e valida o formato esperado antes de permitir que a página
// trate o resultado como uma lista de registros.
async function requestOperationCenters(token) {
  const result = await getCentrosOperacao(token);
  if (!Array.isArray(result)) {
    throw new Error('A API retornou uma lista de centros de operação inválida.');
  }
  return result;
}

// Controla a tela de centros de operação: dados da API, formulário, filtro,
// ordenação e operações de criação, atualização e remoção.
function OperationCentersPage({ token }) {
  const [operationCenters, setOperationCenters] = useState([]);
  const [form, setForm] = useState(emptyOperationCenter);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ key: 'descricao', direction: 'asc' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Reutiliza a consulta da lista após mudanças. `showLoading` permite exibir
  // o estado de carregamento nas atualizações disparadas por ações do usuário.
  const loadOperationCenters = useCallback(
    async (showLoading = false) => {
      if (showLoading) setLoading(true);
      try {
        setOperationCenters(await requestOperationCenters(token));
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
    requestOperationCenters(token)
      .then((result) => {
        if (!active) return;
        setOperationCenters(result);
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
  // A busca considera a descrição e o rótulo traduzido do status.
  const visibleOperationCenters = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('pt-BR');
    return [...operationCenters]
      .filter((operationCenter) =>
        [operationCenter.descricao, getOperationCenterStatusLabel(operationCenter.status)]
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
  }, [operationCenters, search, sort]);

  // Atualiza somente o campo alterado, identificando-o pelo atributo `name`
  // do input; os demais valores digitados são preservados.
  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  // Limpa os valores do formulário e encerra o modo de edição.
  function resetForm() {
    setForm(emptyOperationCenter);
    setEditingId(null);
  }

  // Alterna a direção da ordenação ao clicar novamente na mesma coluna;
  // ao escolher outra coluna, inicia a ordenação crescente.
  function toggleSort(key) {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  }

  // Decide entre criar e atualizar conforme exista um ID em edição.
  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    setSaving(true);
    const payload = { ...form, descricao: form.descricao.trim() };

    try {
      if (editingId) {
        await updateCentroOperacao(editingId, payload, token);
        setNotice('Centro de operação atualizado com sucesso.');
      } else {
        await createCentroOperacao(payload, token);
        setNotice('Centro de operação cadastrado com sucesso.');
      }
      resetForm();
      await loadOperationCenters(true);
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  }

  // Copia os valores do centro selecionado para o formulário, ativa o modo de
  // edição e desloca a página até o formulário.
  function startEditing(operationCenter) {
    setForm({
      descricao: operationCenter.descricao ?? '',
      status: operationCenter.status || 'Active',
    });
    setEditingId(operationCenter.id);
    setNotice('');
    document.querySelector('.form-card')?.scrollIntoView({ behavior: 'smooth' });
  }

  // Solicita confirmação antes da exclusão. A API recusa (409) a remoção de
  // centros com medicamentos vinculados; a mensagem retornada é exibida.
  async function handleDelete(operationCenter) {
    if (!window.confirm(`Excluir o centro de operação "${operationCenter.descricao}"?`)) return;
    setError('');
    setNotice('');
    try {
      await deleteCentroOperacao(operationCenter.id, token);
      setNotice('Centro de operação excluído com sucesso.');
      if (editingId === operationCenter.id) resetForm();
      await loadOperationCenters(true);
    } catch (deleteError) {
      setError(getErrorMessage(deleteError));
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="CADASTROS"
        title="Centros de operação"
        description="Cadastre e gerencie os centros de operação vinculados aos medicamentos."
        trailing={<span className={ui.countBadge}>{operationCenters.length} itens</span>}
      />
      <OperationCenterForm
        form={form}
        editing={Boolean(editingId)}
        saving={saving}
        error={error}
        notice={notice}
        onFieldChange={updateField}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />
      <OperationCenterTable
        operationCenters={operationCenters}
        visibleOperationCenters={visibleOperationCenters}
        search={search}
        loading={loading}
        error={error}
        sort={sort}
        onSearch={setSearch}
        onSort={toggleSort}
        onEdit={startEditing}
        onDelete={handleDelete}
      />
    </>
  );
}

export default OperationCentersPage;
