# AGENTS.md — vitrine de peças (auto-pecas-ferreira)

Site estático da **Auto Peças Ferreira** (Salto · Itu · Pardinho), publicado em
https://felipefeerreira.github.io/auto-pecas-ferreira/ pelo GitHub Pages (branch `main`, raiz).
Repositório local: `Documents/sitepecas`. Sem framework, sem dependência: HTML gerado por um único `build.js`.

> **Leia antes de mexer em qualquer tela:** `Documents/FelipeBrain/30-Projetos/portfolio/padrao-de-vitrine.md`
> (padrão obrigatório) e a nota do projeto `Documents/FelipeBrain/30-Projetos/auto-pecas-ferreira/_projeto-auto-pecas-ferreira.md`.

## Referência visual (pedido do Felipe, 29/11/2026)

**Principal:** [FelipeFeerreira/ember-oak-coffee](https://github.com/FelipeFeerreira/ember-oak-coffee) (commit `b5b8ab5`), no ar em https://ember-oak-coffee-one.vercel.app.
**Complementar, para uma única peça:** [FelipeFeerreira/vertice-realty](https://github.com/FelipeFeerreira/vertice-realty) (commit `d10f33c`): busca em cartão apoiado no topo (`src/components/home/hero-search.tsx`).
Copiar estrutura (hierarquia, espaçamento, cores, tipografia). Nunca copiar texto, foto ou marca.

| Escolha | Veio de |
|---|---|
| Paleta creme, latte, marrom e laranja queimado | ember `src/app/globals.css` |
| Fraunces nos títulos, DM Sans no corpo, tracking −0,025em | ember `src/app/layout.tsx`, `globals.css` |
| Cabeçalho claro, marca em círculo escuro + nome com serifa | ember `layout/site-header.tsx`, `brand/logo.tsx` |
| Topo escuro com imagem e degradê, linha pequena em maiúsculas, palavra em itálico, 2 botões, dados na base | ember `src/app/page.tsx` (hero) |
| Ordem da home: topo → produtos → passos → categorias → faixa escura → rodapé | ember `page.tsx` |
| Card: imagem, marca em maiúsculas, nome com serifa, preço, botão escuro com sacola | ember `product/product-card.tsx` |
| Passos em faixa latte, título centralizado, ícone em círculo | ember `page.tsx` ("How we roast") |
| Categorias em blocos com borda que acende no hover | ember `page.tsx` ("Shop by brew method") |
| Catálogo: filtros na lateral de 240 px, contagem e ordem acima da grade | ember `src/app/shop/page.tsx` |
| Peça: 2 colunas, foto fixa, preço solto, caixa de compra, ficha em 2 colunas | ember `shop/[slug]/page.tsx` |
| Orçamento: lista + resumo de 360 px, vazio com borda tracejada | ember `cart/cart-view.tsx` |
| 404 centralizado | ember `app/not-found.tsx` |
| Rodapé escuro 1,4/1/1 com títulos pequenos em maiúsculas | ember `layout/site-footer.tsx` |
| Busca em cartão sobre a borda do topo | vertice `home/hero-search.tsx` |

**Recusado:** depoimentos (seriam inventados), fotos do café, faixa de aviso de loja demo, menu hambúrguer e chat flutuante (funções novas).
`northline-studio`, `bloom-wellness` e `aureo-fashion` não foram usados.

### Números: referência × este site (29/11, Chrome headless; referência no ar, este site em build local)

| Item (1280 / 390) | ember-oak-coffee | Aqui |
|---|---|---|
| Largura do conteúdo | 1104 px | 1104 px |
| h1 | 60 / 36 px | 60 / 40 px |
| h2 de seção | 36 / 30 px | 36 / 30 px |
| Altura do topo | 807 / 775 px | 664 / 603 px |
| Botão do topo | 48 px, raio 12 | 48 px, raio 12 |
| Raio do card | 21,6 px | 22 px (18 no celular) |
| Imagem do card | quadrada, ~52% (foto) | catálogo 43%, destaques 35%, celular em miniatura (sem foto) |
| Filtros na lateral | 240 px | 240 px |

## Paleta e fontes reais

Cores em variável no `:root` de `assets/style.css`. Nunca hex solto no HTML nem no JS que gera HTML (ícones usam `currentColor`; o tom de cada categoria é `--tom-*`).

| Variável | Valor | Uso |
|---|---|---|
| `--creme` / `--latte` / `--card` | `#faf6f0` / `#f1e8db` / `#fffcf8` | fundo / faixa / cartão |
| `--espresso` / `--primary` | `#2a1b12` / `#3b2418` | texto, topo, rodapé / botão do card, faixa escura |
| `--muted` / `--borda` | `#6a5444` / `#e3d6c4` | texto secundário / bordas |
| `--ember` / `--ember-claro` | `#b14a22` / `#f0a57a` | ação / destaque sobre fundo escuro |
| `--green` | `#25d366` | só WhatsApp |

Fontes em `assets/fonts/` (Fraunces e DM Sans, licença SIL OFL junto). Sem pré-carregamento: medido em 29/11, ele atrasava o catálogo e a peça.

## Exceções ao padrão de vitrine (declaradas)

| Regra do padrão | Aqui | Motivo |
|---|---|---|
| Não usar caixa alta com tracking largo | só em rótulo pequeno (linha do topo, marca, títulos do rodapé) | é parte da referência pedida |
| Vermelho/âmbar só em botão | cor de ação também no destaque do h1 e em rótulos | idem |
| h1 desktop ≥ 48 px | página da peça com 44 px | nomes longos |
| Imagem em 45–50% do card | ver tabela acima | não há foto de peça; ícone grande repetido piora |

## Build e conferência

```bash
node build.js          # regenera p/, sitemap.xml, robots.txt, catálogo estático e o CSS inline das páginas fixas
```

O `style.css` **não** é servido como arquivo: o build o embute em `<style data-inline>` de cada página e ajusta o caminho das fontes. Alterar só o HTML publicado não sobrevive ao próximo build.

Para medir e tirar print: sirva a pasta pai de um link chamado `auto-pecas-ferreira` (o 404 usa caminho absoluto) com `python3 -m http.server` e confira a 390 e 1280 px: corpo ≥ 16 px, nenhum texto < 13 px, alvos ≥ 44 px, contraste ≥ 4,5:1 (inclusive sobre a ilustração do topo), zero rolagem lateral de 320 a 1440 px, carregamento (LCP) em rede lenta.

## Regras do projeto

- Não mexer em preço, SKU, texto de peça, promessa ou dado sem o Felipe.
- Foto de peça: campo `foto` em `assets/produtos.js` — JPG/WebP, fundo branco, 4:3 deitada (1600×1200), até 150 KB, arquivo com a referência (`F000TE159A.jpg`) em `assets/pecas/`.
- Foto da loja (topo): trocar `<img class="hero-img">` em `index.html` — horizontal, 1920×1200, até 300 KB. Hoje é uma **ilustração** (`oficina/images/hero-oficina-1280.jpg`), só no computador.
- Ícones: SVG por categoria em `assets/app.js` (`CAT_ARTE`).
- Publicar é decisão do Felipe: trabalhar em branch, entregar print e medidas, nunca `push` no `main` sem ok.
- `oficina/` é uma página exportada de outro projeto; não é gerada por este build.

## Histórico de referências

23/11: mayhemwheels.com (escala e proporção). 29/11 manhã: tema claro e grafite (`df5f671`). 29/11 tarde: ember-oak-coffee (este documento).
