import { useCallback, useEffect, useMemo, useState } from 'react';
import OperationForm from '../components/OperationForm';
import OperationScreen from '../components/OperationScreen';
import PageHeader from '../components/PageHeader';
import { createOperacao, deleteOperacao, getOperacoes, updateOperacao } from '../services/api';
import * as ui from '../styles/ui';
import { getErrorMessage } from '../utils/errors';
import { getOperationStatusLabel, operationStatusOptions } from '../utils/operationStatus';

const emptyOperation = {
  productionOrderId: '',
  operation: '',
  workCenterId: '',
  status: '',
};

const guidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function requestOperations(token) {
  const result = await getOperacoes(token);
  if (!Array.isArray(result)) {
    throw new Error('A API retornou uma lista de operações inválida.');
  }
  return result;
}

function OperationPage({ token }) {
  const [operations, setOperations] = useState([]);
  const [form, setForm] = useState(emptyOperation);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ key: 'operation', direction: 'asc' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');

  const loadOperations = useCallback(
    async (showLoading = false) => {
      if (showLoading) setLoading(true);
      try {
        setOperations(await requestOperations(token));
        setError('');
      } catch (loadError) {
        setError(getErrorMessage(loadError));
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  useEffect(() => {
    let active = true;
    requestOperations(token)
      .then((result) => {
        if (!active) return;
        setOperations(result);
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

  const visibleOperations = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('pt-BR');
    return [...operations]
      .filter((operation) =>
        [
          operation.productionOrderId,
          operation.operation,
          operation.workCenterId,
          getOperationStatusLabel(operation.status),
        ].some((value) => String(value ?? '').toLocaleLowerCase('pt-BR').includes(term))
      )
      .sort((first, second) => {
        const firstValue =
          sort.key === 'status'
            ? getOperationStatusLabel(first.status)
            : String(first[sort.key] ?? '');
        const secondValue =
          sort.key === 'status'
            ? getOperationStatusLabel(second.status)
            : String(second[sort.key] ?? '');
        const comparison = firstValue.localeCompare(secondValue, 'pt-BR', {
          numeric: true,
          sensitivity: 'base',
        });
        return sort.direction === 'asc' ? comparison : -comparison;
      });
  }, [operations, search, sort]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function resetForm() {
    setForm(emptyOperation);
    setEditingId(null);
    setFormError('');
  }

  function toggleSort(key) {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');
    setNotice('');

    const productionOrderId = form.productionOrderId.trim();
    const operation = form.operation.trim();
    const workCenterId = form.workCenterId.trim();
    const status = Number(form.status);

    if (!guidPattern.test(productionOrderId) || !guidPattern.test(workCenterId)) {
      setFormError('Informe GUIDs válidos para a ordem de produção e o centro de trabalho.');
      return;
    }
    if (!operation || !operationStatusOptions.some((option) => option.value === status)) {
      setFormError('Informe a operação e selecione um status válido.');
      return;
    }

    const payload = { productionOrderId, operation, workCenterId, status };
    setSaving(true);
    try {
      if (editingId) {
        await updateOperacao(editingId, payload, token);
        setNotice('Operação atualizada com sucesso.');
      } else {
        await createOperacao(payload, token);
        setNotice('Operação cadastrada com sucesso.');
      }
      resetForm();
      await loadOperations(true);
    } catch (saveError) {
      setFormError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  }

  function startEditing(operation) {
    setForm({
      productionOrderId: operation.productionOrderId ?? '',
      operation: operation.operation ?? '',
      workCenterId: operation.workCenterId ?? '',
      status: operation.status == null ? '' : String(operation.status),
    });
    setEditingId(operation.id);
    setFormError('');
    setNotice('');
    document.querySelector('.operation-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  async function handleDelete(operation) {
    if (!window.confirm(`Excluir a operação "${operation.operation}"?`)) return;
    setError('');
    setNotice('');
    try {
      await deleteOperacao(operation.id, token);
      setNotice('Operação excluída com sucesso.');
      if (editingId === operation.id) resetForm();
      await loadOperations(true);
    } catch (deleteError) {
      setError(getErrorMessage(deleteError));
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="PRODUÇÃO"
        title="Operações"
        description="Gerencie operações vinculadas a ordens de produção e centros de trabalho."
        trailing={<span className={ui.countBadge}>{operations.length} itens</span>}
      />
      <OperationForm
        form={form}
        editing={Boolean(editingId)}
        saving={saving}
        error={formError}
        notice={notice}
        onFieldChange={updateField}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />
      <OperationScreen
        operations={operations}
        visibleOperations={visibleOperations}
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

export default OperationPage;
