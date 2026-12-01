/* ==========================================================
   Auto Peças Ferreira — markup da página de peça (PDP).
   Fonte única: usado pelo build.js (pré-renderiza no HTML, para
   funcionar sem JavaScript) e pelo produto.html (reforço no carregamento).
   ========================================================== */
window.pdpHTML = function (p, u) {
  const ICONE = u.ICONE, fmt = u.fmt, parcelas = u.parcelas, cfg = u.cfg || {};
  const arteDe = u.arteDe, iconeCat = u.iconeCat;
  const esgotado = p.estoque <= 0;
  return `
    <div class="gal" style="--t:${arteDe(p.cat).t}">${p.foto ? `<img src="../${p.foto}" alt="${p.nome}" width="640" height="480" loading="eager" decoding="async">` : iconeCat(p.cat)}</div>
    ${p.foto ? `<p class="fotocred">Imagem ilustrativa · foto: ${p.fotoCred || "Wikimedia Commons"}</p>` : ""}
    <div class="pdp-info">
      <div class="brandline">${p.marca}</div>
      <h1>${p.nome}</h1>
      <div class="pdp-ref">Código: <b>${p.ref}</b> · Categoria: ${p.cat}</div>

      <div class="preco">
        <div class="big">${fmt(p.preco)}</div>
        <div class="inst">ou 3x de ${parcelas(p.preco)} sem juros no cartão · Pix com ${fmt(p.preco)} na entrega</div>
        <div class="stock"><span class="dot"></span>${esgotado ? "Sob encomenda — consulte prazo" : `${p.estoque} em estoque · entrega hoje se confirmar até 15h`}</div>
      </div>

      ${p.refMercado ? `<div class="refm">Preço de referência de mercado em ${p.refMercado.data.slice(8,10)}/${p.refMercado.data.slice(5,7)}/2026: <b>${fmt(p.refMercado.preco)}</b> — ${p.refMercado.modelo}${p.refMercado.fonte ? ` (fonte: ${p.refMercado.fonte})` : ""}. <a href="${p.refMercado.link}" target="_blank" rel="nofollow noopener">ver anúncio no ${p.refMercado.fonte || "Mercado Livre"}</a>. Não é o preço praticado pela loja.</div>` : ""}

      <div class="pricebox">
      <div class="buyrow">
        <div class="qty"><button type="button" onclick="menos()" aria-label="Diminuir quantidade">−</button><span id="qtd" aria-live="polite">1</span><button type="button" onclick="mais()" aria-label="Aumentar quantidade">+</button></div>
        <button class="btn primary buy-main" onclick="comprar()">Adicionar ao orçamento</button>
      </div>
      <div class="buyrow">
        <a class="btn wpp block" href="https://wa.me/5514981473778?text=${encodeURIComponent("Olá! Quero a peça " + p.nome + " (" + p.marca + " " + p.ref + ")")}" target="_blank" rel="noopener">Perguntar no WhatsApp</a>
      </div>
        <div class="price-note">Preços sujeitos a alteração sem aviso. Confirme o valor pelo WhatsApp antes de fechar.</div>
      </div>

      <div class="applist">${p.aplicacao.map(a => `<span>${a}</span>`).join("")}</div>

      <div class="specs">
        <div><span>Marca</span><span>${p.marca}</span></div>
        <div><span>Código do fabricante</span><span>${p.ref}</span></div>
        <div><span>Categoria</span><span>${p.cat}</span></div>
        <div><span>Garantia</span><span>3 meses (fabricante)</span></div>
        <div><span>Pagamento</span><span>Pix, dinheiro ou cartão na entrega</span></div>
        <div><span>Entrega</span><span>No mesmo dia em Salto, Itu e Pardinho</span></div>
      </div>

      <div class="acordeoes">
      <details class="acc" open><summary>Descrição</summary><p>${p.desc}</p></details>
      <details class="acc"><summary>Aplicação — confira antes de comprar</summary><p>Compatível com: ${p.aplicacao.join("; ")}. Se o seu carro não estiver na lista, mande o modelo, o ano e o código do motor no WhatsApp que a gente confirma na distribuidora antes de você pagar.</p></details>
      <details class="acc"><summary>Garantia e troca</summary><p>Garantia de 3 meses do fabricante contra defeito de fabricação. Não cobre instalação incorreta, contaminação de combustível ou peça aplicada em veículo incompatível. Troca em até 7 dias com a peça sem uso e com a embalagem.</p></details>
      <details class="acc"><summary>Entrega e pagamento</summary><p>${cfg.entrega || ""}. Pagamento no Pix, dinheiro ou cartão na entrega. Retirada no balcão em Salto.</p></details>
      </div>
    </div>`;
};
