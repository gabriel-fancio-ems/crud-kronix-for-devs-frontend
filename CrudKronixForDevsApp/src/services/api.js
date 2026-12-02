import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

function withAuthorization(token) {
  const accessToken = typeof token === 'string' ? token : token.accessToken;
  const tokenType = typeof token === 'string' ? 'Bearer' : token.tokenType;
  return {
    headers: {
      Authorization: `${tokenType} ${accessToken}`,
    },
  };
}

export async function login(email, password) {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
}

function mapMedicationResponse(medication) {
  return {
    id: medication.id ?? medication.Id,
    nome: medication.name ?? medication.Name ?? '',
    principioAtivo: medication.activeIngredient ?? medication.ActiveIngredient ?? '',
    preco: medication.price ?? medication.Price ?? 0,
    quantidadeEstoque: medication.stockQuantity ?? medication.StockQuantity ?? 0,
    dataValidade: medication.expirationDate ?? medication.ExpirationDate ?? '',
    centroOperacaoId: medication.operationCenterId ?? medication.OperationCenterId ?? '',
    createdAt: medication.createdAt ?? medication.CreatedAt,
  };
}

function mapMedicationRequest(medicamento) {
  return {
    name: medicamento.nome,
    activeIngredient: medicamento.principioAtivo,
    price: medicamento.preco,
    stockQuantity: medicamento.quantidadeEstoque,
    expirationDate: medicamento.dataValidade,
    operationCenterId: medicamento.centroOperacaoId,
  };
}

export async function getMedicamentos(token) {
  const { data } = await api.get('/medication', withAuthorization(token));
  return Array.isArray(data) ? data.map(mapMedicationResponse) : data;
}

export async function createMedicamento(medicamento, token) {
  const { data } = await api.post(
    '/medication',
    mapMedicationRequest(medicamento),
    withAuthorization(token)
  );
  return data;
}

export async function getMedicamentoById(id, token) {
  const { data } = await api.get(`/medication/${id}`, withAuthorization(token));
  return mapMedicationResponse(data);
}

export async function updateMedicamento(id, medicamento, token) {
  const { data } = await api.put(
    `/medication/${id}`,
    mapMedicationRequest(medicamento),
    withAuthorization(token)
  );
  return data;
}

export async function deleteMedicamento(id, token) {
  const { data } = await api.delete(`/medication/${id}`, withAuthorization(token));
  return data;
}

// O status trafega como texto ("Active" ou "Inactive"), conforme o enum da API.
function mapOperationCenterResponse(operationCenter) {
  return {
    id: operationCenter.id ?? operationCenter.Id,
    descricao: operationCenter.description ?? operationCenter.Description ?? '',
    status: operationCenter.status ?? operationCenter.Status ?? '',
    createdAt: operationCenter.createdAt ?? operationCenter.CreatedAt,
  };
}

function mapOperationCenterRequest(centroOperacao) {
  return {
    description: centroOperacao.descricao,
    status: centroOperacao.status,
  };
}

export async function getCentrosOperacao(token) {
  const { data } = await api.get('/operation-center', withAuthorization(token));
  return Array.isArray(data) ? data.map(mapOperationCenterResponse) : data;
}

export async function createCentroOperacao(centroOperacao, token) {
  const { data } = await api.post(
    '/operation-center',
    mapOperationCenterRequest(centroOperacao),
    withAuthorization(token)
  );
  return data;
}

export async function getCentroOperacaoById(id, token) {
  const { data } = await api.get(`/operation-center/${id}`, withAuthorization(token));
  return mapOperationCenterResponse(data);
}

export async function updateCentroOperacao(id, centroOperacao, token) {
  const { data } = await api.put(
    `/operation-center/${id}`,
    mapOperationCenterRequest(centroOperacao),
    withAuthorization(token)
  );
  return data;
}

export async function deleteCentroOperacao(id, token) {
  const { data } = await api.delete(`/operation-center/${id}`, withAuthorization(token));
  return data;
}


