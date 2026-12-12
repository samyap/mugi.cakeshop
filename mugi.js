/* Mugi Cake Shop: content, languages, ordering and all scroll effects.
   Effects (GSAP + ScrollTrigger, bundled in /vendor): kinetic headlines, sprinkle particles, parallax cakes,
   pinned hero that zooms into the cake, circle mask into the menu, horizontal menu on vertical scroll with
   pop-in cards and a scrubbed progress bar, chocolate icing that drips with scroll (liquid + shape morph),
   a morphing blob, a sticky "how to order", a mask-reveal photo, parallax gallery columns and a sprinkle burst.
   With "reduce motion" or without GSAP the page stays a normal page. */
const WA_NUMBER = "60146551155";
const CAKES = [
 {img:'p1', p:'RM99.90', tag:'new', en:['Matcha Mochi','Smooth matcha cream piped in a swirl, with soft mochi pieces on top.'], ms:['Mochi Matcha','Krim matcha lembut berpusar, dengan kepingan mochi di atas.'], zh:['抹茶麻糬','顺滑抹茶奶油挤成漩涡，铺上软糯麻糬。']},
 {img:'p2', p:'RM99.90', tag:'new', en:['Mango Mochi','Light mango cream with chewy mochi cubes and a sunny mango finish.'], ms:['Mochi Mangga','Krim mangga ringan dengan kiub mochi kenyal dan hiasan mangga.'], zh:['芒果麻糬','轻盈芒果奶油，配Q弹麻糬丁与芒果。']},
 {img:'p3', p:'RM99.90', tag:'signature', en:['Chocolate Mousse','Rich chocolate mousse topped with fresh berries and chocolate curls.'], ms:['Mousse Coklat','Mousse coklat pekat dengan beri segar dan gulungan coklat.'], zh:['巧克力慕斯','浓郁巧克力慕斯，配新鲜莓果和巧克力卷。']},
 {img:'p4', p:'RM99.90', en:['Berry Entremet','A glossy berry-glazed entremet finished with figs, nuts and berries.'], ms:['Entremet Beri','Entremet bersalut beri berkilat dengan buah tin, kacang dan beri.'], zh:['莓果慕斯蛋糕','亮面莓果淋面，点缀无花果、坚果和莓果。']},
 {img:'p5', p:'RM99.90', en:['Mixed Berry Entremet','A smooth vanilla entremet crowned with mixed berries and hazelnuts.'], ms:['Entremet Beri Campur','Entremet vanila lembut dengan beri campuran dan hazelnut.'], zh:['综合莓果慕斯','香草慕斯蛋糕，铺满综合莓果和榛果。']},
 {img:'p6', p:'RM199.90', from:true, tag:'custom', en:['Designer Cake','A one-of-a-kind cake designed around your theme, colours and message.'], ms:['Kek Tempahan','Kek unik direka ikut tema, warna dan mesej anda.'], zh:['定制蛋糕','根据您的主题、颜色和祝福语设计的独一无二蛋糕。']},
 {img:'p7', p:'RM99.90', en:['Tiramisu Berry','Heart-shaped tiramisu with mascarpone cream, cocoa and fresh berries.'], ms:['Tiramisu Beri','Tiramisu berbentuk hati dengan krim mascarpone, koko dan beri segar.'], zh:['莓果提拉米苏','心形提拉米苏，马斯卡彭奶油、可可与新鲜莓果。']},
 {img:'p8', p:'RM99.90', tag:'best', en:['Lemon Cheesecake','Creamy cheesecake with a bright lemon glaze and candied lemon slices.'], ms:['Kek Keju Lemon','Kek keju berkrim dengan salutan lemon dan hirisan lemon bergula.'], zh:['柠檬芝士蛋糕','绵密芝士蛋糕，配清新柠檬淋面和糖渍柠檬片。']}
];
const T = {
  tag:{new:{en:'New',ms:'Baru',zh:'新品'},signature:{en:'Signature',ms:'Istimewa',zh:'招牌'},custom:{en:'Custom',ms:'Tempahan',zh:'定制'},best:{en:'Best seller',ms:'Paling laris',zh:'畅销'}},
  order:{en:'Order',ms:'Tempah',zh:'订购'}, from:{en:'From ',ms:'Dari ',zh:'起价 '},
  endH:{en:'Something one of a kind?',ms:'Nak sesuatu yang unik?',zh:'想要独一无二的？'},
  endP:{en:'Ask us for a designer cake, made around your theme.',ms:'Minta kek tempahan, direka ikut tema anda.',zh:'向我们定制蛋糕，照您的主题来做。'},
  endB:{en:'Designer cakes',ms:'Kek tempahan',zh:'定制蛋糕'},
  hello:{en:"Hi Mugi, I'd like to order a cake.",ms:'Hi Mugi, saya nak tempah kek.',zh:'你好 Mugi，我想订蛋糕。'},
  design:{en:"Hi Mugi, I'd like a custom designer cake. Theme: ",ms:'Hi Mugi, saya nak tempah kek khas. Tema: ',zh:'你好 Mugi，我想定制蛋糕。主题：'},
  ask:{en:'Hi Mugi, I have a question.',ms:'Hi Mugi, saya ada soalan.',zh:'你好 Mugi，我想咨询一下。'},
  msg:{en:["Hi Mugi, I'd like to order:","Date","Message on cake"],ms:['Hi Mugi, saya nak tempah:','Tarikh','Mesej atas kek'],zh:['你好 Mugi，我想订：','日期','蛋糕上的字']}
};
let lang = 'en';
try { lang = localStorage.getItem('mugiLang') || ((navigator.language || '').startsWith('zh') ? 'zh' : (navigator.language || '').startsWith('ms') ? 'ms' : 'en'); } catch (e) {}
if (!['en', 'ms', 'zh'].includes(lang)) lang = 'en';
const wa = t => 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t);
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FX = !!(window.gsap && window.ScrollTrigger) && !reduce;
document.documentElement.classList.add(FX ? 'fx' : (reduce ? 'reduce' : 'no-fx'));

