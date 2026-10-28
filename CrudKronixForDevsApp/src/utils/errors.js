// Escolhe a mensagem mais útil disponível em erros HTTP ou JavaScript comuns.
// Mantém uma mensagem genérica como último recurso, evitando texto vazio na UI.
export function getErrorMessage(error) {
  const validationErrors = error.response?.data?.errors;
  if (validationErrors && typeof validationErrors === 'object') {
    const messages = Object.values(validationErrors)
      .flat()
      .filter((message) => typeof message === 'string' && message.length > 0);
    if (messages.length > 0) return messages.join(' ');
  }

  return (
    error.response?.data?.message ||
    error.response?.data?.detail ||
    error.response?.data?.title ||
    error.message ||
    'Ocorreu um erro inesperado.'
  );
}
