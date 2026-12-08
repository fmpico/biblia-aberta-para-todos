# Quickstart: conferir a acessibilidade com leitor de tela

## Pré-requisitos

- Node 18+ e Python 3. Na raiz: `python3 -m http.server 8000` e abrir `http://localhost:8000`.
- Para o responsável: NVDA (gratuito, nvaccess.org) no Windows com Chrome, e o leitor do celular
  (VoiceOver: Ajustes → Acessibilidade; TalkBack: Configurações → Acessibilidade).

## 1. Verificação automática

```bash
node scripts/gerar-paginas.js
node scripts/verificar.js
```

Esperado: "Tudo certo", com a regra nova `acessibilidade`.

## 2. Conferência automatizada no navegador (quem implementa)

Em cada tela (capa, livro, capítulo, busca, planos, plano, dia, mapas, uma rota com percurso, uma com
áreas, atlas, `/ler/joao/3/`, 404), conferir por script: um só `h1` visível, regiões presentes, nenhum
botão/link/imagem sem nome, foco no `h1` depois de navegar a partir de outra tela, contraste e foco
visível nos itens novos, nos temas claro e escuro.

## 3. Só com teclado (quem implementa)

1. Tab na capa: o primeiro item é "Pular para o conteúdo"; Enter leva ao conteúdo e o endereço não
   muda.
2. Abrir João 3 pelo sumário; Tab até uma nota; Enter; o foco vai à nota; "Voltar ao versículo"
   devolve.
3. "Li este capítulo" com Enter; o estado muda.
4. Pesquisar `Sl 23`: Tab fica dentro do painel; Esc fecha e o foco volta ao campo.
5. Buscar `misericórdia`; filtrar "Novo Testamento"; abrir um resultado.
6. Abrir "Viagem a Roma": setas no mapa mudam o passo; abrir "Ver a rota em texto"; "Ver no mapa" no
   passo 5 leva o mapa ao passo 5.
7. Abrir um atlas: a descrição e a lista aparecem abaixo do mapa.
8. Planos: começar e deixar um plano; a confirmação recebe o foco, Esc fecha e o foco volta ao botão.

## 4. Com leitor de tela (responsável: NVDA e celular)

Contar as ações da capa até ouvir João 3:16 (meta: até 6, usando a navegação por títulos e links).
Repetir 3.1 a 3.8 ouvindo:

- o título de cada tela nova, sem precisar voltar ao topo;
- "Senhor" pronunciado como palavra;
- o anúncio do capítulo marcado;
- o total da busca uma vez só;
- em cada passo da rota, "Passo n de N: lugar. título. narração", sem repetir o cartão inteiro;
- o desenho do mapa lido como um resumo, sem dezenas de nomes soltos;
- a lista de títulos (NVDA: tecla H / Insert+F7; VoiceOver: rotor "Cabeçalhos") com um só título
  principal por tela.

Anotar no PR o que funcionou e o que não funcionou.

## 5. Movimento reduzido e zoom

- Com "reduzir movimento" ligado: passos do mapa e notas sem animação.
- Zoom do navegador em 200% numa leitura: sem rolagem lateral.

## 6. Prévia na Vercel

Repetir 2, 3.1, 3.4 e 3.6 na prévia do PR (CSP real), com o console limpo.
