# AGENTS.md — vitrine de peças (auto-pecas-ferreira)

Site estático da **Auto Peças Ferreira** (Salto · Itu · Pardinho), publicado em
https://felipefeerreira.github.io/auto-pecas-ferreira/ pelo GitHub Pages (branch `main`, raiz).
Repositório local: `Documents/sitepecas`. Sem framework, sem dependência: HTML gerado por um único `build.js`.

> **Leia antes de mexer em qualquer tela:** `Documents/FelipeBrain/30-Projetos/portfolio/padrao-de-vitrine.md`
> (padrão obrigatório) e a nota do projeto `Documents/FelipeBrain/30-Projetos/auto-pecas-ferreira/_projeto-auto-pecas-ferreira.md`.

## Referência visual (atual: 01/12/2026)

Pedido do Felipe em 01/12/2026: o mesmo visual do portfólio na Auto Peças. **A regra é o sistema compartilhado `~/OpenBot/Shared/design/AGENTS.md`** ("ficha técnica": papel quente, tinta, um acento, mono em todo dado, raio 0, sem degradê) com `tokens.css`. Substitui a referência ember-oak-coffee de 29/11 (ver Histórico). Quem compra é dono de oficina: o sistema muda a forma, não o conteúdo de loja.

| Regra do sistema | Aqui |
|---|---|
| Barra fixa com fio | cabeçalho em papel com fio de 1 px; botão Orçamento preenchido no acento |
| Hero assimétrico com recibo | chamada à esquerda; os 4 dados que já existiam (entrega, garantia, pagamento, peça) viraram a ficha à direita, sem texto novo. A ilustração aparece emoldurada abaixo, só no computador |
| Seções numeradas | 01 Destaques · 02 Como funciona · 03 Categorias (numeral por contador de CSS, só na home) |
| Cartão de produto | continua em grade: é catálogo, o comprador compara peças lado a lado ("projeto em linha" vale para portfólio) |
| Número e rótulo em mono | preço, código, etiqueta, ficha técnica, resumo do orçamento, rodapé |

## Paleta e fontes reais

`:root` de `assets/style.css`; nunca hex solto no HTML ou no JS que gera HTML.

| Variável | Valor | Uso |
|---|---|---|
| `--paper` / `--paper-2` | `#f3efe6` / `#e9e3d5` | fundo / faixa, ficha, fundo de foto |
| `--ink` / `--ink-70` | `#14120f` / 74% | texto, botão escuro, rodapé / texto secundário |
| `--line` / `--line-strong` | 16% / 34% da tinta | fios |
| `--accent` | `#cf3f2a` | ação principal e numeral. Texto sobre ele é branco (4,8:1); em texto pequeno sobre papel não passa 4,5:1, então não se usa |
| `--tom-*` | todos `--paper-2` | os scripts leem estas variáveis; categoria não tem cor própria |

Fontes em `assets/fonts/`: Space Grotesk 500/700 e IBM Plex Mono 400 (SIL OFL junto), `font-display: swap`, sem CDN, **sem preload** (medido em 29/11: atrasava catálogo e peça). `oficina/` mantém as fontes próprias.

### Medidas (01/12/2026, build local, Chrome headless)

Home, peça com foto, peça sem foto, orçamento com 2 itens e catálogo, em 320 / 390 / 704 / 768 / 1024 / 1280 / 1440: **35 de 35** com overflow 0 e nenhum alvo abaixo de 44×44; nenhum texto abaixo de 13 px; nenhuma falha de contraste nos fundos sólidos medidos; nenhum erro de script. Antes (a7ef5a3) também eram 35/35.

| Item (home) | 320 | 390 | 1280 | 1440 |
|---|---|---|---|---|
| h1 | 42 px | 51 px | 95 px | 96 px |
| h2 de seção | 28 px | 28 px | 40 px | 40 px |
| corpo | 16 px | 16 px | 16 px | 16 px |
| altura do topo | — | 627 px | 810 px | 812 px |

Dois builds seguidos: arquivos idênticos. Preços: as mesmas 273 ocorrências nas 24 páginas.

## Exceções (declaradas)

| Regra | Aqui | Motivo |
|---|---|---|
| WhatsApp verde (visual anterior) | botões de WhatsApp em tinta (acento no hover) | o sistema permite um acento só. Se a loja perder clique no WhatsApp, é a primeira coisa a reavaliar |
| Projeto em linha | produtos em grade | catálogo |
| h1 da peça ≥ 48 px | 44 px | nomes longos |
| Recibo com cabeçalho e código de barras | ficha sem eles | exigiria texto novo |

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

23/11: mayhemwheels.com (escala e proporção). 29/11 manhã: tema claro e grafite (`df5f671`). 29/11 tarde: ember-oak-coffee com busca do vertice-realty (`a4b79d3`; Fraunces e DM Sans, creme e laranja queimado, raio 22 px). As melhorias feitas até `a7ef5a3` continuam no histórico do git. 01/12: sistema "ficha técnica" (este documento), a pedido do Felipe ("a mesma coisa que pedi do skills e do visual"); o ember-oak-coffee deixa de valer como referência desta vitrine.

Corrigido em 01/12: dentro de `p/`, a foto principal (18 páginas) e as fotos de "quem viu também levou" apontavam para `p/assets/…` (404). `pdp.js` usa `../` e `app.js` usa `fotoUrl()`.
