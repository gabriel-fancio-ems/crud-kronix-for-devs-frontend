export const operationStatusOptions = [
  { value: 1, label: 'Pendente' },
  { value: 2, label: 'Em andamento' },
  { value: 3, label: 'Concluída' },
];

export function getOperationStatusLabel(status) {
  return operationStatusOptions.find((option) => option.value === Number(status))?.label ?? status;
}
