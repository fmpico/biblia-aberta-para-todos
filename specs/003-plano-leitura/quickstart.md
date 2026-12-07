# Quickstart: validar o plano de leitura

Pré-requisitos: Node 18+, Python 3, um navegador. Na raiz do repositório.

## 1. Gerar e verificar

```bash
node scripts/gerar-paginas.js      # cabeçalho com "Planos" nas páginas /ler/
node scripts/verificar.js          # todas as regras ok, incluindo "planos"
python3 -m http.server 8000        # abrir http://localhost:8000
```

Esperado: `Tudo certo`. A regra `planos` falha se um plano pular, repetir ou desequilibrar capítulos.

## 2. Roteiro no navegador

Faça em 1280 px e em 360 px, temas claro e escuro. Comece com os dados do site apagados
(DevTools → Application → Local Storage → limpar).

1. **Capa sem plano**: aparece "Conheça os planos de leitura"; nada de números zerados.
2. **Cabeçalho**: "Livros · Planos · Mapas" cabe em 360 px; "Planos" fica marcado nas telas de plano.
3. **Lista**: `#planos` mostra os três planos com frase, dias e média por dia; título da aba correto.
4. **Começar**: "Começar este plano" em "A Bíblia em um ano" → página do plano com "Dia 1 de 365" e a
   leitura de hoje: Gênesis 1, 2 e 3 e Mateus 1.
5. **Ler pelo plano**: abrir o primeiro capítulo → "Li este capítulo" → aparece "Próximo do dia 1: …";
   no último capítulo do dia, depois de marcar, "Voltar ao plano". O plano mostra "Leitura do dia
   concluída!" e "Ler o dia 2".
6. **Capítulo já lido antes**: com Gênesis 1 marcado antes de começar o plano, o botão mostra "Li este
   capítulo" quando ele faz parte do plano; marcar registra no plano, e o sumário continua com ele lido.
7. **Desmarcar**: "✓ Lido" num capítulo do plano → volta a não lido no plano e no sumário; o dia atual
   recua.
8. **Capa com plano**: bloco "Leitura de hoje", "Dia N de T", botões "Ler a leitura de hoje" e
   "Continuar: …" com o mesmo peso; quando os dois apontam para o mesmo capítulo, só o primeiro.
9. **Calendário**: em DevTools, mudar `inicio` de `biblia-plano` para 40 dias atrás e recarregar →
   "Pelo calendário, você estaria no dia 41. Siga no seu ritmo."
10. **Dias**: "Ver todos os dias" lista os 365; abrir um dia futuro e ler; o dia atual não muda.
11. **Recomeçar**: confirmação → dia 1, marcas do plano zeradas, capítulos lidos do site intactos.
12. **Trocar**: começar outro plano com um em andamento → confirmação → novo plano na capa.
13. **Deixar**: confirmação → capa volta ao convite; capítulos lidos intactos.
14. **Dados inválidos**: `biblia-plano` = `{"v":1,"id":"xyz"}` ou texto qualquer → `#planos` abre sem
    erro, como para quem não tem plano.
15. **Endereços**: `#plano-evangelhos-dia-99` → página do plano; voltar e avançar do navegador
    funcionam; console sem erros.
16. **Acessibilidade**: tudo alcançável por Tab com foco visível; confirmação recebe o foco; estados
    "lido" anunciados como texto; contraste AA nos dois temas; alvos de 44 px.
17. **Sem plano**: navegar por capa, leitura, pesquisa e mapas sem nunca abrir um plano → nada muda em
    relação à versão anterior.

## 3. Prévia na Vercel

Abrir a prévia do PR com o console aberto: itens 3, 4, 5 e 8 sem bloqueios da CSP; uma página
`/ler/` mostra "Planos" no cabeçalho e o link leva a `/#planos`.
