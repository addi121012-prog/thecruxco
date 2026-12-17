/* The Crux Career course player. Plain JS, no build step. */
(function () {
  'use strict';
  var D = JSON.parse(document.getElementById('cx-data').textContent);
  var P = Object.assign({ done: {}, ex: {}, quiz: {}, exA: {}, quizA: {}, cap: {}, last: '' }, D.progress || {});
  ['done', 'ex', 'quiz', 'exA', 'quizA', 'cap'].forEach(function (k) { if (!P[k] || typeof P[k] !== 'object') P[k] = {}; });
  var side = document.getElementById('lx-side');
  var view = document.getElementById('lx-view');
  var welcome = /[?&]welcome=1/.test(location.search);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function inr(n) {
    n = Math.round(Number(n) || 0);
    var a = Math.abs(n);
    if (a >= 1e7) return '₹' + (n / 1e7).toLocaleString('en-IN', { maximumFractionDigits: 2 }) + ' crore';
    if (a >= 1e5) return '₹' + (n / 1e5).toLocaleString('en-IN', { maximumFractionDigits: 2 }) + ' lakh';
    return '₹' + n.toLocaleString('en-IN');
}

  // Saved answers. P.exA[lessonExerciseId] and P.quizA[moduleId] each hold
  // { a: { index: chosenOption }, c: 1 once the whole thing is locked in }, so a
  // revisited exercise or checkpoint shows the learner's own choices again.
  // n is how many answer slots the content has now. Questions or items can be
  // added, removed or reworded between visits, so anything that no longer fits
  // is dropped rather than shown against the wrong question.
  function slot(bag, id, n) {
    var s = P[bag][id];
    if (!s || typeof s !== 'object') s = {};
    if (!s.a || typeof s.a !== 'object') s.a = {};
    if (typeof n === 'number') Object.keys(s.a).forEach(function (k) { if (!(Number(k) >= 0 && Number(k) < n)) delete s.a[k]; });
    return s;
  }
  function keep(bag, id, s) { P[bag][id] = s; }
  function hasAnswers(bag, id) {
    var s = P[bag][id];
    return !!(s && s.a && Object.keys(s.a).length);
  }
  function isPerm(a, n) {
    if (!a || a.length !== n) return false;
    var seen = {};
    for (var i = 0; i < n; i++) { var v = a[i]; if (typeof v !== 'number' || v < 0 || v >= n || seen[v]) return false; seen[v] = 1; }
    return true;
  }

  // ---------- structure ----------
  var flat = [];
  D.modules.forEach(function (m, mi) {
    m.lessons.forEach(function (l, li) { flat.push({ kind: 'lesson', id: l.id, m: m, mi: mi, l: l, li: li }); });
    flat.push({ kind: 'check', id: m.id + '-check', m: m, mi: mi });
  });
  var byId = {}; flat.forEach(function (x, i) { x.i = i; byId[x.id] = x; });
  var NUMW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function passNeed(m) { return Math.ceil(m.checkpoint.length * 0.75); }
  function quizPassed(m) { return (P.quiz[m.id] || 0) >= passNeed(m); }
  function modDone(m) { return m.lessons.every(function (l) { return P.done[l.id]; }) && quizPassed(m); }
  function capScores() { var s = P.cap.s || {}; return D.capstone ? D.capstone.dims.map(function (_, i) { return s[i]; }) : []; }
  function capDone() { return D.capstone && capScores().every(function (v) { return typeof v === 'number'; }); }
  function allDone() { return D.modules.every(modDone); }
  function pct() {
    var tot = 0, got = 0;
    D.modules.forEach(function (m) { m.lessons.forEach(function (l) { tot++; if (P.done[l.id]) got++; }); tot++; if (quizPassed(m)) got++; });
    return Math.round((got / tot) * 100);
  }

  // ---------- saving ----------
  var saveTimer = null, saving = false, dirty = false;
  var saveEl = document.getElementById('lx-save');
  function save() { dirty = true; saveEl.textContent = 'Saving…'; clearTimeout(saveTimer); saveTimer = setTimeout(flush, 700); }
  function flush(keepalive) {
    if (!dirty || saving) return;
    saving = true; dirty = false;
    fetch('/api/career/progress', { method: 'PUT', keepalive: !!keepalive, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ course: D.slug, data: P }) })
      .then(function (r) { if (!r.ok) throw new Error(); saveEl.textContent = 'Saved'; })
      .catch(function () { dirty = true; saveEl.textContent = 'Offline, retrying'; setTimeout(flush, 5000); })
      .then(function () { saving = false; if (dirty) flush(); });
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(true); });

  // ---------- sidebar ----------
  function renderSide(cur) {
    var curMod = cur && byId[cur] ? byId[cur].m.id : null;
    var h = '';
    D.modules.forEach(function (m, mi) {
      var ld = m.lessons.filter(function (l) { return P.done[l.id]; }).length;
      var open = m.id === curMod;
      h += '<div class="lx-mod' + (modDone(m) ? ' done' : '') + (open ? ' open' : '') + '" data-mod="' + m.id + '">' +
        '<button type="button" data-toggle="' + m.id + '"><span class="n">' + (modDone(m) ? '✓' : mi + 1) + '</span><span>' + esc(m.title) +
        '<span class="c">' + ld + '/' + m.lessons.length + ' lessons' + (quizPassed(m) ? ' · checkpoint passed' : '') + '</span></span></button><ul>';
      m.lessons.forEach(function (l) {
        h += '<li><a href="#' + l.id + '" class="' + (P.done[l.id] ? 'ok ' : '') + (cur === l.id ? 'on' : '') + '"><span class="t"></span><span>' + esc(l.title) + '</span></a></li>';
      });
      h += '<li><a href="#' + m.id + '-check" class="' + (quizPassed(m) ? 'ok ' : '') + (cur === m.id + '-check' ? 'on' : '') + '"><span class="t"></span><span>Module checkpoint</span></a></li></ul></div>';
    });
    h += '<div class="lx-final"><a href="#exam" class="' + (allDone() ? '' : 'locked ') + (cur === 'exam' ? 'on' : '') + '">' + (D.cert ? '✓ Final exam passed' : (allDone() ? 'Final exam →' : '🔒 Final exam')) + '</a>' +
      (D.cert ? '<a href="/career/certificate/' + encodeURIComponent(D.cert.code) + '/" style="margin-top:8px">View certificate</a>' : '') +
      (D.capstone ? '<a href="#capstone" class="' + (cur === 'capstone' ? 'on' : '') + '" style="margin-top:8px">' + (capDone() ? '✓ ' : '') + 'Capstone project</a>' : '') + '</div>';
    side.innerHTML = h;
    var p = pct();
    document.getElementById('lx-bar').style.width = p + '%';
    document.getElementById('lx-pct').textContent = p + '%';
  }
  side.addEventListener('click', function (e) {
    var t = e.target.closest('[data-toggle]');
    if (t) { t.parentElement.classList.toggle('open'); return; }
    if (e.target.closest('a')) closeMenu();
  });
  var menuBtn = document.getElementById('lx-menu');
  function closeMenu() { side.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () { var o = side.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o)); });

  // ---------- exercises ----------
  function exBox(title, status) {
    return el('<section class="ex"><div class="ex__head"><span>' + title + '</span><span class="st">' + esc(status) + '</span></div><div class="ex__body"></div></section>');
  }
  function markEx(id, box, status) {
    if (!P.ex[id]) { P.ex[id] = 1; save(); }
    box.querySelector('.st').textContent = status || 'Completed \u2713';
    document.dispatchEvent(new Event('cx:exdone'));
  }

  function exSort(ex, id, box) {
    var n = ex.items.length, body = box.querySelector('.ex__body'), st = slot('exA', id, n), ans = st.a;
    function answered() { return ex.items.filter(function (_, i) { return ans[i] != null; }).length; }
    function score() { return ex.items.filter(function (it, i) { return ans[i] === it[1]; }).length; }
    function draw() {
      var all = answered() === n;
      var h = '<p class="ex__prompt">' + esc(ex.prompt) + '</p>' +
        (all ? '' : '<p class="ex-lock">One attempt per item. Once you pick a bucket, it locks and the answer appears.</p>');
      ex.items.forEach(function (it, i) {
        var v = ans[i], locked = v != null, right = v === it[1];
        h += '<div class="ex-item ' + (locked ? (right ? 'right' : 'wrong') : '') + '"><p>' + esc(it[0]) + '</p><div class="ex-btns">' +
          ex.buckets.map(function (b, bi) {
            var c = 'ex-chip';
            if (locked) { if (bi === it[1]) c += ' right'; else if (v === bi) c += ' wrong'; }
            return '<button type="button" class="' + c + '" data-i="' + i + '" data-b="' + bi + '"' + (locked ? ' disabled' : '') + '>' + esc(b) + '</button>';
          }).join('') + '</div>' +
          (locked
            ? '<div class="ex-why">' + (right ? 'Correct. ' : 'Not quite \u2014 it belongs under \u201c' + esc(ex.buckets[it[1]]) + '\u201d. ') + esc(it[2] || '') + '</div>'
            : '') + '</div>';
      });
      h += '<div class="ex-msg ' + (all ? 'good' : '') + '">' + (all
        ? score() + ' of ' + n + ' correct. Read the answers above, then continue.'
        : answered() + ' of ' + n + ' sorted') + '</div>';
      body.innerHTML = h;
      if (all) markEx(id, box, 'Completed \u2713 \u00b7 ' + score() + '/' + n + ' correct');
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('[data-b]'); if (!b || b.disabled) return;
      var i = Number(b.dataset.i); if (ans[i] != null) return; // one attempt only
      ans[i] = Number(b.dataset.b);
      st.c = answered() === n ? 1 : 0;
      keep('exA', id, st); save(); draw();
    });
    draw();
  }

  function exChoice(ex, id, box) {
    var n = ex.questions.length, body = box.querySelector('.ex__body'), st = slot('exA', id, n), ans = st.a;
    function answered() { return ex.questions.filter(function (_, qi) { return ans[qi] != null; }).length; }
    function score() { return ex.questions.filter(function (q, qi) { return ans[qi] === q.a; }).length; }
    function draw() {
      var all = answered() === n;
      var h = '<p class="ex__prompt">' + esc(ex.prompt) + '</p>' +
        (all ? '' : '<p class="ex-lock">One attempt per question. Once you pick, the answer locks and the explanation appears.</p>');
      ex.questions.forEach(function (q, qi) {
        var v = ans[qi], locked = v != null, right = v === q.a;
        h += '<div class="ex-q"><p>' + esc(q.q) + '</p>' + q.o.map(function (o, oi) {
          var c = 'ex-opt';
          if (locked) { if (oi === q.a) c += ' right'; else if (v === oi) c += ' wrong'; }
          return '<button type="button" class="' + c + '" data-q="' + qi + '" data-o="' + oi + '"' + (locked ? ' disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + (locked
          ? '<div class="ex-why" style="color:' + (right ? 'var(--ok)' : 'var(--bad)') + '">' +
            (right ? 'Correct. ' : 'Not quite \u2014 the right answer is \u201c' + esc(q.o[q.a]) + '\u201d. ') + esc(q.w) + '</div>'
          : '') + '</div>';
      });
      h += '<div class="ex-msg ' + (all ? 'good' : '') + '">' + (all
        ? score() + ' of ' + n + ' correct. Read the explanations above, then continue.'
        : answered() + ' of ' + n + ' answered') + '</div>';
      body.innerHTML = h;
      if (all) markEx(id, box, 'Completed \u2713 \u00b7 ' + score() + '/' + n + ' correct');
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('[data-o]'); if (!b || b.disabled) return;
      var qi = Number(b.dataset.q); if (ans[qi] != null) return; // one attempt only
      ans[qi] = Number(b.dataset.o);
      st.c = answered() === n ? 1 : 0;
      keep('exA', id, st); save(); draw();
    });
    draw();
  }

  function exRank(ex, id, box) {
    var body = box.querySelector('.ex__body'), st = slot('exA', id, ex.items.length);
    var order = ex.items.map(function (_, i) { return i; }).reverse();
    if (order.length > 2) { var t = order[0]; order[0] = order[1]; order[1] = t; }
    var saved = ex.items.map(function (_, p) { return st.a[p]; });
    var checked = !!st.c;
    if (isPerm(saved, ex.items.length)) order = saved; else checked = false;
    function correct() { return order.every(function (ix, p) { return p === 0 || ex.items[order[p - 1]].score >= ex.items[ix].score; }); }
    function rightOrder() {
      return ex.items.map(function (it, i) { return i; }).sort(function (a, b) { return ex.items[b].score - ex.items[a].score; })
        .map(function (i) { return ex.items[i].label; });
    }
    function draw() {
      var good = checked && correct();
      var h = '<p class="ex__prompt">' + esc(ex.prompt) + '</p><div class="ex-sub"><span>' + esc(ex.scoreLabel) + ' = ' + esc(ex.formula) + '</span></div>' +
        (checked ? '' : '<p class="ex-lock">One attempt: put them in order, then check. The scores and the right order are revealed straight after.</p>');
      order.forEach(function (ix, p) {
        var it = ex.items[ix];
        h += '<div class="ex-rank"><b>' + (p + 1) + '</b><div><strong>' + esc(it.label) + '</strong><small>' + esc(it.meta) + '</small></div>' +
          (checked ? '<span class="sc">' + it.score + '</span>' : '<span></span>') +
          '<div class="ex-mv"><button type="button" data-u="' + p + '"' + (checked || p === 0 ? ' disabled' : '') + ' aria-label="Move up">\u2191</button><button type="button" data-d="' + p + '"' + (checked || p === order.length - 1 ? ' disabled' : '') + ' aria-label="Move down">\u2193</button></div></div>';
      });
      var msg = !checked ? '' : good
        ? 'Spot on. That is the order the evidence supports.'
        : 'Not quite. Worked out as ' + ex.formula + ', the right order is: ' + rightOrder().join(' \u2192 ') + '.';
      h += '<div class="ex-act">' + (checked ? '' : '<button type="button" class="cx-btn" data-check>Check ranking</button>') +
        '<span class="ex-msg ' + (good ? 'good' : checked ? 'bad' : '') + '">' + esc(msg) + '</span></div>';
      body.innerHTML = h;
      if (checked) markEx(id, box, good ? 'Completed \u2713 \u00b7 right order' : 'Completed \u2713 \u00b7 right order shown');
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled || checked) return;
      if (b.hasAttribute('data-check')) {
        checked = true; st.c = 1;
        order.forEach(function (ix, p) { st.a[p] = ix; });
        keep('exA', id, st); save(); draw(); return;
      }
      var p = b.dataset.u != null ? Number(b.dataset.u) : Number(b.dataset.d), q = b.dataset.u != null ? p - 1 : p + 1;
      var t = order[p]; order[p] = order[q]; order[q] = t; draw();
    });
    draw();
  }

  var CALCS = {
    potential: {
      fields: [['n', 'Clinics with the problem', 40000], ['reach', 'Share you can reach (%)', 30], ['win', 'Share of those who buy (%)', 10], ['price', 'Price per clinic per year (₹)', 12000]],
      run: function (v) {
        var tam = v.n * v.price, sam = tam * v.reach / 100, cust = v.n * v.reach / 100 * v.win / 100, som = cust * v.price;
        return { out: [['TAM (everyone with the problem)', inr(tam)], ['SAM (who you can reach)', inr(sam)], ['SOM (realistic yearly revenue)', inr(som)], ['Paying clinics', Math.round(cust).toLocaleString('en-IN')]],
          verdict: som >= 1e7 ? 'A realistic revenue above ₹1 crore a year: worth a serious business case.' : 'Under ₹1 crore a year realistically. Check if a bigger segment or higher price makes sense.' };
      },
    },
    funnel: {
      fields: [['ac', 'A: Online ads, cost (₹)', 30000], ['al', 'A: Leads', 600], ['ap', 'A: Paying clinics', 2], ['bc', 'B: Doctors’ association talk, cost (₹)', 10000], ['bl', 'B: Leads', 40], ['bp', 'B: Paying clinics', 8]],
      run: function (v) {
        var a = v.ap ? v.ac / v.ap : Infinity, b = v.bp ? v.bc / v.bp : Infinity;
        var cpl = function (c, l) { return l ? inr(c / l) : '—'; }, cv = function (p, l) { return l ? (p / l * 100).toFixed(1) + '%' : '—'; };
        return { out: [['A: cost per lead', cpl(v.ac, v.al)], ['A: lead → customer', cv(v.ap, v.al)], ['A: cost per customer', isFinite(a) ? inr(a) : '—', a < b], ['B: cost per lead', cpl(v.bc, v.bl)], ['B: lead → customer', cv(v.bp, v.bl)], ['B: cost per customer', isFinite(b) ? inr(b) : '—', b < a]],
          verdict: a === b ? 'Both cost the same per customer.' : (a < b ? 'A wins on cost per customer.' : 'B wins on cost per customer.') + ' Cheap leads are not the same as cheap customers.' };
      },
    },
    ltv: {
      fields: [['arpu', 'Revenue per clinic per month (₹)', 1500], ['gm', 'Gross margin (%)', 80], ['churn', 'Monthly churn (%)', 4], ['cac', 'Cost to acquire a clinic (₹)', 9000]],
      run: function (v) {
        var life = v.churn > 0 ? 100 / v.churn : Infinity, ltv = v.arpu * v.gm / 100 * life, ratio = v.cac ? ltv / v.cac : Infinity, pay = v.arpu * v.gm > 0 ? v.cac / (v.arpu * v.gm / 100) : Infinity;
        return { out: [['Average lifetime', isFinite(life) ? life.toFixed(0) + ' months' : '∞'], ['Lifetime value (LTV)', isFinite(ltv) ? inr(ltv) : '∞'], ['LTV : CAC', isFinite(ratio) ? ratio.toFixed(1) + ' : 1' : '∞'], ['Payback period', isFinite(pay) ? pay.toFixed(1) + ' months' : '—']],
          verdict: ratio >= 3 && pay <= 12 ? 'Healthy: LTV:CAC of 3 or more and payback within a year.' : 'Needs work: try lowering churn or CAC, or raising price, and watch the ratio move.' };
      },
    },
    growth: {
      fields: [['a', 'Starting value', 4200000], ['b', 'Ending value', 6100000], ['y', 'Number of years between them', 2], ['ra', 'Starting rate (%), e.g. return rate', 8], ['rb', 'Ending rate (%)', 10]],
      run: function (v) {
        var ch = v.a ? (v.b - v.a) / v.a * 100 : Infinity, cagr = v.a > 0 && v.y > 0 ? (Math.pow(v.b / v.a, 1 / v.y) - 1) * 100 : Infinity, pp = v.rb - v.ra, rel = v.ra ? (v.rb - v.ra) / v.ra * 100 : Infinity;
        var f = function (x, d) { return isFinite(x) ? (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(d) : '—'; };
        return { out: [['Total change', f(ch, 1) + '%'], ['Average yearly growth (CAGR)', f(cagr, 1) + '%'], ['Rate change in percentage points', f(pp, 1) + ' pp'], ['Rate change in per cent', f(rel, 1) + '%']],
          verdict: 'Total change and yearly growth tell different stories, and so do percentage points and per cent. Say which one you mean in every headline.' };
      },
    },
    evm: {
      fields: [['bac', 'Total budget (BAC, ₹)', 4000000], ['plan', 'Work planned to be done by today (%)', 50], ['done', 'Work actually done by today (%)', 40], ['ac', 'Money actually spent so far (AC, ₹)', 2200000]],
      run: function (v) {
        var pv = v.bac * v.plan / 100, ev = v.bac * v.done / 100, sv = ev - pv, cv = ev - v.ac, spi = pv ? ev / pv : Infinity, cpi = v.ac ? ev / v.ac : Infinity, eac = isFinite(cpi) && cpi > 0 ? v.bac / cpi : Infinity;
        var sg = function (x) { return (x < 0 ? '−' : '+') + inr(Math.abs(x)); };
        return { out: [['Planned value (PV)', inr(pv)], ['Earned value (EV)', inr(ev)], ['Schedule variance (EV − PV)', sg(sv)], ['Cost variance (EV − AC)', sg(cv)], ['SPI (EV ÷ PV)', isFinite(spi) ? spi.toFixed(2) : '—', spi >= 1], ['CPI (EV ÷ AC)', isFinite(cpi) ? cpi.toFixed(2) : '—', cpi >= 1], ['Forecast total cost (BAC ÷ CPI)', isFinite(eac) ? inr(eac) : '—']],
          verdict: (spi >= 1 ? 'On or ahead of schedule' : 'Behind schedule') + ' and ' + (cpi >= 1 ? 'on or under budget.' : 'over budget: every ₹1 spent has earned only ' + (isFinite(cpi) ? '₹' + cpi.toFixed(2) : '—') + ' of planned work.') };
      },
    },
    tokens: {
      fields: [['req', 'Requests per day', 5000], ['tin', 'Input tokens per request', 1500], ['tout', 'Output tokens per request', 300], ['pin', 'Price per million input tokens (₹)', 180], ['pout', 'Price per million output tokens (₹)', 900], ['rd', 'Share of input read from cache (%)', 0], ['wr', 'Share of input written to cache (%)', 0], ['rdp', 'Cache read price, as % of normal input (Sonnet 5.5: 5)', 5], ['wrp', 'Cache write price, as % of normal input (5-minute cache: 125)', 125]],
      run: function (v) {
        var rd = Math.min(Math.max(v.rd, 0), 100) / 100, wr = Math.min(Math.max(v.wr, 0), 100 - rd * 100) / 100;
        var factor = (1 - rd - wr) + rd * (v.rdp / 100) + wr * (v.wrp / 100);
        var inCost = v.tin * v.pin / 1e6 * factor, outCost = v.tout * v.pout / 1e6, per = inCost + outCost, day = per * v.req, share = per ? outCost / per * 100 : 0;
        var noCache = v.tin * v.pin / 1e6 + outCost;
        return { out: [['Cost per request', '₹' + per.toFixed(3)], ['Cost per day', inr(day)], ['Cost per month (30 days)', inr(day * 30)], ['Share of cost from output', share.toFixed(0) + '%'], ['Saving from caching', noCache ? ((1 - per / noCache) * 100).toFixed(0) + '%' : '—']],
          verdict: 'Prices shown are Sonnet 5.5 list prices of $2 and $10 per million tokens at about ₹90 to the dollar, as checked in December 2026. Check the current price and exchange rate before you rely on this. Try three levers: a shorter prompt, a tighter answer length, and caching the fixed part of the prompt. A cache write costs more than normal input, so caching only pays when the same prefix is read many times before it expires.' };
      },
    },
    unit: {
      fields: [['spend', 'Marketing and sales spend this month (₹)', 300000], ['newc', 'New paying customers this month', 120], ['arpu', 'Revenue per customer per month (₹)', 799], ['gm', 'Gross margin (%)', 85], ['churn', 'Monthly churn (%)', 5]],
      run: function (v) {
        var cac = v.newc ? v.spend / v.newc : Infinity, mpc = v.arpu * v.gm / 100, life = v.churn > 0 ? 100 / v.churn : Infinity, ltv = mpc * life, ratio = isFinite(cac) && cac > 0 ? ltv / cac : Infinity, pay = mpc > 0 ? cac / mpc : Infinity;
        return { out: [['CAC (cost to acquire a customer)', isFinite(cac) ? inr(cac) : '—'], ['Gross profit per customer per month', inr(mpc)], ['Average customer lifetime', isFinite(life) ? life.toFixed(0) + ' months' : '∞'], ['LTV (lifetime gross profit)', isFinite(ltv) ? inr(ltv) : '∞'], ['LTV : CAC', isFinite(ratio) ? ratio.toFixed(1) + ' : 1' : '∞', ratio >= 3], ['CAC payback', isFinite(pay) ? pay.toFixed(1) + ' months' : '—', pay <= 12]],
          verdict: ratio >= 3 && pay <= 12 ? 'Healthy: each customer returns at least 3 times their acquisition cost, and pays it back within a year.' : 'Not yet healthy. Try lowering spend per customer, reducing churn, or raising price, and watch which lever moves LTV:CAC most.' };
      },
    },
    roi: {
      fields: [['saved', 'Minutes saved per task', 8], ['tasks', 'Tasks per person per week', 15], ['people', 'People using it', 6], ['check', 'Minutes spent checking each AI output', 2], ['rate', 'Cost of one hour of staff time (₹)', 400], ['lic', 'Tool cost per person per month (₹)', 1700]],
      run: function (v) {
        var perMonth = v.tasks * v.people * 4.3, net = (v.saved - v.check) * perMonth / 60, value = net * v.rate, cost = v.lic * v.people, gain = value - cost, roi = cost > 0 ? gain / cost * 100 : Infinity;
        return { out: [['Net hours saved per month', net.toFixed(1) + ' hours'], ['Value of that time', inr(value)], ['Tool cost per month', inr(cost)], ['Net gain per month', (gain < 0 ? '−' : '') + inr(Math.abs(gain)), gain > 0], ['Return on cost', isFinite(roi) ? Math.round(roi) + '%' : '—']],
          verdict: gain <= 0 ? 'It costs more than the time it saves. Cut checking time, pick a more frequent task, or skip this tool.' : (roi < 50 ? 'It pays back, but only just. Check your checking time honestly and make sure saved hours go into useful work.' : 'A clear return. Pilot it, measure the real numbers against a baseline, then scale.') };
      },
    },
  };
  function exCalc(ex, id, box) {
    var c = CALCS[ex.id], body = box.querySelector('.ex__body');
    body.innerHTML = '<p class="ex__prompt">' + esc(ex.prompt) + '</p><div class="ex-calc">' + c.fields.map(function (f) {
      return '<label>' + esc(f[1]) + '<input type="number" inputmode="decimal" min="0" step="any" data-k="' + f[0] + '" value="' + f[2] + '"></label>';
    }).join('') + '</div><div class="ex-out"></div><div class="ex-verdict"></div><div class="ex-act"><button type="button" class="cx-btn" data-done>I’ve explored this</button><span class="ex-msg"></span></div>';
    var changed = false;
    function calc() {
      var v = {}; body.querySelectorAll('[data-k]').forEach(function (i) { v[i.dataset.k] = Math.max(0, Number(i.value) || 0); });
      var r = c.run(v);
      body.querySelector('.ex-out').innerHTML = r.out.map(function (o) { return '<div class="' + (o[2] ? 'win' : '') + '">' + esc(o[0]) + '<b>' + esc(o[1]) + '</b></div>'; }).join('');
      body.querySelector('.ex-verdict').textContent = r.verdict;
    }
    body.addEventListener('input', function () { changed = true; calc(); });
    body.querySelector('[data-done]').addEventListener('click', function () {
      var m = body.querySelector('.ex-msg');
      if (!changed && !P.ex[id]) { m.className = 'ex-msg bad'; m.textContent = 'Change at least one number first and watch what moves.'; return; }
      m.className = 'ex-msg good'; m.textContent = 'Nice. Exercise complete.'; markEx(id, box);
    });
    calc();
  }

  // ---------- views ----------
  // A calm colour per module: mint, sky, lavender, peach, teal, rose, sand, periwinkle, sage.
  var HUES = ['#2BB673', '#3B9DD8', '#8B7FD6', '#E0874F', '#1FA6A0', '#D9668A', '#C9952A', '#5C7FE0', '#6E9E5B'];
  function setHue(mi) { document.body.style.setProperty('--m', HUES[(mi || 0) % HUES.length]); }
  function hero(x, title, meta) {
    setHue(x.mi);
    var pips = x.m.lessons.map(function (l) { return '<i class="' + (P.done[l.id] ? 'ok' : '') + (x.l && x.l.id === l.id ? ' on' : '') + '"></i>'; }).join('') + '<i class="q' + (quizPassed(x.m) ? ' ok' : '') + (x.kind === 'check' ? ' on' : '') + '"></i>';
    return '<header class="lx-hero"><div class="lx-hero__top"><span class="lx-chip">Module ' + (x.mi + 1) + '</span><span class="lx-pips" title="Lessons and checkpoint">' + pips + '</span></div>' +
      '<div class="lx-crumb">' + esc(x.m.title) + '</div><h1>' + title + '</h1><p class="lx-meta">' + meta + '</p></header>';
  }
  function plainHero(kicker, title, meta, mi) {
    setHue(mi);
    return '<header class="lx-hero"><div class="lx-hero__top"><span class="lx-chip">' + kicker + '</span></div><h1>' + title + '</h1>' + (meta ? '<p class="lx-meta">' + meta + '</p>' : '') + '</header>';
  }
  function navFor(x, nextLabel, nextEnabled) {
    var prev = flat[x.i - 1], next = flat[x.i + 1];
    return '<div class="lx-nav"><span>' + (prev ? '<a class="cx-btn cx-btn--ghost" href="#' + prev.id + '">← Previous</a>' : '') + '</span>' +
      '<span style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="lx-hint" id="lx-hint"></span>' +
      '<button class="cx-btn" type="button" id="lx-next"' + (nextEnabled ? '' : ' disabled') + '>' + nextLabel + '</button></span></div>';
  }
  function welcomeBanner() {
    if (!welcome) return '';
    welcome = false;
    history.replaceState(null, '', location.pathname + location.hash);
    return '<div class="lx-banner"><b>You’re in. Welcome to the course.</b>Your progress saves automatically after every lesson and exercise. Come back on any device.</div>';
  }

  function showHome() {
    var first = flat.find(function (x) { return x.kind === 'lesson' && !P.done[x.id]; }) || flat[0];
    view.innerHTML = welcomeBanner() + plainHero('Your course', esc(D.title), D.modules.length + ' modules · ' + flat.filter(function (x) { return x.kind === 'lesson'; }).length + ' lessons · ' + pct() + '% complete', 0) +
      '<div class="lx-content"><p>' + esc(D.intro) + '</p><div class="note"><b>How this works</b>Read each lesson, then do its exercise. Pass each module checkpoint (' + passNeed(D.modules[0]) + ' of ' + D.modules[0].checkpoint.length + ' right) to finish the module. When all ' + (NUMW[D.modules.length] || D.modules.length) + ' modules are done, the final exam unlocks: score ' + D.passMark + '% or more for your certificate.</div></div>' +
      '<div class="lx-nav"><span></span><a class="cx-btn" href="#' + first.id + '">' + (pct() > 0 ? 'Continue where you left off →' : 'Start lesson 1 →') + '</a></div><p class="lx-credits">' + esc(D.credits) + '</p>';
    renderSide(null);
  }

  function showLesson(x) {
    var l = x.l, ex = l.exercise, exId = l.id;
    var done = !!P.done[l.id];
    view.innerHTML = welcomeBanner() + hero(x, esc(l.title), l.mins + ' min read · Lesson ' + (x.li + 1) + ' of ' + x.m.lessons.length + (done ? ' · Completed ✓' : '')) +
      '<div class="lx-content">' + l.html + '</div><div id="lx-ex"></div>' +
      navFor(x, done ? 'Next →' : 'Mark complete and continue →', !ex || done || !!P.ex[exId]);
    if (ex) {
      var titles = { sort: 'Exercise · Sort it', choice: 'Exercise · Your call', rank: 'Exercise · Rank it', calc: 'Exercise · Run the numbers' };
      var credited = !!P.ex[exId], shown = hasAnswers('exA', exId) || ex.type === 'calc';
      var box = exBox(titles[ex.type], credited
        ? (shown ? 'Completed \u2713' : 'Completed earlier \u00b7 answers were not saved then')
        : 'Required to complete this lesson');
      document.getElementById('lx-ex').appendChild(box);
      ({ sort: exSort, choice: exChoice, rank: exRank, calc: exCalc })[ex.type](ex, exId, box);
      if (!done && !P.ex[exId]) document.getElementById('lx-hint').textContent = 'Finish the exercise to continue';
    }
    var btn = document.getElementById('lx-next');
    var onEx = function () { btn.disabled = false; var h = document.getElementById('lx-hint'); if (h) h.textContent = ''; };
    document.addEventListener('cx:exdone', onEx);
    btn.addEventListener('click', function () {
      if (!P.done[l.id]) { P.done[l.id] = Date.now(); save(); }
      var n = flat[x.i + 1]; location.hash = n ? n.id : 'exam';
    });
    cleanup = function () { document.removeEventListener('cx:exdone', onEx); };
    renderSide(l.id);
  }

  function showCheck(x) {
    // Answers and the graded state are saved, so coming back to a finished
    // checkpoint shows what you chose, not a blank form with a "passed" badge.
    var m = x.m, need = passNeed(m), st = slot('quizA', m.id, m.checkpoint.length), ans = st.a;
    var graded = !!st.c && Object.keys(ans).length === m.checkpoint.length;
    var lessonsLeft = m.lessons.filter(function (l) { return !P.done[l.id]; });
    function draw() {
      var score = 0;
      var h = hero(x, 'Module checkpoint', m.checkpoint.length + ' questions · get ' + need + ' right to pass' + (quizPassed(m) ? ' · Passed ✓ (best ' + P.quiz[m.id] + '/' + m.checkpoint.length + ')' : ''));
      if (lessonsLeft.length) h += '<div class="lx-banner" style="background:var(--card);color:var(--ink)"><b>Tip</b>You still have ' + lessonsLeft.length + ' lesson(s) to finish in this module. You can take the checkpoint now, but the module completes only when all lessons are done too.</div>';
      if (!graded && quizPassed(m) && !hasAnswers('quizA', m.id)) h += '<div class="lx-banner" style="background:var(--card);color:var(--ink)"><b>Already passed</b>You passed this checkpoint earlier, before answers were saved, so the form below is blank. Your best score stays either way. Take it again whenever you want to see the answers and explanations.</div>';
      h += '<div class="ex"><div class="ex__body">';
      m.checkpoint.forEach(function (q, qi) {
        var v = ans[qi]; if (graded && v === q.a) score++;
        h += '<div class="ex-q"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' + q.o.map(function (o, oi) {
          var c = 'ex-opt';
          if (graded) { if (oi === q.a) c += ' right'; else if (v === oi) c += ' wrong'; } else if (v === oi) c += ' sel';
          return '<button type="button" class="' + c + '" data-q="' + qi + '" data-o="' + oi + '"' + (graded ? ' disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + (graded ? '<div class="ex-why">' + esc(q.w) + '</div>' : '') + '</div>';
      });
      h += '</div></div>';
      if (graded) {
        var pass = score >= need;
        h += '<div class="lx-result' + (pass ? ' pass' : '') + '"><h2>' + score + ' / ' + m.checkpoint.length + (pass ? ' · Passed' : ' · Not yet') + '</h2><p style="margin:0">' + (pass ? 'Nice work. On to the next module.' : 'Read the explanations above, revisit the lessons if needed, then try again.') + '</p></div>';
        var nx = flat[x.i + 1];
        h += '<div class="lx-nav"><button class="cx-btn cx-btn--ghost" type="button" id="lx-retry">Retake checkpoint</button>' + (pass ? '<a class="cx-btn" href="#' + (nx ? nx.id : 'exam') + '">' + (nx ? 'Next module →' : 'Go to final exam →') + '</a>' : '') + '</div>';
      } else {
        h += '<div class="lx-nav"><span class="lx-hint" id="lx-hint"></span><button class="cx-btn" type="button" id="lx-grade">Submit answers</button></div>';
      }
      view.innerHTML = h;
      if (graded) document.getElementById('lx-retry').onclick = function () {
        Object.keys(ans).forEach(function (k) { delete ans[k]; });
        st.c = 0; graded = false; delete P.quizA[m.id]; save(); draw(); window.scrollTo(0, 0);
      };
      else document.getElementById('lx-grade').onclick = function () {
        if (Object.keys(ans).length < m.checkpoint.length) { document.getElementById('lx-hint').textContent = 'Answer all ' + m.checkpoint.length + ' questions first'; return; }
        graded = true; st.c = 1; keep('quizA', m.id, st);
        var s = m.checkpoint.filter(function (q, qi) { return ans[qi] === q.a; }).length;
        if (s > (P.quiz[m.id] || 0)) P.quiz[m.id] = s;
        save();
        draw(); renderSide(x.id);
      };
    }
    view.onclick = function (e) {
      var b = e.target.closest('[data-o]'); if (!b || graded || b.disabled) return;
      ans[b.dataset.q] = Number(b.dataset.o); keep('quizA', m.id, st); save(); draw();
    };
    draw();
    renderSide(x.id);
  }

  function showExam() {
    renderSide('exam');
    if (!allDone()) {
      var left = D.modules.filter(function (m) { return !modDone(m); });
      view.innerHTML = plainHero('Final exam', 'Almost there', '', 7) + '<div class="lx-lock"><p style="margin-top:0">The final exam unlocks when every module is complete: all lessons done and the checkpoint passed. Still to finish:</p><ul>' +
        left.map(function (m) { var f = flat.find(function (x) { return x.m.id === m.id && ((x.kind === 'lesson' && !P.done[x.id]) || (x.kind === 'check' && !quizPassed(m))); }); return '<li><a href="#' + (f ? f.id : m.lessons[0].id) + '">' + esc(m.title) + '</a></li>'; }).join('') + '</ul></div>';
      return;
    }
    var ans = {}, intro = !!D.cert;
    function draw() {
      if (intro) {
        view.innerHTML = plainHero('Final exam', 'You passed. Congratulations!', '', 0) + '<div class="lx-result pass"><h2>Your certificate is ready</h2><p style="margin:0 0 12px">Best score: ' + D.cert.score + '%. Share it on LinkedIn or add the link to your CV.</p><div class="ex-act"><a class="cx-btn" href="/career/certificate/' + encodeURIComponent(D.cert.code) + '/">View certificate</a><button type="button" class="cx-btn cx-btn--ghost" id="lx-again">Retake for a higher score</button></div></div>';
        document.getElementById('lx-again').onclick = function () { intro = false; draw(); };
        return;
      }
      var h = plainHero('Final exam', 'Final exam', D.exam.length + ' questions · pass mark ' + D.passMark + '% · graded instantly · up to 3 attempts an hour, 6 a day', 7) +
        '<div class="cx-field" style="max-width:420px"><label for="lx-name" style="font-weight:600;font-size:13px">Name on your certificate</label><input class="cx-input" id="lx-name" maxlength="60" value="' + esc(D.user.name) + '"></div><div class="ex"><div class="ex__body">';
      D.exam.forEach(function (q, qi) {
        h += '<div class="ex-q"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' + q.o.map(function (o, oi) { return '<button type="button" class="ex-opt' + (ans[qi] === oi ? ' sel' : '') + '" data-q="' + qi + '" data-o="' + oi + '">' + esc(o) + '</button>'; }).join('') + '</div>';
      });
      h += '</div></div><div class="lx-nav"><span class="lx-hint" id="lx-hint">' + Object.keys(ans).length + ' of ' + D.exam.length + ' answered</span><button class="cx-btn" type="button" id="lx-submit">Submit exam</button></div><div id="lx-res"></div>';
      var keepName = document.getElementById('lx-name') ? document.getElementById('lx-name').value : null;
      view.innerHTML = h;
      if (keepName != null) document.getElementById('lx-name').value = keepName;
      document.getElementById('lx-submit').onclick = submit;
    }
    function submit() {
      var hint = document.getElementById('lx-hint');
      if (Object.keys(ans).length < D.exam.length) { hint.textContent = 'Please answer all ' + D.exam.length + ' questions (' + Object.keys(ans).length + ' done)'; return; }
      var name = document.getElementById('lx-name').value.trim();
      if (!name) { hint.textContent = 'Enter the name for your certificate'; return; }
      var btn = document.getElementById('lx-submit'); btn.disabled = true; btn.textContent = 'Grading…';
      var arr = D.exam.map(function (_, i) { return ans[i]; });
      fetch('/api/career/exam', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ course: D.slug, answers: arr, name: name }) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.ok) throw new Error(d.error || 'Could not grade'); return d; }); })
        .then(function (d) {
          if (d.passed) { D.cert = { code: d.code, score: Math.max(d.pct, D.cert ? D.cert.score : 0) }; D.user.name = name; }
          var res = '<div class="lx-result' + (d.passed ? ' pass' : '') + '"><h2>' + (d.passed ? d.score + ' / ' + d.total + ' (' + d.pct + '%) · Passed' : 'Not yet · you scored ' + d.band + '% to ' + (d.band + 9) + '%') + '</h2>' +
            (d.passed ? '<p>Congratulations! Your certificate has been issued.</p><a class="cx-btn" href="/career/certificate/' + encodeURIComponent(d.code) + '/">View your certificate</a>'
              : '<p style="margin:0">You need ' + d.passMark + '% to pass. Revise these modules, then try again:</p><ul>' + d.review.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul><div class="ex-act"><button type="button" class="cx-btn" id="lx-retake">Retake exam</button></div>') + '</div>';
          document.getElementById('lx-res').innerHTML = res;
          btn.textContent = 'Submitted';
          var rt = document.getElementById('lx-retake'); if (rt) rt.onclick = function () { ans = {}; draw(); window.scrollTo(0, 0); };
          document.getElementById('lx-res').scrollIntoView({ behavior: 'smooth' });
          renderSide('exam');
        })
        .catch(function (e) { btn.disabled = false; btn.textContent = 'Submit exam'; hint.textContent = e.message; });
    }
    view.onclick = function (e) {
      var b = e.target.closest('[data-o]'); if (!b || intro) return;
      if (document.getElementById('lx-submit') && document.getElementById('lx-submit').textContent === 'Submitted') return;
      ans[b.dataset.q] = Number(b.dataset.o);
      b.parentElement.querySelectorAll('.ex-opt').forEach(function (o) { o.classList.toggle('sel', o === b); });
      document.getElementById('lx-hint').textContent = Object.keys(ans).length + ' of ' + D.exam.length + ' answered';
    };
    draw();
  }


  function showCapstone() {
    renderSide('capstone');
    var C = D.capstone;
    if (!C) { location.replace('#'); return; }
    var LV = ['Beginning', 'Developing', 'Proficient', 'Exemplary'];
    P.cap.s = P.cap.s || {}; P.cap.st = P.cap.st || {};
    function draw() {
      var h = plainHero('Capstone project · practical', esc(C.title), 'Do this on real work, then score it against the rubric. Takes a few hours over a week.', 5) +
        '<div class="lx-content">' + C.brief +
        '<h3>Your steps</h3><ol class="cap-steps">' + C.steps.map(function (s, i) { return '<li><label><input type="checkbox" data-step="' + i + '"' + (P.cap.st[i] ? ' checked' : '') + '> <span>' + esc(s) + '</span></label></li>'; }).join('') + '</ol>' +
        '<div class="note"><b>Deliverable</b>' + esc(C.deliverable) + '</div>' +
        (C.resources && C.resources.length ? '<h3>Practice files</h3><ul>' + C.resources.map(function (r) { return '<li><a href="' + esc(r.href) + '" download>' + esc(r.label) + '</a></li>'; }).join('') + '</ul>' : '') +
        '<h3>Score yourself</h3><p>Pick the description that honestly matches your work, one row at a time. If you can, ask a colleague to score it too and compare. We do not review capstones, and passing the exam is what earns your certificate. The capstone is for you: it shows whether you can do the job, not just answer questions.</p></div>';
      h += '<div class="cap-rub">' + C.dims.map(function (d, di) {
        return '<div class="cap-dim"><div class="cap-dim__n">' + esc(d.name) + '</div><div class="cap-lv">' + d.levels.map(function (t, li) {
          return '<button type="button" class="cap-opt' + (P.cap.s[di] === li ? ' on' : '') + '" data-d="' + di + '" data-l="' + li + '"><b>' + LV[li] + '</b><span>' + esc(t) + '</span></button>';
        }).join('') + '</div></div>';
      }).join('') + '</div>';
      var sc = capScores(), done = capDone(), tot = sc.reduce(function (a, v) { return a + (typeof v === 'number' ? v + 1 : 0); }, 0), max = C.dims.length * 4;
      var avg = done ? tot / C.dims.length : 0;
      h += '<div class="lx-result ' + (done && avg >= 3 ? 'pass' : '') + '" id="cap-res" style="margin-top:18px">' + (done
        ? '<h2>' + tot + ' out of ' + max + '</h2><p style="margin:0">' + (avg >= 3.75 ? 'Exemplary work. Show it to someone who can use it.' : avg >= 3 ? 'Proficient. Fix your lowest row and this is ready to show.' : avg >= 2 ? 'Developing. Improve your lowest-scoring rows, then score again.' : 'Beginning. Re-read the lessons behind the lowest rows, redo the task, then score again.') + '</p>'
        : '<p style="margin:0">' + sc.filter(function (v) { return typeof v === 'number'; }).length + ' of ' + C.dims.length + ' rows scored.</p>') + '</div>';
      view.innerHTML = h;
    }
    view.onclick = function (e) {
      var b = e.target.closest('[data-d]');
      if (b) { P.cap.s[b.dataset.d] = Number(b.dataset.l); save(); draw(); renderSide('capstone'); return; }
      var c = e.target.closest('[data-step]');
      if (c) { if (c.checked) P.cap.st[c.dataset.step] = 1; else delete P.cap.st[c.dataset.step]; save(); }
    };
    draw();
  }

  // ---------- router ----------
  var cleanup = null;
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    view.onclick = null;
    var id = location.hash.replace('#', '');
    var x = byId[id];
    if (x && x.kind === 'lesson') showLesson(x);
    else if (x && x.kind === 'check') showCheck(x);
    else if (id === 'exam') showExam();
    else if (id === 'capstone') showCapstone();
    else showHome();
    if (x && P.last !== id) { P.last = id; save(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  if (!location.hash && P.last && byId[P.last] && !welcome) location.replace('#' + P.last);
  else route();
  if (!D.progress) { dirty = true; flush(); }
})();
