/* ==========================================================
   Auto Peças Ferreira — núcleo compartilhado (carrinho, cards,
   busca, WhatsApp). Usado por todas as páginas.
   ========================================================== */
const P = window.PRODUTOS || [];
const cfg = window.LOJA || {};
const WPP = window.WHATSAPP || "";

const fmt = n => n.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const byId = id => P.find(p => p.id === id);
const parcelas = n => fmt(n / 3);
/* páginas de produto vivem em /p/, então o link muda de base */
const prodUrl = id => (location.pathname.indexOf("/p/") >= 0 ? "" : "p/") + id + ".html";

const ICONE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
<path d="M14.7 6.3a5 5 0 0 0 6.6 6.6l-8.6 8.6a2 2 0 0 1-2.8 0l-4.4-4.4a2 2 0 0 1 0-2.8l8.6-8.6z"/><circle cx="16.5" cy="7.5" r="1.2" fill="currentColor"/></svg>`;

/* ---------- ícone e tom por categoria (área de imagem do card) ----------
   Sem foto ainda: cada categoria tem ícone próprio e um tom da identidade,
   em vez do mesmo ícone repetido em todos os cards. */
const CAT_ARTE = {
  "Combustível":    { t:"var(--tom-combustivel)",   p:'<path d="M7 21V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v16"/><path d="M5 21h12"/><path d="M15 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-2-2"/>' },
  "Filtros":        { t:"var(--tom-filtros)",  p:'<path d="M4 5h16l-6 7v6l-4 2v-8z"/>' },
  "Freios":         { t:"var(--tom-freios)",  p:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/>' },
  "Motor":          { t:"var(--tom-motor)", p:'<rect x="5" y="9" width="11" height="8" rx="1"/><path d="M9 9V6h4v3M16 11h3v4h-3M8 17v2M13 17v2"/>' },
  "Suspensão":      { t:"var(--tom-suspensao)",  p:'<path d="M12 3v3"/><path d="M8 6h8l-8 3h8l-8 3h8l-8 3h8"/><path d="M12 18v3"/>' },
  "Elétrica":       { t:"var(--tom-eletrica)",  p:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>' },
  "Óleo e fluidos": { t:"var(--tom-oleo)",    p:'<path d="M8 21h8a2 2 0 0 0 2-2v-7l-3-3H9L6 12v7a2 2 0 0 0 2 2z"/><path d="M14 9V6h3"/>' }
};
const arteDe = cat => CAT_ARTE[cat] || { t:"var(--tom-outros)", p:'<path d="M14.7 6.3a5 5 0 0 0 6.6 6.6l-8.6 8.6a2 2 0 0 1-2.8 0l-4.4-4.4a2 2 0 0 1 0-2.8l8.6-8.6z"/>' };
const iconeCat = cat => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${arteDe(cat).p}</svg>`;

/* card de categoria: quadrado com o ícone grande, para a faixa de categorias */
function catcardHTML(cat){
  return `<a class="catcard" href="produtos.html?cat=${encodeURIComponent(cat)}" style="--t:${arteDe(cat).t}"><span class="cat-ico">${iconeCat(cat)}</span><span class="cat-nome">${cat}</span></a>`;
}

/* ---------- carrinho ---------- */
const CART_KEY = "apf_cart";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch(e){ cart = []; }

function saveCart(){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  paintCart();
}
function addToCart(id, qtd=1){
  const it = cart.find(c => c.id === id);
  if (it) it.q += qtd; else cart.push({id, q:qtd});
  saveCart();
  toast("Adicionado ao orçamento");
  openCart();
}
function changeQty(id, d){
  const it = cart.find(c => c.id === id); if(!it) return;
  it.q += d;
  if (it.q <= 0) cart = cart.filter(c => c.id !== id);
  saveCart();
}
function cartCount(){ return cart.reduce((s,c) => s + c.q, 0); }
function cartTotal(){ return cart.reduce((s,c) => s + (byId(c.id)?.preco || 0) * c.q, 0); }

function cartLines(){
  return cart.map(c => {
    const p = byId(c.id); if(!p) return "";
    return `• ${c.q}x ${p.nome} (${p.marca} ${p.ref}) — ${fmt(p.preco * c.q)}`;
  }).filter(Boolean).join("\n");
}
function whatsappLink(extra=""){
  const total = fmt(cartTotal());
  const msg = `Olá! Quero um orçamento na Auto Peças Ferreira:\n\n${cartLines()}\n\nTotal: ${total}\n\n${extra}`.trim();
  return `https://wa.me/${WPP}?text=${encodeURIComponent(msg)}`;
}

