# AGENTS.md — vitrine de peças (auto-pecas-ferreira)

Site estático da **Auto Peças Ferreira** (Salto · Itu · Pardinho), publicado em
https://felipefeerreira.github.io/auto-pecas-ferreira/ pelo GitHub Pages (branch `main`, raiz).
Repositório local: `Documents/sitepecas`. Sem framework, sem dependência: HTML gerado por um único `build.js`.

> **Leia antes de mexer em qualquer tela:** `Documents/FelipeBrain/30-Projetos/portfolio/padrao-de-vitrine.md`
> (padrão obrigatório) e a nota do projeto `Documents/FelipeBrain/30-Projetos/auto-pecas-ferreira/_projeto-auto-pecas-ferreira.md`.

## Referência visual (atual: 01/12/2026, segunda passada)

**Temperatura "balcão industrial"**: linha da loja na tabela "Temperatura por ramo" de `~/OpenBot/Shared/design/AGENTS.md`, mais o bloco "O que é comum" e a cor funcional do WhatsApp. Pedido do Felipe em 01/12: *"eles ficaram todos iguais, era para ficarem bons para cada estilo"*.

**Não vale aqui:** as seções "Cor", "Tipo", "Forma", "Estrutura obrigatória" e "Movimento (recibo)" daquele arquivo, que descrevem o portfólio (papel quente, Space Grotesk, recibo, numeral gigante). O arquivo compartilhado é do Felipe e não foi editado por aqui.

| Escolha | Aqui |
|---|---|
| Base e acento | grafite `#1c1d1f`, um acento amarelo de segurança `#f2c200` |
| Título | Barlow Condensed 600/700, caixa alta |
| Dado | IBM Plex Mono em preço, código, tabela, rodapé |
| Motivo | etiqueta de prateleira (os 4 dados do topo, preço amarelo no card) e tabela de peça (ficha da peça em linhas) |
| Topo | chamada à esquerda, ilustração à direita (só acima de 900 px), 4 etiquetas embaixo, sem texto novo |
| Catálogo | produtos em grade; foto sobre fundo claro |
| Forma | raio 2 px, fio em vez de sombra, sem degradê |

## Paleta e fontes reais

`:root` de `assets/style.css`; nunca hex solto no HTML ou no JS que gera HTML.

| Variável | Valor | Uso |
|---|---|---|
| `--base` / `--placa` / `--fundo-rodape` | `#1c1d1f` / `#26282b` / `#141517` | fundo / etiqueta e cartão / rodapé |
| `--texto` / `--texto-2` | `#f2f2ef` / 76% | texto / secundário |
| `--fio` / `--fio-forte` | 16% / 36% do texto | fios |
| `--accent` / `--sobre-accent` | `#f2c200` / `#17181a` | ação, preço, marcador |
| `--foto` / `--foto-texto` | `#ecece8` / `#17181a` | fundo de foto e de ícone |
| `--whats` / `--sobre-whats` | `#25d366` / `#06240f` | **só** botões que abrem o WhatsApp (`.btn.wpp`, `.wafab`, `.wabar`) |
| `--tom-*` | todos `--placa` | os scripts leem estas variáveis |

Fontes em `assets/fonts/` (Barlow Condensed e IBM Plex Mono, SIL OFL junto), corpo na fonte do sistema, `font-display: swap`, sem CDN, sem preload (medido em 29/11: atrasava catálogo e peça). `oficina/` mantém as próprias.

### Medidas (01/12/2026, segunda passada, build local, Chrome headless)

Home, peça com foto, peça sem foto, orçamento com 2 itens e catálogo em 320/390/704/768/1024/1280/1440: **35/35** com overflow 0 e nenhum alvo abaixo de 44×44; nenhum texto abaixo de 13 px; nenhum erro de script. Contraste medido: corpo sobre o grafite 15,04:1; menor texto sobre o grafite 9,14:1; menor texto normal em qualquer fundo medido 8,24:1.

| Item (home) | 320 | 390 | 768 | 1280 | 1440 |
|---|---|---|---|---|---|
| h1 | 48 px | 59 px | 58 px | 96 px | 96 px |
| h2 de seção | 32 px | 32 px | 40 px | 40 px | 40 px |
| altura do topo | 704 px | 620 px | 532 px | 559 px | 559 px |

Dois builds seguidos: idênticos. Preços: as mesmas 273 ocorrências nas 24 páginas.

## Exceções (declaradas)

| Regra | Aqui | Motivo |
|---|---|---|
| Um acento só | botões que abrem o WhatsApp em verde `#25d366` | cor funcional do canal de venda. Sem analytics, o que dá para acompanhar é pedido recebido por quinzena |
| h1 da peça ≥ 48 px | 44 px | nomes longos |
| Corpo em fonte própria | fonte do sistema | só o título e o dado têm fonte própria; menos peso para carregar |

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

23/11: mayhemwheels.com (escala e proporção). 29/11 manhã: tema claro e grafite (`df5f671`). 29/11 tarde: ember-oak-coffee com busca do vertice-realty (`a4b79d3`; Fraunces e DM Sans, creme e laranja queimado, raio 22 px). As melhorias feitas até `a7ef5a3` continuam no histórico do git. 01/12: sistema "ficha técnica" (este documento), a pedido do Felipe ("a mesma coisa que pedi do skills e do visual"); o ember-oak-coffee deixa de valer como referência desta vitrine. Ainda em 01/12 a "ficha técnica" (papel, recibo; `eddcaa1`) foi trocada pela temperatura "balcão industrial", porque os sites ficaram iguais entre si.

Corrigido em 01/12: dentro de `p/`, a foto principal (18 páginas) e as fotos de "quem viu também levou" apontavam para `p/assets/…` (404). `pdp.js` usa `../` e `app.js` usa `fotoUrl()`.
