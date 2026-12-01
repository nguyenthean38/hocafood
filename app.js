/* Hoca – landing page */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- THÔNG TIN LIÊN HỆ: điền vào đây, mục nào để trống sẽ tự ẩn ---------- */
  const CONTACT = {
    phone: '',     // ví dụ '09xx xxx xxx'
    zalo: '',      // để trống thì dùng số điện thoại ở trên
    email: '',     // nhận yêu cầu báo giá từ biểu mẫu
    address: '',
    map: '',       // link Google Maps, để trống thì tự tìm theo địa chỉ
    facebook: '',  // link đầy đủ
    tiktok: '',    // link đầy đủ
  };

  /* ---------- Nội dung: sửa sản phẩm, lời hứa, món ngon ở đây ---------- */
  const PRODUCTS = [
    { img: 'lap-xuong', name: 'Lạp xưởng tươi hương vị Đài Loan', size: '700g', text: 'Thơm nức, mọng nước. Nướng lên là cả xóm ngó sang.', color: '#CB2821', art: ['sausage', 'chili'] },
    { img: 'dau-hu-ca', name: 'Đậu hũ cá phô mai', size: '500g', text: 'Vỏ vàng giòn, nhân phô mai béo mềm. Thả lẩu hay chiên đều cuốn.', color: '#1F4BA8', art: ['fish', 'cheese'] },
    { img: 'mandu', name: 'Bánh xếp Mandu bạch tuộc phô mai', size: '350g', text: 'Vỏ mỏng, nhân đầy, đúng điệu quán Hàn ngay tại nhà.', color: '#713290', art: ['dumpling', 'steamer'] },
    { img: 'ca-vien', name: 'Cá viên ngon', size: '500g', text: 'Dai mềm, tròn vị. Chiên giòn hay nấu canh đều hợp.', color: '#1E6B2E', art: ['skewer', 'herb'] },
    { img: 'ga-chip', name: 'Chips gà K&U', size: '500g', text: 'Giòn rụm từng miếng, bày ra là hết veo.', color: '#A8231F', art: ['drum', 'bottle'] },
    { img: 'vien-lau', name: 'Viên thả lẩu trứng cá', size: '500g', text: 'Sắc cam bắt mắt, vị béo bùi. Linh hồn của nồi lẩu cuối tuần.', color: '#E2531B', art: ['hotpot', 'lime'] },
    { img: 'thanh-cua', name: 'Thanh surimi hương vị cua', size: '500g', text: 'Ngọt thanh, mềm mượt cho lẩu, gimbap và salad.', color: '#8A2A1D', art: ['crab', 'lime'] },
    { img: 'oc-nhoi', name: 'Ốc nhồi hải sản', size: '500g', text: 'Đậm vị biển, giòn sần sật. Càng nhâm nhi càng cuốn.', color: '#463E96', art: ['shrimp', 'chili'] },
  ];
  const PROMISES = [
    { name: 'Chọn kỹ', tag: 'An toàn', img: 'lap-xuong', bg: '#CB2821', text: 'Nguyên liệu chọn lọc, bao bì và hạn dùng rõ ràng, để bạn yên tâm từ lúc mở gói đến khi dọn lên bàn.' },
    { name: 'Giữ lạnh', tag: 'Bảo quản', img: 'dau-hu-ca', bg: '#C65600', text: 'Hàng được bảo quản đông lạnh để giữ trọn vị ngon cho tới khi vào bếp nhà bạn.' },
    { name: 'Nấu nhanh', tag: 'Tiện lợi', img: 'vien-lau', bg: '#0B5A2B', text: 'Chế biến nhanh, tiết kiệm thời gian, hợp cả bữa cơm nhà lẫn gian bếp đông khách.' },
  ];
  const DISHES = {
    'sui-cao': { t: 'Sủi cảo áp chảo chấm sốt cay', m: '20 phút · 2–3 người', img: 'mon-sui-cao', ing: ['1 gói bánh xếp Mandu', '2 thìa nước tương', '1 thìa giấm, 1 thìa dầu mè', 'Ớt bột, hành lá, mè rang'], how: ['Áp chảo bánh còn đông lạnh với ít dầu tới khi đáy vàng.', 'Thêm nửa chén nước, đậy nắp 5–6 phút cho bánh chín mềm.', 'Mở nắp, để cạn nước rồi áp thêm 1 phút cho giòn lại.', 'Trộn nước tương, giấm, dầu mè, ớt bột làm nước chấm, rắc hành và mè.'], b: 'Hỏi giá bánh xếp', u: 'Bánh xếp Mandu' },
    'ga': { t: 'Cánh gà sốt cay ngọt', m: '30 phút · 3–4 người', img: 'mon-ga', ing: ['500g gà chiên giòn đông lạnh', '3 thìa tương ớt Hàn Quốc', '2 thìa mật ong', 'Tỏi băm, mè rang, ngò'], how: ['Chiên gà ở 170°C hoặc nồi chiên không dầu 180°C tới khi vàng giòn và chín đều.', 'Phi thơm tỏi, cho tương ớt và mật ong vào đun sệt.', 'Đảo nhanh gà với sốt trên lửa vừa.', 'Rắc mè rang và ngò, dùng nóng.'], b: 'Hỏi giá gà chiên', u: 'Gà chiên giòn đông lạnh' },
    'cha-gio': { t: 'Chả giò chiên giòn rụm', m: '15 phút · 2–4 người', img: 'mon-cha-gio', ing: ['1 gói chả giò đông lạnh 400g', 'Dầu chiên', 'Rau sống, bún tươi', 'Nước mắm chua ngọt'], how: ['Không cần rã đông, đun dầu nóng khoảng 160°C.', 'Chiên lửa vừa 6–8 phút, trở đều tay.', 'Tăng lửa phút cuối cho vỏ giòn rồi vớt ra để ráo dầu.', 'Ăn kèm rau sống, bún và nước mắm chua ngọt.'], b: 'Hỏi giá chả giò', u: 'Chả giò đông lạnh' },
  };
  const PINS = [[167, 113], [204, 122], [90, 56], [164, 167], [160, 218], [240, 316], [264, 336], [306, 432], [262, 482], [304, 502], [276, 520], [172, 594], [140, 628]];

  /* ---------- Header & menu ---------- */
  const top = $('#top'); let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    top.classList.toggle('solid', y > innerHeight * 0.75);
    top.classList.toggle('away', y > lastY && y > 300 && menu.hidden);
    lastY = y;
  };
  const menu = $('#menu'), burger = $('.burger');
  const setMenu = open => {
    menu.hidden = !open; burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    document.body.classList.toggle('menu-open', open);
  };
  burger.onclick = () => setMenu(menu.hidden);
  menu.onclick = e => e.target.closest('a') && setMenu(false);
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Dải chữ chạy ---------- */
  $$('[data-dup]').forEach(el => { const h = el.innerHTML; el.innerHTML = `<div>${h}</div>`.repeat(4); });

  /* ---------- Vòng trượt dùng chung ---------- */
  function ring(root, count, onChange) {
    const items = [...root.children]; const n = items.length; let cur = 0, timer;
    const offs = items.map(() => null);
    const draw = () => {
      items.forEach((el, i) => {
        let o = ((i - cur) % n + n) % n; if (o > n / 2) o -= n;
        const jump = offs[i] !== null && Math.abs(o - offs[i]) > 2;
        el.style.transition = jump ? 'none' : '';
        el.style.setProperty('--o', o); el.style.setProperty('--ao', Math.abs(o));
        el.classList.toggle('on', o === 0); el.classList.toggle('far', Math.abs(o) > 2);
        el.setAttribute('aria-hidden', o !== 0);
        offs[i] = o;
      });
      onChange && onChange(cur % count);
    };
    const go = d => { cur = ((cur + d) % n + n) % n; draw(); };
    const play = () => { if (calm) return; clearInterval(timer); timer = setInterval(() => go(1), 4800); };
    const stop = () => clearInterval(timer);
    const box = root.parentElement;
    $('.prev', box).onclick = () => { go(-1); play(); };
    $('.next', box).onclick = () => { go(1); play(); };
    items.forEach((el, i) => el.addEventListener('click', () => { if (swiped) return; if (offs[i]) { go(offs[i]); play(); } }));
    root.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    let sx = null, swiped = false;
    root.addEventListener('pointerdown', e => { sx = e.clientX; swiped = false; });
    addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 45) { swiped = true; go(dx < 0 ? 1 : -1); play(); } });
    box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', play);
    draw(); play();
  }

  /* ---------- Sản phẩm ---------- */
  const R = $('#ring'), sec = $('#san-pham');
  R.innerHTML = PRODUCTS.map(p => `<div class="prod p-${p.img}" style="--c:${p.color}"><img src="assets/products/${p.img}.webp" alt="${p.name} ${p.size}" draggable="false"><svg class="art a1"><use href="#${p.art[0]}"/></svg><svg class="art a2"><use href="#${p.art[1]}"/></svg></div>`).join('');
  const inf = $('.ring-text');
  ring(R, PRODUCTS.length, i => {
    const p = PRODUCTS[i]; sec.style.setProperty('--c', p.color);
    $('h3', inf).textContent = `${p.name} ${p.size}`; $('p', inf).textContent = p.text; $('a', inf).dataset.hoi = `${p.name} ${p.size}`;
    inf.classList.remove('swap'); void inf.offsetWidth; inf.classList.add('swap');
  });

  /* ---------- Lời hứa ---------- */
  const star = '<svg><use href="#star"/></svg>';
  const rv = $('#rv');
  rv.innerHTML = [...PROMISES, ...PROMISES].map(r => `<article style="--bg:${r.bg}"><img src="assets/products/${r.img}.webp" alt="" draggable="false"><header>${star}<b>${r.name}</b></header><p>${r.text}</p><footer>${r.tag}</footer></article>`).join('');
  ring(rv, PROMISES.length);

  /* ---------- Ghim bản đồ ---------- */
  const pin = (x, y, hq) => `<g class="pin${hq ? ' hq' : ''}" style="--d:${(Math.random() * .6).toFixed(2)}s"><g transform="translate(${x} ${y})"><circle r="${hq ? 21 : 14}"/><path transform="scale(${hq ? 1.35 : .9})" d="M0 8C-5 2-6.500-.5-6.500-3.500a6.500 6.500 0 0 1 13 0C6.500-.5 5 2 0 8Z"/><circle class="dot" r="${hq ? 3 : 2}" cy="${hq ? -4.500 : -3}"/></g></g>`;
  $('#pins').innerHTML = PINS.map(p => pin(p[0], p[1])).join('') + pin(204, 560);

  /* ---------- Món ngon ---------- */
  const dlg = $('#dlg');
  $$('.dish').forEach(b => b.onclick = () => {
    const d = DISHES[b.dataset.dish];
    $('img', dlg).src = `assets/img/${d.img}.webp`; $('img', dlg).alt = d.t;
    $('h3', dlg).textContent = d.t; $('.dm', dlg).textContent = d.m;
    $('ul', dlg).innerHTML = d.ing.map(x => `<li>${x}</li>`).join(''); $('ol', dlg).innerHTML = d.how.map(x => `<li>${x}</li>`).join('');
    const a = $('.btn', dlg); a.textContent = d.b; a.dataset.hoi = d.u;
    dlg.showModal();
  });
  dlg.onclick = e => { if (e.target === dlg || e.target.closest('.x,.btn')) dlg.close(); };

  /* ---------- Dải ảnh kéo ngang ---------- */
  const strip = $('#strip'); let drag = null;
  strip.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { drag = { x: e.clientX, s: strip.scrollLeft }; strip.classList.add('grab'); } });
  addEventListener('pointermove', e => { if (drag) strip.scrollLeft = drag.s - (e.clientX - drag.x); });
  addEventListener('pointerup', () => { drag = null; strip.classList.remove('grab'); });
  strip.addEventListener('dragstart', e => e.preventDefault());
  strip.scrollLeft = strip.children[1].offsetLeft - strip.children[0].offsetLeft;

  /* ---------- Liên hệ ---------- */
  const num = s => s.replace(/[^0-9+]/g, '');
  const LINK = {
    phone: CONTACT.phone && 'tel:' + num(CONTACT.phone),
    zalo: (CONTACT.zalo || CONTACT.phone) && 'https://zalo.me/' + num(CONTACT.zalo || CONTACT.phone),
    email: CONTACT.email && 'mailto:' + CONTACT.email,
    address: CONTACT.address && (CONTACT.map || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONTACT.address)),
    facebook: CONTACT.facebook, tiktok: CONTACT.tiktok,
  };
  $$('[data-c]').forEach(el => {
    const k = el.dataset.c; el.hidden = !LINK[k];
    if (!LINK[k] || el.tagName !== 'A') return;
    el.href = LINK[k]; if ('t' in el.dataset) el.textContent = CONTACT[k];
  });

  /* ---------- Biểu mẫu: mở email soạn sẵn ---------- */
  const form = $('#form'), err = $('.err', form), note = form.elements.loi;
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-hoi],[data-loai]'); if (!a) return;
    if (a.dataset.loai) form.elements.loai.value = a.dataset.loai;
    if (a.dataset.hoi && (!note.value || note.value === note.dataset.auto)) note.value = note.dataset.auto = `Tôi muốn hỏi giá: ${a.dataset.hoi}`;
  });
  const fail = t => { err.hidden = false; err.textContent = t; };
  form.onsubmit = e => {
    e.preventDefault(); err.hidden = true;
    const bad = $$('[required]', form).find(i => !i.checkValidity());
    if (bad) { fail(bad.name === 'ten' ? 'Bạn cho Hoca xin tên nhé.' : 'Số điện thoại chưa đúng, bạn kiểm tra lại giúp Hoca.'); bad.focus(); return; }
    if (!CONTACT.email) return fail('Hoca chưa cập nhật email nhận yêu cầu, bạn quay lại sau nhé.');
    const f = new FormData(form);
    const body = `Họ tên: ${f.get('ten')}\nSố điện thoại: ${f.get('sdt')}\nNhu cầu: ${f.get('loai')}\n\n${f.get('loi') || ''}`;
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Yêu cầu báo giá – ' + f.get('ten'))}&body=${encodeURIComponent(body)}`;
  };

  /* ---------- Hiện dần, đếm số, trôi ảnh ---------- */
  const count = el => {
    const to = +el.dataset.count; if (calm) return; const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1300); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in');
    if (e.target.dataset.count) count(e.target);
  }), { threshold: .2 });
  $$('.rise,.tilt,.about-arm,.arm,.dish,.kcard,.map,.strip,.form,[data-count],.doodles').forEach(el => io.observe(el));

  const par = $$('[data-par]');
  const drift = () => par.forEach(el => {
    const r = el.parentElement.getBoundingClientRect(); const k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)) * (innerWidth < 860 ? .35 : 1);
    el.style.setProperty('--py', (k * +el.dataset.par).toFixed(1) + 'px');
  });
  if (!calm) { addEventListener('scroll', () => requestAnimationFrame(drift), { passive: true }); drift(); }

  /* ---------- Chữ lớn chân trang vừa khít bề ngang ---------- */
  const big = $('.bigtype'), bs = $('span', big);
  const fit = () => { big.style.fontSize = '100px'; big.style.fontSize = 100 * (big.clientWidth - 14) / bs.offsetWidth + 'px'; };
  addEventListener('resize', fit); fit(); document.fonts && document.fonts.ready.then(fit);

  $('#yr').textContent = new Date().getFullYear();
  onScroll();
})();