/* ---------- UI: drawer, toast ---------- */
function drawerHTML(){
  if (document.getElementById("drawer")) return;
  const el = document.createElement("div");
  el.id = "cartUi";
  el.innerHTML = `
  <div class="overlay" id="overlay" aria-hidden="true" onclick="closeCart()"></div>
  <aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
    <div class="dh"><h2 id="drawer-title">Seu orçamento</h2><button type="button" class="x" onclick="closeCart()" aria-label="Fechar orçamento">×</button></div>
    <div class="dbody" id="dbody"></div>
    <div class="dfoot">
      <div class="row tot"><span>Total</span><span id="dtotal">R$ 0,00</span></div>
      <a class="btn wpp block" id="dlink" href="#" target="_blank" rel="noopener">Enviar no WhatsApp</a>
      <a class="btn ghost block" href="${location.pathname.indexOf("/p/") >= 0 ? "../" : ""}carrinho.html">Revisar pedido</a>
    </div>
  </aside>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  document.body.appendChild(el);
  setDrawerHidden(true);
}
function setDrawerHidden(hidden){
  const d = document.getElementById("drawer");
  if (!d) return;
  if (hidden){
    d.setAttribute("inert", "");
    d.setAttribute("aria-hidden", "true");
  } else {
    d.removeAttribute("inert");
    d.removeAttribute("aria-hidden");
  }
}
function setCartState(open){
  document.querySelectorAll(".cartbtn").forEach(b => {
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.setAttribute("aria-controls", "drawer");
  });
}
let lastFocus = null;
let hiddenBg = [];
function setBackgroundHidden(hidden){
  if (hidden){
    hiddenBg = [];
    Array.from(document.body.children).forEach(n => {
      if (n.id === "cartUi" || n.tagName === "SCRIPT") return;
      if (n.getAttribute("aria-hidden") === "true") return;
      n.setAttribute("aria-hidden", "true");
      hiddenBg.push(n);
    });
  } else {
    hiddenBg.forEach(n => n.removeAttribute("aria-hidden"));
    hiddenBg = [];
  }
}
function drawerFocusables(){
  const d = document.getElementById("drawer");
  if (!d) return [];
  return Array.from(d.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'))
    .filter(x => x.offsetWidth || x.offsetHeight || x.getClientRects().length);
}
function openCart(){
  drawerHTML();
  lastFocus = document.activeElement;
  setDrawerHidden(false);
  document.getElementById("drawer").classList.add("on");
  document.getElementById("overlay").classList.add("on");
  setCartState(true);
  setBackgroundHidden(true);
  const x = document.querySelector("#drawer .x");
  if (x) x.focus();
}
function closeCart(){
  drawerHTML();
  const d = document.getElementById("drawer");
  const wasOpen = d.classList.contains("on");
  d.classList.remove("on");
  setDrawerHidden(true);
  document.getElementById("overlay").classList.remove("on");
  setCartState(false);
  setBackgroundHidden(false);
  if (wasOpen){
    const ok = lastFocus && lastFocus !== document.body && lastFocus !== document.documentElement && document.contains(lastFocus) && lastFocus.focus;
    const back = ok ? lastFocus : document.querySelector(".cartbtn");
    if (back) back.focus();
  }
}
document.addEventListener("keydown", e => {
  const d = document.getElementById("drawer");
  const open = !!(d && d.classList.contains("on"));
  if (e.key === "Escape"){
    if (open) closeCart();
    return;
  }
  if (e.key !== "Tab" || !open) return;
  const f = drawerFocusables();
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (!d.contains(document.activeElement)){ e.preventDefault(); first.focus(); return; }
  if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});

let toastTimer;
function toast(msg){
  drawerHTML();
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 1900);
}

/* Botão de envio do orçamento: sem item no carrinho ele fica realmente desativado
   (sem href, fora do Tab, anunciado como indisponível) em vez de só parecer apagado. */
function setEnviarState(a, hrefAtivo){
  if (!a) return;
  if (hrefAtivo){
    a.href = hrefAtivo;
    a.removeAttribute("aria-disabled");
    a.removeAttribute("tabindex");
    a.removeAttribute("title");
    a.style.opacity = 1;
    a.style.pointerEvents = "";
  } else {
    a.removeAttribute("href");
    a.setAttribute("aria-disabled", "true");
    a.setAttribute("tabindex", "-1");
    a.title = "Adicione uma peça ao orçamento para enviar";
    a.style.opacity = .45;
    a.style.pointerEvents = "none";
  }
}

function wireTabs(){
  const tabs = document.getElementById("tabs");
  const grid = document.getElementById("destaques");
  if (!tabs || !grid) return;
  tabs.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-filtro]");
    if (!b) return;
    ev.preventDefault();
    tabs.querySelectorAll("[data-filtro]").forEach(x => x.classList.toggle("on", x === b));
    const f = b.dataset.filtro;
    grid.querySelectorAll(".pcard").forEach(c => {
      c.hidden = f !== "tudo" && (c.dataset.tag || "") !== f;
    });
    const vazio = grid.querySelector(".vazio-filtro");
    const visiveis = [...grid.querySelectorAll(".pcard")].filter(c => !c.hidden).length;
    if (!visiveis && !vazio) grid.insertAdjacentHTML("beforeend", '<p class="vazio-filtro">Nenhuma peça nesta seleção agora.</p>');
    if (visiveis && vazio) vazio.remove();
  });
}

function paintCart(){
  drawerHTML();
  const badge = document.getElementById("badge");
  if (badge) badge.textContent = cartCount();
  const body = document.getElementById("dbody");
  if (body){
    body.innerHTML = cart.length ? cart.map(c => {
      const p = byId(c.id); if(!p) return "";
      return `<div class="line">
        <div class="li-art" style="--t:${arteDe(p.cat).t}" aria-hidden="true">${iconeCat(p.cat)}</div>
        <div class="li-info">
          <div class="nm">${p.nome}</div>
          <div class="rf">${p.marca} · ${p.ref}</div>
          <div class="qty">
            <button type="button" onclick="changeQty('${p.id}',-1)" aria-label="Diminuir quantidade de ${p.nome}">−</button><span aria-live="polite">${c.q}</span><button type="button" onclick="changeQty('${p.id}',1)" aria-label="Aumentar quantidade de ${p.nome}">+</button>
          </div>
        </div>
        <div class="li-price">${fmt(p.preco * c.q)}</div>
      </div>`;
    }).join("") : `<p>Seu orçamento está vazio. Escolha as peças no catálogo.</p>`;
  }
  const dt = document.getElementById("dtotal");
  if (dt) dt.textContent = fmt(cartTotal());
  setEnviarState(document.getElementById("dlink"), cart.length ? whatsappLink() : null);
}

/* ---------- cards ---------- */
function cardHTML(p){
  const tagClass = (p.tag === "Oferta" || p.tag === "Mais vendido") ? "hot" : "";
  return `<article class="pcard" data-tag="${p.tag || ""}">
    ${p.tag ? `<span class="tag ${tagClass}">${p.tag}</span>` : ""}
    <a class="thumb" tabindex="-1" aria-hidden="true" href="${prodUrl(p.id)}" style="--t:${arteDe(p.cat).t}">${p.foto ? `<img src="${p.foto}" alt="" width="400" height="300" loading="lazy" decoding="async">` : `<span class="thumb-ico">${iconeCat(p.cat)}</span><span class="thumb-cat">${p.cat}</span>`}</a>
    <div class="info">
      <div class="brandline">${p.marca}</div>
      <a class="nm" href="${prodUrl(p.id)}">${p.nome}</a>
      <div class="ref">${p.ref} · ${p.cat}</div>
      <div class="pr"><b>${fmt(p.preco)}</b><small>ou 3x ${parcelas(p.preco)}</small></div>
      ${p.refMercado ? `<div class="refm">Referência de mercado em ${p.refMercado.data.slice(8,10)}/${p.refMercado.data.slice(5,7)}: ${fmt(p.refMercado.preco)}${p.refMercado.fonte ? " · " + p.refMercado.fonte : ""}</div>` : ""}
      <div class="actions">
        <a class="ver" href="${prodUrl(p.id)}">Ver</a>
        <button class="btn escuro" aria-label="Adicionar ${p.nome} ao orçamento" onclick="addToCart('${p.id}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l1 13H5z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>Adicionar</button>
      </div>
    </div>
  </article>`;
}

function renderList(target, lista){
  const el = typeof target === "string" ? document.getElementById(target) : target;
  if (!el) return;
  el.innerHTML = lista.length
    ? lista.map(cardHTML).join("")
    : `<div class="empty" style="grid-column:1/-1">Nenhuma peça encontrada. Mande o modelo e o ano no WhatsApp que a gente busca na distribuidora.</div>`;
}

/* ---------- busca no cabeçalho ---------- */
function wireSearch(){
  const q = document.getElementById("q");
  if (!q) return;
  q.addEventListener("keydown", e => {
    if (e.key === "Enter"){
      const v = q.value.trim();
      location.href = v ? `produtos.html?busca=${encodeURIComponent(v)}` : "produtos.html";
    }
  });
  const b = document.getElementById("qbtn");
  if (b) b.onclick = () => {
    const v = q.value.trim();
    location.href = v ? `produtos.html?busca=${encodeURIComponent(v)}` : "produtos.html";
  };
}

function whatsappFab(){
  if (document.getElementById("wafab") || document.getElementById("wabar")) return;
  const noCelular = matchMedia("(max-width:760px)").matches;
  const a = document.createElement("a");
  a.id = noCelular ? "wabar" : "wafab";
  a.className = noCelular ? "wabar" : "wafab";
  a.target = "_blank";
  a.rel = "noopener";
  a.title = "Falar no WhatsApp";
  a.href = `https://wa.me/${WPP}?text=${encodeURIComponent("Olá! Preciso de uma peça na Auto Peças Ferreira")}`;
  if (noCelular) a.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20z"/></svg>Orçamento no WhatsApp';
  else a.innerHTML = '<svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.6-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.6c-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.2.8 2.6.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z"/></svg>';
  document.body.appendChild(a);
  const revelar = () => a.classList.toggle("on", (window.scrollY || document.documentElement.scrollTop) > 320);
  addEventListener("scroll", revelar, {passive:true});
  revelar();
}

document.addEventListener("DOMContentLoaded", () => {
  drawerHTML();
  setCartState(false);
  paintCart();
  wireSearch();
  wireTabs();
  whatsappFab();
  const badge = document.getElementById("badge");
  if (badge) badge.onclick = openCart;
});
