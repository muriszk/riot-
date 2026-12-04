# NEO/NOIR — Cyberpunk Review Archive

Aplicação web de reviews cyberpunk de animes, filmes e jogos. Interface HUD em roxo neon, dados persistidos no `localStorage` e sincronização imediata entre Home, Dashboard, Reviews e Feed.

## Paleta

- Fundo base: `#130f40`
- Painéis e bordas: `#582a86`
- Acento médio: `#c724b1`
- Acento claro: `#ff7ee3`

Sem preto chapado: fundos e painéis usam tons da paleta roxa.

## Stack

- React 19 + Vite 7
- React Router 7
- CSS puro (sem biblioteca de UI ou gráficos)
- Fontes Google: Space Grotesk e JetBrains Mono

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Build de produção:

```bash
npm run build
npm run preview
```

## Primeiro acesso

O app inicia **sem usuários e sem obras** — nenhum dado mockado é carregado. Crie sua conta em `/cadastro` e depois registre as obras em `/registrar`. Os dados ficam persistidos no `localStorage` do navegador.

> A versão anterior com dados de demonstração é limpa automaticamente no primeiro carregamento desta versão.

## Rotas

| Rota | Descrição |
| --- | --- |
| `/login` | Autenticação com codinome ou e-mail |
| `/cadastro` | Criação de nova identidade |
| `/home` | Carrossel de destaques, nota média e últimos registros |
| `/dashboard` | KPIs, gráficos de categoria/faixa de nota e tabela do usuário |
| `/registrar` | Formulário completo com preview ao vivo |
| `/reviews` | Catálogo com abas, busca, ordenação e modal de review |
| `/feed` | Timeline cronológica com upvote e comentários |
| `/reviews?open=<id>` | Abre diretamente o modal de uma review |

Rotas internas são protegidas: sem sessão ativa, o usuário é redirecionado para `/login`.

## Protótipo

O arquivo `prototipação.pen` contém as telas de Login/Cadastro, Home, Dashboard, Registrar, Reviews e Feed. As telas usam a paleta roxa e exibem a indicação de que os dados de filmes, animes e jogos serão carregados do banco de dados.

## Arquitetura (MVVM)

O código é organizado em camadas com dependências em uma única direção: **View → ViewModel → Model**.

- `src/models/`: regras e constantes de domínio (`domain.js`) e cálculos da entidade review (`reviewModel.js`). Não conhece React nem persistência.
- `src/services/`: `storageService.js` concentra localStorage, autenticação, CRUD, upvote, comentários e eventos de sincronização. Inicializa o arquivo vazio.
- `src/viewmodels/`: hooks com estado, dados derivados e ações de cada tela (`useHomeViewModel`, `useDashboardViewModel`, etc.), além do `AuthViewModel.jsx` para a sessão reativa, do `useReviews.js` (assinatura via `useSyncExternalStore`) e dos mappers de apresentação.
- `src/views/pages/`: páginas que apenas renderizam o estado e disparam as ações dos ViewModels.
- `src/views/components/`: componentes reutilizáveis de interface.
- `src/utils/`: formatação de datas/textos e geração de IDs.

As Views não acessam o `storageService` diretamente. Toda avaliação criada ou excluída atualiza os indicadores e as listas em tempo real, inclusive entre abas abertas.