// Kinetic type: wrap each word (each character for Chinese) so it can rise into place.
function split(el) {
  const text = el.textContent, parts = lang === 'zh' ? [...text] : text.split(/(\s+)/);
  el.innerHTML = parts.map(p => /^\s+$/.test(p) ? p : `<span class="w"><span class="wi">${p.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`).join('');
}

function render() {
  document.documentElement.lang = lang === 'zh' ? 'zh' : lang;
  $$('[data-' + lang + ']').forEach(el => el.innerHTML = el.getAttribute('data-' + lang));
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  $('#track').innerHTML = CAKES.map((c, i) => `<button class="cake" data-i="${i}" type="button">
    <div class="ph">${c.tag ? `<span class="tag">${T.tag[c.tag][lang]}</span>` : ''}<img src="assets/${c.img}.webp" alt="${c.en[0]}" width="1280" height="1280"></div>
    <div class="num">${String(i + 1).padStart(2, '0')}</div><h3>${c[lang][0]}</h3><p>${c[lang][1]}</p>
    <div class="row"><span class="price">${c.from ? T.from[lang] : ''}${c.p}</span><span class="go">${T.order[lang]}</span></div></button>`).join('')
    + `<div class="end-card"><h3>${T.endH[lang]}</h3><p>${T.endP[lang]}</p><a class="btn" href="#designer">${T.endB[lang]}</a></div>`;
  $$('.wa-order').forEach(a => a.href = wa(T.hello[lang]));
  $$('.wa-design').forEach(a => a.href = wa(T.design[lang]));
  $$('.wa-ask').forEach(a => a.href = wa(T.ask[lang]));
  $$('.kt').forEach(split);
}

