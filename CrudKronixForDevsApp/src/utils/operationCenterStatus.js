// Valores aceitos pelo enum OperationCenterStatus da API e seus rótulos na UI.
export const operationCenterStatusOptions = [
  { value: 'Active', label: 'Ativo' },
  { value: 'Inactive', label: 'Inativo' },
];

// Traduz o status recebido da API; valores desconhecidos são exibidos como vieram.
export function getOperationCenterStatusLabel(status) {
  return operationCenterStatusOptions.find((option) => option.value === status)?.label ?? status;
}
