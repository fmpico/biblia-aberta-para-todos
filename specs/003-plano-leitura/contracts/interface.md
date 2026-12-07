# Contratos de interface: Plano de leitura

Feature: `003-plano-leitura`. O site não tem API; os contratos são os endereços, os textos
canônicos, o armazenamento no navegador e os comandos locais.

## C1. Endereços (hash)

| Hash | Tela | Título da aba |
|---|---|---|
| `#planos` | Lista de planos (e o plano em andamento no topo, se houver) | `Planos de leitura · Bíblia Aberta para Todos` |
| `#plano-<id>` | Página do plano | `<nome do plano> · Bíblia Aberta para Todos` |
| `#plano-<id>-dia-<n>` | Um dia do plano | `<nome do plano>, dia <n> · Bíblia Aberta para Todos` |
| `#plano-<id>-dia-<fora do intervalo>` | Página do plano | Como `#plano-<id>` |
| `#plano-<inexistente>` | Lista de planos | Como `#planos` |

"Planos" no cabeçalho fica marcado (`aria-current`) em todas essas telas. Os hashes existentes não
mudam.

## C2. Textos canônicos

| Onde | Texto |
|---|---|
| Item do cabeçalho | `Planos` (entre `Livros` e `Mapas`) |
| Título da lista | `Planos de leitura` |
| Subtítulo da lista | `Escolha um plano e leia um pouco por dia. O site mostra a leitura de cada dia e guarda o que você já leu.` |
| Cartão do plano | `<nome>` · `<frase>` · `<dias> dias · cerca de <média> capítulos por dia` · botão `Começar este plano` |
| Frases | Bíblia em um ano: `Antigo e Novo Testamento lado a lado, terminando juntos no fim do ano.` · NT em 90 dias: `Do nascimento de Jesus ao Apocalipse, em três meses.` · Evangelhos em 30 dias: `A vida de Jesus contada por Mateus, Marcos, Lucas e João.` |
| Cabeçalho do plano | `Dia <n> de <T>` · `<p>% concluído` · `Faltam <k> dias` |
| Linha do calendário | `Pelo calendário, você estaria no dia <c>. Siga no seu ritmo.` |
| Dia concluído | `Leitura do dia concluída!` + link `Ler o dia <n+1>` (se o próximo dia existir), na tela do dia concluído e na página do plano logo depois de concluir o dia |
| Plano concluído | `Você concluiu <nome do plano>! Que tal escolher outro plano?` |
| Botões do plano | `Ler a leitura de hoje` · `Ver todos os dias` · `Recomeçar` · `Deixar este plano` |
| Confirmações | `Deixar este plano? Os capítulos que você já leu continuam marcados no site.` → `Sim, deixar` / `Cancelar` · `Recomeçar do dia 1? Os capítulos que você já leu continuam marcados no site.` → `Sim, recomeçar` / `Cancelar` · `Começar <novo>? Você vai deixar <atual>.` → `Sim, começar` / `Cancelar` |
| Capa, com plano | Bloco `Leitura de hoje · <nome>` · `Dia <n> de <T>` · lista de capítulos; botões `Ler a leitura de hoje` e `Continuar: <livro cap>` (mesmo peso) |
| Capa, sem plano | Link `Conheça os planos de leitura` |
| Leitor, capítulo do plano | `Próximo do dia <n>: <livro cap>` ou, sem capítulo pendente no dia, `Voltar ao plano` |
| Estado do capítulo na lista | `✓` + texto oculto `lido` para leitor de tela; não lido sem marca |

## C3. Armazenamento

`localStorage['biblia-plano']`, formato e validação no [modelo de dados](../data-model.md).
`localStorage['biblia-lidos']` e `biblia-ultimo` sem mudança de formato.

## C4. Cabeçalho

`<nav>` de `index.html`, entre os marcadores `cabecalho:inicio/fim`:
`<a href="/#sumario" data-n="sumario">Livros</a><a href="/#planos" data-n="planos">Planos</a><a href="/#mapas" data-n="mapas">Mapas</a>`.
Copiado para `ler/**` e `404.html` pelo gerador.

## C5. Comandos locais

| Comando | Faz |
|---|---|
| `node scripts/gerar-paginas.js` | Recria as páginas geradas com o cabeçalho novo. |
| `node scripts/verificar.js` | Regras antigas + `planos` (D9). Código 0 ou 1; < 10 s. |
