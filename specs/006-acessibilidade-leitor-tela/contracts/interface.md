# Contrato de interface: Acessibilidade com leitor de tela

## Em todas as páginas (leitor, `404.html`, `/ler/`)

| Item | Texto ou comportamento |
|---|---|
| Primeiro link | "Pular para o conteúdo" (visível com foco); leva o foco ao conteúdo principal sem mudar de tela |
| Navegação principal | Nome "Principal"; item da tela atual com `aria-current="page"` |
| Conteúdo principal | Um `main` com `id="conteudo"` |
| Título | Um só título de nível 1 por tela |

## Leitor (hash)

| Momento | O que o leitor de tela ouve |
|---|---|
| Troca de tela | O título novo (foco nele), depois de o conteúdo carregar |
| "Li este capítulo" | "Capítulo marcado como lido" / "Capítulo desmarcado" e o botão com estado |
| Dia do plano concluído | "Dia <n> concluído" (e o que o plano já anuncia na tela) |
| Falha ao carregar | A mensagem de erro, como alerta |
| Nota | Ativar "Nota 3" leva à nota; a nota termina com "Voltar ao versículo <n>" |
| Painel de pesquisa | Foco preso no painel; Esc ou "Fechar" devolve o foco a quem abriu |

## Mapas

| Item | Texto ou comportamento |
|---|---|
| Caixa do mapa | Nome: "Mapa: Mapa da rota “Viagem a Roma”, com 9 passos e 9 lugares marcados"; descrição: "Use as setas para mudar de passo, ou a rota em texto abaixo do mapa." |
| Desenho, marcadores, rótulos | Escondidos do leitor de tela |
| Mudar de passo | Anúncio: "Passo 3 de 9: Malta, localização incerta. Náufragos bem recebidos. <narração>" |
| Lista de passos | Botões "<n> <lugar>", o atual com `aria-current="step"` |
| Rota em texto | `details` "Ver a rota em texto": legenda em palavras + lista; cada passo com título "Passo <n>: <lugar>", título do passo, narração, "Versículo: <referência>" (link ao capítulo) e botão "Ver no mapa" |
| "Ver no mapa" | Leva o mapa ao passo, foco no cartão do passo, mesmo anúncio |
| Botões de zoom | "Ampliar", "Reduzir", "Mostrar o mapa inteiro" (já existem) |
| Cartões da página de mapas | Miniatura escondida; o nome do cartão é o título |
| Atlas | Caixa com nome "<título>: <desc>"; abaixo, "O que aparece neste mapa" com `desc` e a lista de `itens` |

## Verificação (`scripts/verificar.js`)

| Regra | Confere |
|---|---|
| `acessibilidade` (nova) | Itens de research.md R9 |
| `paginas` (existente) | Cabeçalho novo copiado para `ler/` e `404.html` |
