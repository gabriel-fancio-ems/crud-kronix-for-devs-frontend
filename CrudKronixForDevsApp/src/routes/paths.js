// Caminhos centralizados da aplicação. Qualquer navegação (rotas, menus,
// redirecionamentos) deve referenciar estas constantes em vez de strings soltas.
export const ROUTES = {
  LOGIN: '/login',
  MEDICINES: '/medicamentos',
  OPERATION_CENTERS: '/centros-operacao',
  ATTACHMENTS: '/anexos',
  FILE_GENERATION: '/arquivos',
  OPERATIONS: '/operacoes',
  EQUIPMENTS: '/equipamentos',
};

// Tela exibida logo após o login e usada como destino padrão dos redirecionamentos.
export const DEFAULT_PRIVATE_ROUTE = ROUTES.MEDICINES;
