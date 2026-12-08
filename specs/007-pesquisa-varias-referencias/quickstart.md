# Quickstart: conferir a pesquisa por várias referências

## 1. Preparar

```bash
python -m http.server 8000
node scripts/verificar.js     # deve terminar em "Tudo certo", com a regra referencias
```

Abrir `http://localhost:8000` em 1280 px e em 360 px (tema claro e escuro).

## 2. Pesquisas (conferir com [contracts/interface.md](contracts/interface.md))

1. `Jo 3:16`: tela própria, título "João 3:16", sem painel à direita; o campo mostra "João 3:16".
2. `João 2,6-10; Marcos 5,2-8`: "2 trechos", João 2:6-10 e depois Marcos 5:2-8, cada um com título,
   notas (se houver) e "Ler no capítulo".
3. `Jo 2:6-10 e Mc 5:2-8`: o mesmo resultado.
4. `Jo 3:16; 5:24`, `Jo 3:16; 18`, `Sl 23; 91`, `Judas 3`: os trechos da tabela do contrato.
5. `Jo 3:16; Xyz 4:1; Rm 8:28`: dois trechos e, no meio, "Não encontrei o livro…" com "Buscar no texto".
6. `Jó 1:1; Jo 1:1`: Jó e João, nessa ordem.
7. `Jo 30`, `Jo 3:99`, `3:16; Rm 8:28`, `Jo 3:16-4:2`: as mensagens do contrato, sem impedir os outros
   trechos.
8. `Atos`: o livro, "Abrir catálogo de capítulos" e "Buscar “Atos” no texto".
9. `amor`: vai para a busca por palavra, como antes.
10. "Ler no capítulo" de `Jo 3:16`: abre João 3 com o versículo 16 em evidência; de `Sl 23`: abre no topo.

## 3. Endereço e navegação

1. Copiar o endereço do item 2.2 e abrir numa aba nova: mesmos trechos e o campo preenchido.
2. "Voltar" do navegador: volta à tela anterior; o campo fica vazio.
3. Numa página `/ler/joao/3/`, pesquisar `Jo 3:16; Rm 8:28`: chega à tela `#ver-…`.
4. Editar o endereço à mão para algo inválido (`#ver-xyz`): a tela mostra a mensagem, nunca em branco.

## 4. Acessibilidade (teclado e conferência por script)

- Depois de pesquisar, o foco está no `h1` e o anúncio diz "2 trechos".
- Um só `h1`; com vários trechos, um `h2` por trecho; sem saltos de nível.
- Botões e links com 44 px; contraste AA nos dois temas.
- Esc não tem mais painel para fechar; nada fica inerte.

## 5. Prévia na Vercel

Repetir 2.2, 2.5, 3.1 e 3.3 na prévia, com o console limpo (CSP real).
