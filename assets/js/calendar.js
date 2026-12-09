// Lịch hoạt động: đọc data/events.json, vẽ lịch tuần (điện thoại: danh sách theo ngày) hoặc tháng vào #cal.
// shortcut: giờ trong events.json được hiểu theo múi giờ của máy người xem; ai xem từ nước khác sẽ thấy lệch, khi đó ghi giờ kèm "+07:00".
(() => {
  const root = document.getElementById('cal');
  if (!root) return;
  const section = root.closest('section');
  const label = document.getElementById('cal-range');
  const empty = document.getElementById('cal-empty');
  const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const H0 = 7, H1 = 23; // khung giờ hiện trên lịch tuần
  const LOAI = { hoc: 'Học', lab: 'Lab', project: 'Project', 'su-kien': 'Sự kiện' };
  let events = [];
  let view = 'week';
  let cursor = new Date();

  const day0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const startOfWeek = (d) => addDays(day0(d), -((d.getDay() + 6) % 7)); // tuần bắt đầu từ thứ Hai
  const sameDay = (a, b) => a.toDateString() === b.toDateString();
  const fmt = (d) => `${d.getDate()}/${d.getMonth() + 1}`;
  const hm = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  const hours = (d) => d.getHours() + d.getMinutes() / 60;
  console.assert(startOfWeek(new Date(2026, 11, 6)).getDate() === 30, 'CN 6/12/2026 thuộc tuần bắt đầu T2 30/11');

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  function chip(ev) {
    const n = el(ev.link ? 'a' : 'div', `ev ev--${LOAI[ev.loai] ? ev.loai : 'hoc'}`);
    if (ev.link) n.href = ev.link;
    n.append(el('span', 'ev-time', `${hm(ev.from)}–${hm(ev.to)}`), el('span', 'ev-title', ev.title));
    if (ev.ghi_chu) n.title = ev.ghi_chu;
    return n;
  }

  function week() {
    const s = startOfWeek(cursor);
    const days = DAYS.map((_, i) => addDays(s, i));
    label.textContent = `Tuần ${fmt(days[0])} – ${fmt(days[6])}/${days[6].getFullYear()}`;
    const grid = el('div', 'week');
    grid.append(el('div', 'week-corner'));
    days.forEach((d, i) => grid.append(el('div', `week-day${sameDay(d, new Date()) ? ' is-today' : ''}`, `${DAYS[i]} ${fmt(d)}`)));
    const rail = el('div', 'week-hours');
    for (let h = H0; h < H1; h++) rail.append(el('div', 'week-hour', `${h}:00`));
    grid.append(rail);
    days.forEach((d) => {
      const col = el('div', 'week-col');
      events.filter((e) => sameDay(e.from, d)).forEach((e) => {
        const top = Math.max(0, hours(e.from) - H0);
        const end = Math.min(H1 - H0, hours(e.to) - H0);
        const c = chip(e);
        c.style.top = `calc(${top} * var(--hour))`;
        c.style.height = `calc(${Math.max(end - top, 0.5)} * var(--hour))`;
        col.append(c);
      });
      grid.append(col);
    });
    return { node: grid, from: s, to: addDays(s, 7) };
  }

  function agenda(from) {
    const list = el('ol', 'agenda');
    DAYS.forEach((name, i) => {
      const d = addDays(from, i);
      const todays = events.filter((e) => sameDay(e.from, d));
      if (!todays.length) return;
      const li = el('li', 'agenda-day');
      li.append(el('p', 'agenda-date', `${name} ${fmt(d)}`));
      todays.forEach((e) => li.append(chip(e)));
      list.append(li);
    });
    return list;
  }

  function month() {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const s = startOfWeek(first);
    label.textContent = `Tháng ${first.getMonth() + 1}/${first.getFullYear()}`;
    const grid = el('div', 'month');
    DAYS.forEach((d) => grid.append(el('div', 'month-head', d)));
    for (let i = 0; i < 42; i++) {
      const d = addDays(s, i);
      const cell = el('div', `month-cell${d.getMonth() !== first.getMonth() ? ' is-out' : ''}${sameDay(d, new Date()) ? ' is-today' : ''}`);
      cell.append(el('span', 'month-num', String(d.getDate())));
      events.filter((e) => sameDay(e.from, d)).forEach((e) => cell.append(chip(e)));
      grid.append(cell);
    }
    return { node: grid, from: s, to: addDays(s, 42) };
  }

  function render() {
    const r = view === 'month' ? month() : week();
    const small = window.matchMedia('(max-width: 40rem)').matches;
    root.replaceChildren(view === 'week' && small ? agenda(r.from) : r.node);
    empty.hidden = events.some((e) => e.from >= r.from && e.from < r.to);
    section.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  }

  section.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; render(); }));
  section.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.step);
    if (n === 0) cursor = new Date();
    else if (view === 'month') cursor = new Date(cursor.getFullYear(), cursor.getMonth() + n, 1);
    else cursor = addDays(cursor, 7 * n);
    render();
  }));
  window.matchMedia('(max-width: 40rem)').addEventListener('change', render);
  section.querySelectorAll('.cal-bar, .cal-legend').forEach((n) => { n.hidden = false; });

  render();
  fetch('data/events.json', { cache: 'no-cache' }) // luôn hỏi lại máy chủ, để hoạt động vừa thêm hiện ngay
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((list) => {
      // Bỏ qua dòng thiếu tiêu đề hoặc sai định dạng giờ, để một dòng lỗi không làm hỏng cả lịch.
      events = (Array.isArray(list) ? list : [])
        .map((e) => ({ ...e, from: new Date(e.start), to: new Date(e.end || e.start) }))
        .filter((e) => e.title && !Number.isNaN(e.from.getTime()) && !Number.isNaN(e.to.getTime()));
      render();
    })
    .catch(() => { empty.hidden = false; empty.textContent = 'Không đọc được data/events.json.'; });
})();
