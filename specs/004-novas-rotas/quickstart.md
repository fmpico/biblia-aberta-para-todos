# Quickstart: conferir as novas rotas de mapa

## Pré-requisitos

- Node 18+ e Python 3 (só para o servidor local).
- Na raiz do repositório: `python3 -m http.server 8000` e abrir `http://localhost:8000`.

## 1. Verificação automática

```bash
node scripts/verificar.js
```

Esperado: "Tudo certo", com as regras novas `narracao`, `limites` e `percursos` (ver
[contracts/interface.md](contracts/interface.md)).

## 2. Página de mapas e capa

1. Abrir `#mapas`. Esperado: grupos na ordem Patriarcas, Êxodo e conquista, Reino (Davi, reinos,
   Elias), **Exílio e retorno**, Jesus, Igreja (… Roma, sete igrejas), e o atlas por último.
2. Abrir a capa como visitante novo (sem `localStorage`). Esperado: "15 mapas interativos".

## 3. Cada rota (repetir para as quatro)

Em 360 px e 1280 px, temas claro e escuro:

1. Abrir `#mapa-<id>`. Esperado: título da aba da rota; introdução que começa pela história; mapa
   sem rolagem lateral.
2. Avançar todos os passos com "Próximo →" e voltar com "← Anterior". Esperado: cada passo amplia o
   lugar, mostra título, narração e o versículo carregado; marcador vazado nos locais incertos.
3. Arrastar, usar a pinça (celular) e os botões de zoom. Esperado: como nas rotas atuais.
4. Console sem erros.

Pontos específicos:

- **Elias** (`#mapa-elias`): o passo da fuga fica em Berseba e a narração cita o Horebe.
- **Reinos** (`#mapa-reinos`): duas áreas com cores e rótulos escritos; o passo de cada reino
  destaca a área dele; a legenda fala das fronteiras aproximadas.
- **Exílio** (`#mapa-exilio`): duas linhas distintas por cor e traço, explicadas na legenda; nos
  passos de Israel, o percurso de Judá não aparece como feito; a ida e a volta de Judá aparecem como
  traços lado a lado, não sobrepostos.
- **Igrejas** (`#mapa-igrejas`): oito passos (Patmos e as sete cidades) na ordem de Apocalipse 2–3.

## 4. Livros relacionados

Abrir `#1-reis`, `#2-reis`, `#daniel`, `#esdras` e `#apocalipse`. Esperado: o cartão da rota em
"Mapas deste livro"; um toque abre a rota (SC-004).

## 5. Rotas atuais

Abrir `#mapa-davi`, `#mapa-tribos` e `#mapa-paulo`. Esperado: desenho, passos e legenda iguais aos de
antes; em "As 12 tribos", o passo de Siló com a narração encurtada.

## 6. Contraste

Com o `contraste.js` do roteiro anterior: rótulos e legenda das rotas novas em AA nos dois temas.

## 7. Prévia na Vercel

Repetir 2, 3 (uma rota em 360 px) e 5 na prévia do PR, com a CSP real; console sem erros.