// O status trafega como texto ("Active" ou "Inactive"), conforme o enum da API.
function mapEquipmentResponse(equipments) {
  return {
    id: equipments.id ?? equipments.Id,
    codigo: equipments.code ?? equipments.Code ?? '',
    descricao: equipments.description ?? equipments.Description ?? '',
    status: equipments.status ?? equipments.Status ?? '',
    createdAt: equipments.createdAt ?? equipments.CreatedAt,
  };
}

// O status trafega como texto ("Active" ou "Inactive"), conforme o enum da API.
function mapEquipmentRequest(equipamento) {
  return {
    code: equipamento.codigo,
    description: equipamento.descricao,
    status: equipamento.status,
  };
}

export async function createEquipamento(equipamento, token) {
  const { data } = await api.post(
    '/equipment',
    mapEquipmentRequest(equipamento),
    withAuthorization(token)
  );
  return data;
}

export async function getEquipamentos(token) {
  const { data } = await api.get('/equipment',withAuthorization(token));
  return Array.isArray(data) ? data.map(mapEquipmentResponse) : data;
}

export async function updateEquipamento(id, equipamento, token) {
  const { data } = await api.put(
    `/equipment/${id}`,
    mapEquipmentRequest(equipamento),
    withAuthorization(token)
  );
  return data;
}

export async function deleteEquipamento(id, token) {
  const { data } = await api.delete(`/equipment/${id}`, withAuthorization(token));
  return data;
}

function mapOperationResponse(operation) {
  return {
    id: operation.id ?? operation.Id,
    productionOrderId: operation.productionOrderId ?? operation.ProductionOrderId ?? '',
    operation: operation.operation ?? operation.Operation ?? '',
    workCenterId: operation.workCenterId ?? operation.WorkCenterId ?? '',
    status: operation.status ?? operation.Status ?? null,
    createdAt: operation.createdAt ?? operation.CreatedAt ?? '',
  };
}

function mapOperationRequest(operation) {
  return {
    productionOrderId: operation.productionOrderId,
    operation: operation.operation,
    workCenterId: operation.workCenterId,
    status: operation.status,
  };
}

// O status é enviado como número, conforme a serialização padrão do enum no backend.
export async function getOperacoes(token, operation = '') {
  const { data } = await api.get('/operation', {
    ...withAuthorization(token),
    params: operation ? { operation } : undefined,
  });
  return Array.isArray(data) ? data.map(mapOperationResponse) : data;
}

export async function getOperacaoById(id, token) {
  const { data } = await api.get(`/operation/${id}`, withAuthorization(token));
  return mapOperationResponse(data);
}

export async function createOperacao(operation, token) {
  const { data } = await api.post(
    '/operation',
    mapOperationRequest(operation),
    withAuthorization(token)
  );
  return data;
}

export async function updateOperacao(id, operation, token) {
  const { data } = await api.put(
    `/operation/${id}`,
    mapOperationRequest(operation),
    withAuthorization(token)
  );
  return data;
}

export async function deleteOperacao(id, token) {
  const { data } = await api.delete(`/operation/${id}`, withAuthorization(token));
  return data;
}

// Envia o arquivo binário no formato multipart/form-data. O navegador e Axios
// adicionam o boundary do multipart automaticamente. O campo "arquivo" deve
// corresponder ao parâmetro IFormFile recebido pelo endpoint do backend.
export async function createAnexo(file, token) {
  const formData = new FormData();
  formData.append('arquivo', file);
  const { data } = await api.post('/anexos', formData, withAuthorization(token));
  return data;
}

// Recupera todos os anexos visíveis ao usuário autenticado.
export async function getAnexos(token) {
  const { data } = await api.get('/anexos', withAuthorization(token));
  return data;
}

// Busca os metadados ou conteúdo de um anexo individual pelo identificador.
export async function getAnexoById(id, token) {
  const { data } = await api.get(`/anexos/${id}`, withAuthorization(token));
  return data;
}

// Remove permanentemente o anexo correspondente ao identificador informado.
export async function deleteAnexo(id, token) {
  const { data } = await api.delete(`/anexos/${id}`, withAuthorization(token));
  return data;
}