// ---------- particles: sprinkles in the hero (they shy away from the pointer), a burst in the final call ----------
function sprinkles(canvas, opts) {
  const g = canvas.getContext('2d'), cols = ['#c8325a', '#ffe7a0', '#9fbf6a', '#3a2118', '#ffffff', '#f2a7b9'];
  let W = 0, H = 0, parts = [], running = false;
  const mouse = { x: -999, y: -999 };
  const resize = () => { const dpr = Math.min(2, devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const make = burst => ({ x: burst ? W / 2 + (Math.random() - .5) * 120 : Math.random() * W, y: burst ? H * .7 : Math.random() * H,
    vx: burst ? (Math.random() - .5) * 12 : (Math.random() - .5) * .3, vy: burst ? -Math.random() * 11 - 5 : Math.random() * .5 + .2,
    r: Math.random() * Math.PI, vr: (Math.random() - .5) * .08, l: 7 + Math.random() * 7, c: cols[Math.random() * cols.length | 0] });
  resize(); addEventListener('resize', resize);
  for (let i = 0; i < (opts.count || 0); i++) parts.push(make(false));
  const host = canvas.parentElement;
  host.addEventListener('pointermove', e => { const b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  function draw() {
    g.clearRect(0, 0, W, H);
    for (const p of parts) {
      if (!reduce) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 9000) { const f = (9000 - d2) / 9000; p.vx += dx / 70 * f; p.vy += dy / 70 * f; }
        if (opts.gravity) { p.vy += .25; p.vx *= .985; } else { p.vx *= .96; p.vy = p.vy * .96 + .015 + p.l / 400; }
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        if (!opts.gravity) { if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; } if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; }
      }
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.beginPath();
      if (g.roundRect) g.roundRect(-p.l / 2, -2, p.l, 4, 2); else g.rect(-p.l / 2, -2, p.l, 4);
      g.fill(); g.restore();
    }
    if (opts.gravity) parts = parts.filter(p => p.y < H + 30);
    if (running && !reduce) requestAnimationFrame(draw);
  }
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !running) { running = true; requestAnimationFrame(draw); } else if (!v) running = false; }).observe(canvas);
  draw();
  return { burst(k) { if (reduce) return; for (let i = 0; i < k; i++) parts.push(make(true)); } };
}

// ---------- shape morph: a soft blob that never holds still ----------
function blobPath(t) {
  const n = 8, pts = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, r = 86 + 7 * Math.sin(t * 1.1 + i * 1.7) + 5 * Math.sin(t * .7 + i * 2.9);
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const f = v => v.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) { // Catmull-Rom to Bézier: a smooth closed shape
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}
// ---------- liquid: chocolate icing that drips further as you scroll ----------
const DRIPS = [[60, 26, .55], [190, 34, 1], [330, 22, .4], [470, 30, .8], [610, 40, .95], [790, 24, .5], [930, 36, .85], [1090, 28, .6], [1240, 38, 1], [1380, 22, .45]];
function dripPath(p) {
  const base = 26; let d = `M0 0H1440V${base}`;
  for (let i = DRIPS.length - 1; i >= 0; i--) {
    const [x, w, k] = DRIPS[i], h = w / 2, L = base + 14 + h + 70 * k * p;
    d += `L${x + h + 10} ${base}C${x + h} ${base} ${x + h} ${base + 6} ${x + h} ${base + 12}`
      + `V${L - h}C${x + h} ${L + h * .35} ${x - h} ${L + h * .35} ${x - h} ${L - h}`
      + `V${base + 12}C${x - h} ${base + 6} ${x - h} ${base} ${x - h - 10} ${base}`;
  }
  return d + `L0 ${base}Z`;
}

