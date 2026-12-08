# Implementation Plan: Acessibilidade com leitor de tela

**Branch**: `006-acessibilidade-leitor-tela` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/006-acessibilidade-leitor-tela/spec.md`

## Summary

O site ganha o que falta para ser usado com leitor de tela e só com teclado, sem mudar o que quem
enxerga vê:

- **Em todo o site:** "Pular para o conteúdo" no cabeçalho compartilhado, regiões com nome, um título
  principal por tela e foco levado ao título a cada troca de tela pelo `#hash`.
- **Anúncios:** uma região única de anúncios (`anunciar(texto)`) para o que muda sem trocar de tela.
- **Diálogos:** o painel de pesquisa prende o foco e o devolve a quem o abriu; as confirmações dos
  planos, dentro da página, recebem o foco, fecham com Esc e o devolvem.
- **Notas:** ida e volta entre o número e a nota, no leitor e nas páginas `/ler/`.
- **Mapas:** o desenho vira uma imagem com resumo curto (rótulos e marcadores escondidos do leitor de
  tela; a lista de passos é o equivalente pelo teclado). O passo é anunciado com número, lugar, título
  e narração. Cada rota ganha o bloco "Ver a rota em texto", com "Ver no mapa" em cada passo.
- **Atlas de Shepherd:** os 7 mapas ganham descrição em português, com a lista de reinos, povos e
  cidades.
- **Verificação:** a regra nova `acessibilidade` confere as páginas estáticas, os modelos de HTML no
  JavaScript e os dados do atlas. Um roteiro manual usa NVDA e o leitor do celular.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 em scripts clássicos; Node 18+ só para scripts
locais.

**Primary Dependencies**: nenhuma.

**Storage**: nada novo (`localStorage` intocado).

**Testing**: `node scripts/verificar.js` (regra nova `acessibilidade`; `paginas` cobre o cabeçalho
novo nas páginas geradas) + roteiro do [quickstart.md](quickstart.md): teclado e conferência
automatizada no navegador (títulos, regiões, nomes, foco) feitos por quem implementa; NVDA e leitor
do celular feitos pelo responsável.

**Target Platform**: o mesmo site estático na Vercel; NVDA + Chrome/Firefox no Windows, VoiceOver +
Safari no iPhone ou TalkBack + Chrome no Android.

**Project Type**: site estático (web), sem backend.

**Performance Goals**: nenhuma perda perceptível; a rota em texto é montada a partir dos dados já
carregados, e os versículos dela não são buscados (só a referência), para não baixar livros a mais.

**Constraints**:

- Sem build, sem dependências, CSP sem inline (nada de `style=`, `on*=` ou `<script>` no HTML).
- O texto de `data/` não muda.
- A aparência para quem enxerga só muda em três pontos: o "Pular" (visível com foco), o bloco da rota
  em texto e a descrição do atlas.
- O link "Pular" não pode trocar o `#hash`, porque o roteador abriria a capa.

**Scale/Scope**:

- **JavaScript:** ajustes em `iniciar.js`, `biblia.js`, `planos.js`, `mapas.js` e `busca.js`; dados
  novos em `mapas-dados.js` (descrições do atlas).
- **Página e estilo:** cabeçalho de `index.html` e uma seção nova no CSS.
- **Gerador:** a nota com volta nas páginas `/ler/`, nas 1.189 páginas regeneradas.
- **Verificação:** 1 regra nova.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Situação |
|---|---|---|
| I. Simplicidade sem build | Só HTML, CSS e JS clássicos; uma função `anunciar` e um observador de título, sem bibliotecas. | ✅ |
| II. Site estático | Navegação por `#hash` mantida; o "Pular" é tratado pelo JS no leitor para não mexer no endereço; nada de servidor. | ✅ |
| III. Fidelidade ao texto | `data/` intocado; versaletes já são a palavra "Senhor" com estilo (verificado). Créditos mantidos. | ✅ |
| IV. Voz | Nomes e anúncios curtos, com "você" e verbos ("Ver no mapa", "Voltar ao versículo 5"). | ✅ |
| V. Celular e acessibilidade | É o objetivo da feature: atende diretamente "texto alternativo ou descrição equivalente" e "conteúdo de cada passo disponível como texto". | ✅ |
| VI. Verificação no navegador | Quickstart com capa, leitura, pesquisa com erro, busca, planos e duas rotas, por teclado e leitor de tela, local e na prévia. | ✅ |

Nenhuma violação.

## Project Structure

### Documentation (this feature)

```text
specs/006-acessibilidade-leitor-tela/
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
index.html             # "Pular para o conteúdo" no bloco do cabeçalho; nav com nome; main id="conteudo";
                       # região de anúncios; painel de pesquisa com nome de diálogo
js/
├── biblia.js          # foco no título a cada troca de tela; anunciar(); "Li este capítulo" anunciado
├── iniciar.js         # "Pular" sem trocar o hash; painel como diálogo (inert + retorno do foco);
│                      # notas com ida e volta no leitor
├── planos.js          # anúncio do dia concluído; confirmações conferidas (foco, Esc e retorno)
├── busca.js           # status anunciado uma vez (conferir); nada mais além do que a 005 já fez
├── mapas.js           # resumo do desenho; desenho e rótulos escondidos do leitor de tela; anúncio do
│                      # passo; bloco "Ver a rota em texto" com "Ver no mapa"; descrição do atlas;
│                      # miniaturas decorativas
└── mapas-dados.js     # ATLAS: campos `desc` (frases) e `itens` (reinos, povos, cidades)
css/estilo.css         # seção "Acessibilidade (feature 006)": .pular, .oculto (já existe), rota em texto,
                       # descrição do atlas, foco visível nos itens novos
scripts/
├── gerar-paginas.js   # nota com "Voltar ao versículo" nas páginas /ler/; main id="conteudo"
└── verificar.js       # regra nova `acessibilidade`
ler/, 404.html         # regerados
CLAUDE.md              # seções 2, 3.5, 3.6, 6 e 7
```

**Structure Decision**: as mudanças ficam nos arquivos de cada tela. O que é comum, como o foco no
título, a região de anúncios e o "Pular", fica em `biblia.js` e `iniciar.js`. Nenhum script novo.

## Complexity Tracking

Nenhuma violação a justificar.

## Post-design Constitution Check

Refeita depois de research, data-model e contrato. Ficou decidido que os marcadores do desenho saem
do leitor de tela e a lista de passos é o equivalente pelo teclado. Isso atende ao princípio V melhor
que tornar dezenas de marcadores focáveis. Situação: ✅ em todos os princípios.
