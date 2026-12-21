(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Paste the full TikTok profile link between the quotes to show a Follow button in the hero.
  var TIKTOK_URL = "https://www.tiktok.com/@...rjqoutes?_r=1&_t=ZN-9CJiG80AOvu";

  var MOODS = { sea: 'Courage', grit: 'Grit', friendship: 'Friendship', memories: 'Memories', healing: 'Healing', focus: 'Focus', worth: 'Worth', dreams: 'Dreams' };

  var POSTED = [
    { id: 'p-flower', mood: 'friendship', posted: true, pinned: true, wide: true, views: '756 views',
      text: "The flower of friendship blooms even in hell. On the sand where waves come and go. It leaves it's petals as momento. We will make it bloom again someday!" },
    { id: 'p-sea', mood: 'sea', posted: true, text: "The sea won't wait till you're ready. Sail anyway." },
    { id: 'p-save', mood: 'grit', posted: true, text: "Nobody is coming to save you. Good. Now you know who will." },
    { id: 'p-mem', mood: 'memories', posted: true, special: true, text: "Memories of 2026", sub: "Created for @R.J QUOTES" },
    { id: 'p-n1', mood: 'focus', posted: true, by: "Hayato", text: "When you pick from the only option you have to choose from, can you really call that your own decision?" },
    { id: 'p-n2', mood: 'grit', posted: true, by: "Marcus Aurelius", text: "The best revenge is not to be like your enemy." },
    { id: 'p-n3', mood: 'healing', posted: true, by: "Hikigaya", text: "What if... And this is strictly hypothetically... What if you could reload your save data and change your previous decision, like in a game? Would it change your life? The answer is a resounding no..." },
    { id: 'p-n4', mood: 'worth', posted: true, by: "Ant King", text: "In the hands of an incompetent, power brings nothing but ruin." },
    { id: 'p-n5', mood: 'memories', posted: true, by: "Hikigaya", text: "You can't do things over in life. One day, curtains will fall on even this pointless little act. And while regretting that they will one day fall..." },
    { id: 'p-n6', mood: 'dreams', posted: true, by: "Arthur Schopenhauer", text: "Talent hits a target no one else can hit; genius hits a target no one else can see." },
    { id: 'p-n7', mood: 'grit', posted: true, by: "Crocodile", text: "Being weak is a crime." },
    { id: 'p-n8', mood: 'healing', posted: true, by: "Hikigaya", text: "The day after a festival is a festival like any other. There are things you can't do over in life. But whether you like it or not, life goes on." },
    { id: 'p-n9', mood: 'focus', posted: true, by: "Mentality", text: "All causation is mental. So... change your thinking and change your life." },
    { id: 'p-n10', mood: 'healing', posted: true, by: "Fyodor Dostoevsky", text: "Pain and suffering are always inevitable for a large intelligence and a deep heart." },
    { id: 'p-n11', mood: 'friendship', posted: true, by: "Hikigaya", text: "Anyone nice to me is nice to others too, but I always find myself on the verge of forgetting that. If the truth is a cruel mistress, then a lie must be a nice girl. And so, niceness is a lie." },
    { id: 'p-n12', mood: 'worth', posted: true, by: "Franz Kafka", text: "Start with what is right rather than what is acceptable." },
    { id: 'p-n13', mood: 'worth', posted: true, by: "Plato", text: "Truths are eternal." },
    { id: 'p-n14', mood: 'grit', posted: true, by: "Shiv", text: "The world only rewards results not efforts." },
    { id: 'p-n15', mood: 'dreams', posted: true, text: "If wishes could be granted, if desires could be fulfilled, then I wouldn't wish or desire for anything at all. Things that are handed to you on a silver platter are never genuine and never everlasting. And that is why I'll always keep searching." },
    { id: 'p-n16', mood: 'memories', posted: true, by: "Hikigaya", text: "Youth is a lie. It is nothing but evil. Those who rejoice in youth, deceive themselves and those around them, accepting in full the circumstances that devour them. Even their most disastrous failures are made into testaments of youth, which they inscribe on the first page of memory. In conclusion, I leave you with this..." },
    { id: 'p-n17', mood: 'worth', posted: true, by: "Henzo", text: "Pride won't fill your belly." },
    { id: 'p-n18', mood: 'focus', posted: true, by: "Mentality", text: "Be that quiet man in the corner. Alright. You got something to say? That's good. Beneficial. Helpful or properly corrective at the proper mind. Proper time. Then say it. Otherwise, be wise. Alright. Talking all the time about everything to everybody. That's not an indication of the wise." },
    { id: 'p-n19', mood: 'worth', posted: true, by: "Saveinigo", text: "Learn who you are outside the boxes you've been shrunken into." },
    { id: 'p-n20', mood: 'grit', posted: true, by: "Assassin", text: "What a momentary misjudgement invites is death." },
    { id: 'p-n21', mood: 'focus', posted: true, by: "Robert T. Kiyosaki", text: "Money without financial intelligence is money soon gone." },
    { id: 'p-n22', mood: 'healing', posted: true, by: "Unknown", text: "The attempt to escape from pain creates more pain." },
    { id: 'p-n23', mood: 'focus', posted: true, by: "Laozi", text: "To the mind that is still, the whole universe surrenders." },
    { id: 'p-n24', mood: 'sea', posted: true, by: "Aijak", text: "The shadow is not letting the inner giant awaken." }
  ];

  var IDEAS = {
    sea: [
      "Every low tide is the sea gathering itself.",
      "Your pace is yours. Just keep rowing.",
      "A map is just a guess until you leave the harbor.",
      "You don't need the whole map. You need the next wave.",
      "Fear is just the wind telling you the trip has started.",
      "Anchors are for resting, not for staying.",
      "The horizon moves when you do.",
      "Some storms are only passing through. Don't build a home in them."
    ],
    grit: [
      "Quiet days build loud futures.",
      "Storms don't ask permission. Neither should you.",
      "Do it tired. Do it scared. Just do it.",
      "Discipline is a love letter to your future self.",
      "You are one stubborn day away from a different life.",
      "Excuses are comfortable. So is staying the same.",
      "Be the reason the plan works.",
      "Hard days are the receipts of your growth."
    ],
    friendship: [
      "A good crew makes any ocean smaller.",
      "Real ones stay when the plot gets heavy.",
      "Loyalty is quiet. It shows up anyway.",
      "Some people are a home you can carry.",
      "Be the friend you needed on your worst day.",
      "Distance can't cut what honesty tied.",
      "Choose people who clap when you win and stay when you don't.",
      "Laugh loud with the ones who know your quiet."
    ],
    memories: [
      "Keep the small days. They become the best stories.",
      "Today is tomorrow's favorite memory. Make it count.",
      "Not every ending is a loss. Some are just a photo you keep.",
      "Thank the version of you that kept going.",
      "Old songs, old streets, same heart.",
      "The best chapters had no plan.",
      "Collect moments, not worries.",
      "Look back to say thank you, not to stay."
    ],
    healing: [
      "Rest is not quitting. It is refuelling.",
      "Heal slowly. It still counts.",
      "Be gentle. You are still learning how to be you.",
      "Some days, getting through is the win.",
      "You can miss it and still not go back.",
      "Feelings are weather. You are the sky.",
      "Breathe first. Decide later.",
      "Closing a door can be an act of love toward yourself."
    ],
    focus: [
      "Small steps still leave footprints.",
      "Start messy. Fix it on the way.",
      "Progress hides in boring repeats.",
      "One hour of focus beats a day of wishing.",
      "Your future is built in the habits no one claps for.",
      "Their chapter twenty is not your chapter one.",
      "Make it work first. Make it perfect later.",
      "Turn the notifications off. Turn the dream on."
    ],
    worth: [
      "You don't need permission to take up space.",
      "Outgrowing people doesn't make you cold. It makes you honest.",
      "Your voice is not too loud. The room is too small.",
      "Stop shrinking to fit places you've already outgrown.",
      "Self-respect is a quiet kind of power.",
      "Say no without a speech.",
      "Be proud of what no one saw you survive.",
      "You are not behind. You are on your own road."
    ],
    dreams: [
      "Dream loud. Work quiet.",
      "Plant it today. The future will thank you with shade.",
      "Big dreams start as small, stubborn hours.",
      "If it scares you and excites you, walk toward it.",
      "Draw the dream big. Then break it into Tuesday.",
      "Someone out there needs what you're afraid to make.",
      "You are allowed to want more.",
      "The next level needs a new you, not a new excuse."
    ]
  };

  // Posted quotes first, then the new ideas mixed across moods so the wall never repeats one mood in a row.
  var QUOTES = POSTED.slice();
  (function () {
    var keys = Object.keys(IDEAS), max = 0;
    keys.forEach(function (k) { max = Math.max(max, IDEAS[k].length); });
    for (var n = 0; n < max; n++) {
      keys.forEach(function (k) {
        if (IDEAS[k][n]) QUOTES.push({ id: k + '-' + n, mood: k, text: IDEAS[k][n] });
      });
    }
  })();

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- toast + copy ---------- */
  var toastEl = $('#toast'), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('show'); }, 1800); }
  function copyText(t) {
    function done() { toast('Copied to clipboard'); }
    function fb() {
      try {
        var a = document.createElement('textarea');
        a.value = t; a.style.position = 'fixed'; a.style.opacity = '0';
        document.body.appendChild(a); a.select();
        var ok = document.execCommand('copy'); a.remove();
        if (ok) done(); else toast('Select the text to copy it');
      } catch (e) { toast('Select the text to copy it'); }
    }
    try { navigator.clipboard.writeText(t).then(done, fb); } catch (e) { fb(); }
  }
  function cite(q) { return '“' + q.text + '” — ' + (q.by || 'R.J QUOTES'); }

  /* ---------- saved quotes (per browser) ---------- */
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem('rjq-saved') || '[]'); } catch (e) { saved = []; }
  function persist() { try { localStorage.setItem('rjq-saved', JSON.stringify(saved)); } catch (e) {} }

  /* ---------- follow button ---------- */
  if (TIKTOK_URL) {
    var fa = document.createElement('a');
    fa.className = 'btn solid'; fa.href = TIKTOK_URL; fa.target = '_blank'; fa.rel = 'noopener'; fa.textContent = 'Follow on TikTok';
    $('#actions').insertBefore(fa, $('#actions').firstChild);
    var ff = $('#footFollow'); ff.href = TIKTOK_URL; ff.hidden = false;
  }

  /* ---------- stars ---------- */
  var starBox = $('#stars');
  for (var s = 0; s < 36; s++) {
    var st = document.createElement('i');
    st.style.left = (Math.random() * 100).toFixed(1) + '%';
    st.style.top = (Math.random() * 70).toFixed(1) + '%';
    st.style.animationDelay = (Math.random() * 3.6).toFixed(2) + 's';
    starBox.appendChild(st);
  }

  /* ---------- mood chips ---------- */
  function makeChips(box, attr, onPick, before) {
    var all = [['all', 'All']].concat(Object.keys(MOODS).map(function (k) { return [k, MOODS[k]]; }));
    all.forEach(function (pair, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset[attr] = pair[0]; b.textContent = pair[1];
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        $$('.chip', box).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
        onPick(pair[0]);
      });
      if (before) box.insertBefore(b, before); else box.appendChild(b);
    });
  }

  /* ---------- wall ---------- */
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  var grid = $('#grid'), moreBtn = $('#more'), countEl = $('#count');
  var list = QUOTES, shown = 0, PAGE = 12;
  var copySaved = document.createElement('button');
  copySaved.type = 'button'; copySaved.className = 'chip'; copySaved.hidden = true;
  copySaved.addEventListener('click', function () {
    var picked = QUOTES.filter(function (q) { return saved.indexOf(q.id) > -1 && !q.special; });
    if (picked.length) copyText(picked.map(cite).join('\n\n'));
  });

  function setCount() {
    countEl.textContent = 'Showing ' + shown + ' of ' + list.length;
    copySaved.hidden = saved.length === 0;
    copySaved.textContent = 'Copy saved (' + saved.length + ')';
    moreBtn.hidden = shown >= list.length;
  }

  function makeCard(q) {
    var a = document.createElement('article');
    a.className = 'card m-' + q.mood + ((q.wide || q.text.length > 170) ? ' wide' : '');
    a.dataset.mood = q.mood;

    var tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = q.pinned ? 'Pinned · ' + q.views : (q.posted ? 'Posted' : 'New idea');
    a.appendChild(tag);

    if (q.mood === 'sea') {
      var sb = document.createElement('span'); sb.className = 'sunblob'; sb.setAttribute('aria-hidden', 'true'); a.appendChild(sb);
      var d = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      d.setAttribute('class', 'deco'); d.setAttribute('viewBox', '0 0 160 150'); d.setAttribute('aria-hidden', 'true');
      var u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#boat'); d.appendChild(u); a.appendChild(d);
    }
    if (q.mood === 'grit') {
      var bl = document.createElement('span'); bl.className = 'block'; bl.setAttribute('aria-hidden', 'true'); a.appendChild(bl);
    }

    var p = document.createElement('p'); p.className = 'q' + (q.text.length > 190 ? ' xlong' : (q.text.length > 100 ? ' long' : '')); p.textContent = q.text; a.appendChild(p);
    if (q.by) { var by = document.createElement('p'); by.className = 'by'; by.textContent = '— ' + q.by; a.appendChild(by); }
    if (q.sub) { var sp = document.createElement('p'); sp.className = 'sub'; sp.textContent = q.sub; a.appendChild(sp); }

    var foot = document.createElement('div'); foot.className = 'foot';
    var isOn = saved.indexOf(q.id) > -1;
    var save = document.createElement('button');
    save.type = 'button'; save.className = 'mini' + (isOn ? ' on' : '');
    save.innerHTML = HEART + '<span>' + (isOn ? 'Saved' : 'Save') + '</span>';
    save.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    save.addEventListener('click', function () {
      var at = saved.indexOf(q.id), on = at === -1;
      if (on) saved.push(q.id); else saved.splice(at, 1);
      persist();
      save.classList.toggle('on', on);
      save.setAttribute('aria-pressed', on ? 'true' : 'false');
      save.lastChild.textContent = on ? 'Saved' : 'Save';
      if (on) toast('Saved to this browser');
      setCount();
    });
    var cp = document.createElement('button');
    cp.type = 'button'; cp.className = 'mini'; cp.textContent = 'Copy';
    cp.addEventListener('click', function () { copyText(cite(q)); });
    foot.appendChild(save); foot.appendChild(cp); a.appendChild(foot);
    return a;
  }

  function renderMore(animate) {
    var end = Math.min(shown + PAGE, list.length);
    for (var i = shown; i < end; i++) {
      var c = makeCard(list[i]);
      grid.appendChild(c);
      if (animate && !reduce) c.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: (i - shown) * 45, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    }
    shown = end;
    setCount();
  }
  function applyFilter(f) {
    list = f === 'all' ? QUOTES : QUOTES.filter(function (q) { return q.mood === f; });
    grid.textContent = ''; shown = 0;
    renderMore(true);
  }
  makeChips($('#fChips'), 'f', applyFilter, countEl);
  $('#fChips').insertBefore(copySaved, countEl);
  moreBtn.addEventListener('click', function () { renderMore(true); });
  renderMore(false);

  /* ---------- flying card deck ---------- */
  var deckEl = $('#deck'), dcards = $$('.dcard', deckEl);
  var pool = QUOTES.filter(function (q) { return !q.special; });
  var dpool = shuffle(pool), di = 0, busy = false;
  function setCard(card, q) {
    $('.pill', card).textContent = MOODS[q.mood] + (q.by ? ' · ' + q.by : '');
    var p = $('.dq', card);
    p.textContent = q.text;
    p.dataset.len = q.text.length > 190 ? 'xl' : (q.text.length > 105 ? 'l' : (q.text.length > 58 ? 'm' : 's'));
    card._q = q;
  }
  function setK(card, k) { card.style.setProperty('--k', k); card.dataset.k = k; }
  function layoutDeck() {
    dcards.forEach(function (c, k) { setCard(c, dpool[(di + k) % dpool.length]); setK(c, k); });
  }
  function nextCard() {
    if (busy) return;
    busy = true;
    var top = dcards.shift();
    function reset() {
      top.style.transition = 'none';
      top.classList.remove('fly');
      di = (di + 1) % dpool.length;
      setCard(top, dpool[(di + 2) % dpool.length]);
      setK(top, 2);
      void top.offsetWidth;
      top.style.transition = '';
      dcards.push(top);
      busy = false;
    }
    dcards.forEach(function (c, k) { setK(c, k); });
    if (reduce) { reset(); return; }
    top.style.setProperty('--dir', Math.random() < 0.5 ? -1 : 1);
    top.classList.add('fly');
    top.addEventListener('animationend', reset, { once: true });
  }
  function setDeckMood(f) {
    dpool = shuffle(f === 'all' ? pool : pool.filter(function (q) { return q.mood === f; }));
    di = 0; layoutDeck();
  }
  makeChips($('#mChips'), 'm', setDeckMood);
  layoutDeck();
  $('#mNext').addEventListener('click', nextCard);
  deckEl.addEventListener('click', nextCard);
  $('#mCopy').addEventListener('click', function () { copyText(cite(dcards[0]._q)); });

  /* ---------- reveal on scroll (elements stay visible if this never runs) ---------- */
  function below(el) { return el.getBoundingClientRect().top > window.innerHeight * 0.92; }
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      if (e.target._go) e.target._go();
    });
  }, { threshold: 0.12 }) : null;
  function onEnter(el, fn) { if (!io || reduce || !below(el)) return; el._go = fn; io.observe(el); }
  $$('[data-reveal]').forEach(function (el) {
    onEnter(el, function () {
      el.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 750, delay: +(el.dataset.delay || 0), easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  });
  $$('[data-count]').forEach(function (el) {
    var end = +el.dataset.count;
    onEnter(el, function () {
      var t0 = performance.now(), dur = 1300;
      el.textContent = '0';
      (function tick(t) {
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * e);
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  });

  /* ---------- ignite scene: words light up with scroll ---------- */
  var ig = $('#ignite'), stage = $('.stage', ig), igLine = $('#igLine'), words = [];
  "The sea won't wait till you're ready. Sail anyway.".split(' ').forEach(function (w, i, arr) {
    var sp = document.createElement('span');
    sp.className = 'w' + (i >= arr.length - 2 ? ' hot' : '');
    sp.textContent = w; igLine.appendChild(sp); words.push(sp);
  });
  var ticking = false;
  function update() {
    ticking = false;
    var r = ig.getBoundingClientRect();
    var total = r.height - stage.clientHeight;
    var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    ig.style.setProperty('--p', p.toFixed(4));
    var n = Math.round(Math.min(1, p * 1.15) * words.length);
    words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();

  /* ---------- hero light follows the pointer ---------- */
  var hero = $('#top');
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- petals drifting down the page; scrolling blows them along ---------- */
  if (!reduce) {
    var cv = document.createElement('canvas');
    cv.className = 'petals'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W = 0, H = 0;
    var sizeCv = function () {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeCv(); window.addEventListener('resize', sizeCv);
    var mk = function (spread) {
      return { x: Math.random() * W, y: spread ? Math.random() * H : -20, s: 5 + Math.random() * 9, vy: 0.4 + Math.random() * 0.7,
        ph: Math.random() * 6.28, sp: 0.01 + Math.random() * 0.02, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.03, pink: Math.random() < 0.7 };
    };
    var ps = [], N = W < 600 ? 16 : 28;
    for (var n = 0; n < N; n++) ps.push(mk(true));
    var lastY = window.scrollY, boost = 0;
    var frame = function () {
      requestAnimationFrame(frame);
      if (document.hidden) return;
      var dy = window.scrollY - lastY; lastY = window.scrollY;
      boost = boost * 0.92 + dy * 0.12;
      ctx.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.ph += p.sp;
        p.x += Math.sin(p.ph) * 0.7 + 0.25;
        p.y += p.vy + boost * 0.6 * (p.s / 10);
        p.rot += p.vr;
        if (p.y > H + 24) { p.y = -20; p.x = Math.random() * W; }
        if (p.y < -40) { p.y = H + 20; p.x = Math.random() * W; }
        if (p.x > W + 24) p.x = -20;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.pink ? 'rgba(209,26,108,.5)' : 'rgba(255,122,184,.55)';
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.quadraticCurveTo(p.s * 0.9, -p.s * 0.2, 0, p.s);
        ctx.quadraticCurveTo(-p.s * 0.9, -p.s * 0.2, 0, -p.s);
        ctx.fill();
        ctx.restore();
      });
    };
    requestAnimationFrame(frame);
  }

  /* ---------- send-a-quote form ---------- */
  var qForm = $('#quoteForm');
  if (qForm) {
    var qMood = $('#qMood'), qText = $('#qText'), qCount = $('#qCount'), qStatus = $('#qStatus'), qSend = $('#qSend');
    var ph = document.createElement('option');
    ph.value = ''; ph.textContent = 'Choose an idea'; ph.disabled = true; ph.selected = true; qMood.appendChild(ph);
    Object.keys(MOODS).forEach(function (k) {
      var o = document.createElement('option'); o.value = k; o.textContent = MOODS[k]; qMood.appendChild(o);
    });
    qText.addEventListener('input', function () { qCount.textContent = qText.value.length; });
    var say = function (msg, kind) { qStatus.textContent = msg; qStatus.className = 'status' + (kind ? ' ' + kind : ''); };
    qForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var mood = qMood.value;
      var quote = qText.value.replace(/\s+/g, ' ').trim();
      var handle = $('#qHandle').value.trim().replace(/^@/, '');
      if (!mood) return say('Pick the idea your quote belongs to.', 'err');
      if (quote.length < 8) return say('Write a little more. Quotes need at least 8 characters.', 'err');
      if (!/^[A-Za-z0-9._]{2,24}$/.test(handle)) return say('Use your TikTok account name: letters, numbers, dots and underscores only.', 'err');
      if (!$('#qAgree').checked) return say('Tick the box so I know you follow and agree.', 'err');
      qSend.disabled = true; say('Sending…');
      fetch('/api/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood: mood, quote: quote, handle: handle, agree: true, website: $('#qWeb').value })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; });
      }).then(function (res) {
        if (res.ok) {
          say('Thank you! Your quote was sent. If I post it, I will mention @' + handle + '.', 'ok');
          qForm.reset(); qCount.textContent = '0';
        } else {
          say(res.d.error || 'Something went wrong. Please try again in a minute.', 'err');
        }
      }).catch(function () {
        say('Could not reach the site. Check your internet and try again.', 'err');
      }).then(function () { qSend.disabled = false; });
    });
  }
})();