let ctx = null, confetti = null;
function initFX() {
  if (ctx) ctx.revert();
  $('#dripPath').setAttribute('d', dripPath(FX ? 0 : 1));
  if (!FX) return;
  gsap.registerPlugin(ScrollTrigger);
  ctx = gsap.context(() => {
    // load: kinetic headline, cakes pop in
    gsap.from('#heroH .wi', { yPercent: 115, rotate: 8, duration: 1.1, ease: 'expo.out', stagger: lang === 'zh' ? .05 : .09, delay: .15 });
    gsap.from('.hero .lead, .hero .cta', { y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: .1, delay: .6 });
    gsap.from('#heroCake', { scale: .7, opacity: 0, rotate: -12, duration: 1.3, ease: 'back.out(1.4)', delay: .25 });
    gsap.from('#heroSticker', { scale: 0, rotate: -60, duration: .8, ease: 'back.out(2.2)', delay: 1 });
    gsap.from('.mini', { scale: 0, duration: .9, ease: 'back.out(1.8)', stagger: .08, delay: .5 });

    // hero pinned: cakes drift apart (parallax), headline lifts, zoom into the cake, chocolate circle opens the menu
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=150%', scrub: .8, pin: true } });
    $$('.mini').forEach(m => tl.to(m, { y: -innerHeight * .45 * +m.dataset.speed, x: (m.offsetLeft > innerWidth / 2 ? 1 : -1) * 120, rotate: 30 * +m.dataset.speed, opacity: 0, ease: 'none', duration: .6 }, 0));
    tl.to('.hero-copy', { y: -140, opacity: 0, ease: 'power1.in', duration: .35 }, 0)
      .to('.scrollcue', { opacity: 0, duration: .1 }, 0)
      .to('#heroSticker', { rotate: 200, scale: 0, ease: 'power2.in', duration: .3 }, .05)
      .to('#heroCake', { scale: 3.4, xPercent: innerWidth > 900 ? -25 : 0, yPercent: innerWidth > 900 ? 0 : -20, rotate: 25, ease: 'power2.in', duration: .7 }, .05)
      .to('#sprinkles', { opacity: 0, duration: .3 }, .4)
      .fromTo('#mask', { clipPath: 'circle(0% at 70% 55%)' }, { clipPath: 'circle(150% at 70% 55%)', ease: 'power2.inOut', duration: .45 }, .5)
      .from('#maskH .wi', { yPercent: 120, rotate: 6, stagger: .03, ease: 'power3.out', duration: .3 }, .72)
      .from('#mask p', { opacity: 0, y: 20, duration: .2 }, .85);

    ScrollTrigger.create({ start: 40, end: 'max', onToggle: self => $('#hdr').classList.toggle('solid', self.isActive) });

    // menu: horizontal scroll on vertical scroll; cards pop in; images turn (scrubbed); progress bar
    const track = $('#track'), dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const hs = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#hwrap', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true } });
    gsap.to('#hbar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#hwrap', start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true } });
    $$('.cake').forEach(c => {
      gsap.from(c.querySelector('.ph'), { scale: .55, rotate: -25, ease: 'back.out(1.6)', duration: .9, scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left 96%', toggleActions: 'play none none reverse' } });
      gsap.from(c.querySelectorAll('.num,h3,p,.row'), { y: 30, opacity: 0, stagger: .06, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left 90%', toggleActions: 'play none none reverse' } });
      gsap.to(c.querySelector('.ph img'), { rotate: 35, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left right', end: 'right left', scrub: true } });
    });

    // liquid icing: drips lengthen with scroll
    const drip = { p: 0 };
    gsap.to(drip, { p: 1, ease: 'none', onUpdate: () => $('#dripPath').setAttribute('d', dripPath(drip.p)), scrollTrigger: { trigger: '#drip', start: 'top 95%', end: 'bottom 20%', scrub: .5 } });

    // designer: pop-in, parallax photo, sticker turns with scroll
    gsap.from('#dArt', { scale: .8, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#dArt', start: 'top 80%' } });
    gsap.fromTo('#dImg', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#dArt', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('#dSticker', { rotate: -120, scale: 0 }, { rotate: 14, scale: 1, ease: 'back.out(1.6)', scrollTrigger: { trigger: '#dArt', start: 'top 75%', end: 'center 45%', scrub: .6 } });

    // how to order: the picture stays (sticky); the step in view swaps it
    const steps = $$('.step'), discs = $$('#stage .disc');
    steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'bottom 60%', onToggle: self => { if (!self.isActive) return;
      steps.forEach((x, j) => x.classList.toggle('on', j === i)); discs.forEach((d, j) => d.classList.toggle('on', j === i)); $('#bignum').textContent = i + 1;
      gsap.fromTo('#bignum', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: 'power3.out' }); } }));

    // about: mask opens the photo (scrubbed), chips pop in
    gsap.fromTo('#aboutPh', { clipPath: 'inset(20% 28% 20% 0% round 220px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none', scrollTrigger: { trigger: '#aboutPh', start: 'top 92%', end: 'center 55%', scrub: .6 } });
    gsap.fromTo('#aboutPh img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#aboutPh', start: 'top 92%', end: 'center 55%', scrub: .6 } });
    gsap.from('.feats span', { scale: 0, opacity: 0, stagger: .08, duration: .6, ease: 'back.out(2)', scrollTrigger: { trigger: '.feats', start: 'top 88%' } });

    // gallery: columns at different speeds
    $$('.col').forEach(c => gsap.to(c, { y: +c.dataset.speed * 2, ease: 'none', scrollTrigger: { trigger: '#cols', start: 'top bottom', end: 'bottom top', scrub: true } }));

    // text blocks rise in as they arrive
    $$('.reveal').forEach(el => gsap.from(el.children.length ? el.children : el, { y: 40, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: el, start: 'top 84%' } }));

    // final call: kinetic letters, sprinkle burst
    gsap.from('#finalH .wi', { yPercent: 120, rotate: 12, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#final', start: 'top 65%', onEnter: () => confetti && confetti.burst(140) } });
  });
  ScrollTrigger.refresh();
}

let blobT = 0;
(function blobLoop() { blobT += .012; $('#blobPath').setAttribute('d', blobPath(blobT)); if (!reduce) requestAnimationFrame(blobLoop); })();

$$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.l; try { localStorage.setItem('mugiLang', lang); } catch (e) {} render(); initFX(); });

