# Data Model: Plano de leitura

## Plano (fixo, em `js/planos.js`)

| Campo | Tipo | Regra |
|---|---|---|
| `id` | texto | Minúsculo, com hífens, **sem dígito no fim** (D5). Únicos: `biblia-em-um-ano`, `novo-testamento`, `evangelhos`. |
| `t` | texto | Nome exibido: "A Bíblia em um ano", "O Novo Testamento em 90 dias", "Os Evangelhos em 30 dias". |
| `frase` | texto | Uma frase de apresentação (guia de voz 5.4, até 20 palavras). |
| `dias` | inteiro | 365, 90 e 30. |
| `trilhas` | lista de `[livroInicial, livroFinal]` | Faixas de `BOOKS`, na ordem da Bíblia; repartidas pelos dias (D2). |

Derivados: `diasDoPlano(plano)` → lista de `dias` itens, cada um a lista ordenada de capítulos
(`"<livro>-<cap>"`, o mesmo formato de `ORDEM`); média de capítulos por dia = total ÷ `dias`, com uma
casa decimal.

## Dia do plano (derivado)

| Campo | Regra |
|---|---|
| `n` | 1 a `dias`. |
| `caps` | Capítulos do dia, na ordem do plano. Nunca vazio. |
| concluído | Todos os `caps` estão em `PlanoEmAndamento.lidos`. |

## PlanoEmAndamento (`localStorage['biblia-plano']`)

```json
{"v":1,"id":"biblia-em-um-ano","inicio":"2026-12-07","lidos":["genesis-1","mateus-1"]}
```

| Campo | Regra de validação (inválido → descartar tudo, FR-016) |
|---|---|
| `v` | Igual a 1. |
| `id` | Existe em `PLANOS`. |
| `inicio` | `AAAA-MM-DD` válido. Data futura (relógio mudado) é tratada como hoje. |
| `lidos` | Lista; itens que não pertencem ao plano são ignorados (não invalidam o resto). |

Estados e transições:

```text
sem plano ──começar──▶ em andamento ──último dia concluído──▶ concluído
    ▲                     │  ▲   │                               │
    │                     │  └───┘ recomeçar (lidos=[], inicio=hoje)
    └──── deixar ─────────┴───────────── deixar / começar outro ─┘
```

- **Começar** com outro em andamento ou concluído: pede confirmação (D10), depois substitui.
- **Desmarcar** um capítulo num plano concluído volta ao estado "em andamento".
- Nenhuma transição altera `biblia-lidos` além de marcar e desmarcar capítulos pelo leitor (FR-006).

## Derivados exibidos

| Nome | Cálculo |
|---|---|
| Dia atual | Primeiro dia não concluído (D4). |
| Dia do calendário | Dias entre `inicio` e hoje (datas locais) + 1. |
| Porcentagem | Capítulos do plano em `lidos` ÷ total do plano, arredondada para baixo; "menos de 1%" quando > 0 e < 1. |
| Leitura de hoje | Os `caps` do dia atual. |
| Dia do capítulo | Dia do plano que contém o capítulo (cada capítulo está em um só dia). |
| Próximo do dia | Primeiro capítulo do dia do capítulo aberto que está fora de `lidos`, depois dele; se não houver, o primeiro fora de `lidos` antes dele; se nenhum, "Voltar ao plano". |
| Dia recém-concluído | Dia anterior ao dia atual, se todos os seus capítulos estiverem em `lidos` e o leitor acabou de marcá-lo nesta visita (mensagem na página do plano). |

## Capítulo lido (existente)

`localStorage['biblia-lidos']`: lista de `"<livro>-<cap>"`. Sem mudança de formato.
