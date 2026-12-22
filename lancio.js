/* Toc toc: il lancio di luca-scainelli.it sugli altri siti di Luca.
   Un vampiro entra solo se lo inviti, quindi bussa e aspetta.
   Si accende e si spegne da solo tra INIZIO e FINE. Anteprima: aggiungi ?toctoc all'indirizzo.
   Per fermarlo ovunque basta anticipare FINE. */
(() => {
  const INIZIO = Date.parse('2027-01-01T00:00:00+01:00');
  const FINE = Date.parse('2027-01-07T00:00:00+01:00');
  const CASA = 'https://luca-scainelli.it/';

  const SITI = {
    'errantedelgusto.it': ['errantedelgusto', 'L’Errante ha una casa nuova. Mi inviti a raccontartela?'],
    'vampiriitaliani.it': ['vampiriitaliani', 'Sono il fondatore. Ma un vampiro entra solo se lo inviti.'],
    'aglioteca.it': ['aglioteca', 'Sono un vampiro, e l’aglio non mi ferma. Mi fai entrare?'],
    'statigeneralideivampiri.it': ['statigenerali', 'C’è un vampiro fuori dall’aula. Lo fate entrare?'],
    'baciamidopo.it': ['baciamidopo', 'Niente baci, per ora. Mi fai entrare?'],
  };

  const prova = new URLSearchParams(location.search).has('toctoc');
  const ora = Date.now();
  if (!prova && (ora < INIZIO || ora >= FINE)) return;

  const sito = SITI[location.hostname.replace(/^www\./, '')] || (prova && SITI['vampiriitaliani.it']);
  if (!sito) return;
  const [nome, frase] = sito;

  const CHIAVE = 'toctoc-2027';
  const ricorda = () => { try { localStorage.setItem(CHIAVE, '1'); } catch {} };
  try { if (!prova && localStorage.getItem(CHIAVE)) return; } catch {}

  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const meta = `${CASA}?utm_source=${nome}&utm_medium=toctoc&utm_campaign=lancio-2027`;

  const STILE = `
    :host{all:initial}
    *{box-sizing:border-box;margin:0}
    .porta{position:fixed;z-index:2147483000;right:max(24px,env(safe-area-inset-right));bottom:0;width:300px;padding:44px 28px 24px;
      background:#1b0d13;color:#f5ecd8;border:10px solid #5b2039;border-bottom:0;border-radius:150px 150px 0 0;
      font:19px/1.35 Grenze,Georgia,serif;text-align:center;box-shadow:0 0 40px #0008;
      transform:translateY(105%);transition:transform .7s cubic-bezier(.2,.8,.2,1)}
    .porta.su{transform:none}
    .porta.toc{animation:toc .9s .75s}
    @keyframes toc{0%,30%,60%,100%{translate:0 0}8%{translate:-5px 0 }16%{translate:4px 0}38%{translate:-5px 0}46%{translate:4px 0}}
    svg{display:block;width:150px;height:auto;margin:0 auto;overflow:visible}
    .palpebra{transform-box:fill-box;transform-origin:center;animation:batti 5s 2.5s infinite}
    @keyframes batti{0%,94%,100%{transform:none}97%{transform:scaleY(.06)}}
    h2{font:600 46px/1 "Grenze Gotisch",Georgia,serif;margin:16px 0 8px;color:#f5ecd8}
    .fai{display:grid;gap:4px;margin-top:16px}
    a,button{font:600 19px/1.2 Grenze,Georgia,serif;min-height:46px;cursor:pointer;border-radius:4px}
    a{display:grid;place-items:center;background:#f4de2b;color:#22121a;text-decoration:none}
    a:hover{background:#fff06a}
    button{background:none;border:0;color:#f5ecd8;text-decoration:underline;text-underline-offset:.2em}
    :focus-visible{outline:3px solid #f4de2b;outline-offset:3px}
    .buio{--x:50%;--y:50%;position:fixed;inset:0;z-index:2147483001;pointer-events:none;background:#1b0d13;border-radius:0;
      clip-path:circle(0 at var(--x) var(--y));transition:clip-path .75s cubic-bezier(.6,0,.8,.4)}
    .buio.su{clip-path:circle(150vmax at var(--x) var(--y))}
    @media(max-width:600px){
      .porta{left:10px;right:10px;width:auto;padding:18px 18px calc(12px + env(safe-area-inset-bottom));border-width:7px;border-radius:70px 70px 0 0;
        display:grid;grid-template-columns:96px 1fr;gap:0 16px;text-align:left;font-size:18px;line-height:1.25}
      svg{width:96px;align-self:center;margin:0}
      h2{font-size:34px;margin:0 0 2px}
      .fai{grid-column:1/-1;grid-template-columns:1fr 1fr;margin-top:12px}
    }
    @media(prefers-reduced-motion:reduce){.porta,.buio{transition:none}.porta.toc,.palpebra{animation:none}}`;

  const HTML = `
    <section class="porta" aria-label="Toc toc: il nuovo sito di Luca Scainelli">
      <svg viewBox="0 0 120 50" aria-hidden="true">
        <g class="palpebra" fill="#f5ecd8"><circle cx="35" cy="27" r="16"/><circle cx="85" cy="27" r="16"/>
          <g class="occhi" fill="#120d10"><circle cx="35" cy="27" r="6.5"/><circle cx="85" cy="27" r="6.5"/></g></g>
        <g fill="none" stroke="#f4de2b" stroke-width="6"><path d="M6 7h108M2 18h14M104 18h14"/><circle cx="35" cy="27" r="19"/><circle cx="85" cy="27" r="19"/></g>
      </svg>
      <div><h2>Toc toc.</h2><p></p></div>
      <div class="fai"><a href="${meta}">Entra pure</a><button type="button">Non stanotte</button></div>
    </section>
    <div class="buio"></div>`;

  const carattere = (famiglia, file, peso) => {
    const f = new FontFace(famiglia, `url(${CASA}font/${file}) format("woff2")`, { weight: peso });
    document.fonts.add(f);
    return f.load().catch(() => {});
  };

  function bussa() {
    const ospite = document.createElement('div');
    const radice = ospite.attachShadow({ mode: 'open' });
    radice.innerHTML = `<style>${STILE}</style>${HTML}`;
    const $ = (s) => radice.querySelector(s);
    const porta = $('.porta'), buio = $('.buio'), occhi = $('.occhi'), entra = $('a');
    $('p').textContent = frase;
    document.body.append(ospite);
    // Se la pagina è più larga dello schermo, il telefono sposta il fondo più in basso
    const vv = window.visualViewport;
    if (vv && innerWidth > document.documentElement.clientWidth && innerWidth < 600) porta.style.bottom = `${Math.max(0, innerHeight - vv.height)}px`;
    porta.getBoundingClientRect();
    porta.classList.add('su', 'toc');

    // Gli occhi seguono chi guarda
    const guarda = (e) => {
      const r = occhi.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1, passo = Math.min(7, d / 25);
      occhi.setAttribute('transform', `translate(${(dx / d) * passo} ${(dy / d) * passo})`);
    };
    if (!calmo) addEventListener('pointermove', guarda, { passive: true });

    const via = () => {
      ricorda();
      removeEventListener('pointermove', guarda);
      removeEventListener('keydown', esc);
      porta.classList.remove('su');
      setTimeout(() => ospite.remove(), 800);
    };
    const esc = (e) => { if (e.key === 'Escape') via(); };
    addEventListener('keydown', esc);
    $('button').addEventListener('click', via);

    entra.addEventListener('click', (e) => {
      ricorda();
      if (calmo || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      const r = $('svg').getBoundingClientRect();
      buio.style.setProperty('--x', `${r.left + r.width * 0.29}px`);
      buio.style.setProperty('--y', `${r.top + r.height * 0.54}px`);
      buio.getBoundingClientRect();
      buio.classList.add('su');
      setTimeout(() => { location.href = meta; }, 780);
    });
    // Chi torna indietro ritrova la pagina, non il buio
    addEventListener('pageshow', (e) => { if (e.persisted) ospite.remove(); });
  }

  const parti = () => {
    const pronti = Promise.all([
      carattere('Grenze Gotisch', 'grenze-gotisch-latin-wght-normal.woff2', '100 900'),
      carattere('Grenze', 'grenze-latin-400-normal.woff2', '400'),
      carattere('Grenze', 'grenze-latin-600-normal.woff2', '600'),
    ]);
    setTimeout(() => Promise.race([pronti, new Promise((ok) => setTimeout(ok, 2000))]).then(bussa), prova ? 800 : 5000);
  };
  if (document.readyState === 'complete') parti(); else addEventListener('load', parti);
})();
