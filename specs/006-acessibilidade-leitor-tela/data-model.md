# Data Model: Acessibilidade com leitor de tela

Nada é gravado no aparelho. Os únicos dados novos ficam em `js/mapas-dados.js`; o resto é derivado.

## Mapa do atlas (`ATLAS[id]`), campos novos

| Campo | Tipo | Regras |
|---|---|---|
| `desc` | texto | 1 ou 2 frases: época e região retratadas. Guia de voz 5.4; datas com "a.C."/"d.C." |
| `itens` | lista de textos | Pelo menos 5 nomes de reinos, povos e cidades visíveis no mapa, em português, na grafia da NBV quando o nome está na Bíblia; ordem: reinos e povos, depois cidades |

O campo `d` (frase da introdução) continua como está.

## Resumo do desenho (derivado de `ROUTES[id]`)

`Mapa da rota “<t>”, com <S.length> passos e <lugares com nome usados nos passos> lugares marcados`
+ ` e <número de áreas> áreas coloridas` quando há `AP`.

## Anúncio do passo (derivado)

`Passo <n> de <total>: <lugar>[, localização incerta]. <título>. <narração>`

## Versão em texto da rota (derivada)

| Parte | Origem |
|---|---|
| Legenda em palavras | Fixa (marcadores e linhas, só quando há `path`), mais `extra[].nome` e `legend` |
| Passo | `S[i]`: lugar `P[S[i][0]][0]`, certeza `P[S[i][0]][3]`, título `S[i][1]`, narração `S[i][2]`, referência `S[i][3]` |

## Estado de foco

`focoPendente`: sim/não, definido pelo roteador a cada troca de tela (não na primeira carga) e
desfeito quando o foco chega ao título. `origemDialogo`: o elemento que tinha o foco quando um
diálogo abriu.
