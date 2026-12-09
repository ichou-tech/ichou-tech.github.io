/* =========================================================
 * diary.js — 日记本：按月排的日历，一行 7 天（周一到周日）。
 * 写了日记的那天是一张便签，点开看正文。
 * 日记：content/diary/2026-12-08.md，并把日期加进 content/diary/index.json 的 "days"。
 * ========================================================= */
(function () {
  const root = document.body.dataset.root || '../';
  const box = document.getElementById('diary');
  const pop = document.getElementById('note-open');
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const pad = (n) => String(n).padStart(2, '0');
  const key = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const tilt = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };

  function render(days) {
    const set = new Set(days);
    if (!days.length) { box.innerHTML = '<p class="nb-empty">Coming soon…</p>'; return; }
    const sorted = [...days].sort();
    const first = new Date(sorted[0] + 'T00:00');
    const now = new Date();
    let y = now.getFullYear(), m = now.getMonth();
    let html = '', i = 0;
    // 最新的月份在最上面，往下滚是更早的月份
    while (y > first.getFullYear() || (y === first.getFullYear() && m >= first.getMonth())) {
      const lead = (new Date(y, m, 1).getDay() + 6) % 7;     // 周一开头
      const n = new Date(y, m + 1, 0).getDate();
      let cells = '<span class="cell pad"></span>'.repeat(lead);
      for (let d = 1; d <= n; d++) {
        const k = key(y, m, d);
        if (set.has(k)) {
          const t = tilt(k);
          cells += `<button type="button" class="cell note c${Math.abs(t) % 3}" data-day="${k}" style="--r:${(t % 5) * 0.6}deg;--i:${i++}" aria-label="${MONTHS[m]} ${d}"><span>${d}</span></button>`;
        } else {
          cells += `<span class="cell blank"><span>${d}</span></span>`;
        }
      }
      html += `<section class="month"><h2>${MONTHS[m]} <small>${y}</small></h2>
        <div class="week">${WEEK.map((w) => `<span>${w}</span>`).join('')}</div>
        <div class="grid">${cells}</div></section>`;
      if (--m < 0) { m = 11; y--; }
    }
    box.innerHTML = html;
  }

  async function open(day, btn) {
    const [y, m, d] = day.split('-').map(Number);
    const big = pop.querySelector('.note');
    big.className = 'note big ' + [...btn.classList].find((c) => /^c\d$/.test(c));
    pop.querySelector('.note-date').textContent = `${MONTHS[m - 1]} ${d}, ${y}`;
    const body = pop.querySelector('.note-body');
    body.innerHTML = '<p class="empty">Loading…</p>';
    pop.hidden = false;
    pop.querySelector('.note-close').focus();
    try {
      const r = await fetch(`${root}content/diary/${day}.md`, { cache: 'no-cache' });
      if (!r.ok) throw new Error(r.status);
      // 去掉 Obsidian 文件开头的属性（--- ... ---），[[链接]] 只留文字
      const md = (await r.text()).replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a);
      body.innerHTML = marked.parse(md);
      body.scrollTop = 0;
      body.querySelectorAll('img').forEach((im) => {
        const s = im.getAttribute('src');
        if (s && !/^(https?:|\/|data:)/.test(s)) im.src = `${root}content/diary/${s}`;
      });
    } catch (e) { body.innerHTML = `<p class="empty">Failed to load (${day}.md).</p>`; }
  }
  const close = () => { pop.hidden = true; };

  box.addEventListener('click', (e) => {
    const b = e.target.closest('.note[data-day]');
    if (!b) return;
    Sound.click('blog');
    b.classList.remove('jiggle'); void b.offsetWidth; b.classList.add('jiggle');
    setTimeout(() => open(b.dataset.day, b), 200);
  });
  box.addEventListener('pointerover', (e) => {
    const b = e.target.closest('.note[data-day]');
    if (b && !b.contains(e.relatedTarget)) Sound.hover('blog');
  });
  box.addEventListener('animationend', (e) => e.target.classList.remove('jiggle'));
  pop.addEventListener('click', (e) => { if (e.target === pop || e.target.closest('.note-close')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) close(); });

  fetch(`${root}content/diary/index.json`, { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((data) => render(data.days || []))
    .catch(() => {
      box.innerHTML = location.protocol === 'file:'
        ? '<p class="nb-empty">Open the site with 预览网站.command to see this.</p>'
        : '<p class="nb-empty">Failed to load.</p>';
    });
})();
