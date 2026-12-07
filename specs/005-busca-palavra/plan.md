# Implementation Plan: Busca por palavra

**Branch**: `005-busca-palavra` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/005-busca-palavra/spec.md`

## Summary

O campo de pesquisa passa a aceitar palavras e expressões. Uma entrada que não é referência vira
busca por palavra numa tela própria, `#busca-<termo>`, com o filtro Antigo/Novo Testamento, a
contagem por livro e a lista de versículos inteiros com o termo destacado, na ordem da Bíblia e
mostrada aos poucos. Na primeira busca, o site baixa os 66 livros de `data/` com a mesma função da
leitura (o que já estiver no cache é reaproveitado), mostra o progresso e prepara uma versão sem
acentos de cada versículo, só na memória. As buscas seguintes são instantâneas. Cada resultado leva
ao capítulo com o versículo em evidência por um endereço novo, `#<livro>-<cap>.<versículo>`. A
pesquisa por referência continua igual; um nome de livro sozinho ganha o botão "Buscar no texto".
A lógica da busca fica num script clássico novo (`js/busca.js`), sem dependências, e a verificação
ganha a regra `busca`, que confere o motor contra uma contagem feita direto no texto.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 em scripts clássicos; Node 18+ só para os
scripts locais.

**Primary Dependencies**: nenhuma.

**Storage**: nenhum armazenamento novo. O texto vem de `data/<livro>.json` (cache HTTP de 1 dia, com
revalidação, já configurado no `vercel.json`); a versão sem acentos fica só na memória da página.

**Testing**: `node scripts/verificar.js` (regra nova `busca`; `paginas` cobre o cabeçalho com o texto
novo do campo) + roteiro em [quickstart.md](quickstart.md) + prévia na Vercel.

**Target Platform**: site estático na Vercel; celular a partir de 360 px e computador; temas claro e
escuro.

**Project Type**: site estático (web), sem backend.

**Performance Goals**: primeira busca com resultados em até 6 s em 4G (cerca de 1,6 MB compactado em
66 pedidos paralelos); preparar o texto sem travar a tela (em blocos, com progresso); cada busca
seguinte em até 1 s (varredura de 31.105 versículos); primeira página de resultados com até 50
versículos.

**Constraints**: sem build, sem dependências, sem módulos, sem Web Worker (a varredura é rápida o
bastante na página); CSP sem `'unsafe-inline'`; texto da ONBV nunca alterado (o destaque só envolve
trechos com `<mark>`); quem não busca por palavra não baixa nada a mais.

**Scale/Scope**: 1 script novo (~200 linhas), ganchos pequenos em `biblia.js` e `iniciar.js`, uma
seção nova no CSS, o texto do campo de pesquisa (copiado para as 1.189 páginas `/ler/` pelo
gerador), 1 regra nova na verificação.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Situação |
|---|---|---|
| I. Simplicidade sem build | Um script clássico novo carregado em ordem; nada de índice gerado, worker, biblioteca ou build. A alternativa mais simples (varrer os JSON já existentes) é a escolhida. | ✅ |
| II. Site estático | Tela com endereço próprio `#busca-…` (filtro incluído); texto carregado sob demanda, um JSON por livro, pela função de leitura atual; nenhum serviço externo. | ✅ |
| III. Fidelidade ao texto (INEGOCIÁVEL) | Busca feita numa cópia sem acentos só na memória; o texto exibido é o de `data/`, com o destaque inserido sem trocar caracteres; `data/` intocado. | ✅ |
| IV. Voz | Mensagens de vazio, erro e dica seguem 5.4 ("você", ações claras, exemplos que funcionam). | ✅ |
| V. Celular e acessibilidade | Tela pensada para 360 px; filtros e "Mostrar mais" como botões com rótulo; total anunciado com `aria-live`; foco no título da tela; destaque com contraste AA nos dois temas. | ✅ |
| VI. Verificação no navegador | Quickstart com busca, filtros, endereço, referência e páginas `/ler/` em 360 e 1280 px, claro e escuro, local e na prévia. | ✅ |

Nenhuma violação; a tabela de complexidade fica vazia.

## Project Structure

### Documentation (this feature)

```text
specs/005-busca-palavra/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── interface.md
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
index.html             # <script src="js/busca.js"> depois de planos.js; texto novo do campo de pesquisa
js/
├── busca.js           # NOVO: normalizar, interpretar o termo, carregar e preparar o texto,
│                      # buscar, destacar, tela #busca-…, filtros, "Mostrar mais"
├── biblia.js          # route(): #busca-… e #<livro>-<cap>.<v>; search(): palavra quando não é
│                      # referência, botão "Buscar no texto" no livro; tituloTela
└── iniciar.js         # sem mudança de fluxo (?q= já chama search)
css/estilo.css         # seção "Busca por palavra (feature 005)" e o versículo em evidência
scripts/verificar.js   # regra nova `busca`
ler/, 404.html         # regerados pelo gerador (texto novo do campo no cabeçalho)
CLAUDE.md              # seções 2, 3.2, 3.3, 3.6, 6 e 7
```

**Structure Decision**: a busca é um módulo de tela como `planos.js`: um arquivo clássico com
funções puras (testáveis no Node pela verificação) e a tela. `biblia.js` só ganha os desvios de rota
e da pesquisa.

## Complexity Tracking

Nenhuma violação a justificar.

## Post-design Constitution Check

Refeita depois de research, data-model e contrato: nenhum arquivo de dados novo (o princípio II exige
um JSON por livro, e a busca usa exatamente esses arquivos); o endereço guarda termo e filtro; o
destaque não altera o texto. Situação: ✅ em todos os princípios.
