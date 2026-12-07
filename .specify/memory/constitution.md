# Bíblia Aberta para Todos — Constituição

## Core Principles

### I. Simplicidade sem build

- O site MUST ser feito só com HTML, CSS e JavaScript puros, servidos como arquivos estáticos.
- É proibido adicionar framework, empacotador, transpilador, `package.json`, `node_modules`
  ou etapa de build.
- Os arquivos JS MUST ser scripts clássicos (sem `type="module"`), carregados em ordem pelo
  `index.html` e compartilhando o escopo global, na ordem `biblia.js` → `mapas-dados.js` →
  `mapas.js` → `iniciar.js`.
- Scripts auxiliares de manutenção (por exemplo `scripts/usfm2json.py`) são permitidos, desde que
  não sejam necessários para servir o site e fiquem fora da publicação (`.vercelignore`).
- Toda nova complexidade MUST ser justificada no plano da feature, com a alternativa mais simples
  que foi descartada e o motivo.

**Motivo:** qualquer pessoa consegue manter e publicar o site sem ferramentas; o deploy é "subir os
arquivos".

### II. Site estático, serviços externos opcionais

- O site MUST ser hospedado como site estático na Vercel.
- A navegação do leitor MUST usar `location.hash` (`#joao-3`, `#mapa-exodo`), sem regras de
  reescrita no servidor; todo estado de tela relevante MUST ter um link compartilhável.
- Páginas estáticas para buscadores e compartilhamento (por exemplo `/ler/joao/3/`) MAY existir,
  desde que sejam geradas por script local sem dependências a partir de `data/`, commitadas e
  publicadas como arquivos, sem build na Vercel e sem `<script>`. Elas MUST levar ao leitor por
  hash e MUST NOT ser editadas à mão; a verificação automática MUST acusar quando estiverem
  desatualizadas.
- O texto bíblico MUST ser carregado sob demanda, um JSON por livro em `data/`.
- O progresso de leitura MUST funcionar só com `localStorage`, sem conta de usuário.
- Serviços externos (por exemplo Supabase, para sincronizar progresso ou busca por palavra) MAY ser
  usados apenas em funções opcionais. A leitura, o sumário, a pesquisa por referência e os mapas
  MUST continuar funcionando se o serviço estiver fora do ar, bloqueado ou não configurado.
- Chaves secretas MUST NOT aparecer no código do cliente.

**Motivo:** custo zero, alta disponibilidade e nenhuma dependência crítica de terceiros.

### III. Fidelidade ao texto e às licenças (INEGOCIÁVEL)

- O texto da Biblica® Open Nova Bíblia Viva (ONBV) em `data/` MUST NOT ser alterado em conteúdo,
  incluindo grafias incomuns (por exemplo "Galiléia"). Só é permitida a conversão de formato pelo
  `scripts/usfm2json.py`.
- Toda página de leitura MUST exibir o crédito exigido pela CC BY-SA 4.0 (ou um link visível para
  os créditos completos) e informar que o texto foi apenas convertido de formato.
- Os arquivos de `data/` MUST ser distribuídos sob a CC BY-SA 4.0; o código do site pode ter
  outra licença.
- Os mapas de William R. Shepherd (*Historical Atlas*, 1923, domínio público) MUST ter o crédito
  da obra e da digitalização da Perry-Castañeda Library (UT Austin).
- Textos do próprio site (introduções, passos de mapas, botões) são do projeto e podem ser
  reescritos livremente; citações bíblicas exibidas neles MUST vir de `data/`, não ser digitadas à mão.

**Motivo:** a licença do texto é a base legal do projeto, e o leitor confia que está lendo a
tradução sem alterações.

### IV. Voz clara e acolhedora

Todo texto de interface e de conteúdo próprio MUST seguir o guia de voz (CLAUDE.md, seção 5.4):

- Português do Brasil, tratando o leitor por "você", com tom acolhedor e sem jargão de igreja.
- Passos de mapas narrados no presente, com 1 a 2 frases e até 30 palavras.
- Títulos de passo contam o que aconteceu, não repetem o nome do lugar.
- Nomes próprios na grafia da NBV; a forma mais conhecida aparece uma vez entre parênteses.
- "Antigo Testamento" (nunca "Velho"); datas com "a.C." e "d.C."; "gentios" explicado na primeira
  vez em cada tela ("os não judeus").
