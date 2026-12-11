/* ==========================================================================
   João Vitor — portfólio
   Hero (digitação + vitrine), faixa de nichos, revelação no scroll,
   texto do "Sobre" acendendo e o modal dos cases.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------ Dados */

  // Vitrine do hero: cada nicho digitado mostra o projeto correspondente.
  const NICHES = [
    { text: 'a sua clínica.', name: 'Odonto Prime', kind: 'Landing page', concept: false, host: 'odontoprimejlle.com', url: 'https://odontoprimejlle.com', glow: 'rgba(200,162,106,0.42)', dir: 'odonto' },
    { text: 'a sua barbearia.', name: 'Grimm Barbershop', kind: 'Website', concept: false, host: 'grimmbarbershop.com', url: 'https://grimmbarbershop.com', glow: 'rgba(212,165,60,0.40)', dir: 'grimm' },
    { text: 'o seu escritório.', name: 'Vivian Andrade Advocacia', kind: 'Landing page', concept: false, host: 'vivianandrade.com.br', url: 'https://vivianandrade.com.br', glow: 'rgba(226,87,43,0.40)', dir: 'vivian' },
    { text: 'a sua confeitaria.', name: 'Encomendinha', kind: 'SaaS / Sistema', concept: false, host: 'encomendinha.com.br', url: 'https://encomendinha.com.br', glow: 'rgba(224,69,123,0.42)', dir: 'encomendinha' },
    { text: 'o seu restaurante.', name: 'Casa Olga', kind: 'Website de restaurante', concept: true, host: 'projeto conceito', url: 'https://papayawhip-worm-794125.hostingersite.com/', glow: 'rgba(185,165,138,0.34)', dir: 'casa-olga' }
  ];

  // Cases completos (abrem no modal). As imagens ficam em assets/img/<dir>/.
  const CASES = [
    {
      name: 'Encomendinha', type: 'SaaS / Sistema', year: '2026', rel: 'Produto próprio',
      url: 'https://encomendinha.com.br', host: 'encomendinha.com.br', dir: 'encomendinha',
      glow: 'rgba(224,69,123,0.36)', glowSoft: 'rgba(224,69,123,0.16)',
      phrase: 'Assinatura mensal que dá a cada confeiteira um link de encomendas com a cara da loja.',
      what: 'Plataforma com assinatura mensal que dá a cada confeiteira um link de encomendas com a cara da loja: cardápio, carrinho, sinal pago no Pix e painel para organizar a produção.',
      who: 'Confeiteiras que vendem por encomenda e hoje controlam tudo pelo WhatsApp, no caderno e na memória.',
      goal: 'Organizar a encomenda do pedido à produção e vender o produto 100% online, com teste grátis e cobrança recorrente.',
      challenge: 'Pedido que some no meio da conversa, cliente que desiste, duas encomendas no mesmo horário. E o produto precisava ser vendido 100% online, com teste grátis e cobrança recorrente.',
      points: [
        'Vitrine com link na bio, pensada para o celular: tamanhos, sabores e fotos.',
        'Sinal no Pix, com o comprovante indo para o WhatsApp já com os itens.',
        'Painel com status, aviso de pedido novo no celular e agenda que soma a produção do dia.',
        'Assinatura com 10 dias grátis e acesso liberado ou bloqueado conforme o pagamento.'
      ],
      g1: ['vitrine-desktop', 'Vitrine de uma loja na Encomendinha, no computador'],
      g2: ['painel', 'Painel de pedidos da Encomendinha, no computador'],
      p1: ['app-pix', 'Tela de pagamento do sinal no Pix, no celular'],
      p2: ['app-agenda', 'Agenda de produção, no celular'],
      result: 'No ar em domínio próprio, com cobrança recorrente funcionando em produção e loja de demonstração aberta.',
      extra: 'Construí de ponta a ponta: vitrine, painel, cobrança, landing page de vendas, e-mails e criativos de anúncio.',
      stack: 'Next.js · Supabase · Vercel · Asaas'
    },
    {
      name: 'Grimm Barbershop', type: 'Website', year: '2026', rel: 'Cliente',
      url: 'https://grimmbarbershop.com', host: 'grimmbarbershop.com', dir: 'grimm',
      glow: 'rgba(212,165,60,0.32)', glowSoft: 'rgba(212,165,60,0.14)',
      phrase: 'Site oficial de uma barbearia de padrão alto em Joinville, com o agendamento a um toque em qualquer ponto da página.',
      what: 'Site oficial de uma barbearia de padrão alto em Joinville: serviços, valores, clube de assinatura (GRIMM Barber Club), galeria de cortes filtrável, avaliações e dúvidas frequentes.',
      who: 'A clientela fiel da barbearia e quem procura uma barbearia em Joinville.',
      goal: 'Levar a identidade forte do espaço para o online e deixar o agendamento a um toque em qualquer ponto da página.',
      challenge: 'Clientela fiel e identidade forte, mas nada online à altura. O agendamento (AppBarber) precisava estar a um toque em qualquer ponto da página.',
      points: [
        'Preto e dourado como o espaço físico, com tipografia condensada em caixa alta.',
        'Barra fixa no celular com Agendar + WhatsApp.',
        'Plano mensal (GRIMM Barber Club) com seção própria.',
        'Galeria separada por estilo: degradê, barba e freestyle.'
      ],
      g1: ['valores', 'Seção de valores do site Grimm Barbershop, no computador'],
      g2: ['trabalhos', 'Galeria de cortes do site Grimm Barbershop, no computador'],
      p1: ['mobile-valores', 'Valores da Grimm Barbershop, no celular'],
      p2: ['mobile-diferenciais', 'Diferenciais da Grimm Barbershop, no celular'],
      result: 'Publicado em domínio próprio, com SEO local configurado: título, descrição e sitemap.'
    },
    {
      name: 'Odonto Prime', type: 'Landing page', year: '2026', rel: 'Cliente',
      url: 'https://odontoprimejlle.com', host: 'odontoprimejlle.com', dir: 'odonto',
      glow: 'rgba(200,162,106,0.32)', glowSoft: 'rgba(200,162,106,0.14)',
      phrase: 'Landing page de uma clínica odontológica em Joinville, feita para passar confiança com a sobriedade que a área exige.',
      what: 'Landing page de uma clínica odontológica em Joinville: especialidades, estrutura, equipe com nome e registro no CRO, avaliações do Google e agendamento pelo WhatsApp.',
      who: 'Pacientes que procuram uma clínica odontológica em Joinville.',
      goal: 'Passar confiança e levar ao agendamento pelo WhatsApp.',
      challenge: 'Em saúde, a decisão passa por confiança, com a sobriedade que o Código de Ética Odontológica exige.',
      points: [
        'Marfim, dourado e marrom, longe do “azul de hospital”.',
        'Serifa elegante e muito respiro.',
        'A página responde em sequência: o que fazem, como é o espaço, quem atende, como marcar.',
        'Equipe com nome e registro no CRO, avaliações do Google e agendamento pelo WhatsApp.'
      ],
      g1: ['especialidades', 'Seção de especialidades da Odonto Prime, no computador'],
      g2: ['equipe', 'Seção de equipe da Odonto Prime, no computador'],
      p1: ['mobile-equipe', 'Equipe da Odonto Prime, no celular'],
      p2: ['mobile-agendamento', 'Agendamento da Odonto Prime, no celular'],
      result: 'No ar em odontoprimejlle.com, com o agendamento pelo WhatsApp a um toque do paciente.'
    },
    {
      name: 'Vivian Andrade Advocacia', type: 'Landing page', year: '2026', rel: 'Cliente',
      url: 'https://vivianandrade.com.br', host: 'vivianandrade.com.br', dir: 'vivian',
      glow: 'rgba(226,87,43,0.32)', glowSoft: 'rgba(226,87,43,0.14)',
      phrase: 'Site de uma advogada criminal com foco em execução penal, construído dentro das regras da OAB.',
      what: 'Site de uma advogada criminal com foco em execução penal, em Joinville/SC.',
      who: 'Principalmente mulheres com marido ou filho preso e pessoas que respondem a processo penal.',
      goal: 'Ser claro, acolhedor e sem juridiquês, dentro das regras de publicidade da OAB.',
      challenge: 'A publicidade na advocacia é regulada (Provimento 205/2021 da OAB): sem depoimentos, sem notas, sem promessa de resultado, sem “consulta grátis”. Os recursos clássicos de conversão não podiam ser usados.',
      points: [
        'Prova social trocada por credenciais sóbrias: OAB, pós-graduação e comissão da OAB.',
        'Foto da advogada dissolvendo no grafite do hero.',
        'Áreas de atuação explicadas em linguagem simples, com dúvidas frequentes.',
        'Formulário de contato com plano B pelo WhatsApp.'
      ],
      g1: ['atuacao', 'Áreas de atuação do site Vivian Andrade Advocacia, no computador'],
      g2: ['duvidas', 'Dúvidas frequentes do site Vivian Andrade Advocacia, no computador'],
      p1: ['mobile-atuacao', 'Áreas de atuação, no celular'],
      p2: ['mobile-duvidas', 'Dúvidas frequentes, no celular'],
      result: 'No ar em vivianandrade.com.br, construído dentro das regras da OAB, com formulário de contato e plano B pelo WhatsApp.'
    }
  ];

  const img = (dir, name) => 'assets/img/' + dir + '/' + name + '.webp';
  const pad = (n) => String(n).padStart(2, '0');
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = motionQuery.matches;

  /* ------------------------------------------------------------------ Nav */
  const nav = $('[data-nav]');
  const onScrollNav = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------ Hero: vitrine */
  const deskBox = $('[data-sc-desk]');
  const mobBox = $('[data-sc-mob]');
  const glowBox = $('[data-sc-glows]');
  const tabsBox = $('[data-sc-tabs]');
  const typedEl = $('[data-typed]');

  const desks = [], mobs = [], glows = [], tabs = [];
  NICHES.forEach((n, i) => {
    const d = new Image();
    d.className = 'layer';
    d.src = img(n.dir, 'desktop');
    d.decoding = 'async';
    d.alt = '';
    deskBox.appendChild(d); desks.push(d);

    const m = new Image();
    m.className = 'layer';
    m.src = img(n.dir, 'mobile');
    m.decoding = 'async';
    m.alt = '';
    mobBox.appendChild(m); mobs.push(m);

    const g = document.createElement('div');
    g.className = 'showcase__glow';
    g.setAttribute('aria-hidden', 'true');
    g.style.setProperty('--glow', n.glow);
    glowBox.appendChild(g); glows.push(g);

    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'showcase__tab';
    b.setAttribute('aria-label', 'Mostrar ' + n.name);
    b.innerHTML = '<span></span>';
    b.addEventListener('click', () => go(i));
    tabsBox.appendChild(b); tabs.push(b);
  });

  let idx = 0;
  function showProject(i) {
    const n = NICHES[i];
    desks.forEach((el, k) => {
      el.classList.toggle('is-on', k === i);
      el.alt = k === i ? 'Print do site ' + n.name + ' no computador' : '';
      if (k === i) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
    });
    mobs.forEach((el, k) => el.classList.toggle('is-on', k === i));
    glows.forEach((el, k) => el.classList.toggle('is-on', k === i));
    tabs.forEach((el, k) => el.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
    $('[data-sc-count]').textContent = pad(i + 1) + ' / ' + pad(NICHES.length);
    $('[data-sc-name]').textContent = n.name;
    $('[data-sc-kind]').textContent = n.kind;
    $('[data-sc-host]').textContent = n.host;
    $('[data-sc-live]').classList.toggle('is-hidden', n.concept);
    $('[data-sc-concept]').classList.toggle('is-hidden', !n.concept);
    $$('[data-sc-link]').forEach((a) => { a.href = n.url; });
  }

  /* ------------------------------------------------------------------ Hero: digitação */
  const HOLD = 2600;
  let timer = null;

  function restart() {
    clearTimeout(timer);
    if (reduced) return;
    timer = setTimeout(erase, HOLD);
  }
  function erase() {
    const s = typedEl.textContent;
    if (s.length > 0) {
      typedEl.textContent = s.slice(0, -1);
      timer = setTimeout(erase, 26);
    } else {
      idx = (idx + 1) % NICHES.length;
      showProject(idx);
      timer = setTimeout(type, 280);
    }
  }
  function type() {
    const full = NICHES[idx].text;
    const s = typedEl.textContent;
    if (s.length < full.length) {
      typedEl.textContent = full.slice(0, s.length + 1);
      timer = setTimeout(type, 50 + Math.random() * 45);
    } else {
      timer = setTimeout(erase, HOLD);
    }
  }
  function go(i) {
    clearTimeout(timer);
    idx = i;
    typedEl.textContent = NICHES[i].text;
    showProject(i);
    restart();
  }

  showProject(0);
  restart();

  /* ------------------------------------------------------------------ Flutuação + faixa de nichos */
  const floatEl = $('[data-float]');
  const track = $('[data-marquee]');
  let marqueeX = 0;
  let marqueePaused = false;

  if (track) {
    // Repete os itens até a faixa ter pelo menos 2x a largura da tela (o loop usa metade).
    // Com "reduzir movimento" a faixa fica escondida (largura 0), por isso o limite de voltas.
    const original = track.innerHTML;
    track.innerHTML = original + original;
    for (let i = 0; i < 6 && track.scrollWidth < window.innerWidth * 2 + 200; i++) track.innerHTML += original + original;
    track.addEventListener('mouseenter', () => { marqueePaused = true; });
    track.addEventListener('mouseleave', () => { marqueePaused = false; });
  }

  let last = performance.now();
  function frame(t) {
    const dt = Math.min(64, t - last);
    last = t;
    if (!reduced) {
      if (floatEl) floatEl.style.transform = 'translate3d(0,' + (Math.sin(t / 1500) * 7).toFixed(2) + 'px,0)';
      if (track) {
        if (!marqueePaused) marqueeX -= dt * 0.05;
        const half = track.scrollWidth / 2;
        if (half > 0 && -marqueeX >= half) marqueeX += half;
        track.style.transform = 'translate3d(' + marqueeX.toFixed(2) + 'px,0,0)';
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ------------------------------------------------------------------ Revelação no scroll */
  const revealEls = $$('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    requestAnimationFrame(() => revealEls.forEach((el) => io.observe(el)));
  }

  /* ------------------------------------------------------------------ Sobre: palavras acendem no scroll */
  const words = $('[data-words]');
  if (words) {
    const parts = words.textContent.trim().split(/\s+/);
    words.innerHTML = parts.map((w) => '<span class="w">' + w + '</span>').join(' ');
    const spans = $$('.w', words);
    const light = () => {
      const r = words.getBoundingClientRect();
      const vh = window.innerHeight;
      // começa a acender quando o texto entra em 85% da tela e termina em 40%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.45)));
      const lit = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle('is-lit', i < lit));
    };
    window.addEventListener('scroll', light, { passive: true });
    window.addEventListener('resize', light);
    light();
  }

  /* ------------------------------------------------------------------ Modal dos cases */
  const modal = $('[data-modal]');
  const closeBtn = $('[data-close-case]', modal);
  let caseIdx = null;
  let lastFocus = null;

  function fillCase(i) {
    const c = CASES[i];
    const set = (key, value) => $$('[data-m="' + key + '"]', modal).forEach((el) => { el.textContent = value || ''; });
    set('crumb', '// case ' + pad(i + 1));
    set('name', c.name);
    set('type', c.type);
    set('year', c.year);
    set('rel', c.rel);
    set('phrase', c.phrase);
    set('host', c.host);
    set('what', c.what);
    set('who', c.who);
    set('goal', c.goal);
    set('challenge', c.challenge);
    set('result', c.result);
    set('extra', c.extra);
    set('stack', c.stack);
    set('next', CASES[(i + 1) % CASES.length].name);
    $('[data-m="extra"]', modal).hidden = !c.extra;
    $('[data-m="stack"]', modal).hidden = !c.stack;
    $('[data-m-link]', modal).href = c.url;

    $('[data-m-glow]', modal).style.setProperty('--glow', c.glow);
    modal.style.setProperty('--glow-soft', c.glowSoft);

    const imgs = {
      desk: ['desktop', 'Print da página inicial de ' + c.name + ' no computador'],
      mob: ['mobile', 'Print de ' + c.name + ' no celular'],
      g1: c.g1, g2: c.g2, p1: c.p1, p2: c.p2
    };
    Object.keys(imgs).forEach((k) => {
      const el = $('[data-m-img="' + k + '"]', modal);
      el.src = img(c.dir, imgs[k][0]);
      el.alt = imgs[k][1];
      el.decoding = 'async';
    });

    $('[data-m-points]', modal).innerHTML = c.points.map((t, k) =>
      '<li><span class="points__n">' + pad(k + 1) + '</span><span class="points__t">' + t + '</span></li>'
    ).join('');

    modal.scrollTop = 0;
  }

  function openCase(i) {
    lastFocus = document.activeElement;
    caseIdx = i;
    fillCase(i);
    document.documentElement.style.overflow = 'hidden';
    modal.hidden = false;
    modal.classList.remove('is-shown');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      modal.classList.add('is-shown');
      closeBtn.focus({ preventScroll: true });
    }));
  }
  function closeCase() {
    caseIdx = null;
    modal.classList.remove('is-shown');
    modal.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  $$('[data-open-case]').forEach((b) => b.addEventListener('click', () => openCase(Number(b.dataset.openCase))));
  closeBtn.addEventListener('click', closeCase);
  $('[data-next-case]', modal).addEventListener('click', () => {
    caseIdx = (caseIdx + 1) % CASES.length;
    fillCase(caseIdx);
    closeBtn.focus({ preventScroll: true });
  });

  window.addEventListener('keydown', (e) => {
    if (caseIdx == null) return;
    if (e.key === 'Escape') { e.preventDefault(); closeCase(); return; }
    if (e.key === 'Tab') {
      const f = $$('a[href], button:not([disabled])', modal);
      if (!f.length) return;
      const first = f[0];
      const lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      else if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------------------------ Troca de "reduzir movimento" com a página aberta */
  motionQuery.addEventListener('change', () => {
    reduced = motionQuery.matches;
    if (reduced) {
      if (floatEl) floatEl.style.transform = 'none';
      if (track) track.style.transform = 'none';
      typedEl.textContent = NICHES[idx].text;
      revealEls.forEach((el) => el.classList.add('is-in'));
    }
    restart();
  });
})();
