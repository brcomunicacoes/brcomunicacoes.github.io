// Site público da BR Comunicações
(() => {
  const WHATSAPP = "5511966169498";
  const SB_URL = "https://qphtqrphpgvuwysxpmqz.supabase.co/rest/v1/rpc/";
  const SB_KEY = "sb_publishable_hhjzvYfP0Kb3sE-juy4q4Q_8VHY1GC6";
  const zap = (msg = "Oi! Vi o site da BR Comunicações e quero saber mais sobre os serviços.") =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = n => Number(n).toLocaleString("pt-BR");
  const mesBR = d => new Date(d + "T12:00").toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  const avatar = (c, extra) => { const [bg, fg] = cor(c.nome); return /^https:\/\/qphtqrphpgvuwysxpmqz\.supabase\.co\//.test(c.foto || "") ? `<img class="avatar${extra}" src="${esc(c.foto)}" alt="${esc(c.nome)}" loading="lazy" style="object-fit:cover">` : `<div class="avatar${extra}" style="background:${bg};color:${fg}">${esc(iniciais(c.nome))}</div>`; };
  const iniciais = n => n.replace(/^(Espaço|Studio)\s+/i, "").split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase();
  const CORES = [["#ffc2dc", "#8a1048"], ["#bff3f5", "#1d6b70"], ["#ffe1a8", "#7a4b00"], ["#d9d2ff", "#3b2a8f"], ["#d6f5d6", "#2b6b2b"]];
  const cor = n => CORES[[...n].reduce((s, c) => s + c.charCodeAt(0), 0) % CORES.length];
  const reelId = u => (String(u).match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/) || [])[1];

  // links de WhatsApp, menu, ano
  document.querySelectorAll("[data-zap]").forEach(a => { a.href = zap(); a.target = "_blank"; a.rel = "noopener"; });
  const ano = document.getElementById("ano"); if (ano) ano.textContent = new Date().getFullYear();
  const btn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
  if (btn) {
    btn.innerHTML = '<span class="hb"><i></i><i></i><i></i></span><span class="hb-txt">Menu</span>';
    const fechar = () => { menu.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Abrir menu"); };
    btn.onclick = e => { e.stopPropagation(); const aberto = menu.classList.toggle("aberto"); btn.setAttribute("aria-expanded", aberto); btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu"); };
    document.addEventListener("click", e => { if (menu.classList.contains("aberto") && !menu.contains(e.target)) fechar(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });
    menu.querySelectorAll("a").forEach(l => l.addEventListener("click", fechar));
  }

  // animação ao rolar
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: .12 });
  const revelar = (root = document) => root.querySelectorAll(".revela:not(.vis)").forEach(el => io.observe(el));
  revelar();
  // ---------- movimento e detalhes ----------
  const semMov = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // barra de progresso de leitura
  const barra = document.createElement("div"); barra.className = "progresso"; document.body.append(barra);
  const atualizaBarra = () => { const h = document.documentElement; barra.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
  addEventListener("scroll", atualizaBarra, { passive: true }); atualizaBarra();
  // título entrando palavra por palavra
  if (!semMov) document.querySelectorAll(".hero h1, .topo-pagina h1").forEach(h => {
    let i = 0;
    const quebra = no => [...no.childNodes].forEach(n => {
      if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.append(p); return; } const sp = document.createElement("span"); sp.className = "palavra"; sp.style.animationDelay = (0.08 * i++) + "s"; sp.textContent = p; f.append(sp); }); n.replaceWith(f); }
      else if (n.nodeType === 1 && n.tagName !== "BR") quebra(n);
    });
    quebra(h);
  });
  // elementos entrando em sequência
  const escalonar = (root = document) => root.querySelectorAll(".revela").forEach(el => { const irmaos = [...el.parentElement.children].filter(x => x.classList.contains("revela")); const i = irmaos.indexOf(el); if (i > 0 && !el.classList.contains("vis")) { el.style.transitionDelay = Math.min(i, 8) * 0.09 + "s"; el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true }); } });
  escalonar();
  // cartões que inclinam e brilham com o mouse
  const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const inclinar = (root = document) => { if (!fino || semMov) return; root.querySelectorAll(".caso, .servico").forEach(c => {
    if (c.dataset.incl) return; c.dataset.incl = 1; c.classList.add("inclina");
    c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg"); c.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg"); c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%"); });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
  }); };
  inclinar();
  // faixa correndo com os serviços (logo abaixo do topo da home)
  const hero = document.querySelector(".hero");
  if (hero) {
    const itens = ["Social media", "Reels", "Captação de vídeo", "Design", "Identidade visual", "Storymaker", "Tráfego pago", "Sites"];
    const faixa = document.createElement("div"); faixa.className = "faixa"; faixa.setAttribute("aria-hidden", "true");
    const linha = itens.map(t => `<span>${t}</span><b>✦</b>`).join("");
    faixa.innerHTML = `<div class="faixa-trilho">${linha}${linha}</div>`; hero.after(faixa);
  }
  // última palavra do título da home vai trocando
  const fim = document.querySelector(".hero h1 .azul");
  if (fim && !semMov) {
    const alt = ["crescem.", "brilham.", "vendem."]; let k = 0;
    setInterval(() => { if (document.hidden) return; fim.classList.add("sai"); setTimeout(() => { fim.textContent = alt[k++ % alt.length]; fim.classList.remove("sai"); }, 300); }, 3500);
  }
  // banner da home: troca sozinho, para com o mouse, e aceita toque
  document.querySelectorAll("[data-banner]").forEach(bn => {
    const sl = [...bn.querySelectorAll(".bn-slide")]; if (sl.length < 2) return;
    let at = 0, timer = 0, pausado = semMov, dentro = false;
    const ctrl = document.createElement("div"); ctrl.className = "bn-ctrl";
    const pts = sl.map((_, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "pt"; b.setAttribute("aria-label", `Ver destaque ${i + 1}`); b.onclick = () => ir(i); ctrl.append(b); return b; });
    const pausa = document.createElement("button"); pausa.type = "button"; ctrl.append(pausa); bn.append(ctrl);
    const rotulo = () => { pausa.textContent = pausado ? "▶" : "❚❚"; pausa.setAttribute("aria-label", pausado ? "Continuar a troca" : "Pausar a troca"); };
    const armar = () => { clearTimeout(timer); if (!pausado && !dentro) timer = setTimeout(() => ir(at + 1), 6000); };
    const ir = n => { at = (n + sl.length) % sl.length; sl.forEach((x, i) => x.classList.toggle("ativo", i === at)); pts.forEach((p, i) => p.setAttribute("aria-current", i === at)); armar(); };
    pausa.onclick = () => { pausado = !pausado; rotulo(); armar(); };
    const entrou = v => () => { dentro = v; armar(); };
    bn.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") entrou(true)(); }); bn.addEventListener("pointerleave", entrou(false));
    bn.addEventListener("focusin", entrou(true)); bn.addEventListener("focusout", entrou(false));
    let x0 = null; bn.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    bn.addEventListener("touchend", e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) ir(at + (d < 0 ? 1 : -1)); });
    rotulo(); ir(0);
  });
  // seguir o que entrar depois (listas carregadas do banco)
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { escalonar(n.parentElement || n); inclinar(n.parentElement || n); } }))).observe(document.querySelector("main") || document.body, { childList: true, subtree: true });

  // números contando de 0 até o valor quando aparecem na tela
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ioNum = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; ioNum.unobserve(e.target);
    const el = e.target, fim = Number(el.dataset.contar); if (calmo || !fim) return;
    const t0 = performance.now(), dur = 1400;
    const passo = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(fim * (1 - Math.pow(1 - k, 3))); el.textContent = fmt(v); if (k < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  }), { threshold: .4 });
  const contar = (root = document) => root.querySelectorAll("[data-contar]").forEach(el => ioNum.observe(el));
  // gráfico de evolução (SVG simples, sem biblioteca)
  const grafico = (hist, campo) => {
    const pts = hist.filter(r => r[campo] != null); if (pts.length < 2) return "";
    const W = 640, H = 220, px = 40, py = 28, vals = pts.map(r => Number(r[campo]));
    const max = Math.max(...vals), min = Math.min(...vals), faixa = max - min || 1;
    const xy = pts.map((r, i) => [px + i * (W - 2 * px) / (pts.length - 1), H - py - (Number(r[campo]) - min) / faixa * (H - 2 * py)]);
    const d = xy.map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join(" ");
    const area = d + ` L${xy[xy.length - 1][0].toFixed(1)} ${H - py} L${px} ${H - py} Z`;
    const mesCurto = m => new Date(m + "T12:00:00").toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
    return `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução de ${campo}">
      <defs><linearGradient id="g-${campo}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5fa2" stop-opacity=".28"/><stop offset="1" stop-color="#ff5fa2" stop-opacity="0"/></linearGradient></defs>
      <path d="${area}" fill="url(#g-${campo})"/>
      <path class="graf-linha" d="${d}" fill="none" stroke="#ff4f98" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/>
      ${xy.map(([x, y], i) => `<g><circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#ff4f98" stroke-width="3"><title>${mesBR(pts[i].mes)}: ${fmt(vals[i])}</title></circle>
        <text x="${x}" y="${y - 14}" text-anchor="middle" class="graf-val">${fmt(vals[i])}</text>
        <text x="${x}" y="${H - 6}" text-anchor="middle" class="graf-mes">${mesCurto(pts[i].mes)}</text></g>`).join("")}
    </svg>`;
  };

  // Reels do Instagram (carrega o script do Instagram só quando precisa)
  let instaCarregado = false;
  function carregarReels() {
    if (!document.querySelector(".instagram-media")) return;
    if (instaCarregado) { window.instgrm?.Embeds.process(); return; }
    instaCarregado = true;
    const s = document.createElement("script"); s.async = true; s.src = "https://www.instagram.com/embed.js"; document.body.append(s);
  }
  const reels = document.querySelector("[data-reels]");
  if (reels) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); carregarReels(); } }, { rootMargin: "400px" }).observe(reels);

  const rpc = nome => fetch(SB_URL + nome, { method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: "{}" })
    .then(r => r.ok ? r.json() : []).catch(() => []);
  const precisaDados = document.querySelector("[data-clientes],[data-resultados],[data-cliente]");
  const dados = precisaDados ? Promise.all([rpc("site_clientes"), rpc("vitrine")]) : null;

  const cartaoCliente = c => {
    const [bg, fg] = cor(c.nome);
    return `<a class="caso revela" href="/cliente/?c=${c.id}">
      <div class="topo">${avatar(c, "")}<div><h3>${esc(c.nome)}</h3><div class="seg">${esc(c.segmento || "")}</div></div></div>
      ${c.descricao ? `<p>${esc(c.descricao)}</p>` : ""}
      <div class="chips">${(c.servicos || []).slice(0, 3).map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      <span class="ver">Ver trabalho →</span></a>`;
  };
  const cartaoResultado = r => {
    const nums = [["seguidores", r.seguidores], ["de alcance", r.alcance], ["mensagens", r.mensagens]].filter(([, v]) => v != null);
    return `<a class="servico revela resultado" href="/cliente/?c=${r.cliente_id}"><h3>${esc(r.nome)}</h3><p>${esc(r.segmento || "")} · ${mesBR(r.mes)}</p>
      ${nums.map(([l, v]) => `<div class="res"><div class="res-num" data-contar="${v}">${fmt(v)}</div><small>${l}</small></div>`).join("")}
      ${r.destaque ? `<p class="dest">${esc(r.destaque)}</p>` : ""}</a>`;
  };

  if (dados) dados.then(([clientes, resultados]) => {
    // listas de clientes
    document.querySelectorAll("[data-clientes]").forEach(box => {
      const lim = box.dataset.clientes === "todos" ? Infinity : +box.dataset.clientes;
      if (!clientes.length) { box.innerHTML = '<p class="carregando">Em breve.</p>'; return; }
      const desenhar = seg => {
        const lista = clientes.filter(c => !seg || c.segmento === seg).slice(0, lim);
        box.innerHTML = lista.map(cartaoCliente).join(""); revelar(box);
      };
      desenhar();
      const filtros = document.querySelector("[data-filtros]");
      if (filtros && box.dataset.clientes === "todos") {
        const segs = [...new Set(clientes.map(c => c.segmento).filter(Boolean))].sort();
        if (segs.length > 1) {
          filtros.innerHTML = `<button class="filtro ativo" data-seg="">Todos</button>` + segs.map(s => `<button class="filtro" data-seg="${esc(s)}">${esc(s)}</button>`).join("");
          filtros.querySelectorAll("button").forEach(b => b.onclick = () => {
            filtros.querySelectorAll("button").forEach(x => x.classList.toggle("ativo", x === b));
            desenhar(b.dataset.seg);
          });
        }
      }
    });
    // resultados em destaque (o mais recente de cada cliente)
    document.querySelectorAll("[data-resultados]").forEach(box => {
      const vistos = new Set();
      const lista = resultados.filter(r => !vistos.has(r.cliente_id) && vistos.add(r.cliente_id)).slice(0, +box.dataset.resultados);
      if (!lista.length) return;
      box.innerHTML = lista.map(cartaoResultado).join("");
      box.closest("[data-bloco-resultados]")?.classList.remove("oculto"); revelar(box); contar(box);
    });
    // página de um cliente
    const alvo = document.querySelector("[data-cliente]");
    if (alvo) {
      const id = new URLSearchParams(location.search).get("c");
      const c = clientes.find(x => x.id === id);
      if (!c) { alvo.innerHTML = '<section class="topo-pagina"><div class="wrap"><h1>Cliente não encontrado</h1><p><a class="link-seta" href="/clientes/">← Ver todos os clientes</a></p></div></section>'; return; }
      document.title = `${c.nome} | BR Comunicações`;
      const [bg, fg] = cor(c.nome);
      const hist = resultados.filter(r => r.cliente_id === c.id).sort((a, b) => a.mes.localeCompare(b.mes));
      const ult = hist[hist.length - 1], prim = hist[0];
      const cresc = (campo, rot) => {
        if (!ult || ult[campo] == null) return "";
        const base = hist.length > 1 && prim[campo] ? Math.round((ult[campo] - prim[campo]) / prim[campo] * 100) : null;
        return `<div class="num-cli"><strong data-contar="${ult[campo]}">${fmt(ult[campo])}</strong><small>${rot}</small>${base != null ? `<span class="var ${base >= 0 ? "sobe" : "desce"}">${base >= 0 ? "▲ +" : "▼ "}${base}% desde ${mesBR(prim.mes)}</span>` : ""}</div>`;
      };
      const ids = (c.reels || []).map(reelId).filter(Boolean);
      alvo.innerHTML = `
        <section class="topo-pagina cliente-topo">
          <div class="wrap">
            <a class="link-seta volta" href="/clientes/">← Todos os clientes</a>
            <div class="cli-cab">${avatar(c, " grande")}
              <div><span class="tag">${esc(c.segmento || "Cliente")}</span><h1>${esc(c.nome)}</h1>
              ${c.instagram ? `<a class="link-seta" href="https://www.instagram.com/${esc(c.instagram)}/" target="_blank" rel="noopener">@${esc(c.instagram)} no Instagram →</a>` : ""}</div></div>
            ${c.descricao ? `<p class="cli-desc">${esc(c.descricao)}</p>` : ""}
            ${(c.servicos || []).length ? `<div class="chips claros">${c.servicos.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}
          </div>
        </section>
        ${ult ? `<section style="padding-top:0"><div class="wrap"><div class="titulo"><span class="tag">Resultados</span><h2>Números de ${mesBR(ult.mes)}</h2></div>
          <div class="nums-cli">${cresc("seguidores", "seguidores")}${cresc("alcance", "de alcance")}${cresc("mensagens", "mensagens")}</div>
          ${ult.destaque ? `<div class="destaque-cli">✨ ${esc(ult.destaque)}</div>` : ""}</div></section>` : ""}
        ${(() => { const op = [["seguidores", "Seguidores"], ["alcance", "Alcance"], ["mensagens", "Mensagens"]].filter(([k]) => hist.filter(r => r[k] != null).length >= 2);
          return op.length ? `<section style="padding-top:0"><div class="wrap"><div class="titulo"><span class="tag">Evolução</span><h2>Mês a mês</h2></div>
          <div class="graf-box revela"><div class="graf-abas">${op.map(([k, n], i) => `<button type="button" data-graf="${k}" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
          ${op.map(([k], i) => `<div class="graf-painel" data-painel="${k}" ${i ? "hidden" : ""}>${grafico(hist, k)}</div>`).join("")}</div></div></section>` : ""; })()}
        ${ids.length ? `<section style="padding-top:0"><div class="wrap"><div class="titulo"><span class="tag">Vídeos</span><h2>Reels que fizemos</h2></div>
          <div class="reels">${ids.map(r => `<div class="reel-emb"><blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/${r}/" data-instgrm-version="14"><a href="https://www.instagram.com/reel/${r}/" target="_blank" rel="noopener">Assistir no Instagram</a></blockquote></div>`).join("")}</div></div></section>` : ""}`;
      revelar(alvo); contar(alvo); carregarReels();
      alvo.querySelectorAll("[data-graf]").forEach(b => b.onclick = () => {
        alvo.querySelectorAll("[data-graf]").forEach(x => x.setAttribute("aria-pressed", x === b));
        alvo.querySelectorAll("[data-painel]").forEach(p => { p.hidden = p.dataset.painel !== b.dataset.graf; if (!p.hidden) { const l = p.querySelector(".graf-linha"); l.style.animation = "none"; l.offsetWidth; l.style.animation = ""; } });
      });
    }
  });

  // formulário de contato -> WhatsApp
  const form = document.getElementById("form-contato");
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const msg = [`Oi! Vim pelo site da BR Comunicações.`, `Nome: ${v("c-nome")}`, v("c-negocio") && `Negócio: ${v("c-negocio")}`, v("c-insta") && `Instagram: ${v("c-insta")}`, `Procuro: ${v("c-servico")}`, v("c-msg") && `Mensagem: ${v("c-msg")}`].filter(Boolean).join("\n");
    window.open(zap(msg), "_blank", "noopener");
  };
})();