- Incerteza dita com honestidade ("a tradição identifica…", "localização incerta").
- Botões começam com verbo, do ponto de vista do leitor; a mesma coisa tem sempre o mesmo nome em
  todo o site.
- Mensagens de erro dizem o que aconteceu e como resolver.

**Motivo:** o público é amplo e inclui quem nunca leu a Bíblia; clareza vem antes de criatividade.

### V. Celular e acessibilidade primeiro

- Toda tela MUST funcionar em celular (largura a partir de 360 px), com alvos de toque de pelo
  menos 44 × 44 px, e nos temas claro e escuro.
- Os mapas MUST aceitar arrastar e pinça no toque, e ter botões de zoom.
- Elementos interativos MUST ser alcançáveis pelo teclado, ter rótulo acessível e foco visível.
- Imagens e mapas MUST ter texto alternativo ou descrição equivalente; o conteúdo de cada passo de
  rota MUST estar disponível como texto, não só no desenho.
- Contraste de texto MUST atender WCAG 2.1 AA.

**Motivo:** a maioria dos leitores acessa pelo celular, e a Palavra deve estar ao alcance de todos.

### VI. Verificação no navegador antes de concluir

- Nenhuma mudança é dada como concluída sem rodar o site localmente
  (`python3 -m http.server 8000`) e conferir no navegador, no mínimo:
  a capa, a leitura de um capítulo, a pesquisa (incluindo um caso de erro) e pelo menos dois mapas.
- Mudanças em uma área específica MUST ser conferidas nessa área, em largura de celular e de
  computador.
- O console do navegador MUST ficar sem erros nas telas conferidas.
- O resultado da verificação (o que foi conferido e o que falhou) MUST ser relatado com honestidade.

**Motivo:** sem build nem testes automatizados, a conferência no navegador é a garantia de qualidade.

## Restrições técnicas e de publicação

- Estrutura de pastas e formatos seguem o CLAUDE.md (seções 3.2 a 3.5): `index.html`, `css/`,
  `js/`, `data/`, `mapas/`, `scripts/`, `vercel.json`, `.vercelignore`.
- Identificadores de livro: nome sem acentos, minúsculo, sem espaços; com hífen quando começa com
  número (`1-samuel`).
- Novas rotas de mapa MUST ser declaradas em `js/mapas-dados.js` e incluídas na conversão de
  longitude/latitude para pixels.
- Ao trocar uma imagem em `mapas/`, o nome do arquivo MUST mudar, por causa do cache longo.
- Fontes externas (Google Fonts) são permitidas; o site MUST continuar legível com fontes do sistema.
- Sem rastreamento de terceiros além do Vercel Web Analytics, se adotado.

## Fluxo de desenvolvimento

- Idioma do projeto: português do Brasil em especificações, planos, tarefas, textos do site e
  mensagens de commit.
- Features seguem o fluxo Spec Kit: `constitution` → `specify` → (`clarify`) → `plan` → `tasks`
  → `implement`, com `analyze` recomendado antes de implementar.
- Cada plano MUST conter uma checagem explícita contra os seis princípios desta constituição.
- Trabalho em branch própria por feature, com um commit ao fim de cada etapa do desenvolvimento
  (cada comando do Spec Kit concluído e cada grupo de tarefas implementado e verificado).
- Mudanças em litorais, fronteiras e localizações dos mapas SHOULD ser revisadas por alguém com
  formação em geografia bíblica antes de divulgação ampla.

## Governance

- Esta constituição prevalece sobre outras práticas do projeto. O CLAUDE.md é o guia de
  referência para detalhes de arquitetura e copy; em caso de conflito, vale esta constituição até
  que um dos dois seja corrigido.
- Emendas MUST ser feitas pelo comando `speckit-constitution`, com Sync Impact Report, e aprovadas
  pelo responsável do projeto.
- Versionamento semântico: MAJOR para remover ou redefinir princípios; MINOR para novo princípio ou
  seção, ou orientação ampliada; PATCH para ajustes de redação.
- Toda revisão de plano, tarefa ou mudança MUST verificar a conformidade com os princípios;
  violações só são aceitas com justificativa registrada no plano.

**Version**: 1.1.0 | **Ratified**: 2026-12-07 | **Last Amended**: 2026-12-07
