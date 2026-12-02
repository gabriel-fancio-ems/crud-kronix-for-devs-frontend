// Valores aceitos pelo enum EquipmentStatus da API e seus rótulos na UI.
export const equipmentStatusOptions = [
  { value: 'Active', label: 'Ativo' },
  { value: 'Inactive', label: 'Inativo' },
];

// Traduz o status recebido da API; valores desconhecidos são exibidos como vieram.
export function getEquipmentStatusLabel(status) {
  return equipmentStatusOptions.find((option) => option.value === status)?.label ?? status;
}
