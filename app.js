(function () {
  'use strict';
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var rnd = function (n) { return Math.floor(Math.random() * n); };
  var pick = function (a) { return a[rnd(a.length)]; };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩','١٠'];
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var G = window.LE = { stars: parseInt(store.get('le-stars') || '0', 10) || 0, name: store.get('le-name') || '' };

  function say(text, lang) {
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang || 'ar-SA'; u.rate = 0.85; u.pitch = 1.15;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  var LN = { 'أ': 'أَلِف', 'ب': 'باء', 'ت': 'تاء', 'ث': 'ثاء', 'ج': 'جيم', 'ح': 'حاء', 'خ': 'خاء', 'د': 'دال', 'ذ': 'ذال', 'ر': 'راء', 'ز': 'زاي', 'س': 'سين', 'ش': 'شين', 'ص': 'صاد', 'ض': 'ضاد', 'ط': 'طاء', 'ظ': 'ظاء', 'ع': 'عين', 'غ': 'غين', 'ف': 'فاء', 'ق': 'قاف', 'ك': 'كاف', 'ل': 'لام', 'م': 'ميم', 'ن': 'نون', 'ه': 'هاء', 'و': 'واو', 'ي': 'ياء' };
  var letterRun = 0;
  /* اسم الحرف، وقفة قصيرة، ثم «مثل» ثم الكلمة */
  function sayLetter(ch, word) {
    var run = ++letterRun;
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var parts = [[LN[ch] || ch, 0.7, 700], ['مثل', 0.85, 350], [word, 0.8, 0]];
      (function go(i) {
        if (run !== letterRun || i >= parts.length) return;
        var u = new SpeechSynthesisUtterance(parts[i][0]);
        u.lang = 'ar-SA'; u.rate = parts[i][1]; u.pitch = 1.1;
        var next = function () { if (run === letterRun) setTimeout(function () { go(i + 1); }, parts[i][2]); };
        u.onend = next; u.onerror = next;
        speechSynthesis.speak(u);
      })(0);
    } catch (e) {}
  }
  function burst(n) {
    var box = document.createElement('div'); box.className = 'burst'; box.setAttribute('aria-hidden', 'true');
    var E = ['⭐', '🌟', '🎈', '🎉', '✨', '💜'];
    for (var i = 0; i < (n || 22); i++) {
      var s = document.createElement('i'); s.textContent = pick(E);
      s.style.left = rnd(96) + '%'; s.style.animationDelay = (Math.random() * 0.5) + 's';
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2200);
  }
  function addStars(n) {
    G.stars += n; store.set('le-stars', String(G.stars)); renderHello();
  }
  function renderHello() {
    var el = $('#hello'), t = '';
    if (G.name) t += 'أهلاً يا ' + G.name;
    if (G.stars) t += (t ? ' · ' : '') + '⭐ ' + G.stars;
    el.textContent = t; el.hidden = !t;
    $$('[data-login]').forEach(function (b) { b.textContent = G.name ? 'تغيير الاسم' : 'تسجيل الدخول'; });
  }
  G.burst = burst; G.say = say; G.sayLetter = sayLetter; G.addStars = addStars; G.pick = pick; G.shuffle = shuffle; G.rnd = rnd; G.AR = AR;

  /* ---------- data ---------- */
  var D = G.data = {
    letters: [
      { b: 'أ', e: '🐰', l: 'أرنب' }, { b: 'ب', e: '🦆', l: 'بطة' }, { b: 'ت', e: '🍎', l: 'تفاحة' },
      { b: 'ث', e: '🦊', l: 'ثعلب' }, { b: 'ج', e: '🐪', l: 'جمل' }, { b: 'ح', e: '🐴', l: 'حصان' },
      { b: 'خ', e: '🐑', l: 'خروف' }, { b: 'د', e: '🐔', l: 'دجاجة' }, { b: 'ز', e: '🦒', l: 'زرافة' },
      { b: 'س', e: '🐟', l: 'سمكة' }, { b: 'ش', e: '☀️', l: 'شمس' }, { b: 'ع', e: '🍇', l: 'عنب' },
      { b: 'ف', e: '🦋', l: 'فراشة' }, { b: 'ق', e: '🌙', l: 'قمر' }, { b: 'ك', e: '📖', l: 'كتاب' },
      { b: 'ل', e: '🍋', l: 'ليمون' }, { b: 'م', e: '🍌', l: 'موزة' }, { b: 'ن', e: '🐝', l: 'نحلة' },
      { b: 'ط', e: '✈️', l: 'طائرة' }, { b: 'ه', e: '🌙', l: 'هلال' }
    ],
    numbers: ['واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة'].map(function (w, i) {
      return { b: AR[i + 1], e: new Array(i + 2).join('⭐'), l: w };
    }),
    colors: [
      { b: '●', c: '#E8505B', l: 'أحمر' }, { b: '●', c: '#4DB2F5', l: 'أزرق' }, { b: '●', c: '#FFC933', l: 'أصفر' },
      { b: '●', c: '#3FCB9B', l: 'أخضر' }, { b: '●', c: '#FF8A3D', l: 'برتقالي' }, { b: '●', c: '#6C3FD1', l: 'بنفسجي' },
      { b: '●', c: '#FF8FB8', l: 'وردي' }, { b: '●', c: '#8A5A2B', l: 'بني' },
      { b: '■', c: '#6C3FD1', l: 'مربع' }, { b: '▲', c: '#FF8A3D', l: 'مثلث' }, { b: '★', c: '#FFC933', l: 'نجمة' },
      { b: '♥', c: '#E8505B', l: 'قلب' }, { b: '◆', c: '#4DB2F5', l: 'معيّن' }
    ],
    animals: [
      { b: '🦁', l: 'أسد', f: 'الأسد يُسمّى ملك الغابة.' }, { b: '🐘', l: 'فيل', f: 'الفيل له أنف طويل اسمه الخرطوم.' },
      { b: '🐒', l: 'قرد', f: 'القرد يتسلّق الأشجار بمهارة.' }, { b: '🐯', l: 'نمر', f: 'النمر مخطّط بخطوط جميلة.' },
      { b: '🐄', l: 'بقرة', f: 'البقرة تعطينا الحليب.' }, { b: '🐑', l: 'خروف', f: 'صوف الخروف دافئ وناعم.' },
      { b: '🐔', l: 'دجاجة', f: 'الدجاجة تبيض البيض.' }, { b: '🐢', l: 'سلحفاة', f: 'السلحفاة تمشي ببطء وتحمل بيتها على ظهرها.' },
      { b: '🦒', l: 'زرافة', f: 'الزرافة أطول حيوان في العالم.' }, { b: '🐪', l: 'جمل', f: 'الجمل يعيش في الصحراء.' },
      { b: '🐧', l: 'بطريق', f: 'البطريق طائر يسبح ولا يطير.' }, { b: '🐝', l: 'نحلة', f: 'النحلة تصنع العسل.' }
    ],
    science: [
      { b: '☀️', l: 'الشمس', f: 'الشمس تعطينا الضوء والدفء.' }, { b: '🌙', l: 'القمر', f: 'القمر يدور حول الأرض.' },
      { b: '🌧️', l: 'المطر', f: 'المطر يسقي النباتات.' }, { b: '🌱', l: 'النبتة', f: 'النبتة تحتاج ماءً وشمساً لتكبر.' },
      { b: '💧', l: 'الماء', f: 'نشرب الماء كل يوم ليبقى جسمنا قوياً.' }, { b: '🌈', l: 'قوس قزح', f: 'يظهر قوس قزح عندما تلتقي الشمس بالمطر.' },
      { b: '🧲', l: 'المغناطيس', f: 'المغناطيس يجذب الحديد.' }, { b: '🌍', l: 'الأرض', f: 'الأرض هي كوكبنا الأزرق الجميل.' },
      { b: '⭐', l: 'النجمة', f: 'النجوم تلمع في سماء الليل.' }, { b: '🌬️', l: 'الريح', f: 'الريح تحرّك الأوراق والطائرات الورقية.' }
    ],
    english: [
      { b: '🍎', l: 'Apple', f: 'تفاحة' }, { b: '🐱', l: 'Cat', f: 'قطة' }, { b: '🐶', l: 'Dog', f: 'كلب' },
      { b: '☀️', l: 'Sun', f: 'شمس' }, { b: '📖', l: 'Book', f: 'كتاب' }, { b: '🚗', l: 'Car', f: 'سيارة' },
      { b: '🌳', l: 'Tree', f: 'شجرة' }, { b: '🐟', l: 'Fish', f: 'سمكة' }, { b: '⚽', l: 'Ball', f: 'كرة' }, { b: '🏠', l: 'House', f: 'بيت' }
    ]
  };
  var CATS = {
    letters: ['الحروف العربية', 'اضغط على حرف لتعرف كلمة تبدأ به.'],
    numbers: ['الأرقام والحساب', 'اضغط على رقم وعدّ النجوم معنا.'],
    colors: ['الألوان والأشكال', 'اضغط على لون أو شكل لتسمع اسمه.'],
    animals: ['الحيوانات والطبيعة', 'اضغط على حيوان لتعرف معلومة عنه.'],
    science: ['العلوم والاكتشاف', 'اضغط على صورة واكتشف سراً جديداً.'],
    english: ['اللغة الإنجليزية', 'Tap a picture and listen to the English word.']
  };

  /* ---------- modal ---------- */
  var modal = $('#modal'), mBody = $('#mBody'), mTitle = $('#mTitle'), onClose = null, keyH = null;
  function openModal(title, build, cleanup, keys) {
    mTitle.textContent = title; mBody.innerHTML = ''; onClose = cleanup || null; keyH = keys || null;
    build(mBody);
    if (!modal.open) { if (modal.showModal) modal.showModal(); else modal.setAttribute('open', ''); }
    mBody.scrollTop = 0; modal.scrollTop = 0;
  }
  function closeModal() { if (modal.open) modal.close(); }
  modal.addEventListener('close', function () {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    if (onClose) { onClose(); onClose = null; } keyH = null;
  });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  modal.addEventListener('keydown', function (e) { if (keyH) keyH(e); });
  $('#mClose').addEventListener('click', closeModal);
  G.openModal = openModal; G.closeModal = closeModal;

  /* ---------- category explorer ---------- */
  function openCategory(key) {
    var items = D[key], c = CATS[key];
    openModal(c[0], function (b) {
      b.innerHTML = '<p>' + c[1] + '</p><div class="items" id="items"></div>' +
        '<div class="detail" id="detail" aria-live="polite"><div class="big">👆</div><div class="lab">اختر بطاقة</div></div>';
      var grid = $('#items', b), det = $('#detail', b);
      items.forEach(function (it) {
        var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'item'; btn.setAttribute('aria-pressed', 'false');
        btn.textContent = it.b; if (it.c) btn.style.color = it.c;
        btn.setAttribute('aria-label', it.l);
        btn.addEventListener('click', function () {
          $$('.item', grid).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          btn.setAttribute('aria-pressed', 'true');
          showItem(det, it, key);
        });
        grid.appendChild(btn);
      });
    });
  }
  function showItem(det, it, key) {
    var html = '<div class="big"' + (it.c ? ' style="color:' + it.c + '"' : '') + '>' + it.b + '</div>';
    if (it.e) html += '<div style="font-size:1.6rem">' + it.e + '</div>';
    html += '<div class="lab"' + (key === 'english' ? ' style="direction:ltr"' : '') + '>' + (key === 'letters' ? it.b + ' مثل ' + it.l : it.l) + '</div>';
    if (it.f) html += '<p>' + it.f + '</p>';
    det.innerHTML = html;
    var txt = key === 'letters' ? it.b + ' مثل ' + it.l : it.l;
    if (key === 'letters') sayLetter(it.b, it.l); else if (key === 'english') say(it.l, 'en-US'); else say(txt + (it.f ? '. ' + it.f : ''));
    G.addStars(0);
  }
  $$('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.cat === 'letters') goLetters(); else openCategory(b.dataset.cat); }); });

  /* ---------- stories ---------- */
  var STORIES = {
    rabbit: { t: 'الأرنب والجزرة الكبيرة', p: [
      ['🐰🥕', 'وجد الأرنب جزرة كبيرة جداً في الحديقة، أكبر منه!'],
      ['🐰😅', 'حاول أن يحملها وحده لكنها كانت ثقيلة.'],
      ['🐿️🐭', 'جاء السنجاب والفأر وقالا: نحن نساعدك!'],
      ['🥕🎉', 'حملوا الجزرة معاً وأكلوا منها جميعاً. المشاركة تجعل الفرح أكبر.']] },
    star: { t: 'رحلة النجمة الصغيرة', p: [
      ['🌟', 'نجمة صغيرة اسمها نجوى لم تجد بيتها في السماء.'],
      ['🪐', 'سألت الكوكب الأحمر: هل هذا بيتي؟ فقال: لا، ابحثي أكثر.'],
      ['🌙', 'قال لها القمر: لكل نجمة مكان، ولك مكان بجانبي.'],
      ['🌟🌙', 'جلست نجوى بجانب القمر ولمعت بفرح. وكل ليلة تلوّح لك.']] },
    turtle: { t: 'السلحفاة التي لا تستعجل', p: [
      ['🐢', 'السلحفاة سلمى تمشي ببطء كل صباح.'],
      ['🐇', 'ضحك الأرنب وقال: أنا أسرع منك بكثير!'],
      ['🌿😴', 'ركض الأرنب ثم نام تحت الشجرة، وسلمى واصلت المشي.'],
      ['🏁🐢', 'وصلت سلمى أولاً. من يتابع بصبر يصل إلى هدفه.']] }
  };
  function openStory(key) {
    var s = STORIES[key], i = 0, b;
    function draw() {
      var last = i === s.p.length - 1;
      b.innerHTML = '<div class="page-art" aria-hidden="true">' + s.p[i][0] + '</div>' +
        '<p class="page-txt">' + s.p[i][1] + '</p>' +
        '<div class="nav2"><button class="btn btn-w btn-sm" id="sPrev" type="button"' + (i === 0 ? ' disabled style="opacity:.4"' : '') + '>السابقة</button>' +
        '<span class="pill">' + AR[i + 1] + ' / ' + AR[s.p.length] + '</span>' +
        '<button class="btn btn-p btn-sm" id="sNext" type="button">' + (last ? 'أعد القصة' : 'التالية') + '</button></div>' +
        '<button class="btn btn-y btn-sm" id="sListen" type="button">استمع 🔊</button>';
      $('#sPrev', b).onclick = function () { if (i > 0) { i--; draw(); $('#sPrev', b).focus(); } };
      $('#sNext', b).onclick = function () { if (last) { i = 0; } else { i++; if (i === s.p.length - 1) burst(10); } draw(); $('#sNext', b).focus(); };
      $('#sListen', b).onclick = function () { say(s.p[i][1]); };
    }
    openModal(s.t, function (box) { b = box; draw(); }, null, function (e) {
      if (e.key === 'ArrowLeft') { var n = $('#sNext', b); if (n) n.click(); }
      if (e.key === 'ArrowRight') { var p = $('#sPrev', b); if (p && !p.disabled) p.click(); }
    });
  }
  $$('[data-story]').forEach(function (b) { b.addEventListener('click', function () { openStory(b.dataset.story); }); });
  G.openStory = openStory;

  /* ---------- navigation ---------- */
  var burger = $('#burger'), menu = $('#menu');
  function setMenu(o) {
    menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o));
    burger.setAttribute('aria-label', o ? 'إغلاق القائمة' : 'فتح القائمة');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        $$('#menu a').forEach(function (a) {
          var on = a.dataset.s === en.target.id; a.classList.toggle('on', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ['home', 'learn', 'games', 'stories', 'activities'].forEach(function (id) { io.observe($('#' + id)); });
  }

  /* ---------- login ---------- */
  function openLogin() {
    openModal('أهلاً بك!', function (b) {
      b.innerHTML = '<p>اكتب اسمك لنرحّب بك ونحفظ نجومك على هذا الجهاز.</p>' +
        '<form id="lf" class="form-row"><label for="nm">اسم الطفل</label>' +
        '<input id="nm" type="text" maxlength="12" autocomplete="off" placeholder="مثلاً: سامي" value="' + G.name.replace(/"/g, '') + '">' +
        '<button class="btn btn-p" type="submit">ادخل 🚀</button></form>' +
        '<div class="fb no" id="lerr" role="alert"></div>';
      $('#lf', b).addEventListener('submit', function (e) {
        e.preventDefault();
        var v = $('#nm', b).value.replace(/[<>&"]/g, '').trim();
        if (!v) { $('#lerr', b).textContent = 'اكتب اسمك أولاً'; $('#nm', b).focus(); return; }
        G.name = v; store.set('le-name', v); renderHello(); closeModal(); burst(14); say('أهلاً يا ' + v);
      });
      setTimeout(function () { var n = $('#nm', b); if (n) n.focus(); }, 60);
    });
  }
  $$('[data-login]').forEach(function (b) { b.addEventListener('click', function () { setMenu(false); openLogin(); }); });

  /* ---------- hero ---------- */
  var PH = ['مرحباً! أنا سامي 👋', 'هل أنت جاهز للمغامرة؟', 'لنعدّ النجوم معاً ⭐', 'أحب الحروف والألوان!', 'هيا إلى الألعاب! 🎮'], pi = 0;
  function talk() { pi = (pi + 1) % PH.length; $('#say').textContent = PH[pi]; say(PH[pi].replace(/[^؀-ۿ\s!؟]/g, '')); }
  var child = $('#child');
  child.addEventListener('click', talk);
  child.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); talk(); } });

  $('#surpriseBtn').addEventListener('click', function () {
    var key = pick(['animals', 'science', 'english']), it = pick(D[key]);
    openModal('مفاجأة اليوم! 🎁', function (b) {
      b.innerHTML = '<div class="detail"><div class="big">' + it.b + '</div><div class="lab"' + (key === 'english' ? ' style="direction:ltr"' : '') + '>' + it.l + '</div><p>' + it.f + '</p></div>' +
        '<button class="btn btn-y" id="again2" type="button">مفاجأة أخرى</button>';
      $('#again2', b).onclick = function () { $('#surpriseBtn').click(); };
      burst(16); say(key === 'english' ? it.l : it.l + '. ' + it.f, key === 'english' ? 'en-US' : 'ar-SA');
    });
  });

  $('#parentBtn').addEventListener('click', function () {
    openModal('نصائح للأهل', function (b) {
      b.style.alignItems = 'stretch'; b.style.textAlign = 'start';
      b.innerHTML = '<ul style="padding-inline-start:1.2rem;display:grid;gap:10px;margin:0">' +
        '<li>جلسة قصيرة من ١٠ إلى ١٥ دقيقة تكفي لهذا العمر.</li>' +
        '<li>اجلس مع طفلك واسأله: ماذا ترى في الصورة؟</li>' +
        '<li>كرّر الكلمة بصوت واضح ودعه يقلّدك.</li>' +
        '<li>احتفل بالمحاولة وليس بالإجابة الصحيحة فقط.</li>' +
        '<li>اجعل بعد كل لعبة وقتاً للحركة واللعب بعيداً عن الشاشة.</li></ul>';
    });
  });

  /* ---------- games ---------- */
  var stage = $('#stage'), tabs = $$('#gameTabs .tab'), cur = 'letters', timer = null, S = { r: 0, score: 0 }, TOTAL = 5;
  var ORDER = ['letters', 'shapes', 'colors', 'count'];
  tabs.forEach(function (t) { t.addEventListener('click', function () { start(t.dataset.g); }); });
  function start(g) {
    clearTimeout(timer); cur = g; S = { r: 0, score: 0 };
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.g === g)); });
    if (g === 'shapes') memory(); else quiz();
  }
  function make() {
    var it, wrong, n;
    if (cur === 'letters') {
      it = pick(D.letters); wrong = shuffle(D.letters.filter(function (x) { return x.b !== it.b; })).slice(0, 2);
      return { q: 'بأي حرف تبدأ هذه الصورة؟', show: it.e, word: it.l, say: it.l, letter: it.b,
        opts: shuffle([it].concat(wrong)).map(function (x) { return { t: x.b, ok: x === it, label: 'حرف ' + x.b }; }) };
    }
    if (cur === 'colors') {
      var cols = D.colors.slice(0, 8);
      it = pick(cols); wrong = shuffle(cols.filter(function (x) { return x !== it; })).slice(0, 2);
      return { q: 'اضغط على اللون:', show: it.l, say: it.l,
        opts: shuffle([it].concat(wrong)).map(function (x) { return { sw: x.c, ok: x === it, label: 'لون ' + x.l }; }) };
    }
    n = 1 + rnd(9);
    var em = pick(['🍎', '🌟', '🐟', '🎈', '🍓']), nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (x) { return x !== n; })).slice(0, 2);
    return { q: 'كم عددها؟', show: new Array(n + 1).join(em), count: true, label: 'عدد من الصور', say: AR[n],
      opts: shuffle([n].concat(nums)).map(function (x) { return { t: AR[x], ok: x === n, label: 'الرقم ' + AR[x] }; }) };
  }
  function hud(extra) {
    return '<div class="hud"><span class="pill">' + extra + '</span><span class="pill">⭐ ' + S.score + '</span></div>';
  }
  function quiz() {
    clearTimeout(timer);
    if (S.r >= TOTAL) return finish();
    var Q = make(), tried = false, locked = false;
    stage.innerHTML = hud('السؤال ' + AR[S.r + 1] + ' من ' + AR[TOTAL]) + '<div class="q">' + Q.q + '</div>' +
      '<div class="show' + (Q.count ? ' count' : '') + '"' + (Q.label ? ' role="img" aria-label="' + Q.label + '"' : '') + '>' + Q.show + '</div>' +
      '<div class="opts"></div><div class="fb" role="status"></div>';
    var box = $('.opts', stage), fb = $('.fb', stage), show = $('.show', stage);
    Q.opts.forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.setAttribute('aria-label', o.label);
      if (o.sw) { var sp = document.createElement('span'); sp.className = 'swatch'; sp.style.background = o.sw; b.appendChild(sp); } else b.textContent = o.t;
      b.addEventListener('click', function () {
        if (locked) return;
        if (o.ok) {
          locked = true; b.classList.add('ok'); fb.className = 'fb ok'; fb.textContent = 'أحسنت! 🎉';
          if (!tried) { S.score++; addStars(1); }
          if (Q.word) show.insertAdjacentHTML('beforeend', '<span class="word">' + Q.word + '</span>');
          $$('.opt', box).forEach(function (x) { x.disabled = true; });
          if (Q.letter) sayLetter(Q.letter, Q.say); else say(Q.say);
          S.r++; timer = setTimeout(quiz, Q.letter ? 4200 : 1500);
        } else {
          tried = true; b.classList.add('no'); b.disabled = true; fb.className = 'fb no'; fb.textContent = 'حاول مرة أخرى 💪';
        }
      });
      box.appendChild(b);
    });
  }
  function finish(msg, st) {
    var s = S.score; st = st || (s >= 5 ? 3 : s >= 3 ? 2 : 1);
    msg = msg || (s === 5 ? 'ممتاز! كل إجاباتك صحيحة من المحاولة الأولى' : s === 0 ? 'لا بأس، جرّب مرة أخرى وستنجح' : 'عمل رائع! ' + AR[s] + ' من ' + AR[TOTAL] + ' من المحاولة الأولى');
    burst();
    stage.innerHTML = '<div class="end"><div class="stars" role="img" aria-label="' + st + ' نجوم">' + new Array(st + 1).join('⭐') + '</div>' +
      '<div class="q">' + msg + '</div><div class="hero-btns" style="justify-content:center">' +
      '<button class="btn btn-p" id="again" type="button">العب مرة أخرى 🔁</button>' +
      '<button class="btn btn-o" id="other" type="button">لعبة أخرى ➡️</button></div></div>';
    $('#again', stage).onclick = function () { start(cur); };
    $('#other', stage).onclick = function () { start(ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]); };
    $('#again', stage).focus();
  }
  function memory() {
    clearTimeout(timer);
    var base = shuffle(D.colors.slice(8).concat([D.colors[0]])).slice(0, 4), deck = shuffle(base.concat(base));
    var first = null, lock = false, moves = 0, found = 0;
    stage.innerHTML = '<div class="hud"><span class="pill" id="mv">الحركات: ٠</span><span class="pill" id="fd">الأزواج: ٠ / ٤</span></div>' +
      '<div class="q">اعثر على كل زوج متشابه</div><div class="mem"></div><div class="fb" role="status"></div>';
    var grid = $('.mem', stage), fb = $('.fb', stage);
    deck.forEach(function (c, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'card'; b.textContent = '؟'; b.setAttribute('aria-label', 'بطاقة ' + AR[i + 1]);
      b.addEventListener('click', function () {
        if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
        b.textContent = c.b; b.style.color = c.c; b.classList.add('up'); b.setAttribute('aria-label', c.l);
        if (!first) { first = { b: b, c: c }; return; }
        moves++; $('#mv', stage).textContent = 'الحركات: ' + AR[Math.min(moves, 10)] + (moves > 10 ? '+' : '');
        var a = first; first = null;
        if (a.c === c) {
          [a.b, b].forEach(function (x) { x.classList.remove('up'); x.classList.add('done'); });
          found++; addStars(1); $('#fd', stage).textContent = 'الأزواج: ' + AR[found] + ' / ٤';
          fb.className = 'fb ok'; fb.textContent = 'زوج جميل! 🎉'; say(c.l);
          if (found === 4) timer = setTimeout(function () { var st = moves <= 6 ? 3 : moves <= 9 ? 2 : 1; S.score = found; finish('أحسنت! أنهيت اللعبة في ' + (moves > 10 ? 'أكثر من ١٠' : AR[moves]) + ' حركات', st); }, 900);
        } else {
          lock = true; fb.className = 'fb no'; fb.textContent = 'ليسا متشابهين، حاول مجدداً';
          timer = setTimeout(function () {
            [a.b, b].forEach(function (x) { x.classList.remove('up'); x.textContent = '؟'; x.style.color = ''; x.setAttribute('aria-label', 'بطاقة'); });
            lock = false; fb.textContent = '';
          }, 900);
        }
      });
      grid.appendChild(b);
    });
  }
  start('letters');
  G.start = start;

  /* ---------- daily activities ---------- */
  function actMove() {
    var M = [['🙌', 'ارفع يديك عالياً'], ['🦘', 'اقفز مثل الأرنب'], ['🐘', 'امشِ مثل الفيل'], ['🌀', 'دُر حول نفسك'], ['👏', 'صفّق بيديك'], ['🧘', 'تنفّس بهدوء']];
    var iv = null;
    openModal('المهارات الحركية', function (b) {
      b.innerHTML = '<div class="move" id="mv2" aria-hidden="true">🏃</div><p class="page-txt" id="mt" style="min-height:2.7em" aria-live="polite">اضغط ابدأ وقلّد الحركة.</p>' +
        '<div class="bar" aria-hidden="true"><i id="bar"></i></div><button class="btn btn-o" id="go" type="button">ابدأ ▶️</button>';
      var mv = $('#mv2', b), mt = $('#mt', b), bar = $('#bar', b), go = $('#go', b), i = 0, t = 0;
      function show() { mv.textContent = M[i][0]; mt.textContent = M[i][1]; say(M[i][1]); }
      go.onclick = function () {
        clearInterval(iv); i = 0; t = 0; go.textContent = 'من البداية 🔁'; show();
        iv = setInterval(function () {
          t += 100; bar.style.width = Math.min(100, t / 60) + '%';
          if (t >= 6000) {
            t = 0; i++;
            if (i >= M.length) { clearInterval(iv); mv.textContent = '🏆'; mt.textContent = 'برافو! أنهيت كل التمارين'; bar.style.width = '100%'; burst(); addStars(2); say('برافو'); return; }
            show();
          }
        }, 100);
      };
    }, function () { clearInterval(iv); });
  }

  function actFocus() {
    var P = [['🍎', '🍅'], ['🐶', '🐱'], ['🌞', '🌝'], ['🐟', '🐠'], ['⭐', '🌟'], ['🚗', '🚕']], r = 0, tm = null;
    openModal('التركيز والانتباه', function (b) {
      function round() {
        if (r >= 5) {
          burst();
          b.innerHTML = '<div class="stars">⭐⭐⭐</div><div class="q">عيناك حادّتان! وجدت كل الصور المختلفة</div><button class="btn btn-s" id="ra" type="button">العب مرة أخرى 🔁</button>';
          $('#ra', b).onclick = function () { r = 0; round(); }; return;
        }
        var pr = pick(P), odd = rnd(16);
        b.innerHTML = '<span class="pill">الجولة ' + AR[r + 1] + ' من ' + AR[5] + '</span><div class="q">أيّ صورة تختلف عن الباقي؟</div><div class="oddgrid"></div><div class="fb" role="status"></div>';
        var g = $('.oddgrid', b), fb = $('.fb', b);
        for (var k = 0; k < 16; k++) (function (k) {
          var x = document.createElement('button'); x.type = 'button'; x.textContent = k === odd ? pr[1] : pr[0]; x.setAttribute('aria-label', 'صورة ' + AR[Math.min(k + 1, 10)] + (k >= 10 ? '+' : ''));
          x.onclick = function () {
            if (k === odd) { x.style.background = 'var(--mint)'; fb.className = 'fb ok'; fb.textContent = 'وجدتها! 🎉'; addStars(1); burst(8); r++; $$('button', g).forEach(function (y) { y.disabled = true; }); tm = setTimeout(round, 1100); }
            else { x.disabled = true; x.style.opacity = '.4'; fb.className = 'fb no'; fb.textContent = 'ليست هذه، انظر جيداً'; }
          };
          g.appendChild(x);
        })(k);
      }
      round();
    }, function () { clearTimeout(tm); });
  }

  function actDraw() {
    openModal('لوحة الرسم', function (b) {
      b.innerHTML = '<canvas class="pad" id="cv" width="480" height="360" role="img" aria-label="لوحة رسم، حرّك إصبعك أو الفأرة لترسم"></canvas>' +
        '<div class="sw" id="sw" role="group" aria-label="اختر اللون"></div>' +
        '<button class="btn btn-w btn-sm" id="clr" type="button">مسح اللوحة 🧽</button>';
      var cv = $('#cv', b), x = cv.getContext('2d'), col = '#6C3FD1', down = false, lx = 0, ly = 0;
      var C = [['#6C3FD1', 'بنفسجي'], ['#E8505B', 'أحمر'], ['#FF8A3D', 'برتقالي'], ['#FFC933', 'أصفر'], ['#3FCB9B', 'أخضر'], ['#4DB2F5', 'أزرق'], ['#8A5A2B', 'بني'], ['#2B1F4A', 'أسود'], ['#FFFFFF', 'ممحاة']];
      function clear() { x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); }
      clear(); x.lineCap = 'round'; x.lineJoin = 'round';
      C.forEach(function (c, i) {
        var s = document.createElement('button'); s.type = 'button'; s.style.background = c[0]; s.setAttribute('aria-label', c[1]); s.setAttribute('aria-pressed', String(i === 0));
        if (c[0] === '#FFFFFF') s.textContent = '🧽';
        s.onclick = function () { col = c[0]; $$('#sw button', b).forEach(function (y) { y.setAttribute('aria-pressed', 'false'); }); s.setAttribute('aria-pressed', 'true'); };
        $('#sw', b).appendChild(s);
      });
      function pos(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; }
      cv.addEventListener('pointerdown', function (e) {
        down = true; try { cv.setPointerCapture(e.pointerId); } catch (er) {}
        var p = pos(e); lx = p[0]; ly = p[1]; x.fillStyle = col; x.beginPath(); x.arc(lx, ly, col === '#FFFFFF' ? 12 : 5, 0, 7); x.fill();
      });
      cv.addEventListener('pointermove', function (e) {
        if (!down) return; var p = pos(e);
        x.strokeStyle = col; x.lineWidth = col === '#FFFFFF' ? 24 : 10; x.beginPath(); x.moveTo(lx, ly); x.lineTo(p[0], p[1]); x.stroke(); lx = p[0]; ly = p[1];
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { cv.addEventListener(n, function () { down = false; }); });
      $('#clr', b).onclick = clear;
    });
  }

  function actWord() {
    var pool = D.animals.map(function (a) { return { e: a.b, w: a.l, s: '', lang: 'ar-SA' }; })
      .concat(D.letters.map(function (a) { return { e: a.e, w: a.l, s: '', lang: 'ar-SA' }; }))
      .concat(D.english.map(function (a) { return { e: a.b, w: a.l, s: a.f, lang: 'en-US' }; })), last = null;
    openModal('كلمة جديدة', function (b) {
      function next() {
        var w; do { w = pick(pool); } while (w === last); last = w;
        b.innerHTML = '<div class="detail"><div class="big" aria-hidden="true">' + w.e + '</div><div class="lab"' + (w.lang === 'en-US' ? ' style="direction:ltr"' : '') + '>' + w.w + '</div>' + (w.s ? '<p>' + w.s + '</p>' : '') + '</div>' +
          '<p>استمع ثم كرّر الكلمة بصوتك.</p><div class="nav2"><button class="btn btn-m" id="hear" type="button">استمع 🔊</button><button class="btn btn-w" id="nx" type="button">كلمة أخرى ➡️</button></div>';
        $('#hear', b).onclick = function () { say(w.w, w.lang); };
        $('#nx', b).onclick = function () { addStars(1); next(); $('#nx', b).focus(); };
        say(w.w, w.lang);
      }
      next();
    });
  }
  var ACTS = { move: actMove, focus: actFocus, draw: actDraw, word: actWord };
  $$('[data-act]').forEach(function (b) { b.addEventListener('click', function () { ACTS[b.dataset.act](); }); });


  /* ===== صفحة الحروف العربية ===== */
  var LET = [
    ['أ','أرنب','🐰'],['ب','بطة','🦆'],['ت','تفاحة','🍎'],['ث','ثعلب','🦊'],['ج','جمل','🐪'],['ح','حصان','🐴'],['خ','خروف','🐑'],
    ['د','دجاجة','🐔'],['ذ','ذرة','🌽'],['ر','ريشة','🪶'],['ز','زرافة','🦒'],['س','سمكة','🐟'],['ش','شمس','☀️'],['ص','صاروخ','🚀'],
    ['ض','ضفدع','🐸'],['ط','طائرة','✈️'],['ظ','ظرف','✉️'],['ع','عنب','🍇'],['غ','غيمة','☁️'],['ف','فراشة','🦋'],['ق','قمر','🌙'],
    ['ك','كتاب','📖'],['ل','ليمون','🍋'],['م','موزة','🍌'],['ن','نحلة','🐝'],['ه','هدية','🎁'],['و','وردة','🌹'],['ي','يد','✋']
  ].map(function (a) { return { b: a[0], l: a[1], e: a[2] }; });
  var ALPHA = LET.map(function (x) { return x.b; });
  var GR = { 'ب':1,'ت':1,'ث':1,'ن':1,'ي':1,'ج':2,'ح':2,'خ':2,'د':3,'ذ':3,'ر':4,'ز':4,'س':5,'ش':5,'ص':6,'ض':6,'ط':7,'ظ':7,'ع':8,'غ':8,'ف':9,'ق':9,'أ':10,'ك':11,'ل':12,'م':13,'ه':14,'و':15 };
  var NJ = 'أدذرزو';
  var LS = $('#lpStage'), lpTabs = $$('#lpTabs .tab'), lpTab = 'learn', lt = null, traceIdx = 0;
  var LKEYS = ['learn', 'listen', 'pic', 'missing', 'find', 'trace', 'memory'];

  function award(n) { if (n) addStars(n); $('#lpStars').textContent = G.stars ? '⭐ ' + G.stars : ''; }
  function others(t, n) { return shuffle(LET.filter(function (x) { return GR[x.b] !== GR[t.b]; })).slice(0, n); }
  function pickU(st) { var t, k = 0; do { t = pick(LET); k++; } while (st.used.indexOf(t.b) > -1 && k < 60); st.used.push(t.b); return t; }
  function goLetters() { location.hash = 'letters'; }
  function route() {
    var on = location.hash === '#letters';
    $('#main').hidden = on; $('#lettersPage').hidden = !on;
    if (on) { window.scrollTo(0, 0); award(0); lpRender(); }
    else {
      clearTimeout(lt);
      var id = location.hash.slice(1), el = id && document.getElementById(id);
      if (el) setTimeout(function () { el.scrollIntoView(); }, 0);
    }
  }
  window.addEventListener('hashchange', route);
  lpTabs.forEach(function (t) { t.addEventListener('click', function () { lpSet(t.dataset.t); }); });
  function lpSet(k) {
    lpTab = k; clearTimeout(lt);
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    lpTabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.t === k)); });
    lpRender();
  }
  function lpRender() { ({ learn: tLearn, listen: tListen, pic: tPic, missing: tMissing, find: tFind, trace: tTrace, memory: tMem })[lpTab](); }
  function lpEnd(msg, st) {
    clearTimeout(lt); burst();
    LS.innerHTML = '<div class="end"><div class="stars" role="img" aria-label="' + st + ' نجوم">' + new Array(st + 1).join('⭐') + '</div><div class="q">' + msg + '</div>' +
      '<div class="hero-btns" style="justify-content:center"><button class="btn btn-p" id="lpAgain" type="button">العب مرة أخرى 🔁</button>' +
      '<button class="btn btn-o" id="lpOther" type="button">نشاط آخر ➡️</button></div></div>';
    $('#lpAgain', LS).onclick = lpRender;
    $('#lpOther', LS).onclick = function () { lpSet(LKEYS[(LKEYS.indexOf(lpTab) + 1) % LKEYS.length]); };
    $('#lpAgain', LS).focus();
  }

  /* --- تعلّم الحروف --- */
  function tLearn() {
    LS.innerHTML = '<p>اضغط على أي حرف لتتعرّف على شكله واسمه وكلمة تبدأ به.</p><div class="alpha" id="alpha"></div><div class="ldet" id="ldet" aria-live="polite"></div>';
    var grid = $('#alpha', LS), det = $('#ldet', LS);
    function show(i, speak) {
      var x = LET[i], ch = x.b, nj = NJ.indexOf(ch) > -1, J = '‍';
      $$('button', grid).forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      var forms = [[ch, 'منفصلة']];
      if (nj) forms.push([J + ch, 'متصلة بما قبلها']); else forms.push([ch + J, 'أول الكلمة'], [J + ch + J, 'وسط الكلمة'], [J + ch, 'آخر الكلمة']);
      var fh = forms.map(function (f) { return '<div class="cell"><span>' + f[0] + '</span><small>' + f[1] + '</small></div>'; }).join('');
      var hh = [['َ', 'فتحة'], ['ُ', 'ضمة'], ['ِ', 'كسرة']].map(function (h) { return '<div class="cell"><span>' + ch + h[0] + '</span><small>' + h[1] + '</small></div>'; }).join('');
      det.innerHTML = '<div class="bigL" aria-hidden="true">' + ch + '</div><div><div class="q">حرف ' + (LN[ch] || ch) + '</div>' +
        '<div class="forms" aria-label="أشكال الحرف">' + fh + '</div><div class="forms" aria-label="الحرف مع الحركات">' + hh + '</div>' +
        '<div class="exl"><i aria-hidden="true">' + x.e + '</i><span>' + ch + ' مثل ' + x.l + '</span></div>' +
        '<div class="nav2"><button class="btn btn-y btn-sm" id="hearA" type="button">استمع 🔊</button><button class="btn btn-o btn-sm" id="traceA" type="button">تتبّع الحرف ✍️</button></div></div>';
      $('#hearA', det).onclick = function () { sayLetter(ch, x.l); };
      $('#traceA', det).onclick = function () { traceIdx = i; lpSet('trace'); };
      if (speak) sayLetter(ch, x.l);
    }
    LET.forEach(function (x, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = x.b; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'حرف ' + (LN[x.b] || x.b));
      b.addEventListener('click', function () { show(i, true); });
      grid.appendChild(b);
    });
    show(0, false);
  }

  /* --- محرّك الأسئلة --- */
  function lpQuiz(maker, total, st) {
    clearTimeout(lt);
    if (st.r >= total) return lpEnd(st.score >= total ? 'ممتاز! كل إجاباتك صحيحة من أول مرة' : 'عمل رائع! أجبت ' + AR[st.score] + ' من ' + AR[total] + ' من أول مرة', st.score >= total ? 3 : st.score >= total / 2 ? 2 : 1);
    var Q = maker(st), tried = false, locked = false;
    LS.innerHTML = '<div class="hud"><span class="pill">السؤال ' + AR[st.r + 1] + ' من ' + AR[total] + '</span><span class="pill">⭐ ' + st.score + '</span></div>' +
      '<div class="q">' + Q.q + '</div><div class="show">' + Q.show + '</div>' +
      '<div class="opts" style="grid-template-columns:repeat(' + (Q.cols || 2) + ',minmax(0,1fr));max-width:440px"></div><div class="fb" role="status"></div>';
    var box = $('.opts', LS), fb = $('.fb', LS), show = $('.show', LS);
    if (Q.setup) Q.setup(LS);
    Q.opts.forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = o.t; b.setAttribute('aria-label', o.label);
      b.addEventListener('click', function () {
        if (locked) return;
        if (o.ok) {
          locked = true; b.classList.add('ok'); fb.className = 'fb ok'; fb.textContent = 'أحسنت! 🎉';
          if (!tried) { st.score++; award(1); } else award(0);
          $$('.opt', box).forEach(function (x) { x.disabled = true; });
          if (Q.onOk) Q.onOk(show);
          st.r++; lt = setTimeout(function () { lpQuiz(maker, total, st); }, Q.delay || 1500);
        } else { tried = true; b.classList.add('no'); b.disabled = true; fb.className = 'fb no'; fb.textContent = 'حاول مرة أخرى 💪'; }
      });
      box.appendChild(b);
    });
  }
  function optsFor(t, n) { return shuffle([t].concat(others(t, n))).map(function (x) { return { t: x.b, ok: x === t, label: 'حرف ' + (LN[x.b] || x.b) }; }); }
  function tListen() {
    lpQuiz(function (st) {
      var t = pickU(st);
      return { q: 'استمع ثم اختر الحرف الصحيح', show: '<button class="btn btn-y" id="hearL" type="button">🔊 اسمع الحرف</button>', opts: optsFor(t, 3),
        setup: function (box) { $('#hearL', box).onclick = function () { say(LN[t.b]); }; setTimeout(function () { say(LN[t.b]); }, 300); },
        onOk: function () { sayLetter(t.b, t.l); }, delay: 4300 };
    }, 6, { r: 0, score: 0, used: [] });
  }
  function tPic() {
    lpQuiz(function (st) {
      var t = pickU(st);
      return { q: 'بأي حرف تبدأ هذه الصورة؟', show: '<span role="img" aria-label="صورة">' + t.e + '</span>', opts: optsFor(t, 3),
        onOk: function (show) { show.insertAdjacentHTML('beforeend', '<span class="word">' + t.l + '</span>'); sayLetter(t.b, t.l); }, delay: 4300 };
    }, 6, { r: 0, score: 0, used: [] });
  }
  function tMissing() {
    lpQuiz(function () {
      var s = rnd(ALPHA.length - 4), hole = 1 + rnd(3), seq = ALPHA.slice(s, s + 5), ans = seq[hole];
      var wrong = shuffle(ALPHA.filter(function (x) { return seq.indexOf(x) < 0; })).slice(0, 2);
      var tiles = seq.map(function (c, i) { return i === hole ? '<span class="hole" aria-label="حرف ناقص">؟</span>' : '<span>' + c + '</span>'; }).join('');
      return { q: 'أيّ حرف ينقص من ترتيب الحروف؟', show: '<div class="seq">' + tiles + '</div>', cols: 3,
        opts: shuffle([ans].concat(wrong)).map(function (c) { return { t: c, ok: c === ans, label: 'حرف ' + (LN[c] || c) }; }),
        onOk: function (show) { var h = $('.hole', show); if (h) { h.textContent = ans; } say(LN[ans]); } };
    }, 5, { r: 0, score: 0, used: [] });
  }

  /* --- ابحث عن الحرف --- */
  function tFind(st) {
    st = st || { r: 0, score: 0 }; var TOT = 3;
    if (st.r >= TOT) return lpEnd('عيناك حادّتان! وجدت كل الحروف المطلوبة', 3);
    var t = pick(LET), pool = others(t, 4), tiles = [], i, found = 0;
    for (i = 0; i < 5; i++) tiles.push(t.b);
    for (i = 0; i < 15; i++) tiles.push(pool[i % 4].b);
    tiles = shuffle(tiles);
    LS.innerHTML = '<span class="pill">الجولة ' + AR[st.r + 1] + ' من ' + AR[TOT] + '</span>' +
      '<div class="q">اضغط على كل حرف <span class="tq">' + t.b + '</span> تجده هنا</div>' +
      '<div class="findgrid"></div><div class="fb" role="status"></div>';
    var g = $('.findgrid', LS), fb = $('.fb', LS);
    say(LN[t.b]);
    tiles.forEach(function (c, k) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.setAttribute('aria-label', 'حرف ' + (LN[c] || c) + ' رقم ' + AR[Math.min(k + 1, 10)] + (k >= 10 ? '+' : ''));
      b.onclick = function () {
        if (c === t.b) {
          b.classList.add('found'); b.disabled = true; found++; fb.className = 'fb ok'; fb.textContent = 'وجدت ' + AR[found] + ' من ٥';
          if (found === 5) { fb.textContent = 'أحسنت! وجدت كلها 🎉'; award(2); burst(10); st.r++; lt = setTimeout(function () { tFind(st); }, 1500); }
        } else { b.classList.add('no'); fb.className = 'fb no'; fb.textContent = 'هذا ليس الحرف المطلوب'; setTimeout(function () { b.classList.remove('no'); }, 500); }
      };
      g.appendChild(b);
    });
  }

  /* --- تتبّع الحرف --- */
  function tTrace() {
    var opts = LET.map(function (x, i) { return '<option value="' + i + '">' + x.b + ' — ' + (LN[x.b] || x.b) + '</option>'; }).join('');
    LS.innerHTML = '<div class="nav2"><button class="btn btn-w btn-sm" id="tp" type="button" aria-label="الحرف السابق">→</button>' +
      '<select class="tsel" id="tsel" aria-label="اختر الحرف">' + opts + '</select>' +
      '<button class="btn btn-w btn-sm" id="tn" type="button" aria-label="الحرف التالي">←</button></div>' +
      '<canvas class="pad sq" id="tc" width="480" height="480" role="img" aria-label="لوحة تتبّع الحرف، مرّر إصبعك فوق الحرف الباهت"></canvas>' +
      '<div class="sw" id="tsw" role="group" aria-label="اللون"></div>' +
      '<div class="nav2"><button class="btn btn-y btn-sm" id="tdone" type="button">أنهيت التتبّع ✅</button>' +
      '<button class="btn btn-w btn-sm" id="tclr" type="button">امسح وأعد 🧽</button>' +
      '<button class="btn btn-m btn-sm" id="thear" type="button">استمع 🔊</button></div><div class="fb" id="tfb" role="status"></div>';
    var cv = $('#tc', LS), x = cv.getContext('2d'), sel = $('#tsel', LS), fb = $('#tfb', LS), col = '#6C3FD1', down = false, lx = 0, ly = 0, started = false;
    var ink = document.createElement('canvas'); ink.width = 480; ink.height = 480; var ix = ink.getContext('2d');
    var TFONT = 'bold 320px "Baloo Bhaijaan 2","Tajawal",sans-serif';
    function paint() {
      ix.clearRect(0, 0, 480, 480); ix.lineCap = 'round'; ix.lineJoin = 'round';
      x.fillStyle = '#fff'; x.fillRect(0, 0, 480, 480);
      x.fillStyle = '#E3D8FF'; x.font = 'bold 320px "Baloo Bhaijaan 2","Tajawal",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(LET[traceIdx].b, 240, 260);
      x.lineCap = 'round'; x.lineJoin = 'round'; started = false;
    }
    function go(i) { traceIdx = (i + LET.length) % LET.length; sel.value = String(traceIdx); fb.textContent = ''; paint(); }
    sel.value = String(traceIdx); paint();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!started) paint(); });
    ['#6C3FD1', '#E8505B', '#FF8A3D', '#3FCB9B', '#4DB2F5'].forEach(function (c, i) {
      var s = document.createElement('button'); s.type = 'button'; s.style.background = c; s.setAttribute('aria-label', 'لون ' + AR[i + 1]); s.setAttribute('aria-pressed', String(i === 0));
      s.onclick = function () { col = c; $$('#tsw button', LS).forEach(function (y) { y.setAttribute('aria-pressed', 'false'); }); s.setAttribute('aria-pressed', 'true'); };
      $('#tsw', LS).appendChild(s);
    });
    function pos(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 480 / r.width, (e.clientY - r.top) * 480 / r.height]; }
    cv.addEventListener('pointerdown', function (e) {
      down = true; started = true; try { cv.setPointerCapture(e.pointerId); } catch (er) {}
      var p = pos(e); lx = p[0]; ly = p[1]; x.fillStyle = col; x.beginPath(); x.arc(lx, ly, 14, 0, 7); x.fill();
      ix.fillStyle = '#000'; ix.beginPath(); ix.arc(lx, ly, 14, 0, 7); ix.fill();
    });
    cv.addEventListener('pointermove', function (e) {
      if (!down) return; var p = pos(e);
      x.strokeStyle = col; x.lineWidth = 28; x.beginPath(); x.moveTo(lx, ly); x.lineTo(p[0], p[1]); x.stroke();
      ix.strokeStyle = '#000'; ix.lineWidth = 28; ix.beginPath(); ix.moveTo(lx, ly); ix.lineTo(p[0], p[1]); ix.stroke(); lx = p[0]; ly = p[1];
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { cv.addEventListener(n, function () { down = false; }); });
    sel.onchange = function () { go(parseInt(sel.value, 10)); };
    $('#tp', LS).onclick = function () { go(traceIdx - 1); };
    $('#tn', LS).onclick = function () { go(traceIdx + 1); };
    $('#tclr', LS).onclick = paint;
    $('#thear', LS).onclick = function () { sayLetter(LET[traceIdx].b, LET[traceIdx].l); };
    $('#tdone', LS).onclick = function () {
      var ch = LET[traceIdx].b;
      function layer(grow) {
        var c = document.createElement('canvas'); c.width = 480; c.height = 480; var k = c.getContext('2d');
        k.font = TFONT; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = '#000'; k.fillText(ch, 240, 260);
        if (grow) { k.strokeStyle = '#000'; k.lineWidth = grow; k.lineJoin = 'round'; k.strokeText(ch, 240, 260); }
        return k.getImageData(0, 0, 480, 480).data;
      }
      var L = layer(0), NEAR = layer(36), I = ix.getImageData(0, 0, 480, 480).data, letterN = 0, covered = 0, inkN = 0, outN = 0, i, o;
      for (var yy = 0; yy < 480; yy += 3) for (var xx = 0; xx < 480; xx += 3) {
        i = (yy * 480 + xx) * 4 + 3; o = I[i] > 40;
        if (L[i] > 128) { letterN++; if (o) covered++; }
        if (o) { inkN++; if (NEAR[i] <= 128) outN++; }
      }
      if (!inkN) { fb.className = 'fb no'; fb.textContent = 'ارسم فوق الحرف الباهت أولاً ✍️'; return; }
      var cov = letterN ? covered / letterN : 0, out = outN / inkN;
      if (out > 0.2) { fb.className = 'fb no'; fb.textContent = 'رسمت خارج الحرف. امسح وحاول البقاء فوق الشكل 🧽'; return; }
      if (cov < 0.5) { fb.className = 'fb no'; fb.textContent = 'تقريباً! كمّل التتبّع فوق باقي الحرف ✍️'; return; }
      award(1); burst(10); fb.className = 'fb ok'; fb.textContent = 'أحسنت! رسمت حرف ' + (LN[ch] || '') + ' 🎉';
      clearTimeout(lt); lt = setTimeout(function () { go(traceIdx + 1); }, 1400);
    };
  }

  /* --- ذاكرة الحروف --- */
  function tMem() {
    clearTimeout(lt);
    var pairs = shuffle(LET).slice(0, 4), deck = [];
    pairs.forEach(function (p) { deck.push({ k: p.b, v: p.b, n: 'حرف ' + (LN[p.b] || p.b) }, { k: p.b, v: p.e, n: p.l }); });
    deck = shuffle(deck);
    var first = null, lock = false, moves = 0, found = 0;
    LS.innerHTML = '<div class="hud"><span class="pill" id="lmv">الحركات: ٠</span><span class="pill" id="lfd">الأزواج: ٠ / ٤</span></div>' +
      '<div class="q">طابِق كل حرف مع صورة تبدأ به</div><div class="mem"></div><div class="fb" role="status"></div>';
    var grid = $('.mem', LS), fb = $('.fb', LS);
    deck.forEach(function (c, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'card'; b.textContent = '؟'; b.setAttribute('aria-label', 'بطاقة ' + AR[i + 1]);
      b.onclick = function () {
        if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
        b.textContent = c.v; b.classList.add('up'); b.setAttribute('aria-label', c.n);
        if (!first) { first = { b: b, c: c }; return; }
        moves++; $('#lmv', LS).textContent = 'الحركات: ' + AR[Math.min(moves, 10)] + (moves > 10 ? '+' : '');
        var a = first; first = null;
        if (a.c.k === c.k) {
          [a.b, b].forEach(function (y) { y.classList.remove('up'); y.classList.add('done'); });
          found++; award(1); $('#lfd', LS).textContent = 'الأزواج: ' + AR[found] + ' / ٤'; fb.className = 'fb ok'; fb.textContent = 'زوج جميل! 🎉';
          var w = LET.filter(function (x) { return x.b === c.k; })[0]; sayLetter(w.b, w.l);
          if (found === 4) lt = setTimeout(function () { lpEnd('أحسنت! أنهيت اللعبة في ' + (moves > 10 ? 'أكثر من ١٠' : AR[moves]) + ' حركات', moves <= 6 ? 3 : moves <= 9 ? 2 : 1); }, 3800);
        } else {
          lock = true; fb.className = 'fb no'; fb.textContent = 'ليسا متطابقين، حاول مجدداً';
          lt = setTimeout(function () { [a.b, b].forEach(function (y) { y.classList.remove('up'); y.textContent = '؟'; y.setAttribute('aria-label', 'بطاقة'); }); lock = false; fb.textContent = ''; }, 900);
        }
      };
      grid.appendChild(b);
    });
  }
  route();
  renderHello();
})();
