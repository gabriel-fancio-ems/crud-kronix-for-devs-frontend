# CRUD Kronix for Devs

Aplicação web para gerenciamento de medicamentos, centros de operação e
anexos. O frontend foi desenvolvido com React 19, Vite, React Router e
Tailwind CSS, e consome uma API HTTP para autenticação e operações de dados.

## Pré-requisitos

- **Node.js 20.19 ou superior**, ou **22.12 ou superior**.
- **npm**, instalado junto com o Node.js.
- A API do projeto em execução. Por padrão, o proxy do Vite a procura em
  `http://localhost:5203` (veja como alterar no passo 3).

Para conferir as versões instaladas:

```bash
node --version
npm --version
```

## Como executar em ambiente de desenvolvimento

### 1. Abra a pasta do projeto no terminal

Se ainda não tiver o código, clone o repositório usando o endereço fornecido
pelo responsável pelo projeto. Depois, entre na pasta clonada:

```bash
cd caminho/para/CrudKronixForDevsApp
```

### 2. Instale as dependências

Na pasta que contém o `package.json`, execute:

```bash
npm ci
```

Esse comando instala as versões registradas em `package-lock.json`.

### 3. Inicie a API

Inicie o backend separadamente e confirme que ele está acessível em
`http://localhost:5203`. O frontend envia as chamadas para `/api`, e o proxy do
Vite as encaminha para esse endereço.

Se a API estiver em outra origem, crie um arquivo `.env.local` na raiz do
projeto e informe a origem do backend **sem** acrescentar `/api`. Por exemplo:

```dotenv
VITE_API_PROXY_TARGET=http://localhost:5000
```

O arquivo `.env.local` é local da sua máquina. Reinicie o servidor do Vite
depois de alterar essa configuração.

Como alternativa, para apontar o Axios diretamente para a API (sem usar o
proxy do Vite), defina `VITE_API_BASE_URL` com a URL base completa, incluindo
`/api` se esse for o prefixo usado pelo backend:

```dotenv
VITE_API_BASE_URL=http://localhost:[SUA PORTA LOCAL]/api
```

Não coloque senhas, tokens ou outros segredos em variáveis `VITE_*`: esses
valores podem ser incluídos no código disponibilizado ao navegador.

### 4. Inicie o frontend

Em outro terminal, ainda na pasta do projeto, execute:

```bash
npm run dev
```

Abra no navegador o endereço mostrado no terminal (por padrão,
`http://localhost:5173`).

### 5. Entre na aplicação

Faça login com um email e uma senha aceitos pela API. O endpoint usado para
autenticação é `/api/auth/login`. A resposta atual inclui `accessToken`,
`tokenType`, `expiresAt`, `name` e `email` (em JSON, normalmente com nomes em
camelCase). O frontend também aceita a resposta dentro de `data` e formatos
legados de token. Sem uma API em execução e credenciais válidas, não será
possível acessar as telas protegidas.

A sessão (token, tipo do token, nome, email e data de expiração) é guardada no
`localStorage` e restaurada ao recarregar a página. Quando o token expira, ou
quando a data de expiração está ausente ou é inválida, o usuário é enviado de
volta para o login. Após o login, a tela inicial é a de Medicamentos.

## Rotas

| Caminho             | Tela                | Acesso      |
| ------------------- | ------------------- | ----------- |
| `/login`            | Login               | Público     |
| `/medicamentos`     | Medicamentos        | Autenticado |
| `/centros-operacao` | Centros de operação | Autenticado |
| `/operacoes`        | Operações           | Autenticado |
| `/anexos`           | Anexos              | Autenticado |
| `/arquivos`         | Geração de arquivos | Autenticado |

- Usuário sem sessão válida que acessa uma rota protegida é redirecionado para
  `/login`; usuário já autenticado que acessa `/login` é levado para
  `/medicamentos`.