const modal = $('#modal'), fd = $('#fd'); let cur = 0;
function openCake(i) {
  cur = i; const c = CAKES[i], mi = $('#mi');
  mi.src = 'assets/' + c.img + '.webp'; mi.alt = c.en[0];
  $('#mt').textContent = c[lang][0]; $('#mp').textContent = (c.from ? T.from[lang] : '') + c.p; $('#md').textContent = c[lang][1];
  const t = new Date(); t.setDate(t.getDate() + 1); fd.min = t.toISOString().slice(0, 10);
  modal.classList.add('on'); document.body.style.overflow = 'hidden'; fd.focus();
}
function closeM() { modal.classList.remove('on'); document.body.style.overflow = ''; }
$('#track').addEventListener('click', e => { const c = e.target.closest('.cake'); if (c) openCake(+c.dataset.i); });
$('#mx').onclick = closeM;
modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeM(); });
$('#mf').addEventListener('submit', e => {
  e.preventDefault(); const c = CAKES[cur], L = T.msg[lang], note = $('#fm').value.trim();
  const msg = `${L[0]}\n• ${c[lang][0]} (${(c.from ? T.from[lang] : '') + c.p})\n• ${L[1]}: ${fd.value}` + (note ? `\n• ${L[2]}: ${note}` : '');
  window.open(wa(msg), '_blank', 'noopener');
});
$('#menu').querySelectorAll('a').forEach(a => a.addEventListener('click', () => $('#menu').classList.remove('open')));
if (!FX) $('#hdr').classList.add('solid');
$('#yr').textContent = new Date().getFullYear();
render();
sprinkles($('#sprinkles'), { count: innerWidth < 760 ? 40 : 80 });
confetti = sprinkles($('#confetti'), { count: 0, gravity: true });
initFX();
addEventListener('load', () => FX && ScrollTrigger.refresh());
