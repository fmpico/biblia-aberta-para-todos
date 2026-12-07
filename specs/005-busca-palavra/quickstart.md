# Quickstart: conferir a busca por palavra

## Pré-requisitos

- Node 18+ e Python 3. Na raiz: `python3 -m http.server 8000` e abrir `http://localhost:8000`.

## 1. Verificação automática

```bash
node scripts/gerar-paginas.js   # cabeçalho novo nas páginas /ler/
node scripts/verificar.js
```

Esperado: "Tudo certo", com a regra nova `busca`.

## 2. Busca por palavra (US1)

Em 360 px e 1280 px, claro e escuro, com o cache do navegador limpo:

1. Pesquisar `misericórdia`. Esperado: tela `#busca-misericórdia` com progresso, depois o total,
   versículos inteiros com a palavra destacada, na ordem da Bíblia; console sem erros.
2. Pesquisar `misericordia` e `MISERICÓRDIA`. Esperado: o mesmo total.
3. Pesquisar `“o Senhor é o meu pastor”`. Esperado: Salmos 23.1 entre os resultados; só versículos
   com a expressão.
4. Pesquisar `pão vida` e `pão da vida`. Esperado: o mesmo resultado (com "pão" e "vida"), João 6.35
   incluído.
5. Pesquisar `amor` e `amor*`. Esperado: o segundo traz mais versículos (amoroso, amores…).
6. Tocar numa referência. Esperado: o capítulo abre com o versículo em evidência.
7. Medir o tempo da primeira busca (rede limitada a "4G rápido" nas ferramentas do navegador) e de
   uma segunda busca. Esperado: até 6 s e até 1 s.

## 3. Referências (US2)

1. Pesquisar `João 3:16`, `Jo 3.16`, `Sl 23`, `1 Coríntios 13:4-7`, `Gn 1`. Esperado: o painel de
   sempre.
2. Pesquisar `Atos`. Esperado: o livro e o botão "Buscar “Atos” no texto".
3. Pesquisar `Gênisis 1`. Esperado: tela de busca sem resultado, com "Você quis dizer Gênesis?", que abre Gênesis 1 no painel.
4. Abrir uma página `/ler/joao/3/`, pesquisar `luz`. Esperado: leitor com `#busca-luz`.

## 4. Filtro e endereço (US3)

1. Pesquisar `amor`; escolher "Novo Testamento"; tocar em "1 João". Esperado: totais coerentes,
   endereço `#busca-amor~1-joao`.
2. Copiar o endereço e abrir numa aba nova. Esperado: a mesma tela, o mesmo filtro.
3. "Mostrar mais" até o fim. Esperado: sem travar; o total continua visível.

## 5. Casos de borda

- `de`, `o que`: mensagem pedindo termo mais específico.
- `xyzw`: mensagem de nenhum resultado.
- Desligar a rede antes da primeira busca: mensagem de falha e "Tentar de novo"; religar e tentar.
- Pesquisar `senhor`: versículos com "Senhor" em versaletes destacados sem quebrar a formatação.

## 6. Acessibilidade e contraste

- Teclado: Tab pelos filtros, "Mostrar mais" e resultados, com foco visível.
- O total é anunciado (região `aria-live`).
- Contraste AA do destaque e dos botões do filtro nos dois temas.

## 7. Prévia na Vercel

Repetir 2.1, 3.1, 4.2 e 5 (rede) na prévia do PR, com a CSP real; console sem erros.