- Qualquer caminho desconhecido dentro da área autenticada redireciona para
  `/medicamentos`.
- O menu lateral exibe, por enquanto, apenas Medicamentos e Centros de
  operação. As telas de Anexos e Geração de arquivos continuam acessíveis pela
  URL.
- Os caminhos ficam centralizados em `src/routes/paths.js`; use essas
  constantes em vez de strings soltas.

## Comandos disponíveis

```bash
npm run dev      # inicia o servidor local de desenvolvimento
npm run lint     # verifica problemas de lint no projeto
npm run build    # gera a versão de produção em dist/
npm run preview  # serve localmente a versão gerada pelo build
```

Para conferir a versão de produção localmente, gere primeiro o build e depois
inicie o preview:

```bash
npm run build
npm run preview
```

## Funcionalidades

- Login integrado à API, com sessão persistida e verificação de expiração do
  token.
- Navegação por rotas (React Router), com rotas públicas e protegidas.
- Consulta, cadastro, edição, exclusão, busca e ordenação de medicamentos,
  com vínculo a um centro de operação.
- Consulta, cadastro, edição, exclusão, busca e ordenação de centros de
  operação, com status Ativo/Inativo.
- Consulta, cadastro, edição, exclusão, busca e ordenação de operações pela
  API autenticada.
- Envio, consulta e exclusão de anexos.
- Tema claro (clean) e escuro (dark), alternado pelo botão no menu lateral. Na
  primeira visita, segue a preferência do sistema operacional; depois, a
  escolha fica salva no navegador.
- Layout responsivo: em telas pequenas, o menu lateral vira uma barra superior.
- Área de geração de arquivos reservada para uma implementação futura.

## Estrutura da aplicação

- `src/App.jsx`: componente raiz; obtém a sessão e renderiza as rotas.
- `src/routes/`: árvore de rotas (`AppRoutes.jsx`), guardas de acesso
  (`ProtectedRoute.jsx` e `PublicRoute.jsx`) e caminhos (`paths.js`).
- `src/layouts/`: estrutura das telas autenticadas (menu lateral + conteúdo).
- `src/hooks/`: `useAuthSession` (login, logout e sessão) e `useTheme` (tema
  clean/dark).
- `src/components/`: componentes reutilizáveis, como formulários, tabelas,
  menu lateral e botão de tema.
- `src/pages/`: telas de Medicamentos, Centros de operação, Anexos e Geração
  de arquivos.
- `src/services/api.js`: configuração do Axios e chamadas à API.
- `src/styles/ui.js`: combinações de classes Tailwind compartilhadas entre
  componentes.
- `src/utils/`: formatação de datas, validade do token, status dos centros de
  operação e tratamento de erros.

### API de operações

| Método | Endpoint          | Uso                 |
| ------ | ----------------- | ------------------- |
| `GET`  | `/api/operation`     | Listar operações; aceita filtro opcional `?operation=` |
| `GET`  | `/api/operation/{id}` | Consultar operação por GUID |
| `POST` | `/api/operation`     | Criar operação |
| `PUT`  | `/api/operation/{id}` | Atualizar operação |
| `DELETE` | `/api/operation/{id}` | Excluir operação |

As chamadas enviam o cabeçalho `Authorization` da sessão. Os corpos de criação
e atualização usam `productionOrderId` (GUID), `operation` (texto),
`workCenterId` (GUID) e `status` (enum numérico: `Pending = 1`,
`InProgress = 2`, `Completed = 3`). A API retorna esses campos junto de `id`
e `createdAt`; a tela permite informar os GUIDs diretamente porque este
contrato não inclui endpoints de consulta para ordens de produção ou centros
de trabalho.

## Estilização

A interface usa Tailwind CSS v4, integrado pelo plugin `@tailwindcss/vite`. As
cores da marca e a variante `dark:` são configuradas em `src/index.css`. O
modo escuro é ativado pela classe `dark` no elemento `<html>`.
