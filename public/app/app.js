/* Mini CRM 2.0 — особисті фінанси, планер, проєкти, ліди */
'use strict';

/* ================= Довідники ================= */
const SCOPES = {
  personal: { label: 'Особисті', icon: '👤', color: 'var(--c-personal)' },
  production: { label: 'Виробництво', icon: '🏭', color: 'var(--c-production)' },
  showroom: { label: 'Шоурум', icon: '🏬', color: '#0ea5e9' },
  salary: { label: 'Зарплата', icon: '💼', color: '#ec4899' },
  home: { label: 'Дім', icon: '🏠', color: 'var(--c-home)' }
};
const CUR = { UAH: '₴', USD: '$', EUR: '€' };
const CUR_LABEL = { UAH: '₴ Гривня', USD: '$ Долар', EUR: '€ Євро' };
const CAT_ICON = {
  'Матеріали': '🧱', 'Комплектуючі': '🔩', 'Обладнання': '⚙️', 'Інструмент': '🛠️', 'Оренда цеху': '🏭', 'Зарплата працівникам': '👷',
  'Доставка': '🚚', 'Електроенергія': '⚡', 'Реклама': '📣', 'Податки': '🧾', 'Оплата постачальнику': '📦', 'Продукти': '🛒',
  'Комунальні': '💡', 'Ремонт': '🔨', 'Побутова хімія': '🧴', 'Техніка': '📺', 'Меблі': '🛋️', 'Діти': '🧸', 'Тварини': '🐾',
  'Транспорт': '🚕', 'Пальне': '⛽', 'Кафе': '☕', 'Здоровʼя': '💊', 'Одяг': '👕', 'Звʼязок': '📱', 'Розваги': '🎬', 'Навчання': '📚',
  'Подарунки': '🎁', 'Підписки': '🔁', 'Оплата від клієнта': '🤝', 'Продажі': '💼', 'Зарплата': '💳', 'Інвестиції': '📈',
  'Повернення боргу': '↩️', 'Повернення інвестицій': '📉', 'Інше': '•',
  'Їжа': '🍽️', 'Телефон': '📱', 'Барбершоп': '💈', 'Психолог': '🧠', 'Спорт': '🏋️', 'Хобі': '🎨', 'Генератор': '🔌',
  'Роботи': '👷', 'Комуналка': '💡', 'Оренда': '🏢', 'Цех': '🏭', 'Шоурум': '🏬'
};
/* Типи рекламних каналів; самі канали (джерела) користувач додає сам */
const CHANNELS = {
  viber: { label: 'Viber', icon: '💜', color: '#7360f2' },
  telegram: { label: 'Telegram', icon: '✈️', color: '#229ed9' },
  instagram: { label: 'Instagram', icon: '📸', color: '#e1306c' },
  facebook: { label: 'Facebook', icon: '📘', color: '#1877f2' },
  tiktok: { label: 'TikTok', icon: '🎵', color: '#222222' },
  google: { label: 'Google / реклама', icon: '🔎', color: '#ea4335' },
  site: { label: 'Сайт', icon: '🌐', color: '#0ea5e9' },
  olx: { label: 'OLX / Prom', icon: '🛒', color: '#0f9d8a' },
  youtube: { label: 'YouTube', icon: '▶️', color: '#ff0000' },
  phone: { label: 'Дзвінок', icon: '☎️', color: '#10b981' },
  referral: { label: 'Рекомендація', icon: '🤝', color: '#f59e0b' },
  offline: { label: 'Офлайн / виставка', icon: '🏪', color: '#64748b' },
  other: { label: 'Інше', icon: '📣', color: '#6d5efc' }
};
const chOf = (src) => CHANNELS[src?.channel] || CHANNELS.other;
const LEAD_STATUS = {
  new: { label: 'Новий', short: 'Нові', cls: '' },
  work: { label: 'В роботі', short: 'В роботі', cls: 'amber' },
  offer: { label: 'Пропозиція', short: 'Пропоз.', cls: 'blue' },
  won: { label: 'Успішно', short: 'Успіх', cls: 'green' },
  lost: { label: 'Відмова', short: 'Відмова', cls: 'red' }
};
const DEAL_STAGE = {
  measure: { label: 'Заміри', icon: '📏', cls: '', color: 'var(--accent)' },
  calc: { label: 'Прорахунок', icon: '🧮', cls: 'amber', color: 'var(--amber)' },
  sale: { label: 'Продаж', icon: '🤝', cls: 'green', color: 'var(--green)' },
  lost: { label: 'Відмова', icon: '❌', cls: 'red', color: 'var(--red)' }
};
const UTIL = [
  { name: 'Електроенергія', icon: '⚡', unit: 'кВт·год' }, { name: 'Газ', icon: '🔥', unit: 'м³' },
  { name: 'Вода', icon: '💧', unit: 'м³' }, { name: 'Опалення', icon: '♨️', unit: 'Гкал' },
  { name: 'Вивіз сміття', icon: '🗑️' }, { name: 'Інтернет', icon: '🌐' }, { name: 'Квартплата / ОСББ', icon: '🏢' },
  { name: 'Домофон', icon: '🔔' }, { name: 'Інше', icon: '🧾' }
];
const REMIND = { '': 'Без нагадування', 0: 'У момент справи', 5: 'За 5 хвилин', 15: 'За 15 хвилин', 30: 'За 30 хвилин', 60: 'За 1 годину', 120: 'За 2 години', 1440: 'За 1 день' };
const PRIORITY = { low: 'Звичайний', mid: 'Важливий', high: 'Терміновий' };
const P_COLORS = ['#6d5efc', '#a855f7', '#ec4899', '#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#14b8a6', '#64748b'];
const P_EMOJI = ['📁', '🏗️', '🪵', '🛋️', '🏠', '💼', '🎯', '🚀', '🧰', '🎨', '📦', '⭐'];
const MONTHS = ['січень', 'лютий', 'березень', 'квітень', 'травень', 'червень', 'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'];
const MONTHS_G = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const MONTHS_S = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];
const DOW = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', "пʼятниця", 'субота'];
const SOUNDS = { chime: 'Дзвіночок', melody: 'Мелодія', alarm: 'Сигнал', drop: 'Крапля', soft: 'Мʼякий акорд', none: 'Без звуку' };

/* ================= Утиліти ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const monthKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const shiftMonth = (key, n) => { const [y, m] = key.split('-').map(Number); return monthKey(new Date(y, m - 1 + n, 1)); };
const monthTitle = (key) => { const [y, m] = key.split('-').map(Number); const t = MONTHS[m - 1]; return t[0].toUpperCase() + t.slice(1) + ' ' + y; };
const fDate = (s) => { if (!s) return ''; const d = parse(s); return `${d.getDate()} ${MONTHS_G[d.getMonth()]}`; };
const fDateY = (s) => { if (!s) return ''; const d = parse(s); return `${d.getDate()} ${MONTHS_G[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : ''}`; };
const nowLocal = () => { const d = new Date(); return `${iso(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const weekStart = (s) => { const d = parse(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d); };
const sum = (a) => a.reduce((x, y) => x + (Number(y) || 0), 0);
const money = (n, sign = false) => {
  const v = Math.round((Number(n) || 0) * 100) / 100;
  const s = Math.abs(v).toLocaleString('uk-UA', { maximumFractionDigits: 2 });
  return (v < 0 ? '−' : sign && v > 0 ? '+' : '') + s + ' ' + curSym();
};
const baseCode = () => S?.settings?.currency || 'USD';
const curSym = () => CUR[baseCode()] || '$';
/** Сума запису в обліковій валюті (перерахована сервером за курсом НБУ на дату). */
const B = (x) => { const v = x?.['amount_' + baseCode().toLowerCase()]; return v == null ? Number(x?.amount) || 0 : Number(v); };
const fmtNum = (n) => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('uk-UA', { maximumFractionDigits: 2 });
const moneyC = (n, code) => `${fmtNum(n)} ${CUR[code] || '₴'}`;
/** Оригінальна сума з валютою + «≈» в обліковій, якщо валюта інша. */
const moneyX = (x) => { const c = x.currency || 'UAH'; const o = moneyC(x.amount, c); return c === baseCode() ? o : `${o}<small class="approx">≈ ${money(B(x))}</small>`; };
const CUR_FIELD = () => ({ name: 'currency', label: 'Валюта суми', type: 'toggle', options: { UAH: '₴ Гривня', USD: '$ Долар', EUR: '€ Євро' }, after: S.fx ? `<p class="hint" style="margin:6px 0 0">Курс НБУ: $1 = ${fmtNum(S.fx.USD)} ₴ · €1 = ${fmtNum(S.fx.EUR)} ₴. Звіти ведуться в ${CUR_LABEL[baseCode()]}.</p>` : '' });
const entryCur = () => S?.settings?.entry_currency || 'UAH';
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const ls = {
  get: (k, d) => { try { const v = localStorage.getItem('mc.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('mc.' + k, JSON.stringify(v)); } catch { /* приватний режим */ } }
};
const checkSvg = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

function toast(msg) {
  $('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/* ================= API ================= */
const CSRF = document.querySelector('meta[name=csrf-token]')?.content;
async function api(method, url, body) {
  const res = await fetch(url, {
    method,
    credentials: 'same-origin',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': CSRF, 'X-Requested-With': 'XMLHttpRequest' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (res.status === 401) { location.href = '/login'; throw new Error('auth'); }
  if (res.status === 419) { location.reload(); throw new Error('csrf'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const first = data.errors ? Object.values(data.errors)[0][0] : data.message;
    toast(first || 'Помилка сервера');
    throw new Error(first || res.status);
  }
  return data;
}

let S = { settings: { currency: 'USD', entry_currency: 'UAH' }, fx: null, categories: [], routines: [], counterparties: [], sources: [], leads: [], deals: [], projects: [], tasks: [], accounts: [], transfers: [], settlements: [], utilities: [], transactions: [] };
async function refresh() { S = await api('GET', '/api/state'); render(); }
async function create(res, data, { reload = false } = {}) {
  const it = await api('POST', `/api/${res}`, data);
  if (reload) await refresh(); else { S[res].unshift(it); render(); }
  return it;
}
async function update(res, item, data, { reload = false } = {}) {
  const it = await api('PUT', `/api/${res}/${item.id}`, data);
  Object.assign(item, it);
  if (reload) await refresh(); else render();
  return item;
}
async function remove(res, item, { reload = false } = {}) {
  await api('DELETE', `/api/${res}/${item.id}`);
  S[res] = S[res].filter((x) => x.id !== item.id);
  if (reload) await refresh(); else render();
}
const byId = (res, id) => S[res].find((x) => x.id === Number(id));
const srcOf = (lead) => (lead?.source_id ? byId('sources', lead.source_id) : null);
const srcBadge = (src) => (src ? `<span class="src" style="background:${chOf(src).color}">${chOf(src).icon} ${esc(src.name)}</span>` : '<span class="pill gray">без джерела</span>');

/* ================= Стан інтерфейсу ================= */
const ui = {
  tab: 'home', sub: ({ ops: 'spent', settlements: 'due', invest: 'income' })[ls.get('sub', 'due')] || ls.get('sub', 'due'), month: monthKey(), finFilter: 'all',
  homeFilter: ls.get('homeFilter', 'today'), spentScope: 'all', incFilter: 'all',
  repMode: 'month', repMonth: monthKey(), repYear: new Date().getFullYear(),
  utilMonth: monthKey(), setDir: 'payable', showClosed: false,
  taskView: ({ inbox: 'list' })[ls.get('taskView', 'day')] || ls.get('taskView', 'day'), taskDate: today(),
  projFilter: 'active', projectId: null, showDone: false,
  leadStatus: 'all', leadQuery: '', leadSource: 'all', leadView: 'list', leadsMode: 'leads', dealStage: 'all', dealQuery: ''
};
const TITLES = { home: 'Завдання', finance: 'Фінанси', planner: 'Планер', projects: 'Проєкти', leads: 'Ліди' };

function go(tab, opts = {}) {
  ui.tab = tab;
  if (tab !== 'projects') ui.projectId = null;
  Object.assign(ui, opts);
  $$('#tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  render();
  window.scrollTo(0, 0);
}

function render() {
  const v = $('#view');
  const proj = ui.tab === 'projects' && ui.projectId ? byId('projects', ui.projectId) : null;
  if (ui.tab === 'projects' && ui.projectId && !proj) ui.projectId = null;
  $('#title').textContent = proj ? 'Проєкт' : ui.tab === 'leads' && ui.leadsMode === 'deals' ? 'Угоди' : TITLES[ui.tab];
  $('#backBtn').classList.toggle('hidden', !proj);
  ({ home: renderHome, finance: renderFinance, planner: renderPlanner, projects: proj ? () => renderProject(v, proj) : renderProjects, leads: renderLeads })[ui.tab](v);
  bind(v);
  badges();
}

function badges() {
  const t = today();
  const late = S.tasks.filter((x) => !x.done && x.date && x.date < t).length;
  const leads = S.leads.filter((x) => x.status === 'new' || (x.next_date && x.next_date <= t && ['new', 'work', 'offer'].includes(x.status))).length;
  const overdueDue = dueItems().filter((i) => i.due && i.due < t).length;
  const set = (id, n) => { const el = $('#' + id); if (!el) return; el.classList.toggle('hidden', !n); el.textContent = n; };
  set('dotHome', late); set('dotFinance', overdueDue); set('dotLeads', leads);
}

/* Універсальні обробники кліків через data-атрибути */
function bind(v) {
  $$('[data-go]', v).forEach((el) => el.addEventListener('click', () => { const [tab, sub] = el.dataset.go.split(':'); go(tab, sub ? { sub } : {}); }));
  $$('[data-check]', v).forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); toggleTask(el.dataset.check); }));
  $$('[data-task]', v).forEach((el) => el.addEventListener('click', () => editTask(byId('tasks', el.dataset.task))));
  $$('[data-tx]', v).forEach((el) => el.addEventListener('click', () => editTx(byId('transactions', el.dataset.tx))));
  $$('[data-lead]', v).forEach((el) => el.addEventListener('click', () => showLead(byId('leads', el.dataset.lead))));
  $$('[data-deal]', v).forEach((el) => el.addEventListener('click', () => showDeal(byId('deals', el.dataset.deal))));
  $$('[data-project]', v).forEach((el) => el.addEventListener('click', () => openProject(el.dataset.project)));
  $$('[data-util]', v).forEach((el) => el.addEventListener('click', () => editUtility(byId('utilities', el.dataset.util))));
  $$('[data-set]', v).forEach((el) => el.addEventListener('click', () => showSettlement(byId('settlements', el.dataset.set))));
  $$('form[data-quick]', v).forEach((f) => f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = f.querySelector('input');
    const title = input.value.trim();
    if (!title) return;
    const extra = JSON.parse(f.dataset.quick || '{}');
    input.value = '';
    const p = parseTaskText(title, extra.date);
    const data = { priority: 'low', ...extra, title: p.title || title };
    if (p.date) data.date = p.date;
    if (p.time) data.time = p.time;
    if (p.remind_minutes !== null) { data.remind_minutes = p.remind_minutes; ensurePushAsked(); }
    await create('tasks', data);
    toast(p.date || p.time ? `Додано${p.date ? ' на ' + fDate(p.date) : ''}${p.time ? ' о ' + p.time : ''}${data.remind_minutes != null ? ' 🔔' : ''}` : 'Додано');
  }));
  $$('form[data-quick] [data-mic]', v).forEach((b) => b.addEventListener('click', () => {
    const f = b.closest('form');
    dictate(f.querySelector('input'), b, { onFinal: () => f.requestSubmit() });
  }));
}

function openProject(id) {
  ui.tab = 'projects'; ui.projectId = Number(id); ui.showDone = false;
  $$('#tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'projects'));
  history.pushState({ project: id }, '');
  render(); window.scrollTo(0, 0);
}

/* ================= Нижня панель і форми ================= */
/* Стек вікон: кожне нове вікно відкривається поверх попереднього, «←» повертає на крок назад */
const stack = [];
let restoring = false;
let reopened = false;
function openSheet(html, mount, opts = {}) {
  const entry = { html, mount, reopen: opts.reopen || null, save: opts.save || null };
  if (restoring) { stack[stack.length - 1] = entry; reopened = true; } else {
    stack[stack.length - 1]?.save?.();
    stack.push(entry);
    if (!history.state?.sheet) history.pushState({ sheet: true }, '');
  }
  drawSheet();
}
function drawSheet() {
  const top = stack[stack.length - 1];
  let bg = $('.sheet-bg');
  if (!bg) {
    bg = document.createElement('div');
    bg.className = 'sheet-bg';
    document.body.appendChild(bg);
    bg.addEventListener('click', (e) => { if (e.target === bg) closeAll(); });
  }
  document.body.style.overflow = 'hidden';
  const m = top.html.match(/^\s*<h2>([\s\S]*?)<\/h2>/);
  const title = m ? m[1] : '';
  const body = m ? top.html.slice(m[0].length) : top.html;
  const deep = stack.length > 1;
  bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>
    <div class="sheet-head"><button class="icon-btn sm" data-sback aria-label="Назад">←</button><h2>${title}</h2>${deep ? '<button class="icon-btn sm" data-sclose aria-label="Закрити все">✕</button>' : ''}</div>${body}</div>`;
  bg.querySelector('[data-sback]').addEventListener('click', back);
  bg.querySelector('[data-sclose]')?.addEventListener('click', closeAll);
  top.mount?.($('.sheet', bg));
}
function hideSheet() { $('.sheet-bg')?.remove(); document.body.style.overflow = ''; }
/* Перебудувати вікно з актуальними даними (opener може бути асинхронним) */
async function runReopen(top) {
  restoring = true; reopened = false;
  try { await top.reopen(); } finally { restoring = false; }
  return reopened;
}
/** Крок назад: закрити верхнє вікно й показати попереднє (з оновленими даними). */
async function back() {
  if (!stack.length) return false;
  stack.pop();
  if (!stack.length) { hideSheet(); return true; }
  const top = stack[stack.length - 1];
  if (top.reopen) {
    if (!(await runReopen(top))) return back(); // запис зник (наприклад, видалено) — ще крок назад
  } else drawSheet();
  return true;
}
/** Перемалювати поточне вікно з актуальними даними. */
async function refreshTop() {
  const top = stack[stack.length - 1];
  if (top?.reopen && !(await runReopen(top))) back();
}
function closeAll() { stack.length = 0; hideSheet(); }
const closeSheet = back;

/**
 * Форма. fields: [{name,label,type,options,required,half,placeholder,list,show:(values)=>bool}]
 * type: text|number|date|time|month|select|textarea|toggle|color|emoji
 */
function openForm(opts) {
  const { title, fields, values = {}, onSave, onDelete, extra = '', mount, submit = 'Зберегти', rebuild } = opts;
  let saved = null;
  const opt = (o) => (Array.isArray(o) ? o.map((x) => [x, x]) : Object.entries(o));
  const field = (f) => {
    const v = values[f.name] ?? f.default ?? '';
    let input;
    if (f.type === 'select') {
      input = `<select name="${f.name}">${opt(typeof f.options === 'function' ? f.options(values) : f.options).map(([k, l]) => `<option value="${esc(k)}" ${String(k) === String(v ?? '') ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    } else if (f.type === 'textarea') {
      input = `<textarea name="${f.name}" placeholder="${esc(f.placeholder || '')}">${esc(v)}</textarea>`;
    } else if (f.type === 'multi') {
      const sel = String(v || '').split(',').filter(Boolean);
      input = `<div class="tog days" data-multi="${f.name}">${opt(f.options).map(([k, l]) => `<button type="button" data-v="${esc(k)}" class="${sel.includes(String(k)) ? 'active' : ''}">${esc(l)}</button>`).join('')}</div><input type="hidden" name="${f.name}" value="${esc(sel.join(','))}">`;
    } else if (f.type === 'toggle' || f.type === 'color' || f.type === 'emoji') {
      const items = f.type === 'color' ? P_COLORS.map((c) => [c, '']) : f.type === 'emoji' ? P_EMOJI.map((c) => [c, c]) : opt(f.options);
      const cls = f.type === 'color' ? 'colors' : 'tog';
      input = `<div class="${cls}" data-tog="${f.name}">${items.map(([k, l]) => `<button type="button" data-v="${esc(k)}" class="${String(k) === String(v) ? 'active' : ''}" ${f.type === 'color' ? `style="background:${k}"` : ''}>${esc(l)}</button>`).join('')}</div><input type="hidden" name="${f.name}" value="${esc(v)}">`;
    } else {
      const num = f.type === 'number' ? 'inputmode="decimal" step="any"' : '';
      input = `<input type="${f.type || 'text'}" name="${f.name}" value="${esc(v)}" ${num} placeholder="${esc(f.placeholder || '')}" ${f.list ? `list="dl-${f.name}"` : ''} autocomplete="off">` +
        (f.list ? `<datalist id="dl-${f.name}">${f.list.map((x) => `<option value="${esc(x)}">`).join('')}</datalist>` : '') +
        (f.party ? `<div class="sugg hidden" data-sugg="${f.name}"></div>` : '');
    }
    if (f.mic) input = `<div class="with-mic">${input}<button type="button" class="mic" data-mic-for="${f.name}" aria-label="Надиктувати">🎤</button></div>`;
    return `<div class="f ${f.adv ? 'adv' : ''}" data-field="${f.name}"><label>${esc(f.label)}</label>${input}${f.after || ''}</div>`;
  };
  let body = '';
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    if (f.third && fields[i + 1]?.third && fields[i + 2]?.third) { body += `<div class="frow three ${f.adv ? 'adv' : ''}">${field(f)}${field(fields[i + 1])}${field(fields[i + 2])}</div>`; i += 2; } else if (f.half && fields[i + 1]?.half) { body += `<div class="frow ${f.adv ? 'adv' : ''}">${field(f)}${field(fields[i + 1])}</div>`; i++; } else body += field(f);
  }
  const hasAdv = fields.some((f) => f.adv);
  openSheet(`<h2>${esc(title)}</h2><form id="sf" class="${hasAdv && !opts.showAdv ? '' : 'show-adv'}" novalidate>${body}${extra}
    ${hasAdv && !opts.showAdv ? '<button type="button" class="link" id="advBtn" style="margin:2px 0 6px">▾ Детальніше: етап, сума, нагадування, нотатки</button>' : ''}
    <button class="btn" type="submit">${esc(submit)}</button>
    ${onDelete ? '<button class="btn danger" type="button" id="sfDel">Видалити</button>' : ''}</form>`, (root) => {
    const form = $('#sf', root);
    const read = () => Object.fromEntries(new FormData(form).entries());
    const vis = () => fields.forEach((f) => { if (f.show) { const el = root.querySelector(`[data-field="${f.name}"]`); el && el.classList.toggle('hidden', !f.show(read())); } });
    $$('[data-tog]', root).forEach((g) => g.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', g).forEach((x) => x.classList.toggle('active', x === b));
      const h = root.querySelector(`input[name="${g.dataset.tog}"]`);
      h.value = b.dataset.v; h.dispatchEvent(new Event('change', { bubbles: true }));
    }));
    $$('[data-multi]', root).forEach((g) => g.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      b.classList.toggle('active');
      const h = root.querySelector(`input[name="${g.dataset.multi}"]`);
      h.value = $$('button.active', g).map((x) => x.dataset.v).join(',');
      h.dispatchEvent(new Event('change', { bubbles: true }));
    }));
    // Списки, що залежать від інших полів (стаття витрат від напряму)
    form.addEventListener('change', (e) => {
      fields.filter((f) => f.type === 'select' && f.dependsOn?.includes(e.target.name)).forEach((f) => {
        const sel = root.querySelector(`select[name="${f.name}"]`);
        sel.innerHTML = opt(f.options(read())).map(([k, l]) => `<option value="${esc(k)}">${esc(l)}</option>`).join('');
      });
    });
    $$('[data-newcat]', root).forEach((b) => b.addEventListener('click', () => {
      const d = read();
      editCategory(null, { scope: d.type === 'income' ? 'income' : d.scope || 'production' });
    }));
    form.addEventListener('change', vis); vis();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = read();
      for (const f of fields) {
        const hidden = f.show && !f.show(data);
        if (hidden) { delete data[f.name]; continue; }
        if (typeof data[f.name] === 'string') data[f.name] = data[f.name].trim();
        if (f.required && !data[f.name]) { toast(`Заповніть «${f.label}»`); return; }
        if (f.type === 'number') data[f.name] = data[f.name] === '' ? null : parseFloat(String(data[f.name]).replace(',', '.'));
        if (data[f.name] === '' && f.nullable !== false) data[f.name] = null;
      }
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      try { if (await onSave(data) !== false) back(); } catch (err) { /* toast вже показано */ } finally { btn.disabled = false; }
    });
    if (onDelete) $('#sfDel', root).addEventListener('click', async () => { if (confirm('Видалити?')) { try { await onDelete(); } catch { return; } back(); toast('Видалено'); } });
    saved = read;
    $('#advBtn', root)?.addEventListener('click', (e) => { form.classList.add('show-adv'); e.target.remove(); });
    $$('[data-sugg]', root).forEach((box) => bindPartySuggest(root.querySelector(`input[name="${box.dataset.sugg}"]`), box));
    $$('[data-mic-for]', root).forEach((b) => b.addEventListener('click', () => {
      const el = root.querySelector(`[name="${b.dataset.micFor}"]`);
      dictate(el, b, { append: el.tagName === 'TEXTAREA', onFinal: (text) => opts.onVoice?.(text, root, b.dataset.micFor) });
    }));
    mount?.(root, read);
  }, {
    save: () => { if (saved) { const cur = saved(); saved = () => cur; } },
    reopen: () => {
      const cur = saved ? saved() : {};
      if (pendingCat) { cur.category = pendingCat; pendingCat = null; }
      const adv = $('#sf')?.classList.contains('show-adv');
      rebuild ? rebuild(cur) : openForm({ ...opts, values: { ...values, ...cur }, showAdv: opts.showAdv || adv });
    }
  });
}

/* ================= Обчислення ================= */
const inPeriod = (tx, key) => tx.date.startsWith(key);
/* Інвестиції — це не дохід і не витрата: рахуються окремо */
const operating = (tx) => tx.kind !== 'investment';
function settlementPaid(s) { return sum(S.transactions.filter((t) => t.settlement_id === s.id).map(B)); }
const curKey = (c) => 'amount_' + String(c || 'UAH').toLowerCase();
/* Сплачено / залишок у валюті рахунку */
const setPaidC = (s) => sum(S.transactions.filter((t) => t.settlement_id === s.id).map((t) => t[curKey(s.currency)] ?? 0));
const setLeftC = (s) => { if (s.closed) return 0; const l = Math.round((s.amount - setPaidC(s)) * 100) / 100; return l > 0.009 ? l : 0; };
/* Залишок в обліковій валюті */
const setLeft = (s) => (s.amount ? (setLeftC(s) * B(s)) / s.amount : 0);
function outstanding(dir) {
  return sum(S.settlements.filter((s) => s.direction === dir && !s.closed).map(setLeft));
}
/* ---------- Статті витрат і доходів (редагований список) ---------- */
let pendingCat = null;
const catsFor = (scope, current) => {
  const list = S.categories.filter((c) => c.scope === scope).sort((a, b) => a.position - b.position || a.id - b.id).map((c) => c.name);
  if (current && !list.includes(current)) list.push(current);
  return list.length ? list : ['Інше'];
};
const NEWCAT = '<button type="button" class="link" data-newcat>＋ Нова стаття, якщо немає у списку</button>';

function editCategory(c, preset = {}) {
  const isNew = !c;
  openForm({
    title: isNew ? 'Нова стаття' : 'Редагувати статтю', values: c ? { ...c } : { scope: 'production', ...preset },
    fields: [
      { name: 'name', label: 'Назва статті', required: true, placeholder: 'Напр.: Барбершоп, Генератор, Реклама' },
      { name: 'scope', label: 'Розділ', type: 'select', options: { ...Object.fromEntries(Object.entries(SCOPES).map(([k, sc]) => [k, `${sc.icon} ${sc.label}`])), income: '⬇️ Надходження' } }
    ],
    onSave: async (d) => {
      const dup = S.categories.find((x) => x.scope === d.scope && x.name.toLowerCase() === d.name.toLowerCase() && x.id !== c?.id);
      if (dup) { pendingCat = dup.name; toast('Така стаття вже є — вибрано її'); return; }
      if (isNew) { await create('categories', { ...d, position: 100 + S.categories.length }); toast('Статтю додано'); } else await update('categories', c, d);
      pendingCat = d.name;
    },
    onDelete: isNew ? null : () => remove('categories', c)
  });
}

function manageCategories(scope = 'production') {
  const tabs = { ...Object.fromEntries(Object.entries(SCOPES).map(([k, sc]) => [k, `${sc.icon} ${sc.label}`])), income: '⬇️ Надходження' };
  const list = S.categories.filter((c) => c.scope === scope).sort((a, b) => a.position - b.position || a.id - b.id);
  openSheet(`<h2>📋 Статті витрат</h2>
    <div class="chips" style="margin:0 -18px;padding:2px 18px 12px">${Object.entries(tabs).map(([k, l]) => `<button class="chip ${k === scope ? 'active' : ''}" data-cs="${k}">${l}</button>`).join('')}</div>
    <div class="list">${list.map((c) => `<div class="item click" data-cat="${c.id}"><div class="ico">${CAT_ICON[c.name] || '•'}</div><div class="grow"><div class="t">${esc(c.name)}</div></div><span class="muted">›</span></div>`).join('') || '<div class="empty" style="padding:18px">Статей ще немає</div>'}</div>
    <button class="btn" id="catNew">＋ Додати статтю</button>`, (root) => {
    $$('[data-cs]', root).forEach((b) => b.addEventListener('click', () => { restoring = true; try { manageCategories(b.dataset.cs); } finally { restoring = false; } }));
    $$('[data-cat]', root).forEach((el) => el.addEventListener('click', () => editCategory(byId('categories', el.dataset.cat))));
    $('#catNew', root).addEventListener('click', () => editCategory(null, { scope }));
  }, { reopen: () => manageCategories(scope) });
}

const PARTY = {
  client: { label: 'Покупець', icon: '🛒', group: 'client' },
  supplier: { label: 'Постачальник', icon: '📦', group: 'supplier' },
  other: { label: 'Людина', icon: '👤', group: 'people' },
  employee: { label: 'Працівник', icon: '👷', group: 'people' },
  investor: { label: 'Інвестор', icon: '📈', group: 'people' }
};
const PARTY_GROUPS = { client: '🛒 Покупці', supplier: '📦 Постачальники', people: '👤 Люди' };
const partyGroup = (c) => (PARTY[c.type] || PARTY.other).group;
const findParty = (name) => { const q = String(name || '').trim().toLowerCase(); return q ? S.counterparties.find((c) => c.name.trim().toLowerCase() === q) : null; };
/** Новий контрагент автоматично зберігається в довідник. */
async function ensureParty(name, type) {
  const n = String(name || '').trim();
  if (!n || findParty(n)) return;
  const it = await api('POST', '/api/counterparties', { name: n, type });
  S.counterparties.push(it);
  S.counterparties.sort((a, b) => a.name.localeCompare(b.name, 'uk'));
}
/** Підказки з довідника під полем вводу контрагента. */
function bindPartySuggest(inp, box) {
  if (!inp) return;
  const show = () => {
    const q = inp.value.trim().toLowerCase();
    const items = S.counterparties.filter((c) => !q || c.name.toLowerCase().includes(q) || (c.phone || '').replace(/\s/g, '').includes(q.replace(/\s/g, ''))).slice(0, 6);
    const isNew = q && !findParty(q);
    box.innerHTML = items.map((c) => `<button type="button" data-pick="${esc(c.name)}"><span>${(PARTY[c.type] || PARTY.other).icon} ${esc(c.name)}</span><small>${(PARTY[c.type] || PARTY.other).label}${c.phone ? ' · ' + esc(c.phone) : ''}</small></button>`).join('') +
      (isNew ? `<div class="sugg-new">＋ «${esc(inp.value.trim())}» буде збережено в довідник</div>` : '');
    box.classList.toggle('hidden', !box.innerHTML);
  };
  inp.addEventListener('focus', show);
  inp.addEventListener('input', show);
  inp.addEventListener('blur', () => setTimeout(() => box.classList.add('hidden'), 200));
  box.addEventListener('pointerdown', (e) => e.preventDefault());
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    inp.value = b.dataset.pick; box.classList.add('hidden');
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  });
}
const investors = () => [...new Set(S.transactions.filter((t) => t.kind === 'investment' && t.counterparty).map((t) => t.counterparty))].sort();
const projOptions = () => ({ '': '— без проєкту —', ...Object.fromEntries(S.projects.filter((p) => p.status !== 'done' || true).map((p) => [p.id, `${p.emoji || '📁'} ${p.name}`])) });
const taskSort = (a, b) => (a.done - b.done) || ((a.time || '99').localeCompare(b.time || '99')) || ({ high: 0, mid: 1, low: 2 }[a.priority] - { high: 0, mid: 1, low: 2 }[b.priority]) || (a.position - b.position) || (a.id - b.id);

/* ================= СЬОГОДНІ ================= */
const HOME_FILTERS = [['today', 'Сьогодні'], ['overdue', 'Протерміновані'], ['tomorrow', 'Завтра'], ['important', 'Важливі'], ['nodate', 'Не забути']];
function homeList(f) {
  const t = today(); const tm = addDays(t, 1);
  const by = {
    today: (x) => x.date === t,
    overdue: (x) => !x.done && x.date && x.date < t,
    tomorrow: (x) => x.date === tm,
    important: (x) => !x.done && (x.priority === 'high' || x.priority === 'mid'),
    nodate: (x) => !x.date && !x.project_id
  }[f];
  const list = S.tasks.filter(by);
  return f === 'overdue' || f === 'important' ? list.sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999') || taskSort(a, b)) : list.sort(taskSort);
}

function renderHome(v) {
  const t = today(); const d = new Date(); const f = ui.homeFilter;
  ls.set('homeFilter', f);
  const h = d.getHours();
  const hello = h < 5 ? 'Доброї ночі' : h < 12 ? 'Доброго ранку' : h < 18 ? 'Доброго дня' : 'Доброго вечора';
  const list = homeList(f);
  const open = list.filter((x) => !x.done); const done = list.filter((x) => x.done);
  const cnt = (k) => homeList(k).filter((x) => !x.done).length;
  const quick = { today: { date: t }, overdue: { date: t }, tomorrow: { date: addDays(t, 1) }, important: { date: t, priority: 'high' }, nodate: {} }[f];
  const hint = { today: 'Нова справа на сьогодні…', overdue: 'Нова справа на сьогодні…', tomorrow: 'Нова справа на завтра…', important: 'Нова важлива справа…', nodate: 'Що не забути зробити?' }[f];
  const empty = { today: 'На сьогодні справ немає ✨', overdue: 'Протермінованих справ немає 👍', tomorrow: 'На завтра нічого не заплановано', important: 'Важливих справ немає', nodate: 'Список «Не забути» порожній' }[f];
  const total = list.length;
  v.innerHTML = `
    <p class="muted" style="margin:0 2px 10px;font-weight:600">${hello}! ${DOW[d.getDay()][0].toUpperCase() + DOW[d.getDay()].slice(1)}, ${d.getDate()} ${MONTHS_G[d.getMonth()]}</p>
    <div class="chips">${HOME_FILTERS.map(([k, l]) => `<button class="chip ${f === k ? 'active' : ''} ${k === 'overdue' && cnt(k) ? 'warn' : ''}" data-hf="${k}">${l}${cnt(k) ? ` · ${cnt(k)}` : ''}</button>`).join('')}</div>
    ${f === 'today' ? `<div class="card row" style="padding:14px"><div class="ring" style="--p:${pct(done.length, total)}"><span>${pct(done.length, total)}%</span></div>
      <div class="grow"><b>Виконано ${done.length} з ${total}</b><div class="small muted">${cnt('overdue') ? `<span style="color:var(--red);font-weight:700">Протерміновано: ${cnt('overdue')}</span>` : 'Без протермінованих справ'}</div></div></div>` : ''}
    <div class="list">
      <form class="quick" data-quick='${JSON.stringify(quick)}'><input placeholder="${hint}" enterkeyhint="done"><button type="button" class="mic" data-mic aria-label="Надиктувати">🎤</button><button>＋</button></form>
      ${open.length ? open.map((x) => taskHtml(x, { showDate: f !== 'today' && f !== 'tomorrow' })).join('') : `<div class="empty" style="padding:22px">${empty}</div>`}
    </div>
    ${f === 'overdue' && open.length ? '<button class="btn ghost" id="moveOverdue">Перенести всі на сьогодні</button>' : ''}
    ${f === 'nodate' ? '<button class="btn sm sec" id="bulkNodate" style="margin-top:4px">☰ Додати списком</button>' : ''}
    ${done.length && (f === 'today' || f === 'tomorrow' || f === 'nodate') ? `<div class="sec"><h2 style="font-size:15px">Виконані · ${done.length}</h2></div><div class="list">${done.map((x) => taskHtml(x)).join('')}</div>` : ''}`;
  $$('[data-hf]', v).forEach((b) => b.addEventListener('click', () => { ui.homeFilter = b.dataset.hf; render(); }));
  $('#moveOverdue', v)?.addEventListener('click', async () => {
    for (const x of homeList('overdue')) await api('PUT', `/api/tasks/${x.id}`, { date: t });
    await refresh(); toast('Перенесено на сьогодні');
  });
  $('#bulkNodate', v)?.addEventListener('click', () => bulkTasks({}));
}

/* ================= ФІНАНСИ ================= */
const FIN_SUBS = [['due', 'Очікують оплати'], ['spent', 'Витрачено'], ['income', 'Надходження'], ['wallet', 'Гаманець'], ['report', 'Звіт'], ['utilities', 'Комуналка'], ['parties', 'Контрагенти']];
function renderFinance(v) {
  if (!FIN_SUBS.some(([k]) => k === ui.sub)) ui.sub = 'due';
  ls.set('sub', ui.sub);
  const seg = `<div class="seg">${FIN_SUBS.map(([k, l]) => `<button data-sub="${k}" class="${ui.sub === k ? 'active' : ''}">${l}</button>`).join('')}</div>`;
  const body = { due: finDue, spent: finSpent, income: finIncome, wallet: finWallet, report: finReport, utilities: finUtilities, parties: finParties }[ui.sub]();
  v.innerHTML = seg + body;
  $$('[data-sub]', v).forEach((b) => b.addEventListener('click', () => { ui.sub = b.dataset.sub; if (b.dataset.setdir) ui.setDir = b.dataset.setdir; render(); window.scrollTo(0, 0); }));
  $$('[data-nav]', v).forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.nav);
    if (ui.sub === 'spent' || ui.sub === 'income') ui.month = shiftMonth(ui.month, n);
    if (ui.sub === 'utilities') ui.utilMonth = shiftMonth(ui.utilMonth, n);
    if (ui.sub === 'report') { if (ui.repMode === 'month') ui.repMonth = shiftMonth(ui.repMonth, n); else ui.repYear += n; }
    render();
  }));
  $$('[data-ss]', v).forEach((b) => b.addEventListener('click', () => { ui.spentScope = b.dataset.ss; render(); }));
  $$('[data-if]', v).forEach((b) => b.addEventListener('click', () => { ui.incFilter = b.dataset.if; render(); }));
  $$('[data-pay]', v).forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); payDue(b.dataset.pay); }));
  $$('[data-due]', v).forEach((el) => el.addEventListener('click', () => openDue(el.dataset.due)));
  $('#catsBtn', v)?.addEventListener('click', () => manageCategories(ui.spentScope !== 'all' ? ui.spentScope : 'production'));
  $('#addRecv', v)?.addEventListener('click', () => editSettlement(null, { direction: 'receivable' }));
  $('#addInvest', v)?.addEventListener('click', () => editInvestment());
  $('#dueNew', v)?.addEventListener('click', () => editSettlement(null, { direction: 'payable' }));
  $$('[data-rm]', v).forEach((b) => b.addEventListener('click', () => { ui.repMode = b.dataset.rm; render(); }));
  $$('[data-drill]', v).forEach((el) => el.addEventListener('click', (e) => {
    e.stopPropagation();
    showDrill(JSON.parse(el.dataset.drill), ui.sub === 'spent' ? ui.month : ui.repMode === 'month' ? ui.repMonth : String(ui.repYear));
  }));
  $$('[data-dir]', v).forEach((b) => b.addEventListener('click', () => { ui.setDir = b.dataset.dir; render(); }));
  $('#showClosed', v)?.addEventListener('click', () => { ui.showClosed = !ui.showClosed; render(); });
  $('#copyUtil', v)?.addEventListener('click', copyUtilities);
  $$('[data-pt]', v).forEach((b) => b.addEventListener('click', () => { ui.partyType = b.dataset.pt; render(); }));
  $$('[data-party]', v).forEach((el) => el.addEventListener('click', () => showParty(byId('counterparties', el.dataset.party))));
  const pq = $('#partyQ', v);
  pq?.addEventListener('input', () => { ui.partyQuery = pq.value; const pos = pq.selectionStart; render(); const n = $('#partyQ'); n.focus(); n.setSelectionRange(pos, pos); });
  bindWallet(v);
  $$('[data-upaid]', v).forEach((el) => el.addEventListener('click', async (e) => {
    e.stopPropagation(); const u = byId('utilities', el.dataset.upaid);
    await update('utilities', u, { paid: !u.paid }, { reload: true });
    toast(u.paid ? 'Оплачено — додано у витрати «Дім»' : 'Позначено як неоплачене');
  }));
}

function navBar(title, sub = '') {
  return `<div class="nav"><button class="arr" data-nav="-1">‹</button><div class="p">${title}${sub ? `<small>${sub}</small>` : ''}</div><button class="arr" data-nav="1">›</button></div>`;
}

function txHtml(x) {
  const inc = x.type === 'income';
  const sc = SCOPES[x.scope];
  const proj = x.project_id ? byId('projects', x.project_id) : null;
  const icon = CAT_ICON[x.category] || (inc ? '⬇️' : '⬆️');
  const acc = x.account_id ? byId('accounts', x.account_id) : null;
  const sub = [x.counterparty, proj ? `${proj.emoji || '📁'} ${proj.name}` : '', acc ? `${ACC_KIND[acc.kind].icon} ${acc.name}` : '', x.note].filter(Boolean).join(' · ') || (inc ? 'Дохід' : sc ? sc.label : 'Витрата');
  return `<div class="item click" data-tx="${x.id}">
    <div class="ico" style="${sc ? `background:color-mix(in srgb, ${sc.color} 15%, transparent)` : inc ? 'background:var(--green-soft)' : ''}">${icon}</div>
    <div class="grow"><div class="t">${x.recurring ? '🔁 ' : ''}${esc(x.category)}</div><div class="s">${esc(sub)}</div></div>
    <div class="end"><div class="amt ${inc ? 'plus' : 'minus'}">${inc ? '+' : '−'}${moneyX(x)}</div>${sc ? `<div class="s">${sc.icon} ${sc.label}</div>` : ''}</div>
  </div>`;
}



/* ---------- Очікують оплати ---------- */
function dueItems() {
  const items = [];
  S.settlements.filter((x) => x.direction === 'payable' && !x.closed).forEach((x) => {
    const left = setLeft(x);
    if (left > 0.009) items.push({ key: 'set:' + x.id, icon: '📦', title: x.title, who: x.counterparty, amount: left, due: x.due_date, scope: x.scope, category: x.category, partial: setPaidC(x) > 0.009, total: moneyC(x.amount, x.currency), orig: (x.currency || 'UAH') !== baseCode() ? moneyC(setLeftC(x), x.currency) : '' });
  });
  S.utilities.filter((u) => !u.paid && u.amount > 0).forEach((u) => items.push({ key: 'util:' + u.id, icon: (UTIL.find((z) => z.name === u.service) || {}).icon || '💡', title: `${u.service} · ${monthTitle(u.period)}`, who: 'Комуналка', amount: B(u), due: u.due_date, scope: 'home', category: 'Комунальні' }));
  // Постійні витрати минулого місяця, які цього місяця ще не сплачено
  const mk = monthKey(); const prev = shiftMonth(mk, -1);
  const keyOf = (x) => [x.scope, x.category, (x.counterparty || '').toLowerCase(), (x.note || '').toLowerCase()].join('|');
  const paidNow = new Set(S.transactions.filter((x) => x.type === 'expense' && x.date.startsWith(mk)).map(keyOf));
  const seen = new Set();
  S.transactions.filter((x) => x.type === 'expense' && x.recurring && x.date.startsWith(prev)).forEach((x) => {
    const k = keyOf(x); if (paidNow.has(k) || seen.has(k)) return; seen.add(k);
    items.push({ key: 'rec:' + x.id, icon: '🔁', title: x.note || x.category, who: x.counterparty, amount: B(x), due: `${mk}-${pad(Math.min(+x.date.slice(8, 10), 28))}`, scope: x.scope, category: x.category, recurring: true });
  });
  return items.sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
}

/* Залишок в обліковій валюті → у валюті документа */
const inOrig = (x, baseLeft) => { const k = B(x) ? x.amount / B(x) : 1; return Math.round(baseLeft * k * 100) / 100; };

function dueHtml(i) {
  const t = today(); const late = i.due && i.due < t; const sc = SCOPES[i.scope];
  return `<div class="item click" data-due="${i.key}">
    <div class="ico">${i.icon}</div>
    <div class="grow"><div class="t">${esc(i.title)}</div>
      <div class="s">${[i.who, sc ? `${sc.icon} ${sc.label}${i.category ? ' · ' + i.category : ''}` : i.category, i.recurring ? 'постійна витрата' : '', i.partial ? `залишок із ${i.total}` : ''].filter(Boolean).map(esc).join(' · ')}</div>
      ${i.due ? `<div class="tags"><span class="pill ${late ? 'red' : i.due <= addDays(t, 3) ? 'amber' : 'gray'}">${late ? 'прострочено · ' : 'до '}${fDate(i.due)}</span></div>` : ''}</div>
    <div class="end"><div class="amt">${i.orig || money(i.amount)}</div>${i.orig ? `<div class="s">≈ ${money(i.amount)}</div>` : ''}<button class="btn sm" data-pay="${i.key}" style="margin-top:6px;padding:7px 12px">Сплатити</button></div>
  </div>`;
}

function finDue() {
  const items = dueItems(); const t = today();
  const late = items.filter((i) => i.due && i.due < t);
  const week = items.filter((i) => i.due && i.due >= t && i.due <= addDays(t, 7));
  const later = items.filter((i) => i.due && i.due > addDays(t, 7));
  const nodue = items.filter((i) => !i.due);
  const group = (title, xs, color) => (xs.length ? `<div class="sec"><h2 style="font-size:15px;${color ? 'color:' + color : ''}">${title} · ${money(sum(xs.map((i) => i.amount)))}</h2></div><div class="list">${xs.map(dueHtml).join('')}</div>` : '');
  return `<div class="hero" style="background:linear-gradient(135deg,#f97316,#ec4899)">
      <div class="lbl">Очікують оплати</div><div class="big">${money(sum(items.map((i) => i.amount)))}</div>
      <div class="cols"><div>Прострочено<b>${money(sum(late.map((i) => i.amount)))}</b></div><div>На цьому тижні<b>${money(sum(week.map((i) => i.amount)))}</b></div></div>
    </div>
    <button class="btn sec" id="dueNew" style="margin:0 0 6px">＋ Додати те, що треба оплатити</button>
    ${items.length ? group('⚠️ Прострочено', late, 'var(--red)') + group('📅 Найближчі 7 днів', week) + group('Пізніше', later) + group('Без терміну', nodue)
      : '<div class="empty"><div class="e">✅</div>Нічого не очікує оплати.</div>'}
    <p class="hint">Сюди потрапляють рахунки до оплати, неоплачена комуналка та постійні витрати, які цього місяця ще не сплачено.</p>`;
}

function openDue(key) {
  const [kind, id] = key.split(':');
  if (kind === 'set') showSettlement(byId('settlements', id));
  else if (kind === 'util') editUtility(byId('utilities', id));
  else payDue(key);
}

async function payDue(key) {
  const [kind, id] = key.split(':');
  if (kind === 'set') {
    payDialog(byId('settlements', id));
  } else if (kind === 'util') {
    const u = byId('utilities', id);
    await update('utilities', u, { paid: true }, { reload: true });
    toast('Оплачено — додано у витрати «Дім»');
  } else {
    const x = byId('transactions', id);
    editTx(null, { type: 'expense', scope: x.scope, category: x.category, counterparty: x.counterparty || '', amount: x.amount, currency: x.currency || 'UAH', note: x.note || '', recurring: true, project_id: x.project_id || '' });
  }
}

/* Оплата рахунку: повністю або частково — сума віднімається від залишку */
function payDialog(s) {
  if (!s) return;
  const pay = s.direction === 'payable';
  const cur = s.currency || 'UAH'; const leftC = setLeftC(s); const paidC = setPaidC(s);
  openForm({
    title: pay ? `💸 Оплата: ${s.title}` : `💰 Отримати: ${s.title}`, submit: pay ? 'Сплатити' : 'Зарахувати',
    values: { mode: 'full', amount: leftC, date: today(), account_id: ls.get('lastAccount', ''), note: '' },
    fields: [
      { name: 'mode', label: `${s.counterparty ? s.counterparty + ' · ' : ''}залишок ${moneyC(leftC, cur)}${paidC > 0.009 ? ` із ${moneyC(s.amount, cur)}` : ''}`, type: 'toggle', options: { full: `Повністю · ${moneyC(leftC, cur)}`, part: 'Частково' } },
      { name: 'amount', label: `Сума ${pay ? 'оплати' : 'надходження'} (${CUR_SIGN[cur] || cur})`, type: 'number', show: (d) => d.mode === 'part', after: '<p class="hint" id="payRest" style="margin:6px 0 0"></p>' },
      { name: 'date', label: 'Дата', type: 'date', required: true, half: true },
      ...(S.accounts.length ? [{ name: 'account_id', label: pay ? 'Звідки' : 'Куди', type: 'select', options: accOptions(), half: true }] : []),
      { name: 'note', label: 'Коментар', placeholder: s.title }
    ],
    mount: (root, read) => {
      const h = () => { const d = read(); const a = Number(d.amount) || 0; const el = $('#payRest', root); if (el) el.textContent = a > 0 ? (a >= leftC - 0.009 ? '✅ Рахунок буде оплачено повністю' : `Після оплати залишиться ${moneyC(leftC - a, cur)}`) : ''; };
      root.querySelector('#sf').addEventListener('input', h); root.querySelector('#sf').addEventListener('change', h); h();
    },
    onSave: async (d) => {
      const amt = d.mode === 'full' ? leftC : Math.round(Number(d.amount) * 100) / 100;
      if (!(amt > 0)) { toast('Вкажіть суму'); return false; }
      if (amt > leftC + 0.009 && !confirm(`Сума більша за залишок (${moneyC(leftC, cur)}). Зберегти?`)) return false;
      const acc = d.account_id ? Number(d.account_id) : null; if (acc) ls.set('lastAccount', acc);
      const base = pay
        ? { type: 'expense', scope: s.scope || 'production', category: s.category || 'Оплата постачальнику', kind: s.scope === 'salary' ? 'regular' : 'supplier' }
        : { type: 'income', category: 'Оплата від клієнта', kind: 'client' };
      await create('transactions', { ...base, amount: amt, currency: cur, date: d.date, counterparty: s.counterparty || null, note: d.note || s.title, settlement_id: s.id, account_id: acc });
      const rest = setLeftC(s);
      if (rest <= 0) await update('settlements', s, { closed: true });
      toast(rest > 0 ? `${pay ? 'Сплачено' : 'Отримано'} ${moneyC(amt, cur)} · залишок ${moneyC(rest, cur)}` : `${pay ? 'Оплачено' : 'Отримано'} повністю ✅`);
    }
  });
}

/* ---------- Витрачено ---------- */
function finSpent() {
  const f = ui.spentScope;
  const all = S.transactions.filter((x) => inPeriod(x, ui.month) && x.type === 'expense' && operating(x));
  const list = f === 'all' ? all : all.filter((x) => x.scope === f);
  const total = sum(list.map(B));
  const chips = [['all', 'Усі'], ...Object.entries(SCOPES).map(([k, sc]) => [k, `${sc.icon} ${sc.label}`])];
  let breakdown = '';
  if (f === 'all') {
    const rows = Object.entries(SCOPES).map(([k, sc]) => ({ k, sc, a: sum(all.filter((x) => x.scope === k).map(B)) })).filter((r) => r.a);
    const mx = Math.max(...rows.map((r) => r.a), 1);
    breakdown = rows.length ? `<div class="card">${rows.map((r) => `<div class="bar-row drill" data-ss="${r.k}"><div class="top"><span>${r.sc.icon} ${r.sc.label}</span><b>${money(r.a)} <span class="chev">›</span></b></div><div class="bar"><i style="width:${(r.a / mx) * 100}%;background:${r.sc.color}"></i></div></div>`).join('')}</div>` : '';
  } else {
    const cats = {}; list.forEach((x) => { cats[x.category] = (cats[x.category] || 0) + B(x); });
    const rows = Object.entries(cats).sort((a, b) => b[1] - a[1]); const mx = Math.max(...rows.map((r) => r[1]), 1);
    breakdown = rows.length ? `<div class="card"><h3>За статтями</h3>${rows.map(([c, a]) => `<div class="bar-row drill" data-drill='${esc(JSON.stringify({ t: 'scope', scope: f, cat: c }))}'><div class="top"><span>${CAT_ICON[c] || '•'} ${esc(c)}</span><b>${money(a)} <span class="chev">›</span></b></div><div class="bar"><i style="width:${(a / mx) * 100}%;background:${SCOPES[f].color}"></i></div></div>`).join('')}</div>` : '';
    if (f === 'salary') {
      const by = {}; list.forEach((x) => { const k = `${x.category}|${x.counterparty || '—'}`; by[k] = (by[k] || 0) + B(x); });
      breakdown += `<div class="card"><h3>👷 Кому виплачено</h3>${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, a]) => { const [cat, who] = k.split('|'); return `<div class="row" style="justify-content:space-between;padding:5px 0"><span>${CAT_ICON[cat] || '•'} ${esc(cat)} · <b>${esc(who)}</b></span><b>${money(a)}</b></div>`; }).join('') || '<div class="muted small">Немає виплат</div>'}</div>`;
    }
  }
  const groups = {}; list.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).forEach((x) => (groups[x.date] ||= []).push(x));
  return `${navBar(monthTitle(ui.month))}
    <div class="chips">${chips.map(([k, l]) => `<button class="chip ${f === k ? 'active' : ''}" data-ss="${k}">${l}</button>`).join('')}</div>
    <div class="kpi" style="margin-bottom:12px"><div class="lbl">${f === 'all' ? 'Витрачено за місяць' : `${SCOPES[f].icon} ${SCOPES[f].label} за місяць`}</div><div class="val" style="font-size:26px">${money(total)}</div><div class="sub">${list.length} операцій · постійних: ${money(sum(list.filter((x) => x.recurring).map(B)))}</div></div>
    ${breakdown}
    <button class="link" id="catsBtn">📋 Статті витрат: додати / змінити</button>
    ${Object.keys(groups).length ? Object.entries(groups).map(([d, xs]) => `<div class="sec" style="margin-top:12px"><h2 style="font-size:14px">${fDate(d)}</h2><span class="small muted">${money(sum(xs.map(B)))}</span></div><div class="list">${xs.map(txHtml).join('')}</div>`).join('')
      : '<div class="empty"><div class="e">💸</div>Витрат за цей місяць немає.<br>Натисніть «＋», щоб додати.</div>'}`;
}

/* ---------- Гаманець і картки ---------- */
const ACC_KIND = {
  cash: { label: 'Готівка', icon: '💵', hint: 'гаманець у ₴ / $ / €' },
  card: { label: 'Кредитна картка', icon: '💳', hint: 'ліміт, списання, повернення' },
  bank: { label: 'Картка / рахунок', icon: '🏦', hint: 'дебетова картка, рахунок ФОП' }
};
const CODES = ['UAH', 'USD', 'EUR'];
const CUR_SIGN = { UAH: '₴', USD: '$', EUR: '€' };
const accOptions = () => ({ '': '— не вказано —', ...Object.fromEntries(S.accounts.map((a) => [a.id, `${ACC_KIND[a.kind].icon} ${a.name}${a.kind === 'cash' ? '' : ' · ' + (CUR_SIGN[a.currency] || a.currency)}`])) });
/* Перерахунок суми між валютами за поточним курсом НБУ */
const fxConv = (amt, from, to) => { if (from === to) return amt; const r = (c) => (c === 'UAH' ? 1 : S.fx?.[c] || 1); return (amt * r(from)) / r(to); };
/* Баланс рахунку: готівка — окремо в кожній валюті, картка — у своїй валюті */
function accBalances(a) {
  const multi = a.kind === 'cash';
  const b = { UAH: 0, USD: 0, EUR: 0 };
  if (multi) CODES.forEach((c) => { b[c] = Number(a['opening_' + c.toLowerCase()]) || 0; });
  else b[a.currency] = Number(a['opening_' + a.currency.toLowerCase()]) || 0;
  const add = (amt, cur, conv, sign) => {
    if (multi) b[cur] += sign * amt;
    else b[a.currency] += sign * (cur === a.currency ? amt : conv?.[curKey(a.currency)] ?? fxConv(amt, cur, a.currency));
  };
  S.transactions.filter((t) => t.account_id === a.id).forEach((t) => add(t.amount, t.currency || 'UAH', t, t.type === 'income' ? 1 : -1));
  S.transfers.forEach((t) => {
    if (t.from_account_id === a.id) add(t.amount, t.currency, t, -1);
    if (t.to_account_id === a.id) {
      const cur = t.to_currency || t.currency; const amt = t.to_amount || t.amount;
      add(amt, cur, cur === t.currency ? t : null, 1);
    }
  });
  CODES.forEach((c) => { b[c] = Math.round(b[c] * 100) / 100; });
  return b;
}
const accTotalBase = (a) => { const b = accBalances(a); return sum(CODES.map((c) => fxConv(b[c], c, baseCode()))); };
const accDebt = (a) => (a.kind === 'card' && a.credit_limit ? Math.max(0, a.credit_limit - accBalances(a)[a.currency]) : 0);

function accCard(a) {
  const k = ACC_KIND[a.kind]; const b = accBalances(a);
  const bal = a.kind === 'cash'
    ? `<div class="wal-cur">${CODES.map((c) => `<div><small>${CUR_LABEL[c] || c}</small><b class="${b[c] < 0 ? 'neg' : ''}">${moneyC(b[c], c)}</b></div>`).join('')}</div>`
    : `<div class="val" style="font-size:24px;margin:4px 0">${moneyC(b[a.currency], a.currency)}</div>${a.kind === 'card' && a.credit_limit ? `<div class="sub">ліміт ${moneyC(a.credit_limit, a.currency)} · ${accDebt(a) ? `<b style="color:var(--red)">борг ${moneyC(accDebt(a), a.currency)}</b>` : '<b style="color:var(--green)">боргу немає</b>'}</div>
      <div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, (accDebt(a) / a.credit_limit) * 100)}%;background:var(--red)"></i></div>` : ''}`;
  return `<div class="card wal ${a.kind}" data-acc="${a.id}">
    <h3>${k.icon} ${esc(a.name)}<span class="right">›</span></h3>${bal}
    <div class="btns" style="margin:10px 0 0">
      <button class="btn sm ghost" data-accx="${a.id}|out">⬆️ ${a.kind === 'card' ? 'Списати' : 'Витрата'}</button>
      ${a.kind === 'card' ? `<button class="btn sm ghost" data-accx="${a.id}|back">↩️ Повернути</button>` : `<button class="btn sm ghost" data-accx="${a.id}|in">⬇️ Поповнити</button>`}
      <button class="btn sm ghost" data-accx="${a.id}|move">🔄 ${a.kind === 'cash' ? 'Обмін / переказ' : 'Переказ'}</button>
    </div></div>`;
}

function transferHtml(t) {
  const f = t.from_account_id ? byId('accounts', t.from_account_id) : null; const to = t.to_account_id ? byId('accounts', t.to_account_id) : null;
  const exch = t.to_currency && t.to_currency !== t.currency;
  return `<div class="item click" data-trf="${t.id}"><div class="ico" style="background:var(--blue-soft)">${exch ? '💱' : '🔄'}</div>
    <div class="grow"><div class="t">${exch && f && to && f.id === to.id ? `Обмін ${CUR_SIGN[t.currency]} → ${CUR_SIGN[t.to_currency]} · ${esc(f.name)}` : `${esc(f ? f.name : 'Ззовні')} → ${esc(to ? to.name : 'Інше')}`}</div><div class="s">${fDateY(t.date)}${t.note ? ' · ' + esc(t.note) : ''}</div></div>
    <div class="end"><div class="amt">${moneyC(t.amount, t.currency)}</div>${exch ? `<div class="s">→ ${moneyC(t.to_amount, t.to_currency)}</div>` : ''}</div></div>`;
}

function finWallet() {
  const own = S.accounts.filter((a) => a.kind !== 'card');
  const cash = S.accounts.filter((a) => a.kind === 'cash');
  const debt = sum(S.accounts.filter((a) => a.kind === 'card').map((a) => fxConv(accDebt(a), a.currency, baseCode())));
  const ops = [
    ...S.transactions.filter((t) => t.account_id).map((t) => ({ d: t.date, id: t.id, html: txHtml(t) })),
    ...S.transfers.map((t) => ({ d: t.date, id: t.id, html: transferHtml(t) }))
  ].sort((a, b) => b.d.localeCompare(a.d) || b.id - a.id).slice(0, 25);
  return `<div class="hero" style="background:linear-gradient(135deg,#0ea5e9,#6366f1)">
      <div class="lbl">Мої кошти</div><div class="big">${money(sum(own.map(accTotalBase)))}</div>
      <div class="cols"><div>Готівка<b>${money(sum(cash.map(accTotalBase)))}</b></div><div>Борг по кредитках<b>${money(debt)}</b></div></div>
    </div>
    ${S.accounts.map(accCard).join('')}
    <button class="btn sec" id="accNew" style="margin:0 0 6px">＋ Додати картку або рахунок</button>
    <div class="sec"><h2 style="font-size:15px">Останні рухи коштів</h2></div>
    <div class="list">${ops.length ? ops.map((o) => o.html).join('') : '<div class="empty" style="padding:18px">Ще немає операцій з гаманцем чи картками.<br>У кожній витраті й надходженні можна вибрати, звідки / куди гроші.</div>'}</div>
    <p class="hint">Витрата з кредитки — це звичайна витрата (потрапляє у звіти). Повернення коштів на картку та обмін валют — перекази, вони не рахуються витратами.</p>`;
}

function bindWallet(root) {
  $$('[data-acc]', root).forEach((el) => el.addEventListener('click', () => showAccount(byId('accounts', el.dataset.acc))));
  $$('[data-accx]', root).forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const [id, act] = b.dataset.accx.split('|'); accAction(byId('accounts', id), act); }));
  $$('[data-trf]', root).forEach((el) => el.addEventListener('click', () => editTransfer(byId('transfers', el.dataset.trf))));
  $('#accNew', root)?.addEventListener('click', () => editAccount());
}

function accAction(a, act) {
  const cur = a.kind === 'cash' ? entryCur() : a.currency;
  if (act === 'out') return editTx(null, { type: 'expense', account_id: a.id, currency: cur });
  if (act === 'in') return editTx(null, { type: 'income', account_id: a.id, currency: cur });
  const cash = S.accounts.find((x) => x.kind === 'cash' && x.id !== a.id);
  if (act === 'back') return editTransfer(null, { to_account_id: a.id, from_account_id: cash?.id || '', currency: a.currency, amount: accDebt(a) || '', note: 'Повернення на картку' });
  return editTransfer(null, { from_account_id: a.id, currency: cur, exch: a.kind === 'cash' ? '1' : '0', to_account_id: a.kind === 'cash' ? a.id : '' });
}

function showAccount(a) {
  if (!a) return;
  const k = ACC_KIND[a.kind];
  const ops = [
    ...S.transactions.filter((t) => t.account_id === a.id).map((t) => ({ d: t.date, id: t.id, html: txHtml(t) })),
    ...S.transfers.filter((t) => t.from_account_id === a.id || t.to_account_id === a.id).map((t) => ({ d: t.date, id: t.id, html: transferHtml(t) }))
  ].sort((x, y) => y.d.localeCompare(x.d) || y.id - x.id);
  openSheet(`<h2>${k.icon} ${esc(a.name)}</h2>
    <div class="meta"><span class="pill">${k.label}</span>${a.kind !== 'cash' ? `<span class="pill gray">${CUR_LABEL[a.currency] || a.currency}</span>` : ''}</div>
    ${accCard(a).replace(/data-acc="\d+"/, '')}
    <div class="sec"><h2 style="font-size:15px">Рух коштів · ${ops.length}</h2></div>
    <div class="list">${ops.length ? ops.map((o) => o.html).join('') : '<div class="empty" style="padding:18px">Операцій ще немає</div>'}</div>
    <div class="btns"><button class="btn ghost" id="accEdit">✏️ Редагувати</button></div>`, (root) => {
    bindWallet(root);
    $$('[data-tx]', root).forEach((el) => el.addEventListener('click', () => editTx(byId('transactions', el.dataset.tx))));
    $('#accEdit', root).addEventListener('click', () => editAccount(a));
  }, { reopen: () => showAccount(byId('accounts', a.id)) });
}

function editAccount(a, preset = {}) {
  const isNew = !a;
  const v = a ? { ...a, opening: a['opening_' + a.currency.toLowerCase()] || '' } : { kind: 'card', currency: 'UAH', ...preset };
  openForm({
    title: isNew ? 'Нова картка / рахунок' : 'Редагувати', values: v,
    fields: [
      { name: 'kind', label: 'Тип', type: 'toggle', options: Object.fromEntries(Object.entries(ACC_KIND).map(([key, x]) => [key, `${x.icon} ${x.label}`])) },
      { name: 'name', label: 'Назва', required: true, placeholder: 'Монобанк кредитка, ПриватБанк…' },
      { name: 'currency', label: 'Валюта картки', type: 'toggle', options: { UAH: '₴ Гривня', USD: '$ Долар', EUR: '€ Євро' }, show: (d) => d.kind !== 'cash' },
      { name: 'opening', label: 'Сума на картці на початок', type: 'number', show: (d) => d.kind !== 'cash', half: true },
      { name: 'credit_limit', label: 'Кредитний ліміт', type: 'number', show: (d) => d.kind === 'card', half: true },
      { name: 'opening_uah', label: '₴ на початок', type: 'number', show: (d) => d.kind === 'cash', third: true },
      { name: 'opening_usd', label: '$ на початок', type: 'number', show: (d) => d.kind === 'cash', third: true },
      { name: 'opening_eur', label: '€ на початок', type: 'number', show: (d) => d.kind === 'cash', third: true }
    ],
    extra: '<p class="hint">Для кредитки: «сума на початок» — скільки доступно зараз, ліміт — скільки банк дає всього. Різниця — це борг.</p>',
    onSave: async (d) => {
      const num = (x) => (x === '' || x == null ? 0 : Number(x));
      if (d.kind === 'cash') { d.currency = 'UAH'; CODES.forEach((c) => { d['opening_' + c.toLowerCase()] = num(d['opening_' + c.toLowerCase()]); }); d.credit_limit = null; }
      else { CODES.forEach((c) => { d['opening_' + c.toLowerCase()] = 0; }); d['opening_' + d.currency.toLowerCase()] = num(d.opening); if (d.kind !== 'card' || d.credit_limit === '') d.credit_limit = d.kind === 'card' && d.credit_limit !== '' ? Number(d.credit_limit) : null; }
      delete d.opening;
      if (isNew) await create('accounts', d, { reload: true }); else await update('accounts', a, d, { reload: true });
      toast('Збережено');
    },
    onDelete: isNew ? null : async () => {
      if (!confirm('Видалити рахунок? Операції залишаться, але без привʼязки до нього.')) throw new Error('cancel');
      await remove('accounts', a, { reload: true });
    }
  });
}

function editTransfer(t, preset = {}) {
  const isNew = !t;
  const v = t ? { ...t, exch: t.to_currency && t.to_currency !== t.currency ? '1' : '0', from_account_id: t.from_account_id || '', to_account_id: t.to_account_id || '' } : { date: today(), currency: entryCur(), exch: '0', ...preset };
  const fromOpts = { '': '— ззовні (інший банк, зарплата…) —', ...Object.fromEntries(Object.entries(accOptions()).filter(([key]) => key)) };
  const toOpts = { '': '— інше (зняв / віддав) —', ...Object.fromEntries(Object.entries(accOptions()).filter(([key]) => key)) };
  openForm({
    title: isNew ? (preset.note === 'Повернення на картку' ? '↩️ Повернення на картку' : '🔄 Переказ / обмін') : 'Переказ', values: v,
    fields: [
      { name: 'exch', label: 'Що робимо', type: 'toggle', options: { 0: '🔄 Переказ', 1: '💱 Обмін валют' } },
      { name: 'from_account_id', label: 'Звідки', type: 'select', options: fromOpts, half: true },
      { name: 'to_account_id', label: 'Куди', type: 'select', options: toOpts, half: true },
      { name: 'amount', label: 'Сума', type: 'number', required: true, half: true },
      { name: 'date', label: 'Дата', type: 'date', required: true, half: true },
      CUR_FIELD(),
      { name: 'to_currency', label: 'Отримую валюту', type: 'toggle', options: { UAH: '₴ Гривня', USD: '$ Долар', EUR: '€ Євро' }, show: (d) => d.exch === '1' },
      { name: 'to_amount', label: 'Отримую суму', type: 'number', show: (d) => d.exch === '1', after: S.fx ? `<p class="hint" style="margin:6px 0 0">Курс НБУ: $1 = ${fmtNum(S.fx.USD)} ₴ · €1 = ${fmtNum(S.fx.EUR)} ₴</p>` : '' },
      { name: 'note', label: 'Коментар', placeholder: 'Необовʼязково' }
    ],
    onSave: async (d) => {
      const exch = d.exch === '1'; delete d.exch;
      d.from_account_id = d.from_account_id ? Number(d.from_account_id) : null;
      d.to_account_id = d.to_account_id ? Number(d.to_account_id) : null;
      if (!d.from_account_id && !d.to_account_id) { toast('Виберіть, звідки або куди'); return false; }
      if (!(d.amount > 0)) { toast('Вкажіть суму'); return false; }
      if (exch) {
        if (!d.to_currency || d.to_currency === d.currency) { toast('Для обміну виберіть іншу валюту'); return false; }
        if (!(Number(d.to_amount) > 0)) { toast('Вкажіть, скільки отримано'); return false; }
        if (!d.to_account_id) d.to_account_id = d.from_account_id;
      } else { d.to_amount = null; d.to_currency = null; if (d.from_account_id && d.from_account_id === d.to_account_id) { toast('Рахунки однакові'); return false; } }
      if (isNew) await create('transfers', d); else await update('transfers', t, d);
      toast(exch ? 'Обмін збережено' : 'Переказ збережено');
    },
    onDelete: isNew ? null : () => remove('transfers', t)
  });
}

/* ---------- Надходження ---------- */
function finIncome() {
  const f = ui.incFilter;
  if (f === 'invest') {
    return `<div class="chips">${[['all', 'Усі'], ['client', '🤝 Від клієнтів'], ['other', '💼 Інше'], ['invest', '📈 Інвестиції']].map(([k, l]) => `<button class="chip ${f === k ? 'active' : ''}" data-if="${k}">${l}</button>`).join('')}</div>
      <button class="btn sec" id="addInvest" style="margin:0 0 10px">＋ Інвестиція (отримано / повернуто)</button>` + finInvest();
  }
  const isClient = (x) => x.kind === 'client' || x.category === 'Оплата від клієнта';
  const all = S.transactions.filter((x) => inPeriod(x, ui.month) && x.type === 'income' && operating(x));
  const list = f === 'client' ? all.filter(isClient) : f === 'other' ? all.filter((x) => !isClient(x)) : all;
  const recv = S.settlements.filter((x) => x.direction === 'receivable' && setLeftC(x) > 0);
  const groups = {}; list.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).forEach((x) => (groups[x.date] ||= []).push(x));
  return `${navBar(monthTitle(ui.month))}
    <div class="chips">${[['all', 'Усі'], ['client', '🤝 Від клієнтів'], ['other', '💼 Інше'], ['invest', '📈 Інвестиції']].map(([k, l]) => `<button class="chip ${f === k ? 'active' : ''}" data-if="${k}">${l}</button>`).join('')}</div>
    <div class="grid2" style="margin-bottom:12px">
      <div class="kpi"><div class="lbl">Надійшло за місяць</div><div class="val plus">${money(sum(list.map(B)))}</div></div>
      <div class="kpi"><div class="lbl">Очікую від клієнтів</div><div class="val">${money(outstanding('receivable'))}</div></div>
    </div>
    <div class="sec"><h2 style="font-size:15px">🤝 Очікую оплату · ${recv.length}</h2><button class="link" id="addRecv">＋ Додати</button></div>
    ${recv.length ? `<div class="list">${recv.map(settlementCard).join('')}</div>` : '<p class="hint">Немає очікуваних оплат від клієнтів.</p>'}
    <div class="sec"><h2 style="font-size:15px">Отримано</h2></div>
    ${Object.keys(groups).length ? Object.entries(groups).map(([d, xs]) => `<div class="sec" style="margin-top:8px"><h2 style="font-size:14px">${fDate(d)}</h2><span class="small muted">${money(sum(xs.map(B)))}</span></div><div class="list">${xs.map(txHtml).join('')}</div>`).join('')
      : '<div class="empty"><div class="e">💰</div>Надходжень за цей місяць немає.</div>'}`;
}

function finReport() {
  const isMonth = ui.repMode === 'month';
  const key = isMonth ? ui.repMonth : String(ui.repYear);
  const all = S.transactions.filter((x) => x.date.startsWith(key));
  const tx = all.filter(operating);
  const inv = all.filter((x) => !operating(x));
  const invNet = sum(inv.map((x) => (x.type === 'income' ? B(x) : -B(x))));
  const inc = tx.filter((x) => x.type === 'income');
  const exp = tx.filter((x) => x.type === 'expense');
  const I = sum(inc.map(B)); const E = sum(exp.map(B));
  const scopeRows = Object.entries(SCOPES).map(([k, s]) => {
    const xs = exp.filter((x) => x.scope === k);
    const total = sum(xs.map(B));
    const cats = {}; xs.forEach((x) => { cats[x.category] = (cats[x.category] || 0) + B(x); });
    const top = Object.entries(cats).sort((a, b) => b[1] - a[1]);
    return { k, s, total, top };
  });
  const other = sum(exp.filter((x) => !x.scope).map(B));
  const maxScope = Math.max(...scopeRows.map((r) => r.total), 1);
  const incGroups = [
    ['🤝 Від клієнтів', sum(inc.filter((x) => x.kind === 'client' || x.category === 'Оплата від клієнта').map(B))]
  ];
  incGroups.push(['💼 Інші доходи', I - incGroups[0][1]]);
  const util = S.utilities.filter((u) => u.period.startsWith(key));
  const utilByService = {}; util.forEach((u) => { utilByService[u.service] = (utilByService[u.service] || 0) + B(u); });
  const byProject = {};
  exp.filter((x) => x.project_id).forEach((x) => { byProject[x.project_id] = (byProject[x.project_id] || 0) + B(x); });

  let chart = '';
  if (!isMonth) {
    const months = Array.from({ length: 12 }, (_, i) => {
      const k = `${ui.repYear}-${pad(i + 1)}`;
      const xs = S.transactions.filter((x) => x.date.startsWith(k) && operating(x));
      return { i, inc: sum(xs.filter((x) => x.type === 'income').map(B)), exp: sum(xs.filter((x) => x.type === 'expense').map(B)) };
    });
    const mx = Math.max(...months.map((m) => Math.max(m.inc, m.exp)), 1);
    chart = `<div class="card"><h3>📊 По місяцях</h3><div class="chart">${months.map((m) => `<div class="m"><div class="bars"><i class="in" style="height:${(m.inc / mx) * 100}%"></i><i class="out" style="height:${(m.exp / mx) * 100}%"></i></div><small>${MONTHS_S[m.i]}</small></div>`).join('')}</div>
      <div class="legend"><span><i style="background:var(--green)"></i>Доходи</span><span><i style="background:var(--accent)"></i>Витрати</span></div></div>`;
  }

  return `<div class="seg" style="max-width:260px"><button data-rm="month" class="${isMonth ? 'active' : ''}">Місяць</button><button data-rm="year" class="${!isMonth ? 'active' : ''}">Рік</button></div>
    ${navBar(isMonth ? monthTitle(ui.repMonth) : `${ui.repYear} рік`, 'зведений звіт')}
    <div class="grid3" style="margin-bottom:12px">
      <div class="kpi"><div class="lbl">Доходи</div><div class="val plus" style="font-size:16px">${money(I)}</div></div>
      <div class="kpi"><div class="lbl">Витрати</div><div class="val" style="font-size:16px">${money(E)}</div></div>
      <div class="kpi"><div class="lbl">Результат</div><div class="val ${I - E < 0 ? 'neg' : 'plus'}" style="font-size:16px">${money(I - E)}</div></div>
    </div>
    ${chart}
    <div class="card"><h3>💸 Витрати за напрямами <span class="right">${money(E)}</span></h3>
      ${scopeRows.map((r) => `<div class="bar-row drill" data-drill='${JSON.stringify({ t: 'scope', scope: r.k })}'>
        <div class="top"><span class="row" style="gap:8px"><i class="scope-dot" style="background:${r.s.color}"></i>${r.s.icon} ${r.s.label}</span><b>${money(r.total)} <span class="muted small">· ${pct(r.total, E)}%</span> <span class="chev">›</span></b></div>
        <div class="bar"><i style="width:${(r.total / maxScope) * 100}%;background:${r.s.color}"></i></div>
        ${r.top.length ? `<div>${r.top.map(([c, a]) => `<button class="catbtn" data-drill='${esc(JSON.stringify({ t: 'scope', scope: r.k, cat: c }))}'>${CAT_ICON[c] || ''} ${esc(c)} <b>${money(a)}</b></button>`).join('')}</div>` : ''}
      </div>`).join('')}
      ${other ? `<div class="bar-row drill" data-drill='${JSON.stringify({ t: 'noscope' })}'><div class="top"><span>Інші витрати без напряму</span><b>${money(other)} <span class="chev">›</span></b></div></div>` : ''}
      <p class="hint" style="margin-bottom:0">Натисніть на напрям або категорію, щоб побачити кожну витрату.</p>
    </div>
    ${Object.keys(byProject).length ? `<div class="card"><h3>🏭 Виробництво по проєктах</h3>${Object.entries(byProject).sort((a, b) => b[1] - a[1]).map(([id, a]) => { const p = byId('projects', id); return `<div class="bar-row" data-project="${id}" style="cursor:pointer"><div class="top"><span>${p ? `${p.emoji || '📁'} ${esc(p.name)}` : 'Проєкт'}</span><b>${money(a)}</b></div></div>`; }).join('')}</div>` : ''}
    <div class="card"><h3>💰 Доходи <span class="right">${money(I)}</span></h3>
      ${incGroups.map(([l, a], i) => `<div class="bar-row drill" data-drill='${JSON.stringify({ t: 'income', g: i ? 'other' : 'client' })}'><div class="top"><span>${l}</span><b>${money(a)} <span class="chev">›</span></b></div><div class="bar green"><i style="width:${pct(a, I)}%"></i></div></div>`).join('')}
    </div>
    ${inv.length ? `<div class="card" data-go="finance:invest" style="cursor:pointer"><h3>📈 Інвестиції за період <span class="right">не входять у результат</span></h3>
      <div class="row" style="justify-content:space-between;padding:3px 0"><span>Отримано</span><b class="plus">${money(sum(inv.filter((x) => x.type === 'income').map(B)))}</b></div>
      <div class="row" style="justify-content:space-between;padding:3px 0"><span>Повернуто</span><b>${money(sum(inv.filter((x) => x.type === 'expense').map(B)))}</b></div>
      <div class="row" style="justify-content:space-between;padding:3px 0"><span>Чисто залучено</span><b>${money(invNet)}</b></div></div>` : ''}
    <div class="card"><h3>💡 Комунальні послуги <span class="right">${money(sum(util.map(B)))}</span></h3>
      ${Object.keys(utilByService).length ? Object.entries(utilByService).sort((a, b) => b[1] - a[1]).map(([sv, a]) => `<div class="row drill" data-drill='${esc(JSON.stringify({ t: 'util', service: sv }))}' style="justify-content:space-between;padding:8px"><span>${(UTIL.find((x) => x.name === sv) || {}).icon || '🧾'} ${esc(sv)}</span><b>${money(a)} <span class="chev">›</span></b></div>`).join('') : '<div class="muted small">Немає записів за період</div>'}
    </div>
    <div class="card"><h3>📒 Розрахунки на сьогодні</h3>
      <div class="row" style="justify-content:space-between;padding:4px 0"><span>📦 Винен постачальникам</span><b class="neg">${money(outstanding('payable'))}</b></div>
      <div class="row" style="justify-content:space-between;padding:4px 0"><span>🤝 Мають сплатити клієнти</span><b class="plus">${money(outstanding('receivable'))}</b></div>
    </div>`;
}

/* ---------- Довідник контрагентів ---------- */
function partyStats(c) {
  const tx = S.transactions.filter((t) => t.counterparty === c.name).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const sets = S.settlements.filter((x) => x.counterparty === c.name);
  const left = setLeft;
  return {
    tx, sets,
    paid: sum(tx.filter((t) => t.type === 'expense').map(B)),
    got: sum(tx.filter((t) => t.type === 'income').map(B)),
    owe: sum(sets.filter((x) => x.direction === 'payable').map(left)),
    due: sum(sets.filter((x) => x.direction === 'receivable').map(left))
  };
}

function partyHtml(c) {
  const st = partyStats(c); const t = PARTY[c.type] || PARTY.other;
  const end = st.owe ? `<div class="amt neg">${money(st.owe)}</div><div class="s">я винен</div>`
    : st.due ? `<div class="amt plus">${money(st.due)}</div><div class="s">винні мені</div>`
    : st.paid || st.got ? `<div class="amt">${money(st.paid || st.got)}</div><div class="s">${st.paid ? 'сплачено' : 'отримано'}</div>` : '';
  return `<div class="item click" data-party="${c.id}"><div class="ico">${t.icon}</div>
    <div class="grow"><div class="t">${esc(c.name)}</div><div class="s">${[t.label, c.phone, st.tx.length ? `операцій: ${st.tx.length}` : '', partyTasks(c).filter((x) => !x.done).length ? `справ: ${partyTasks(c).filter((x) => !x.done).length}` : ''].filter(Boolean).map(esc).join(' · ')}</div></div>
    <div class="end">${end}</div></div>`;
}

function finParties() {
  ui.partyType ||= 'all';
  const q = (ui.partyQuery || '').trim().toLowerCase();
  let list = S.counterparties.slice();
  if (!PARTY_GROUPS[ui.partyType]) ui.partyType = 'all';
  if (ui.partyType !== 'all') list = list.filter((c) => partyGroup(c) === ui.partyType);
  if (q) list = list.filter((c) => [c.name, c.phone, c.contact, c.note].join(' ').toLowerCase().includes(q));
  const cnt = (t) => S.counterparties.filter((c) => t === 'all' || partyGroup(c) === t).length;
  return `<input class="search" id="partyQ" placeholder="🔍 Пошук за назвою, телефоном, нотатками…" value="${esc(ui.partyQuery || '')}" autocomplete="off">
    <div class="chips">${[['all', 'Усі'], ...Object.entries(PARTY_GROUPS)].map(([k, l]) => `<button class="chip ${ui.partyType === k ? 'active' : ''}" data-pt="${k}">${l} · ${cnt(k)}</button>`).join('')}</div>
    <div class="list">${list.length ? list.map(partyHtml).join('') : `<div class="empty"><div class="e">👥</div>${q ? 'Нічого не знайдено' : 'Довідник порожній.<br>Натисніть «＋», щоб додати покупця, постачальника чи людину.'}</div>`}</div>
    <p class="hint">Контрагенти також додаються автоматично, коли ви вводите нове імʼя в операції чи розрахунку.</p>`;
}

const partyTasks = (c) => S.tasks.filter((t) => t.counterparty === c.name);
const PARTY_PERIODS = { month: 'Цей місяць', year: 'Цей рік', all: 'Увесь час' };

function showParty(c) {
  if (!c) return;
  const st = partyStats(c); const t = PARTY[c.type] || PARTY.other;
  const per = ui.partyPeriod || 'all';
  const inPer = (x) => per === 'all' || x.date.startsWith(per === 'month' ? monthKey() : String(new Date().getFullYear()));
  const tx = st.tx.filter(inPer);
  const gave = sum(tx.filter((x) => x.type === 'expense').map(B)); const got = sum(tx.filter((x) => x.type === 'income').map(B));
  const tasks = partyTasks(c).sort((a, b) => (a.done - b.done) || (a.date || '9999').localeCompare(b.date || '9999'));
  const open = tasks.filter((x) => !x.done); const done = tasks.filter((x) => x.done);
  const months = {}; tx.forEach((x) => (months[x.date.slice(0, 7)] ||= []).push(x));
  const phone = (c.phone || '').replace(/[^\d+]/g, '');
  openSheet(`<h2>${t.icon} ${esc(c.name)}</h2>
    <div class="meta"><span class="pill">${t.label}</span>${c.contact ? `<span class="pill gray">${esc(c.contact)}</span>` : ''}</div>
    ${phone ? `<div class="btns" style="margin:0 0 12px"><a class="btn sm ghost" href="tel:${esc(phone)}">📞 ${esc(c.phone)}</a><a class="btn sm ghost" href="viber://chat?number=%2B${phone.replace(/\D/g, '')}">💜 Viber</a></div>` : ''}
    ${c.note ? `<div class="detail">${esc(c.note)}</div>` : ''}
    <div class="grid2" style="margin-bottom:8px">
      <button class="btn" id="cpGive" style="margin:0">⬆️ Віддав / оплатив</button>
      <button class="btn" id="cpGet" style="margin:0;background:var(--green)">⬇️ Отримав</button>
    </div>
    <div class="btns" style="margin:0 0 12px"><button class="btn sm sec" id="cpTask">✅ Справа</button><button class="btn sm sec" id="cpSet">📒 Очікує оплати</button><button class="btn sm ghost" id="cpEdit">✏️</button></div>
    ${st.owe || st.due ? `<div class="card flat" style="padding:12px;margin-bottom:12px">${st.owe ? `<div class="row" style="justify-content:space-between"><span>Я винен</span><b class="neg">${money(st.owe)}</b></div>` : ''}${st.due ? `<div class="row" style="justify-content:space-between"><span>Мені винні</span><b class="plus">${money(st.due)}</b></div>` : ''}</div>` : ''}
    ${st.sets.filter((x) => !x.closed).length ? `<div class="sec"><h2 style="font-size:15px">📒 Очікують оплати</h2></div><div class="list">${st.sets.filter((x) => !x.closed).map(settlementCard).join('')}</div>` : ''}
    <div class="sec"><h2 style="font-size:15px">✅ Справи · ${open.length}</h2></div>
    <div class="list">${open.length ? open.map((x) => taskHtml(x, { showDate: true, inParty: true })).join('') : '<div class="empty" style="padding:14px">Немає відкритих справ</div>'}</div>
    ${done.length ? `<p class="hint">Виконано: ${done.length} · остання — «${esc(done[done.length - 1].title)}»</p>` : ''}
    <div class="sec"><h2 style="font-size:15px">📊 Звіт</h2></div>
    <div class="seg" id="ppSeg">${Object.entries(PARTY_PERIODS).map(([k, l]) => `<button data-pp="${k}" class="${per === k ? 'active' : ''}">${l}</button>`).join('')}</div>
    <div class="grid3" style="margin-bottom:12px">
      <div class="kpi"><div class="lbl">Віддав</div><div class="val neg" style="font-size:16px">${money(gave)}</div></div>
      <div class="kpi"><div class="lbl">Отримав</div><div class="val plus" style="font-size:16px">${money(got)}</div></div>
      <div class="kpi"><div class="lbl">Різниця</div><div class="val ${got - gave < 0 ? 'neg' : 'plus'}" style="font-size:16px">${money(got - gave)}</div></div>
    </div>
    ${Object.keys(months).length ? Object.entries(months).map(([mk, xs]) => `<div class="sec" style="margin-top:8px"><h2 style="font-size:14px">${monthTitle(mk)}</h2><span class="small muted">−${money(sum(xs.filter((x) => x.type === 'expense').map(B)))} · +${money(sum(xs.filter((x) => x.type === 'income').map(B)))}</span></div><div class="list">${xs.map(txHtml).join('')}</div>`).join('')
      : '<div class="empty" style="padding:18px">За цей період операцій немає</div>'}`, (root) => {
    const scope = c.type === 'employee' ? 'salary' : c.type === 'supplier' ? 'production' : 'personal';
    $('#cpGive', root).addEventListener('click', () => editTx(null, { type: 'expense', scope, counterparty: c.name, kind: c.type === 'supplier' ? 'supplier' : c.type === 'investor' ? 'investment' : undefined, ...(c.type === 'investor' ? { category: 'Інвестиції' } : {}) }));
    $('#cpGet', root).addEventListener('click', () => editTx(null, { type: 'income', counterparty: c.name, kind: c.type === 'client' ? 'client' : c.type === 'investor' ? 'investment' : undefined, ...(c.type === 'investor' ? { category: 'Інвестиції' } : {}) }));
    $('#cpTask', root).addEventListener('click', () => editTask(null, { counterparty: c.name, title: '', date: today(), priority: 'mid' }));
    $('#cpSet', root).addEventListener('click', () => editSettlement(null, { counterparty: c.name, direction: c.type === 'client' ? 'receivable' : 'payable', scope }));
    $('#cpEdit', root).addEventListener('click', () => editParty(c));
    $$('[data-pp]', root).forEach((b) => b.addEventListener('click', () => { ui.partyPeriod = b.dataset.pp; restoring = true; try { showParty(byId('counterparties', c.id)); } finally { restoring = false; } }));
    $$('[data-set]', root).forEach((el) => el.addEventListener('click', () => showSettlement(byId('settlements', el.dataset.set))));
    $$('[data-tx]', root).forEach((el) => el.addEventListener('click', () => editTx(byId('transactions', el.dataset.tx))));
    $$('[data-task]', root).forEach((el) => el.addEventListener('click', () => editTask(byId('tasks', el.dataset.task))));
    $$('[data-check]', root).forEach((el) => el.addEventListener('click', async (e) => { e.stopPropagation(); await toggleTask(el.dataset.check); refreshTop(); }));
  }, { reopen: () => showParty(byId('counterparties', c.id)) });
}

function editParty(c, preset = {}) {
  const isNew = !c;
  openForm({
    title: isNew ? 'Новий контрагент' : 'Редагувати контрагента',
    values: (() => { const x = c ? { ...c } : { type: ({ client: 'client', supplier: 'supplier', people: 'other' })[ui.partyType] || 'supplier', ...preset }; const g = (PARTY[x.type] || PARTY.other).group; return { ...x, grp: g, role: g === 'people' ? x.type : 'other' }; })(),
    fields: [
      { name: 'name', label: 'Назва / імʼя', required: true, placeholder: 'ТОВ «Деревпостач», Олена Коваль…' },
      { name: 'grp', label: 'Хто це', type: 'toggle', options: { client: '🛒 Покупець', supplier: '📦 Постачальник', people: '👤 Людина' } },
      { name: 'role', label: 'Роль', type: 'toggle', options: { other: '👤 Знайомий / інше', employee: '👷 Працівник', investor: '📈 Інвестор' }, show: (d) => d.grp === 'people' },
      { name: 'phone', label: 'Телефон', type: 'tel', placeholder: '+380…', half: true },
      { name: 'contact', label: 'Контактна особа / email', half: true },
      { name: 'note', label: 'Нотатки (реквізити, умови, що постачає)', type: 'textarea' }
    ],
    onSave: async (d) => {
      d.type = d.grp === 'people' ? d.role || 'other' : d.grp; delete d.grp; delete d.role;
      const dup = findParty(d.name);
      if (dup && dup.id !== c?.id) { toast('Такий контрагент уже є в довіднику'); return false; }
      if (isNew) { const it = await create('counterparties', d); S.counterparties.sort((a, b) => a.name.localeCompare(b.name, 'uk')); render(); toast('Додано в довідник'); return it && undefined; }
      await update('counterparties', c, d, { reload: c.name !== d.name });
      toast('Збережено');
    },
    onDelete: isNew ? null : () => remove('counterparties', c)
  });
}

/* Деталізація звіту: на що саме пішли гроші */
function showDrill(spec, key) {
  const period = key.length === 4 ? `${key} рік` : monthTitle(key);
  const inP = (x) => x.date.startsWith(key) && operating(x);
  const reopen = () => showDrill(spec, key);
  if (spec.t === 'util') {
    const us = S.utilities.filter((u) => u.period.startsWith(key) && u.service === spec.service).sort((a, b) => b.period.localeCompare(a.period));
    openSheet(`<h2>${(UTIL.find((x) => x.name === spec.service) || {}).icon || '🧾'} ${esc(spec.service)}</h2>
      <div class="kpi" style="margin-bottom:12px"><div class="lbl">${period}</div><div class="val">${money(sum(us.map(B)))}</div><div class="sub">${us.length} нарахувань · оплачено ${money(sum(us.filter((u) => u.paid).map(B)))}</div></div>
      <div class="list">${us.map(utilHtml).join('') || '<div class="empty">Немає записів</div>'}</div>`, (root) => {
      $$('[data-util]', root).forEach((el) => el.addEventListener('click', () => editUtility(byId('utilities', el.dataset.util))));
      $$('[data-upaid]', root).forEach((el) => el.addEventListener('click', async (e) => { e.stopPropagation(); const u = byId('utilities', el.dataset.upaid); await update('utilities', u, { paid: !u.paid }, { reload: true }); refreshTop(); }));
    }, { reopen });
    return;
  }
  let base; let title;
  if (spec.t === 'scope') { const sc = SCOPES[spec.scope]; base = S.transactions.filter((x) => inP(x) && x.type === 'expense' && x.scope === spec.scope); title = `${sc.icon} ${sc.label}`; }
  else if (spec.t === 'noscope') { base = S.transactions.filter((x) => inP(x) && x.type === 'expense' && !x.scope); title = 'Інші витрати'; }
  else {
    const isClient = (x) => x.kind === 'client' || x.category === 'Оплата від клієнта';
    base = S.transactions.filter((x) => inP(x) && x.type === 'income' && (spec.g === 'client' ? isClient(x) : !isClient(x)));
    title = spec.g === 'client' ? '🤝 Доходи від клієнтів' : '💼 Інші доходи';
  }
  const total = sum(base.map(B));
  const cats = {}; base.forEach((x) => { cats[x.category] = (cats[x.category] || 0) + B(x); });
  const catList = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  const list = (spec.cat ? base.filter((x) => x.category === spec.cat) : base).slice().sort((a, b) => b.date.localeCompare(a.date) || B(b) - B(a));
  const shown = sum(list.map(B));
  // без фільтра — групи за категоріями, з фільтром категорії — за датами
  const groups = {};
  list.forEach((x) => { (groups[spec.cat ? fDate(x.date) : x.category] ||= []).push(x); });
  const order = spec.cat ? Object.keys(groups) : catList.map(([c]) => c).filter((c) => groups[c]);
  const byCp = {}; list.filter((x) => x.counterparty).forEach((x) => { byCp[x.counterparty] = (byCp[x.counterparty] || 0) + B(x); });
  // Рядок деталізації: головне — на що саме витрачено (коментар), далі дата й контрагент
  const row = (x) => {
    const proj = x.project_id ? byId('projects', x.project_id) : null;
    const what = x.note || x.counterparty || x.category;
    const meta = [fDate(x.date), x.note ? x.counterparty : '', proj ? `${proj.emoji || '📁'} ${proj.name}` : ''].filter(Boolean).join(' · ');
    return `<div class="item click" data-tx="${x.id}" style="align-items:flex-start">
      <div class="ico" style="width:36px;height:36px;font-size:16px;border-radius:12px">${CAT_ICON[x.category] || '•'}</div>
      <div class="grow"><div class="t wrap2">${esc(what)}</div><div class="s">${esc(meta)}</div></div>
      <div class="amt ${x.type === 'income' ? 'plus' : ''}">${x.type === 'income' ? '+' : '−'}${moneyX(x)}</div></div>`;
  };
  openSheet(`<h2>${title}</h2>
    <div class="grid2" style="margin-bottom:12px">
      <div class="kpi"><div class="lbl">${esc(period)}</div><div class="val">${money(spec.cat ? shown : total)}</div><div class="sub">${spec.cat ? esc(spec.cat) : 'усього'}</div></div>
      <div class="kpi"><div class="lbl">Операцій</div><div class="val">${list.length}</div><div class="sub">${list.length ? 'в середньому ' + money(shown / list.length) : '—'}</div></div>
    </div>
    ${catList.length > 1 || spec.cat ? `<div class="chips" style="margin:0 -18px;padding:2px 18px 12px"><button class="chip ${!spec.cat ? 'active' : ''}" data-dcat="">Усі · ${money(total)}</button>${catList.map(([c, a]) => `<button class="chip ${spec.cat === c ? 'active' : ''}" data-dcat="${esc(c)}">${CAT_ICON[c] || ''} ${esc(c)} · ${money(a)}</button>`).join('')}</div>` : ''}
    ${Object.keys(byCp).length > 1 ? `<div class="card flat"><h3>👥 Кому / від кого</h3>${Object.entries(byCp).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([c, a]) => `<div class="row" style="justify-content:space-between;padding:3px 0"><span class="ellipsis">${esc(c)}</span><b>${money(a)}</b></div>`).join('')}</div>` : ''}
    ${list.length ? order.map((g) => `<div class="sec" style="margin:14px 2px 8px"><h2 style="font-size:14px">${spec.cat ? esc(g) : `${CAT_ICON[g] || ''} ${esc(g)}`}</h2><b class="small">${money(sum(groups[g].map(B)))}</b></div>
      <div class="list">${groups[g].map(row).join('')}</div>`).join('')
    : '<div class="empty"><div class="e">🧾</div>Немає операцій за цей період</div>'}`, (root) => {
    $$('[data-dcat]', root).forEach((b) => b.addEventListener('click', () => { spec.cat = b.dataset.dcat || undefined; refreshTop(); }));
    $$('[data-tx]', root).forEach((el) => el.addEventListener('click', () => editTx(byId('transactions', el.dataset.tx))));
  }, { reopen });
}

function utilHtml(u) {
  const svc = UTIL.find((x) => x.name === u.service) || UTIL[UTIL.length - 1];
  const use = u.meter_curr != null && u.meter_prev != null ? `${+(u.meter_curr - u.meter_prev).toFixed(3)} ${svc.unit || ''}` : '';
  const late = !u.paid && u.due_date && u.due_date < today();
  return `<div class="item click" data-util="${u.id}">
    <div class="ico">${svc.icon}</div>
    <div class="grow"><div class="t">${esc(u.service)}</div>
      <div class="s">${[monthTitle(u.period), use, u.due_date && !u.paid ? `до ${fDate(u.due_date)}` : ''].filter(Boolean).join(' · ')}</div></div>
    <div class="end"><div class="amt">${moneyX(u)}</div>
      <button class="pill ${u.paid ? 'green' : late ? 'red' : 'amber'}" data-upaid="${u.id}" style="border:0;margin-top:4px">${u.paid ? '✓ оплачено' : 'не оплачено'}</button></div>
  </div>`;
}

function finUtilities() {
  const list = S.utilities.filter((u) => u.period === ui.utilMonth).sort((a, b) => a.service.localeCompare(b.service));
  const total = sum(list.map(B)); const paid = sum(list.filter((u) => u.paid).map(B));
  const year = ui.utilMonth.slice(0, 4);
  const yearList = S.utilities.filter((u) => u.period.startsWith(year));
  const bySvc = {}; yearList.forEach((u) => { bySvc[u.service] = (bySvc[u.service] || 0) + B(u); });
  const prev = S.utilities.filter((u) => u.period === shiftMonth(ui.utilMonth, -1));
  return `${navBar(monthTitle(ui.utilMonth), 'комунальні послуги')}
    <div class="grid2" style="margin-bottom:12px">
      <div class="kpi"><div class="lbl">Нараховано</div><div class="val">${money(total)}</div></div>
      <div class="kpi"><div class="lbl">Залишилось сплатити</div><div class="val ${total - paid > 0 ? 'neg' : 'plus'}">${money(total - paid)}</div></div>
    </div>
    <div class="list">${list.length ? list.map(utilHtml).join('') : `<div class="empty"><div class="e">💡</div>Записів за цей місяць немає.${prev.length ? '<br><button class="btn sm sec" id="copyUtil" style="margin-top:12px">Скопіювати послуги з минулого місяця</button>' : '<br>Натисніть «＋», щоб додати послугу.'}</div>`}</div>
    <p class="hint">Позначка «оплачено» автоматично додає витрату в напрям «🏠 Дім → Комунальні».</p>
    ${Object.keys(bySvc).length ? `<div class="card"><h3>📅 За ${year} рік <span class="right">${money(sum(Object.values(bySvc)))}</span></h3>${Object.entries(bySvc).sort((a, b) => b[1] - a[1]).map(([s, a]) => `<div class="row" style="justify-content:space-between;padding:5px 0"><span>${(UTIL.find((x) => x.name === s) || {}).icon || '🧾'} ${esc(s)}</span><b>${money(a)}</b></div>`).join('')}</div>` : ''}`;
}

async function copyUtilities() {
  const prev = S.utilities.filter((u) => u.period === shiftMonth(ui.utilMonth, -1));
  for (const u of prev) {
    await api('POST', '/api/utilities', { service: u.service, period: ui.utilMonth, meter_prev: u.meter_curr, tariff: u.tariff, amount: u.meter_curr != null ? 0 : u.amount, paid: false });
  }
  await refresh();
  toast(`Скопійовано послуг: ${prev.length}. Внесіть нові показники.`);
}

function settlementCard(s) {
  const paid = settlementPaid(s); const left = setLeft(s);
  const late = !s.closed && left > 0 && s.due_date && s.due_date < today();
  return `<div class="item click" data-set="${s.id}" style="align-items:flex-start">
    <div class="ico">${s.direction === 'payable' ? '📦' : '🤝'}</div>
    <div class="grow"><div class="t">${esc(s.counterparty || s.title)}</div><div class="s">${esc(s.counterparty ? s.title : SCOPES[s.scope]?.label || '')}</div>
      <div class="bar green" style="margin-top:8px"><i style="width:${pct(paid, B(s))}%"></i></div>
      <div class="tags">${s.closed || left <= 0 ? '<span class="pill green">✓ розраховано</span>' : `<span class="pill ${late ? 'red' : 'amber'}">залишок ${money(left)}</span>`}${s.due_date && left > 0 && !s.closed ? `<span class="pill ${late ? 'red' : 'gray'}">до ${fDate(s.due_date)}</span>` : ''}</div>
    </div>
    <div class="end"><div class="amt">${moneyX(s)}</div><div class="s">сплачено ${money(paid)}</div></div>
  </div>`;
}



function finInvest() {
  const tx = S.transactions.filter((x) => x.kind === 'investment');
  const got = sum(tx.filter((x) => x.type === 'income').map(B));
  const back = sum(tx.filter((x) => x.type === 'expense').map(B));
  const by = {};
  tx.forEach((x) => { const k = x.counterparty || 'Без імені'; by[k] = (by[k] || 0) + (x.type === 'income' ? B(x) : -B(x)); });
  const mx = Math.max(...Object.values(by).map(Math.abs), 1);
  return `<div class="hero" style="background:linear-gradient(135deg,#0ea5e9,#6d5efc)">
      <div class="lbl">Отримано інвестицій</div><div class="big">${money(got)}</div>
      <div class="cols"><div>Повернуто<b>${money(back)}</b></div><div>Залучено (чисті)<b>${money(got - back)}</b></div></div>
    </div>
    ${Object.keys(by).length ? `<div class="card"><h3>👥 По інвесторах</h3>${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([n, a]) => `<div class="bar-row"><div class="top"><span>${esc(n)}</span><b>${money(a)}</b></div><div class="bar"><i style="width:${(Math.abs(a) / mx) * 100}%"></i></div></div>`).join('')}</div>` : ''}
    <div class="sec"><h2>Історія</h2></div>
    <div class="list">${tx.length ? tx.sort((a, b) => b.date.localeCompare(a.date)).map((x) => `<div class="item click" data-tx="${x.id}"><div class="ico" style="background:${x.type === 'income' ? 'var(--green-soft)' : 'var(--red-soft)'}">${x.type === 'income' ? '📈' : '📉'}</div><div class="grow"><div class="t">${esc(x.counterparty || 'Інвестор')}</div><div class="s">${fDateY(x.date)}${x.note ? ' · ' + esc(x.note) : ''}</div></div><div class="amt ${x.type === 'income' ? 'plus' : ''}">${x.type === 'income' ? '+' : '−'}${moneyX(x)}</div></div>`).join('') : '<div class="empty"><div class="e">📈</div>Інвестицій ще не зафіксовано.<br>Натисніть «＋», щоб додати.</div>'}</div>`;
}

/* ---------- Форми фінансів ---------- */
function editTx(x, preset = {}) {
  const isNew = !x;
  const v = x ? { ...x, recurring: x.recurring ? '1' : '0', account_id: x.account_id || '' } : { currency: entryCur(), type: 'expense', scope: ui.tab === 'finance' && ui.sub === 'spent' && ui.spentScope !== 'all' ? ui.spentScope : 'production', date: today(), recurring: '0', account_id: ls.get('lastAccount', ''), ...preset };
  if (v.account_id && !byId('accounts', v.account_id)) v.account_id = '';
  if (typeof v.recurring === 'boolean') v.recurring = v.recurring ? '1' : '0';
  const catOptions = (d) => catsFor(d.type === 'income' ? 'income' : d.scope || 'production', d.category);
  if (!v.category) v.category = catOptions(v)[0];
  const fields = [
    { name: 'type', label: 'Тип', type: 'toggle', options: { expense: '⬆️ Витрата', income: '⬇️ Надходження' } },
    { name: 'scope', label: 'Розділ', type: 'toggle', options: Object.fromEntries(Object.entries(SCOPES).map(([k, sc]) => [k, `${sc.icon} ${sc.label}`])), show: (d) => d.type === 'expense' },
    { name: 'amount', label: 'Сума', type: 'number', required: true, half: true },
    { name: 'date', label: 'Дата', type: 'date', required: true, half: true },
    CUR_FIELD(),
    { name: 'category', label: 'Стаття', type: 'select', options: catOptions, dependsOn: ['type', 'scope'], after: NEWCAT },
    { name: 'recurring', label: 'Характер витрати', type: 'toggle', options: { 0: 'Одноразова', 1: '🔁 Постійна (щомісяця)' }, show: (d) => d.type === 'expense' },
    { name: 'counterparty', label: 'Контрагент / кому (для зарплати — працівник)', party: true, placeholder: 'Почніть вводити — підкажу з довідника' },
    ...(S.accounts.length ? [{ name: 'account_id', label: 'Гаманець / картка (звідки або куди)', type: 'select', options: accOptions() }] : []),
    { name: 'deal_id', label: '🤝 Угода', type: 'select', options: dealOptions(), show: (d) => d.type === 'income' || !!v.deal_id },
    { name: 'project_id', label: 'Проєкт', type: 'select', options: projOptions() },
    { name: 'note', label: 'Коментар (на що саме)', placeholder: 'Необовʼязково' }
  ];
  if (!S.deals.length) fields.splice(fields.findIndex((f) => f.name === 'deal_id'), 1);
  openForm({
    title: isNew ? (v.type === 'income' ? 'Нове надходження' : 'Нова витрата') : 'Операція', fields, values: v,
    onSave: async (d) => {
      if (!(d.amount > 0)) { toast('Вкажіть суму'); return false; }
      if (d.type === 'income') { d.scope = null; d.recurring = false; } else d.recurring = d.recurring === '1';
      if (d.scope === 'salary' && !d.counterparty) { toast('Для зарплати вкажіть, кому виплачено'); return false; }
      const base = x?.kind || preset.kind;
      d.kind = ['supplier', 'client', 'utility'].includes(base) ? base : d.category === 'Інвестиції' || base === 'investment' ? 'investment' : 'regular';
      d.project_id = d.project_id ? Number(d.project_id) : null;
      if ('deal_id' in d) d.deal_id = d.deal_id ? Number(d.deal_id) : null;
      if ('account_id' in d) { d.account_id = d.account_id ? Number(d.account_id) : null; if (d.account_id) ls.set('lastAccount', d.account_id); }
      await ensureParty(d.counterparty, d.scope === 'salary' ? 'employee' : d.kind === 'investment' ? 'investor' : d.type === 'income' ? 'client' : 'supplier');
      if (isNew) { if (preset.settlement_id) d.settlement_id = preset.settlement_id; await create('transactions', d); toast('Збережено'); } else await update('transactions', x, d);
    },
    onDelete: isNew ? null : () => remove('transactions', x)
  });
}

function editInvestment(x) {
  const isNew = !x;
  const v = x ? { ...x, dir: x.type } : { dir: 'income', date: today(), currency: entryCur() };
  openForm({
    title: isNew ? 'Інвестиція' : 'Редагувати інвестицію', values: v,
    fields: [
      { name: 'dir', label: 'Рух коштів', type: 'toggle', options: { income: '📈 Отримано', expense: '📉 Повернуто' } },
      { name: 'counterparty', label: 'Інвестор', required: true, party: true, placeholder: 'Імʼя інвестора' },
      { name: 'amount', label: 'Сума', type: 'number', required: true, half: true },
      { name: 'date', label: 'Дата', type: 'date', required: true, half: true },
      CUR_FIELD(),
      { name: 'note', label: 'Умови / коментар', type: 'textarea' }
    ],
    onSave: async (d) => {
      if (!(d.amount > 0)) { toast('Вкажіть суму'); return false; }
      const data = { type: d.dir, kind: 'investment', scope: null, category: d.dir === 'income' ? 'Інвестиції' : 'Повернення інвестицій', amount: d.amount, currency: d.currency, date: d.date, counterparty: d.counterparty, note: d.note };
      await ensureParty(d.counterparty, 'investor');
      if (isNew) await create('transactions', data); else await update('transactions', x, data);
      toast('Збережено');
    },
    onDelete: isNew ? null : () => remove('transactions', x)
  });
}

function editUtility(u, preset = {}) {
  const isNew = !u;
  const v = u ? { ...u } : { service: UTIL[0].name, period: ui.utilMonth, paid: false, ...preset };
  v.paid = v.paid ? '1' : '0';
  openForm({
    title: isNew ? 'Комунальна послуга' : u.service, values: v,
    fields: [
      { name: 'service', label: 'Послуга', type: 'select', options: UTIL.map((x) => x.name) },
      { name: 'period', label: 'За місяць', type: 'month', required: true, half: true },
      { name: 'due_date', label: 'Сплатити до (нагадування)', type: 'date', half: true },
      { name: 'meter_prev', label: 'Попередній показник', type: 'number', half: true },
      { name: 'meter_curr', label: 'Поточний показник', type: 'number', half: true },
      { name: 'tariff', label: 'Тариф, ₴ за одиницю', type: 'number', half: true },
      { name: 'amount', label: 'Сума до сплати, ₴', type: 'number', required: true, half: true },
      { name: 'paid', label: 'Статус', type: 'toggle', options: { 0: 'Не оплачено', 1: '✓ Оплачено' } },
      { name: 'note', label: 'Коментар' }
    ],
    extra: '<p class="hint" id="calcHint"></p>',
    mount: (root, read) => {
      const calc = () => {
        const d = read(); const p = parseFloat(d.meter_prev); const c = parseFloat(d.meter_curr); const t = parseFloat(d.tariff);
        if (!isNaN(p) && !isNaN(c) && !isNaN(t) && c >= p) {
          const a = Math.round((c - p) * t * 100) / 100;
          root.querySelector('input[name=amount]').value = a;
          $('#calcHint', root).textContent = `Розраховано: ${+(c - p).toFixed(3)} × ${t} = ${moneyC(a, 'UAH')}`;
        }
      };
      $$('input[name=meter_prev],input[name=meter_curr],input[name=tariff]', root).forEach((i) => i.addEventListener('input', calc));
    },
    onSave: async (d) => {
      d.paid = d.paid === '1';
      d.amount = d.amount || 0;
      if (isNew) await create('utilities', d, { reload: true }); else await update('utilities', u, d, { reload: true });
      toast(d.paid ? 'Збережено й додано у витрати' : 'Збережено');
    },
    onDelete: isNew ? null : () => remove('utilities', u, { reload: true })
  });
}

function editSettlement(s, preset = {}) {
  const isNew = !s;
  const v = s ? { ...s, closed: s.closed ? '1' : '0' } : { direction: 'payable', scope: 'production', date: today(), closed: '0', currency: entryCur(), ...preset };
  const pay = (d) => d.direction === 'payable';
  openForm({
    title: isNew ? (v.direction === 'payable' ? 'Треба оплатити' : 'Очікую оплату від клієнта') : 'Редагувати', values: v,
    fields: [
      { name: 'direction', label: 'Тип', type: 'toggle', options: { payable: '💸 Я маю оплатити', receivable: '🤝 Мені мають оплатити' } },
      { name: 'title', label: 'За що', required: true, placeholder: 'Напр.: Оренда шоуруму, МДФ рахунок №125' },
      { name: 'amount', label: 'Сума', type: 'number', required: true, half: true },
      { name: 'due_date', label: 'Оплатити до (нагадування)', type: 'date', half: true },
      CUR_FIELD(),
      { name: 'scope', label: 'Розділ', type: 'toggle', options: Object.fromEntries(Object.entries(SCOPES).map(([k, sc]) => [k, `${sc.icon} ${sc.label}`])), show: pay },
      { name: 'category', label: 'Стаття', type: 'select', options: (d) => catsFor(d.scope || 'production', d.category), dependsOn: ['scope'], after: NEWCAT, show: pay },
      { name: 'counterparty', label: 'Кому / від кого (необовʼязково)', party: true, placeholder: 'Почніть вводити — підкажу з довідника' },
      { name: 'closed', label: 'Статус', type: 'toggle', options: { 0: 'Відкритий', 1: 'Закритий' }, show: () => !isNew },
      { name: 'note', label: 'Коментар', type: 'textarea' }
    ],
    onSave: async (d) => {
      if (!(d.amount > 0)) { toast('Вкажіть суму'); return false; }
      d.closed = d.closed === '1';
      if (d.direction === 'receivable') { d.scope = null; d.category = null; }
      await ensureParty(d.counterparty, d.direction === 'payable' ? (d.scope === 'salary' ? 'employee' : 'supplier') : 'client');
      if (isNew) await create('settlements', d); else await update('settlements', s, d);
      toast('Збережено');
    },
    onDelete: isNew ? null : () => remove('settlements', s, { reload: true })
  });
}

function showSettlement(s) {
  const pays = S.transactions.filter((t) => t.settlement_id === s.id).sort((a, b) => b.date.localeCompare(a.date));
  const paid = sum(pays.map(B)); const left = setLeft(s);
  const pay = s.direction === 'payable';
  openSheet(`
    <h2>${pay ? '💸' : '🤝'} ${esc(s.counterparty || s.title)}</h2>
    <div class="meta"><span class="pill gray">${esc(s.title)}</span>${s.due_date ? `<span class="pill ${left > 0 && s.due_date < today() ? 'red' : 'gray'}">термін ${fDate(s.due_date)}</span>` : ''}${s.closed ? '<span class="pill green">закрито</span>' : ''}</div>
    <div class="grid3" style="margin-bottom:12px">
      <div class="kpi"><div class="lbl">Сума</div><div class="val" style="font-size:16px">${moneyX(s)}</div></div>
      <div class="kpi"><div class="lbl">Сплачено</div><div class="val plus" style="font-size:16px">${money(paid)}</div></div>
      <div class="kpi"><div class="lbl">Залишок</div><div class="val ${left ? 'neg' : 'plus'}" style="font-size:16px">${left ? moneyC(setLeftC(s), s.currency) : money(0)}</div></div>
    </div>
    ${s.note ? `<div class="detail">${esc(s.note)}</div>` : ''}
    ${left > 0 ? `<button class="btn" id="addPay">${pay ? '💸 Внести оплату постачальнику' : '💰 Зафіксувати оплату від клієнта'}</button>` : ''}
    <div class="sec"><h2 style="font-size:15px">Оплати</h2></div>
    <div class="list">${pays.length ? pays.map(txHtml).join('') : '<div class="empty" style="padding:18px">Оплат ще не було</div>'}</div>
    <div class="btns"><button class="btn ghost" id="editSet">Редагувати</button>${!s.closed ? '<button class="btn ghost" id="closeSet">Закрити рахунок</button>' : ''}</div>
  `, (root) => {
    $('#addPay', root)?.addEventListener('click', () => payDialog(s));
    $$('[data-tx]', root).forEach((el) => el.addEventListener('click', () => editTx(byId('transactions', el.dataset.tx))));
    $('#editSet', root).addEventListener('click', () => editSettlement(s));
    $('#closeSet', root)?.addEventListener('click', async () => { await update('settlements', s, { closed: true }); refreshTop(); toast('Рахунок закрито'); });
  }, { reopen: () => showSettlement(byId('settlements', s.id)) });
}

/* ================= ПЛАНЕР ================= */
function taskHtml(x, ctx = {}) {
  const t = today();
  const late = !x.done && x.date && x.date < t;
  const p = x.project_id && !ctx.inProject ? byId('projects', x.project_id) : null;
  const meta = [
    x.time ? `<span>🕒 ${esc(x.time)}${x.duration ? '–' + fromMin(toMin(x.time) + x.duration) : ''}</span>` : '',
    x.date && (ctx.showDate || late) ? `<span class="pill ${late ? 'red' : 'gray'}">${late ? 'прострочено · ' : ''}${fDate(x.date)}</span>` : '',
    p ? `<span class="pill" style="background:color-mix(in srgb, ${p.color} 15%, transparent);color:${p.color}">${p.emoji || '📁'} ${esc(p.name)}</span>` : '',
    x.deal_id && !ctx.inDeal && byId('deals', x.deal_id) ? `<span class="pill green">🤝 ${esc(byId('deals', x.deal_id).client)}</span>` : '',
    x.counterparty && !ctx.inParty ? `<span class="pill gray">👤 ${esc(x.counterparty)}</span>` : '',
    x.remind_at && !x.done ? `<span class="pill blue">🔔 ${x.date === t ? x.remind_at.slice(11, 16) : fDate(x.remind_at) + ' ' + x.remind_at.slice(11, 16)}</span>` : '',
    x.priority === 'high' ? '<span class="pill red">терміново</span>' : '',
    x.note ? `<span class="ellipsis" style="max-width:100%">${esc(x.note)}</span>` : ''
  ].filter(Boolean).join('');
  return `<div class="task p-${x.priority} ${x.done ? 'done' : ''}">
    <button class="check ${x.done ? 'on' : ''}" data-check="${x.id}" aria-label="Виконано">${checkSvg}</button>
    <div class="b" data-task="${x.id}"><div class="t">${x.routine_id ? '<span title="Регулярна">🔁 </span>' : ''}${esc(x.title)}</div>${meta ? `<div class="m">${meta}</div>` : ''}</div>
  </div>`;
}

async function toggleTask(id) {
  const x = byId('tasks', id); if (!x) return;
  x.done = !x.done; render();
  if (x.done) { navigator.vibrate?.(12); }
  try { await update('tasks', x, { done: x.done }); } catch { x.done = !x.done; render(); }
}

const DAY_START = 6; const DAY_END = 23; const HOUR_PX = 52;
const toMin = (hm) => { const [h, m] = hm.split(':').map(Number); return h * 60 + m; };
const fromMin = (m) => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
const fDur = (m) => (m >= 60 ? `${Math.floor(m / 60)} год${m % 60 ? ' ' + (m % 60) + ' хв' : ''}` : `${m} хв`);

/* Шкала дня: видно, які години зайняті справами з часом, а які вільні */
function timelineHtml(day) {
  const items = S.tasks.filter((x) => x.date === day && x.time).map((x) => {
    const st = toMin(x.time); const dur = x.duration || 60;
    return { x, st, en: st + dur };
  }).sort((a, b) => a.st - b.st || b.en - a.en);
  let from = DAY_START * 60; let to = DAY_END * 60;
  items.forEach((i) => { from = Math.min(from, Math.floor(i.st / 60) * 60); to = Math.max(to, Math.ceil(i.en / 60) * 60); });
  to = Math.min(to, 24 * 60);
  // розкладка перетинів по колонках
  const lanesEnd = [];
  items.forEach((i) => { let l = lanesEnd.findIndex((e) => e <= i.st); if (l < 0) { l = lanesEnd.length; lanesEnd.push(0); } lanesEnd[l] = i.en; i.lane = l; });
  const lanes = Math.max(1, lanesEnd.length);
  // зайнятість (обʼєднання проміжків у межах дня)
  let busy = 0; let curS = -1; let curE = -1;
  items.filter((i) => !i.x.done).forEach((i) => { const a = Math.max(i.st, from); const b = Math.min(i.en, to); if (b <= a) return; if (a > curE) { if (curE > curS) busy += curE - curS; curS = a; curE = b; } else curE = Math.max(curE, b); });
  if (curE > curS) busy += curE - curS;
  const total = to - from;
  const px = (m) => ((m - from) / 60) * HOUR_PX;
  let hours = '';
  for (let m = from; m < to; m += 60) hours += `<div class="tl-h" data-slot="${fromMin(m)}" style="top:${px(m)}px;height:${HOUR_PX}px"><span>${fromMin(m)}</span><i>＋ вільно</i></div>`;
  const blocks = items.map((i) => `<div class="tl-b p-${i.x.priority} ${i.x.done ? 'done' : ''}" data-task="${i.x.id}" style="top:${px(i.st) + 1}px;height:${Math.max(px(i.en) - px(i.st) - 2, 26)}px;left:calc(52px + (100% - 58px) * ${i.lane} / ${lanes});width:calc((100% - 58px) / ${lanes} - 4px)">
      <b>${i.x.routine_id ? '🔁 ' : ''}${esc(i.x.title)}</b><small>${fromMin(i.st)}–${fromMin(i.en)}${i.x.done ? ' · ✓' : ''}</small></div>`).join('');
  const now = new Date(); const nm = now.getHours() * 60 + now.getMinutes();
  const nowLine = day === today() && nm >= from && nm <= to ? `<div class="tl-now" style="top:${px(nm)}px"></div>` : '';
  return `<div class="card tl-card">
      <div class="tl-sum"><span>⏱ Зайнято <b>${fDur(busy)}</b></span><span>🟢 Вільно <b>${fDur(Math.max(0, total - busy))}</b></span><span class="muted">${fromMin(from)}–${fromMin(to)}</span></div>
      <div class="tl" style="height:${px(to)}px">${hours}${blocks}${nowLine}</div>
      <p class="hint" style="margin-bottom:0">Натисніть на вільну годину, щоб запланувати справу на цей час.</p>
    </div>`;
}

function renderPlanner(v) {
  ls.set('taskView', ui.taskView);
  const views = [['list', 'Список'], ['day', 'День'], ['week', 'Тиждень'], ['month', 'Місяць']];
  let html = `<div class="seg">${views.map(([k, l]) => `<button data-tv="${k}" class="${ui.taskView === k ? 'active' : ''}">${l}</button>`).join('')}</div>
    <div class="btns" style="margin:0 0 12px"><button class="btn sm sec" id="routinesBtn">🔁 Регулярні справи${S.routines.length ? ' · ' + S.routines.length : ''}</button><button class="btn sm ghost" id="bulkBtn">☰ Списком</button></div>`;
  const t = today(); const d = parse(ui.taskDate);

  if (ui.taskView === 'list') {
    const overdue = S.tasks.filter((x) => !x.done && x.date && x.date < t).sort((a, b) => a.date.localeCompare(b.date));
    const upcoming = S.tasks.filter((x) => !x.done && x.date && x.date >= t && x.date <= addDays(t, 60)).sort((a, b) => a.date.localeCompare(b.date) || taskSort(a, b));
    const groups = {}; upcoming.forEach((x) => (groups[x.date] ||= []).push(x));
    const dayTitle = (k) => (k === t ? 'Сьогодні' : k === addDays(t, 1) ? 'Завтра' : `${DOW[parse(k).getDay()][0].toUpperCase() + DOW[parse(k).getDay()].slice(1)}, ${fDate(k)}`);
    html += `${overdue.length ? `<div class="sec"><h2 style="color:var(--red)">Протерміновані · ${overdue.length}</h2></div><div class="list">${overdue.map((x) => taskHtml(x, { showDate: true })).join('')}</div>` : ''}
      ${Object.keys(groups).length ? Object.entries(groups).map(([k, xs]) => `<div class="sec" style="margin-top:14px"><h2 style="font-size:15px">${dayTitle(k)}</h2><button class="link" data-addday="${k}">＋</button></div><div class="list">${xs.map((x) => taskHtml(x)).join('')}</div>`).join('')
      : '<div class="empty"><div class="e">🗓️</div>Наперед нічого не заплановано.<br>Натисніть «＋», щоб створити справу на будь-яку дату.</div>'}`;
  } else if (ui.taskView === 'day') {
    const list = S.tasks.filter((x) => x.date === ui.taskDate).sort(taskSort);
    const untimed = list.filter((x) => !x.time);
    const done = list.filter((x) => x.done).length;
    html += navBar(`${d.getDate()} ${MONTHS_G[d.getMonth()]}`, ui.taskDate === t ? 'сьогодні' : DOW[d.getDay()]) + `
      <div class="card row"><div class="ring" style="--p:${pct(done, list.length)}"><span>${pct(done, list.length)}%</span></div>
        <div class="grow"><b>Виконано ${done} з ${list.length}</b><div class="small muted">${list.filter((x) => x.time).length} з часом · ${untimed.length} без часу</div></div></div>
      ${timelineHtml(ui.taskDate)}
      <div class="sec"><h2 style="font-size:15px">Без конкретного часу</h2></div>
      <div class="list"><form class="quick" data-quick='${JSON.stringify({ date: ui.taskDate })}'><input placeholder="Нова справа на цей день…" enterkeyhint="done"><button type="button" class="mic" data-mic aria-label="Надиктувати">🎤</button><button>＋</button></form>
        ${untimed.length ? untimed.map((x) => taskHtml(x)).join('') : '<div class="empty" style="padding:18px">Порожньо</div>'}</div>
      ${list.some((x) => !x.done) && ui.taskDate <= t ? '<button class="btn ghost" id="moveUndone">Перенести невиконані на завтра</button>' : ''}`;
  } else if (ui.taskView === 'week') {
    const ws = weekStart(ui.taskDate); const we = addDays(ws, 6);
    const wt = S.tasks.filter((x) => x.date && x.date >= ws && x.date <= we);
    html += navBar(`${fDate(ws)} – ${fDate(we)}`, `виконано ${wt.filter((x) => x.done).length} з ${wt.length}`) + `<div class="board" id="board">${Array.from({ length: 7 }, (_, i) => {
      const day = addDays(ws, i); const dd = parse(day);
      const list = wt.filter((x) => x.date === day).sort(taskSort);
      const busy = sum(list.filter((x) => x.time && !x.done).map((x) => x.duration || 60));
      return `<div class="col ${day === t ? 'today' : ''}" ${day === t ? 'id="todayCol"' : ''}>
        <div class="col-h"><div data-day="${day}" style="cursor:pointer"><b>${DOW[dd.getDay()]}</b> <span class="small muted">${dd.getDate()}.${pad(dd.getMonth() + 1)}${list.length ? ` · ${list.filter((x) => x.done).length}/${list.length}` : ''}${busy ? ` · ⏱ ${fDur(busy)}` : ''}</span></div><button class="add" data-addday="${day}">＋</button></div>
        ${list.length ? list.map((x) => taskHtml(x)).join('') : '<div class="empty" style="padding:16px">—</div>'}</div>`;
    }).join('')}</div>`;
  } else {
    const y = d.getFullYear(); const m = d.getMonth(); const mk = `${y}-${pad(m + 1)}`;
    const start = weekStart(`${mk}-01`);
    const mt = S.tasks.filter((x) => x.date?.startsWith(mk));
    html += navBar(monthTitle(mk), `виконано ${mt.filter((x) => x.done).length} з ${mt.length}`);
    let cells = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'].map((x) => `<div class="dw">${x}</div>`).join('');
    for (let i = 0; i < 42; i++) {
      const day = addDays(start, i);
      if (i === 35 && !day.startsWith(mk)) break;
      const list = S.tasks.filter((x) => x.date === day); const dn = list.filter((x) => x.done).length;
      const cls = !list.length ? '' : dn === list.length ? 'all' : day < t ? 'late' : '';
      cells += `<button class="day ${day.startsWith(mk) ? '' : 'out'} ${day === t ? 'today' : ''}" data-day="${day}"><span class="n">${parse(day).getDate()}</span>${list.length ? `<span class="c ${cls}">${dn}/${list.length}</span>` : ''}</button>`;
    }
    html += `<div class="month">${cells}</div><p class="hint">Натисніть на день, щоб відкрити його шкалу зайнятості й справи.</p>`;
  }

  v.innerHTML = html;
  $$('[data-tv]', v).forEach((b) => b.addEventListener('click', () => { ui.taskView = b.dataset.tv; render(); }));
  $$('[data-nav]', v).forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.nav);
    if (ui.taskView === 'day') ui.taskDate = addDays(ui.taskDate, n);
    else if (ui.taskView === 'week') ui.taskDate = addDays(ui.taskDate, 7 * n);
    else { const x = parse(ui.taskDate); ui.taskDate = iso(new Date(x.getFullYear(), x.getMonth() + n, 1)); }
    render();
  }));
  $('.nav .p', v)?.addEventListener('click', () => { ui.taskDate = today(); render(); });
  $$('[data-addday]', v).forEach((b) => b.addEventListener('click', () => editTask(null, { date: b.dataset.addday })));
  $$('[data-day]', v).forEach((b) => b.addEventListener('click', () => { ui.taskDate = b.dataset.day; ui.taskView = 'day'; render(); window.scrollTo(0, 0); }));
  $$('[data-slot]', v).forEach((b) => b.addEventListener('click', () => editTask(null, { date: ui.taskDate, time: b.dataset.slot, duration: 60 })));
  $('#bulkBtn', v).addEventListener('click', () => bulkTasks({ date: ui.taskView === 'day' ? ui.taskDate : null }));
  $('#routinesBtn', v).addEventListener('click', manageRoutines);
  $('#moveUndone', v)?.addEventListener('click', async () => {
    const tm = addDays(ui.taskDate, 1);
    for (const x of S.tasks.filter((x) => !x.done && x.date === ui.taskDate)) await api('PUT', `/api/tasks/${x.id}`, { date: tm });
    await refresh(); toast('Перенесено на завтра');
  });
  const tc = $('#todayCol', v); if (tc) $('#board', v).scrollLeft = tc.offsetLeft - 16;
}

/* ---------- Регулярні справи ---------- */
const WD = [[1, 'Пн'], [2, 'Вт'], [3, 'Ср'], [4, 'Чт'], [5, 'Пт'], [6, 'Сб'], [7, 'Нд']];
const wdText = (w) => { const a = String(w).split(',').map(Number); return a.length === 7 ? 'щодня' : a.join() === '1,2,3,4,5' ? 'по буднях' : a.join() === '6,7' ? 'у вихідні' : WD.filter(([k]) => a.includes(k)).map(([, l]) => l).join(', '); };
const DURATIONS = { '': 'Не вказано', 15: '15 хв', 30: '30 хв', 45: '45 хв', 60: '1 година', 90: '1,5 години', 120: '2 години', 180: '3 години', 240: '4 години', 480: '8 годин' };

function manageRoutines() {
  openSheet(`<h2>🔁 Регулярні справи</h2>
    <p class="hint" style="margin-top:0">Тренування, психолог, планерки — задайте дні тижня й час, і справи зʼявляться в планері на 8 тижнів наперед (серія продовжується автоматично).</p>
    <div class="list">${S.routines.map((r) => `<div class="item click" data-rt="${r.id}"><div class="ico">🔁</div><div class="grow"><div class="t">${esc(r.title)}</div>
      <div class="s">${wdText(r.weekdays)}${r.time ? ` · ${r.time}${r.duration ? '–' + fromMin(toMin(r.time) + r.duration) : ''}` : ''}${r.end_date ? ` · до ${fDate(r.end_date)}` : ''}</div></div><span class="muted">›</span></div>`).join('') || '<div class="empty" style="padding:18px">Регулярних справ ще немає</div>'}</div>
    <button class="btn" id="rtNew">＋ Нова регулярна справа</button>`, (root) => {
    $$('[data-rt]', root).forEach((el) => el.addEventListener('click', () => editRoutine(byId('routines', el.dataset.rt))));
    $('#rtNew', root).addEventListener('click', () => editRoutine());
  }, { reopen: manageRoutines });
}

function editRoutine(r, preset = {}) {
  const isNew = !r;
  const v = r ? { ...r, remind_minutes: r.remind_minutes ?? '', duration: r.duration ?? '' } : { weekdays: '1,3,5', time: '', duration: 60, remind_minutes: 30, priority: 'mid', start_date: today(), ...preset };
  openForm({
    title: isNew ? 'Регулярна справа' : 'Змінити регулярну справу', values: v,
    fields: [
      { name: 'title', label: 'Що', required: true, mic: true, placeholder: 'Тренування, психолог, планерка…' },
      { name: 'weekdays', label: 'Дні тижня', type: 'multi', options: Object.fromEntries(WD) },
      { name: 'time', label: 'Початок', type: 'time', half: true },
      { name: 'duration', label: 'Тривалість (зайнятий час)', type: 'select', options: DURATIONS, half: true },
      { name: 'remind_minutes', label: '🔔 Нагадування', type: 'select', options: REMIND },
      { name: 'priority', label: 'Пріоритет', type: 'toggle', options: PRIORITY },
      { name: 'start_date', label: 'Починаючи з', type: 'date', required: true, half: true },
      { name: 'end_date', label: 'До (необовʼязково)', type: 'date', half: true },
      { name: 'project_id', label: 'Проєкт', type: 'select', options: projOptions() },
      { name: 'note', label: 'Нотатки', type: 'textarea' }
    ],
    extra: '<div class="btns" style="margin-top:0"><button type="button" class="btn sm ghost" data-wdset="1,2,3,4,5,6,7">Щодня</button><button type="button" class="btn sm ghost" data-wdset="1,2,3,4,5">По буднях</button><button type="button" class="btn sm ghost" data-wdset="6,7">Вихідні</button></div>',
    mount: (root) => {
      $$('[data-wdset]', root).forEach((b) => b.addEventListener('click', () => {
        const set = b.dataset.wdset.split(',');
        $$('[data-multi=weekdays] button', root).forEach((x) => x.classList.toggle('active', set.includes(x.dataset.v)));
        root.querySelector('input[name=weekdays]').value = b.dataset.wdset;
      }));
    },
    onSave: async (d) => {
      if (!d.weekdays) { toast('Виберіть хоча б один день'); return false; }
      d.weekdays = d.weekdays.split(',').map(Number).sort().join(',');
      d.duration = d.duration ? Number(d.duration) : null;
      d.remind_minutes = d.remind_minutes === null || d.remind_minutes === '' ? null : Number(d.remind_minutes);
      d.project_id = d.project_id ? Number(d.project_id) : null;
      if (d.remind_minutes !== null) ensurePushAsked();
      if (isNew) await create('routines', d, { reload: true }); else await update('routines', r, d, { reload: true });
      toast(isNew ? 'Регулярну справу створено — дивіться планер' : 'Серію оновлено');
    },
    onDelete: isNew ? null : async () => {
      if (!confirm('Видалити серію? Майбутні невиконані справи цієї серії буде прибрано з планера.')) throw new Error('cancel');
      await remove('routines', r, { reload: true });
    }
  });
}

function bulkTasks(preset = {}) {
  openForm({
    title: 'Додати списком', submit: 'Створити справи', values: { project_id: preset.project_id || '', date: preset.date || '' },
    fields: [
      { name: 'lines', label: 'Кожен рядок — окрема справа (🎤 — кожна фраза з нового рядка)', type: 'textarea', required: true, mic: true, placeholder: 'Купити фурнітуру\nЗателефонувати постачальнику\nПорахувати кошторис' },
      { name: 'project_id', label: 'Проєкт', type: 'select', options: projOptions(), half: true },
      { name: 'date', label: 'Дата (необовʼязково)', type: 'date', half: true }
    ],
    mount: (root) => { const ta = root.querySelector('textarea'); ta.style.minHeight = '170px'; setTimeout(() => ta.focus(), 250); },
    onSave: async (d) => {
      const lines = d.lines.split('\n').map((s) => s.trim()).filter(Boolean);
      if (!lines.length) return false;
      const created = await api('POST', '/api/tasks/bulk', { lines, project_id: d.project_id ? Number(d.project_id) : null, date: d.date || null });
      S.tasks.push(...created); render();
      toast(`Створено справ: ${created.length}`);
    }
  });
}

const REPEAT = { none: 'Не повторювати', daily: '🔁 Щодня', weekdays: '🔁 По буднях (Пн–Пт)', weekly: '🔁 Щотижня (у цей день)', custom: '🔁 Вибрати дні тижня…' };
function editTask(x, preset = {}) {
  const isNew = !x;
  const v = x ? { ...x, remind_minutes: x.remind_minutes ?? '', duration: x.duration ?? '' } : { date: ui.tab === 'planner' && ui.taskView !== 'list' ? ui.taskDate : ui.tab === 'home' ? today() : '', priority: 'low', remind_minutes: '', duration: '', repeat: 'none', ...preset };
  const routine = x?.routine_id ? byId('routines', x.routine_id) : null;
  const fields = [
    { name: 'title', label: 'Справа', required: true, placeholder: 'Що потрібно зробити?', mic: true },
    { name: 'deal_id', label: '🤝 Угода', type: 'select', options: dealOptions(), show: () => !!v.deal_id },
    { name: 'counterparty', label: '👤 Контрагент', party: true, placeholder: 'Почніть вводити — підкажу з довідника', show: () => !!v.counterparty },
    { name: 'project_id', label: 'Проєкт', type: 'select', options: projOptions() },
    { name: 'date', label: 'Дата', type: 'date', half: true },
    { name: 'time', label: 'Час', type: 'time', half: true },
    { name: 'duration', label: 'Тривалість (зайнятий час)', type: 'select', options: DURATIONS, show: (d) => !!d.time },
    { name: 'remind_minutes', label: '🔔 Нагадування', type: 'select', options: REMIND },
    { name: 'priority', label: 'Пріоритет', type: 'toggle', options: PRIORITY },
    { name: 'note', label: 'Нотатки', type: 'textarea' }
  ];
  if (isNew) {
    fields.push({ name: 'repeat', label: 'Повторення', type: 'select', options: REPEAT });
    fields.push({ name: 'days', label: 'Дні тижня', type: 'multi', options: Object.fromEntries(WD), show: (d) => d.repeat === 'custom' });
    fields.push({ name: 'until', label: 'Повторювати до (необовʼязково)', type: 'date', show: (d) => d.repeat && d.repeat !== 'none' });
  }
  openForm({
    title: isNew ? 'Нова справа' : 'Справа', fields, values: v,
    extra: `<p class="hint" id="remHint"></p>${routine ? `<p class="hint">🔁 Частина регулярної справи «${esc(routine.title)}» (${wdText(routine.weekdays)}). <button type="button" class="link" id="editSeries">Змінити всю серію →</button></p>` : ''}`,
    onVoice: (text, root) => {
      const p = parseTaskText(text);
      const set = (n, val) => { const el = root.querySelector(`[name="${n}"]`); if (el && val != null) { el.value = val; el.dispatchEvent(new Event('change', { bubbles: true })); } };
      set('title', p.title || text);
      if (p.date) set('date', p.date);
      if (p.time) set('time', p.time);
      if (p.remind_minutes !== null) set('remind_minutes', String(p.remind_minutes));
    },
    mount: (root, read) => {
      const h = () => { const d = read(); $('#remHint', root).textContent = d.remind_minutes !== '' ? (!d.date ? '⚠️ Для нагадування вкажіть дату.' : !d.time ? 'Час не вказано — нагадаю о 09:00.' : '') : ''; };
      root.querySelector('#sf').addEventListener('change', h); h();
      $('#editSeries', root)?.addEventListener('click', () => editRoutine(routine));
    },
    onSave: async (d) => {
      const rep = d.repeat; const days = d.days; const until = d.until;
      delete d.repeat; delete d.days; delete d.until;
      d.project_id = d.project_id ? Number(d.project_id) : null;
      if ('deal_id' in d) d.deal_id = d.deal_id ? Number(d.deal_id) : null;
      if ('counterparty' in d) { d.counterparty = d.counterparty?.trim() || null; if (d.counterparty) await ensureParty(d.counterparty, 'other'); }
      d.remind_minutes = d.remind_minutes === null || d.remind_minutes === '' ? null : Number(d.remind_minutes);
      d.duration = d.time ? (d.duration ? Number(d.duration) : 60) : null;
      if (d.remind_minutes !== null) { if (!d.date && (!rep || rep === 'none')) { toast('Для нагадування потрібна дата'); return false; } ensurePushAsked(); }
      if (!isNew) { await update('tasks', x, d); toast('Збережено'); return; }
      if (rep && rep !== 'none') {
        const start = d.date || today();
        const wd = { daily: '1,2,3,4,5,6,7', weekdays: '1,2,3,4,5', weekly: String(((parse(start).getDay() + 6) % 7) + 1), custom: days }[rep];
        if (!wd) { toast('Виберіть дні тижня'); return false; }
        await create('routines', { title: d.title, weekdays: wd.split(',').map(Number).sort().join(','), time: d.time, duration: d.duration, remind_minutes: d.remind_minutes, priority: d.priority, project_id: d.project_id, note: d.note, start_date: start, end_date: until || null }, { reload: true });
        toast(`🔁 Регулярну справу створено: ${wdText(wd)}`);
        return;
      }
      await create('tasks', d);
      toast('Справу додано');
    },
    onDelete: isNew ? null : () => remove('tasks', x)
  });
}

/* ================= ПРОЄКТИ ================= */
function projectStats(p) {
  const ts = S.tasks.filter((t) => t.project_id === p.id);
  const done = ts.filter((t) => t.done).length;
  const spent = sum(S.transactions.filter((t) => t.project_id === p.id && t.type === 'expense').map(B));
  const got = sum(S.transactions.filter((t) => t.project_id === p.id && t.type === 'income').map(B));
  return { total: ts.length, done, open: ts.length - done, spent, got };
}

function projectCard(p) {
  const st = projectStats(p);
  const lead = p.lead_id ? byId('leads', p.lead_id) : null;
  const late = p.due_date && p.due_date < today() && p.status !== 'done';
  return `<div class="pcard" data-project="${p.id}" style="--pc:${p.color}">
    <div class="em">${p.emoji || '📁'}</div>
    <div class="grow"><div style="font-weight:800;font-size:16px" class="ellipsis">${esc(p.name)}</div>
      <div class="small muted ellipsis">${[st.open ? `${st.open} відкритих справ` : st.total ? 'Усе виконано ✓' : 'Без справ', p.due_date ? `${late ? '⚠️ ' : ''}до ${fDate(p.due_date)}` : '', lead ? srcOf(lead)?.name : ''].filter(Boolean).join(' · ')}</div>
      <div class="bar" style="margin-top:9px"><i style="width:${pct(st.done, st.total)}%;background:${p.color}"></i></div></div>
    <div class="ring" style="--p:${pct(st.done, st.total)};background:conic-gradient(${p.color} calc(var(--p) * 1%), var(--bg) 0)"><span>${pct(st.done, st.total)}%</span></div>
  </div>`;
}

function renderProjects(v) {
  const f = ui.projFilter;
  const list = S.projects.filter((p) => p.status === f);
  const cnt = (s) => S.projects.filter((p) => p.status === s).length;
  v.innerHTML = `<div class="seg">${[['active', 'Активні'], ['paused', 'На паузі'], ['done', 'Завершені']].map(([k, l]) => `<button data-pf="${k}" class="${f === k ? 'active' : ''}">${l} · ${cnt(k)}</button>`).join('')}</div>
    ${list.length ? list.map(projectCard).join('') : `<div class="empty"><div class="e">📁</div>${f === 'active' ? 'Створіть перший проєкт кнопкою «＋».<br>До кожного проєкту можна додати список справ.' : 'Тут порожньо'}</div>`}`;
  $$('[data-pf]', v).forEach((b) => b.addEventListener('click', () => { ui.projFilter = b.dataset.pf; render(); }));
}

function renderProject(v, p) {
  const st = projectStats(p);
  const lead = p.lead_id ? byId('leads', p.lead_id) : null;
  const ts = S.tasks.filter((t) => t.project_id === p.id).sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999') || taskSort(a, b));
  const open = ts.filter((t) => !t.done); const done = ts.filter((t) => t.done);
  const txs = S.transactions.filter((t) => t.project_id === p.id).sort((a, b) => b.date.localeCompare(a.date));
  v.innerHTML = `
    <div class="phead" style="--pc:${p.color}">
      <div style="font-size:30px">${p.emoji || '📁'}</div>
      <h2>${esc(p.name)}</h2>
      <div class="meta"><span>${{ active: '🟢 Активний', paused: '⏸ На паузі', done: '✅ Завершено' }[p.status]}</span>${p.due_date ? `<span>📅 до ${fDateY(p.due_date)}</span>` : ''}<span>✓ ${st.done}/${st.total}</span>${lead ? `<span>${chOf(srcOf(lead)).icon} ${esc(lead.name)}</span>` : ''}</div>
      <div class="bar"><i style="width:${pct(st.done, st.total)}%"></i></div>
    </div>
    ${p.description ? `<div class="detail">${esc(p.description)}</div>` : ''}
    <div class="btns" style="margin:0 0 12px"><button class="btn sm ghost" id="pEdit">✏️ Редагувати</button><button class="btn sm ghost" id="pBulk">☰ Справи списком</button>${lead ? `<button class="btn sm ghost" data-lead="${lead.id}">🎯 Лід</button>` : ''}</div>
    <div class="sec" style="margin-top:6px"><h2>Справи · ${open.length}</h2></div>
    <div class="list"><form class="quick" data-quick='${JSON.stringify({ project_id: p.id })}'><input placeholder="Додати справу до проєкту…" enterkeyhint="done"><button type="button" class="mic" data-mic aria-label="Надиктувати">🎤</button><button>＋</button></form>
      ${open.length ? open.map((t) => taskHtml(t, { inProject: true, showDate: true })).join('') : '<div class="empty" style="padding:22px">Відкритих справ немає</div>'}</div>
    ${done.length ? `<button class="link" id="pDone">${ui.showDone ? 'Сховати' : 'Показати'} виконані (${done.length})</button>${ui.showDone ? `<div class="list" style="margin-top:8px">${done.map((t) => taskHtml(t, { inProject: true })).join('')}</div>` : ''}` : ''}
    <div class="sec"><h2>💰 Гроші проєкту</h2></div>
    <div class="grid3" style="margin-bottom:10px">
      <div class="kpi"><div class="lbl">Прихід</div><div class="val plus" style="font-size:16px">${money(st.got)}</div></div>
      <div class="kpi"><div class="lbl">Розхід</div><div class="val" style="font-size:16px">${money(st.spent)}</div></div>
      <div class="kpi"><div class="lbl">Різниця</div><div class="val ${st.got - st.spent < 0 ? 'neg' : 'plus'}" style="font-size:16px">${money(st.got - st.spent)}</div></div>
    </div>
    <div class="btns" style="margin:0 0 12px"><button class="btn sm sec" id="pIn">＋ Прихід</button><button class="btn sm sec" id="pTx">＋ Розхід</button></div>
    ${txs.length ? `<div class="list">${txs.slice(0, 20).map(txHtml).join('')}</div>` : ''}
  `;
  $('#pEdit', v).addEventListener('click', () => editProject(p));
  $('#pBulk', v).addEventListener('click', () => bulkTasks({ project_id: p.id }));
  $('#pDone', v)?.addEventListener('click', () => { ui.showDone = !ui.showDone; render(); });
  $('#pTx', v).addEventListener('click', () => editTx(null, { type: 'expense', scope: 'production', project_id: p.id }));
  $('#pIn', v).addEventListener('click', () => editTx(null, { type: 'income', project_id: p.id, kind: 'client' }));
}

function editProject(p, preset = {}) {
  const isNew = !p;
  const v = p ? { ...p } : { status: 'active', color: P_COLORS[S.projects.length % P_COLORS.length], emoji: '📁', ...preset };
  openForm({
    title: isNew ? 'Новий проєкт' : 'Редагувати проєкт', values: v,
    fields: [
      { name: 'name', label: 'Назва', required: true, placeholder: 'Кухня для Олени, ремонт офісу…' },
      { name: 'emoji', label: 'Іконка', type: 'emoji' },
      { name: 'color', label: 'Колір', type: 'color' },
      { name: 'due_date', label: 'Дедлайн', type: 'date', half: true },
      { name: 'status', label: 'Статус', type: 'select', options: { active: 'Активний', paused: 'На паузі', done: 'Завершено' }, half: true },
      { name: 'lead_id', label: 'Повʼязаний лід (клієнт)', type: 'select', options: { '': '— немає —', ...Object.fromEntries(S.leads.map((l) => [l.id, `${l.name}${srcOf(l) ? ' · ' + srcOf(l).name : ''}`])) } },
      { name: 'description', label: 'Опис', type: 'textarea' }
    ],
    onSave: async (d) => {
      d.lead_id = d.lead_id ? Number(d.lead_id) : null;
      if (isNew) { const it = await create('projects', d); closeAll(); openProject(it.id); toast('Проєкт створено'); return false; }
      await update('projects', p, d);
      toast('Збережено');
    },
    onDelete: isNew ? null : async () => { ui.projectId = null; await remove('projects', p, { reload: true }); }
  });
}

/* ================= ЛІДИ ================= */
function leadHtml(x) {
  const st = LEAD_STATUS[x.status]; const src = srcOf(x);
  const late = x.next_date && x.next_date < today() && ['new', 'work', 'offer'].includes(x.status);
  return `<div class="item click" data-lead="${x.id}">
    <div class="ico" style="background:color-mix(in srgb, ${chOf(src).color} 15%, transparent)">${esc((x.name || '?').trim()[0]?.toUpperCase() || '?')}</div>
    <div class="grow"><div class="t">${esc(x.name)}</div><div class="s">${esc([x.contact, x.request || 'Без опису'].filter(Boolean).join(' · '))}</div>
      <div class="tags">${srcBadge(src)}<span class="pill ${st.cls}">${st.label}</span>${x.next_date && ['new', 'work', 'offer'].includes(x.status) ? `<span class="pill ${late ? 'red' : 'gray'}">📅 ${fDate(x.next_date)}</span>` : ''}</div></div>
    <div class="end">${x.amount ? `<div class="amt">${moneyX(x)}</div>` : ''}<div class="s">${fDate(x.date)}</div></div>
  </div>`;
}

/* ---------- Ліди: фільтри за каналами й воронка етапів ---------- */
const FUNNEL = ['new', 'work', 'offer', 'won'];
const srcKey = (x) => (x.source_id && byId('sources', x.source_id) ? String(x.source_id) : 'none');

function renderLeads(v) {
  if (ui.leadsMode === 'deals') renderDeals(v); else renderLeadList(v);
  const open = S.deals.filter((d) => d.stage !== 'sale' && d.stage !== 'lost').length;
  v.insertAdjacentHTML('afterbegin', `<div class="seg"><button data-lm="leads" class="${ui.leadsMode !== 'deals' ? 'active' : ''}">🎯 Ліди · ${S.leads.length}</button><button data-lm="deals" class="${ui.leadsMode === 'deals' ? 'active' : ''}">🤝 Угоди · ${open}</button></div>`);
  $$('[data-lm]', v).forEach((b) => b.addEventListener('click', () => { ui.leadsMode = b.dataset.lm; render(); window.scrollTo(0, 0); }));
}

function renderLeadList(v) {
  const src = ui.leadSource;
  const bySrc = src === 'all' ? S.leads : S.leads.filter((x) => srcKey(x) === src);
  const counts = Object.fromEntries(Object.keys(LEAD_STATUS).map((k) => [k, bySrc.filter((x) => x.status === k).length]));
  const sums = Object.fromEntries(Object.keys(LEAD_STATUS).map((k) => [k, sum(bySrc.filter((x) => x.status === k).map(B))]));
  let list = bySrc.slice();
  if (ui.leadStatus !== 'all') list = list.filter((x) => x.status === ui.leadStatus);
  if (ui.leadQuery) { const q = ui.leadQuery.toLowerCase(); list = list.filter((x) => [x.name, x.contact, x.request, x.note].join(' ').toLowerCase().includes(q)); }

  // Канали з кількістю лідів
  const channels = [...S.sources.map((sc) => ({ key: String(sc.id), s: sc })), ...(S.leads.some((x) => srcKey(x) === 'none') ? [{ key: 'none', s: null }] : [])];
  const cnt = (key) => S.leads.filter((x) => key === 'all' || srcKey(x) === key).length;
  const chips = `<div class="chips">${[{ key: 'all', label: 'Усі канали' }, ...channels.map((c) => ({ key: c.key, label: c.s ? `${chOf(c.s).icon} ${c.s.name}` : '— без каналу' }))]
    .map((c) => `<button class="chip ${src === c.key ? 'active' : ''}" data-lsrc="${c.key}">${esc(c.label)} · ${cnt(c.key)}</button>`).join('')}</div>`;

  // Воронка: скільки дійшло до кожного етапу (етап і всі наступні)
  const reached = (i) => bySrc.filter((x) => FUNNEL.indexOf(x.status) >= i).length;
  const top = Math.max(bySrc.filter((x) => x.status !== 'lost').length, 1);
  const funnel = `<div class="card funnel"><h3>🔻 Воронка${src !== 'all' ? ` · ${esc(src === 'none' ? 'без каналу' : byId('sources', src)?.name || '')}` : ''}<span class="right">${bySrc.length} лідів</span></h3>
    ${FUNNEL.map((k, i) => {
      const n = counts[k]; const r = reached(i); const prev = i ? reached(i - 1) : r;
      return `<button class="fun-row ${ui.leadStatus === k ? 'active' : ''}" data-ls="${k}">
        <div class="fun-bar" style="width:${Math.max(18, (r / top) * 100)}%;background:${['var(--accent)', 'var(--amber)', 'var(--blue)', 'var(--green)'][i]}"></div>
        <div class="fun-txt"><b>${LEAD_STATUS[k].label}</b><span>${n} ${n === 1 ? 'клієнт' : 'клієнтів'}${sums[k] ? ' · ' + money(sums[k]) : ''}${i ? ` · <i>${pct(r, prev)}% далі</i>` : ''}</span></div>
      </button>`;
    }).join('')}
    <button class="fun-row lost ${ui.leadStatus === 'lost' ? 'active' : ''}" data-ls="lost"><div class="fun-txt"><b>❌ Відмова</b><span>${counts.lost}${counts.lost ? ' · ' + money(sums.lost) : ''}</span></div></button>
    <div class="grid2" style="margin-top:10px">
      <div class="kpi" style="box-shadow:none;background:var(--surface-2)"><div class="lbl">💼 У роботі (потенційно)</div><div class="val" style="font-size:17px">${money(sums.new + sums.work + sums.offer)}</div></div>
      <div class="kpi" style="box-shadow:none;background:var(--surface-2)"><div class="lbl">🏆 Конверсія</div><div class="val" style="font-size:17px">${pct(counts.won, counts.won + counts.lost)}%</div><div class="sub">${counts.won} з ${counts.won + counts.lost} закритих</div></div>
    </div></div>`;

  // Таблиця «канал × етап»
  const stages = Object.keys(LEAD_STATUS);
  const matrix = channels.length ? `<div class="card"><h3>📊 Канали × етапи <button class="link right" id="srcManage" style="margin-left:auto">⚙️ Канали</button></h3>
    <div class="mx-wrap"><table class="mx"><thead><tr><th>Канал</th>${stages.map((k) => `<th>${LEAD_STATUS[k].short}</th>`).join('')}<th>Усього</th></tr></thead><tbody>
    ${channels.map((c) => {
      const xs = S.leads.filter((x) => srcKey(x) === c.key);
      return `<tr class="${src === c.key ? 'sel' : ''}"><td><button class="link" data-lsrc="${c.key}">${c.s ? `${chOf(c.s).icon} ${esc(c.s.name)}` : '— без каналу'}</button></td>${stages.map((k) => { const n = xs.filter((x) => x.status === k).length; return `<td>${n ? `<button class="mx-n st-${k}" data-cell="${c.key}|${k}">${n}</button>` : '<span class="muted">·</span>'}</td>`; }).join('')}<td><b>${xs.length}</b></td></tr>`;
    }).join('')}
    <tr class="tot"><td>Разом</td>${stages.map((k) => `<td><b>${S.leads.filter((x) => x.status === k).length}</b></td>`).join('')}<td><b>${S.leads.length}</b></td></tr>
    </tbody></table></div>
    <button class="btn sm sec" id="srcAdd" style="margin-top:12px">＋ Додати канал</button></div>` : '';

  const filt = [src !== 'all' ? (src === 'none' ? 'без каналу' : byId('sources', src)?.name) : null, ui.leadStatus !== 'all' ? LEAD_STATUS[ui.leadStatus].label : null].filter(Boolean);
  v.innerHTML = `${chips}${funnel}
    <input class="search" id="leadQ" placeholder="🔍 Пошук за імʼям, телефоном, запитом…" value="${esc(ui.leadQuery)}">
    ${filt.length ? `<p class="hint">Фільтр: <b>${esc(filt.join(' · '))}</b> · ${list.length} · <button class="link" id="lClear">скинути</button></p>` : ''}
    <div class="list">${list.length ? list.map(leadHtml).join('') : '<div class="empty"><div class="e">🎯</div>Лідів за цим фільтром немає.<br>Натисніть «＋», щоб зафіксувати звернення.</div>'}</div>
    ${matrix}`;
  $$('[data-lsrc]', v).forEach((b) => b.addEventListener('click', () => { ui.leadSource = ui.leadSource === b.dataset.lsrc && b.closest('table') ? 'all' : b.dataset.lsrc; render(); }));
  $$('[data-ls]', v).forEach((b) => b.addEventListener('click', () => { ui.leadStatus = ui.leadStatus === b.dataset.ls ? 'all' : b.dataset.ls; render(); }));
  $$('[data-cell]', v).forEach((b) => b.addEventListener('click', () => { const [sk, st] = b.dataset.cell.split('|'); ui.leadSource = sk; ui.leadStatus = st; render(); window.scrollTo(0, 0); }));
  $('#lClear', v)?.addEventListener('click', () => { ui.leadSource = 'all'; ui.leadStatus = 'all'; ui.leadQuery = ''; render(); });
  $('#srcManage', v)?.addEventListener('click', manageSources);
  $('#srcAdd', v)?.addEventListener('click', () => editSource());
  const q = $('#leadQ', v);
  q.addEventListener('input', () => { ui.leadQuery = q.value; const pos = q.selectionStart; render(); const n = $('#leadQ'); n.focus(); n.setSelectionRange(pos, pos); });
}

/* Номер у міжнародному форматі (цифри без +): 067… → 38067…, 80… → 380… */
function phoneDigits(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 10 && d.startsWith('0')) d = '38' + d;
  else if (d.length === 11 && d.startsWith('80')) d = '3' + d;
  return d.length >= 9 ? d : '';
}

/* Звʼязок з лідом: дзвінок і повідомлення у Viber / Telegram / WhatsApp прямо з картки */
function contactLinks(lead) {
  const c = (lead.contact || '').trim(); if (!c) return '';
  const digits = /^[+\d\s()-]{7,}$/.test(c) ? phoneDigits(c) : '';
  const user = /^@?[A-Za-z][\w]{3,}$/.test(c) ? c.replace(/^@/, '') : null;
  if (!digits && !user) return '';
  const first = (lead.name || '').trim().split(/\s+/)[0];
  const tpl = `Добрий день${first ? ', ' + first : ''}! Дякую за звернення${lead.request ? ` щодо: ${lead.request.split('\n')[0].slice(0, 120)}` : ''}. `;
  const btn = (k, label, cls = 'ghost') => `<button type="button" class="btn sm ${cls}" data-msg="${k}">${label}</button>`;
  return `<div class="card flat" style="padding:12px;margin-bottom:12px">
      <div class="f" style="margin-bottom:8px"><label>Повідомлення</label><textarea id="leadMsg" style="min-height:70px">${esc(tpl)}</textarea></div>
      <div class="btns msg-btns" style="margin:0">
        ${digits ? `<a class="btn sm ghost" href="tel:+${digits}">📞 Подзвонити</a>` : ''}
        ${digits ? btn('viber', '💜 Viber') : ''}
        ${btn('telegram', '✈️ Telegram')}
        ${digits ? btn('whatsapp', '🟢 WhatsApp') : ''}
      </div>
      <p class="hint" style="margin:8px 0 0">WhatsApp відкриється з готовим текстом. Для Viber і Telegram текст копіюється — вставте його в чат.</p>
    </div>`;
}

/* Відкрити месенджер для ліда; текст — у WhatsApp параметром, для інших — у буфер обміну */
async function sendLeadMessage(lead, kind, text) {
  const c = (lead.contact || '').trim();
  const digits = phoneDigits(c);
  const user = /^@?[A-Za-z][\w]{3,}$/.test(c) ? c.replace(/^@/, '') : null;
  const url = {
    whatsapp: `https://wa.me/${digits}?text=${encodeURIComponent(text)}`,
    viber: `viber://chat?number=%2B${digits}`,
    telegram: user ? `https://t.me/${user}` : `https://t.me/+${digits}`
  }[kind];
  if (kind !== 'whatsapp' && text) {
    try { await navigator.clipboard.writeText(text); toast('Текст скопійовано — вставте в чат'); } catch { /* буфер недоступний */ }
  }
  if (kind === 'viber') location.href = url; else window.open(url, '_blank', 'noopener');
  // Перший контакт: новий лід переходить «в роботу»
  if (lead.status === 'new') update('leads', lead, { status: 'work' }).catch(() => {});
}

function showLead(x) {
  if (!x) return;
  const src = srcOf(x);
  const deal = S.deals.find((d) => d.lead_id === x.id);
  openSheet(`
    <h2>${esc(x.name)}</h2>
    <div class="meta">${srcBadge(src)}<span class="pill ${LEAD_STATUS[x.status].cls}">${LEAD_STATUS[x.status].label}</span><span class="pill gray">${fDateY(x.date)}</span>${x.amount ? `<span class="pill green">${moneyC(x.amount, x.currency)}</span>` : ''}${x.next_date ? `<span class="pill amber">📅 контакт ${fDate(x.next_date)}</span>` : ''}</div>
    ${x.contact ? `<p style="margin:0 0 8px"><b>Контакт:</b> ${esc(x.contact)}</p>` : ''}
    ${contactLinks(x)}
    <div class="detail">${esc(x.request) || '<span class="muted">Запит не описано</span>'}${x.note ? `\n\n<span class="muted">Нотатки:</span>\n${esc(x.note)}` : ''}</div>
    <div class="f"><label>Етап</label><div class="tog" id="lst">${Object.entries(LEAD_STATUS).map(([k, s]) => `<button type="button" data-v="${k}" class="${x.status === k ? 'active' : ''}" style="font-size:12px;padding:9px 2px">${s.short}</button>`).join('')}</div></div>
    ${deal ? `<button class="btn" id="lDeal">🤝 Угода «${esc(deal.title)}» · ${DEAL_STAGE[deal.stage].label}</button>` : '<button class="btn" id="lDeal">🤝 Створити угоду</button>'}
    <div class="btns"><button class="btn ghost" id="lTask">✅ Справа-нагадування</button><button class="btn ghost" id="lEdit">✏️ Редагувати</button></div>
  `, (root) => {
    $('#lst', root).addEventListener('click', async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      await update('leads', x, { status: b.dataset.v }); refreshTop(); toast(`Етап: ${LEAD_STATUS[x.status].label}`);
      if (x.status === 'won' && !S.deals.some((d) => d.lead_id === x.id) && confirm(`Створити угоду з «${x.name}»?`)) dealFromLead(x);
    });
    $('#lDeal', root).addEventListener('click', () => (deal ? showDeal(deal) : dealFromLead(x)));
    $('#lTask', root).addEventListener('click', () => editTask(null, { title: `Звʼязатися: ${x.name}`, note: x.request, date: x.next_date || today(), time: '10:00', remind_minutes: 0, priority: 'mid' }));
    $('#lEdit', root).addEventListener('click', () => editLead(x));
    $$('[data-msg]', root).forEach((b) => b.addEventListener('click', () => sendLeadMessage(x, b.dataset.msg, $('#leadMsg', root)?.value.trim() || '')));
  }, { reopen: () => showLead(byId('leads', x.id)) });
}

function editLead(x, preset = {}) {
  const isNew = !x;
  const v = x ? { ...x, ...preset } : { source_id: ui.leadSource !== 'all' && ui.leadSource !== 'none' ? Number(ui.leadSource) : ls.get('lastSource', S.sources[0]?.id || ''), status: 'new', date: today(), currency: entryCur(), ...preset };
  if (v.source_id && !byId('sources', v.source_id)) v.source_id = S.sources[0]?.id || '';
  openForm({
    title: isNew ? 'Нове звернення' : 'Редагувати ліда', values: v, showAdv: !isNew,
    rebuild: (cur) => editLead(x, { ...cur, ...(newSourceId ? { source_id: newSourceId } : {}) }),
    fields: [
      { name: 'source_id', label: 'Канал звернення', type: 'select', options: { '': '— не вказано —', ...Object.fromEntries(S.sources.map((s) => [s.id, `${chOf(s).icon} ${s.name}`])) }, after: '<button type="button" class="link" id="newSrc">＋ Новий канал</button>' },
      { name: 'name', label: 'Хто звернувся (імʼя)', required: true, placeholder: 'Олена, ТОВ «Світанок»…' },
      { name: 'contact', label: 'Номер телефону', type: 'tel', placeholder: '+380…' },
      { name: 'request', label: 'Коментар — коротко про що', type: 'textarea', mic: true, placeholder: 'Кухня 3 м, бюджет до 100 тис., терміново' },
      { name: 'status', label: 'Етап', type: 'select', options: Object.fromEntries(Object.entries(LEAD_STATUS).map(([k, st]) => [k, st.label])), half: true, adv: true },
      { name: 'next_date', label: 'Наступний контакт 🔔', type: 'date', half: true, adv: true },
      { name: 'amount', label: 'Потенційна сума', type: 'number', half: true, adv: true },
      { name: 'date', label: 'Дата звернення', type: 'date', required: true, half: true, adv: true },
      { ...CUR_FIELD(), adv: true },
      { name: 'note', label: 'Нотатки', type: 'textarea', adv: true }
    ],
    mount: (root) => { newSourceId = null; $('#newSrc', root).addEventListener('click', () => editSource()); },
    onSave: async (d) => {
      if (d.next_date) ensurePushAsked();
      d.source_id = d.source_id ? Number(d.source_id) : null;
      if (d.source_id) ls.set('lastSource', d.source_id);
      if (isNew) await create('leads', d); else await update('leads', x, d);
      toast(isNew ? 'Звернення зафіксовано' : 'Збережено');
    },
    onDelete: isNew ? null : () => remove('leads', x)
  });
}

/* ================= УГОДИ ================= */
const dealTx = (d, type) => S.transactions.filter((t) => t.deal_id === d.id && (!type || t.type === type));
const dealPaid = (d) => sum(dealTx(d, 'income').map(B));
const dealLeft = (d) => (d.stage === 'sale' && d.amount ? Math.max(0, B(d) - dealPaid(d)) : 0);
const dealOptions = () => ({ '': '— без угоди —', ...Object.fromEntries(S.deals.filter((d) => d.stage !== 'lost').map((d) => [d.id, `🤝 ${d.client} · ${d.title}`])) });

function dealHtml(x) {
  const st = DEAL_STAGE[x.stage]; const paid = dealPaid(x); const left = dealLeft(x);
  const next = S.tasks.filter((t) => t.deal_id === x.id && !t.done && t.date).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')))[0];
  return `<div class="item click" data-deal="${x.id}">
    <div class="ico" style="background:color-mix(in srgb, ${st.color} 15%, transparent)">${st.icon}</div>
    <div class="grow"><div class="t">${esc(x.client)}</div><div class="s">${esc(x.title)}</div>
      <div class="tags"><span class="pill ${st.cls}">${st.label}</span>${next ? `<span class="pill ${next.date < today() ? 'red' : 'gray'}">📅 ${fDate(next.date)}${next.time ? ' ' + next.time : ''}</span>` : ''}${left ? `<span class="pill amber">борг ${money(left)}</span>` : ''}${x.stage === 'sale' && x.amount && !left ? '<span class="pill green">оплачено</span>' : ''}</div></div>
    <div class="end">${x.amount ? `<div class="amt">${moneyX(x)}</div>` : ''}${paid ? `<div class="s" style="color:var(--green)">+${money(paid)}</div>` : `<div class="s">${fDate(x.date)}</div>`}</div>
  </div>`;
}

function renderDeals(v) {
  const stages = Object.keys(DEAL_STAGE);
  const cnt = (k) => S.deals.filter((d) => d.stage === k).length;
  const sumOf = (k) => sum(S.deals.filter((d) => d.stage === k).map(B));
  let list = S.deals.slice();
  if (ui.dealStage !== 'all') list = list.filter((d) => d.stage === ui.dealStage);
  if (ui.dealQuery) { const q = ui.dealQuery.toLowerCase(); list = list.filter((d) => [d.client, d.title, d.contact, d.note].join(' ').toLowerCase().includes(q)); }
  const debt = sum(S.deals.map(dealLeft));
  const paid = sum(S.deals.map(dealPaid));
  v.innerHTML = `
    <div class="card funnel"><h3>🤝 Етапи угод<span class="right">${S.deals.length} угод</span></h3>
      ${stages.map((k) => `<button class="fun-row ${k === 'lost' ? 'lost' : ''} ${ui.dealStage === k ? 'active' : ''}" data-ds="${k}">
        ${k !== 'lost' ? `<div class="fun-bar" style="width:${Math.max(18, (cnt(k) / Math.max(1, ...stages.slice(0, 3).map(cnt))) * 100)}%;background:${DEAL_STAGE[k].color}"></div>` : ''}
        <div class="fun-txt"><b>${DEAL_STAGE[k].icon} ${DEAL_STAGE[k].label}</b><span>${cnt(k)}${sumOf(k) ? ' · ' + money(sumOf(k)) : ''}</span></div></button>`).join('')}
      <div class="grid2" style="margin-top:10px">
        <div class="kpi" style="box-shadow:none;background:var(--surface-2)"><div class="lbl">💰 Отримано по угодах</div><div class="val" style="font-size:17px;color:var(--green)">${money(paid)}</div></div>
        <div class="kpi" style="box-shadow:none;background:var(--surface-2)"><div class="lbl">⏳ Клієнти винні</div><div class="val" style="font-size:17px;color:${debt ? 'var(--amber)' : 'inherit'}">${money(debt)}</div></div>
      </div></div>
    <input class="search" id="dealQ" placeholder="🔍 Пошук: клієнт, що робимо…" value="${esc(ui.dealQuery)}">
    ${ui.dealStage !== 'all' ? `<p class="hint">Етап: <b>${DEAL_STAGE[ui.dealStage].label}</b> · ${list.length} · <button class="link" id="dClear">усі етапи</button></p>` : ''}
    <div class="list">${list.length ? list.map(dealHtml).join('') : `<div class="empty"><div class="e">🤝</div>${S.deals.length ? 'За цим фільтром угод немає.' : 'Угод ще немає.<br>Відкрийте ліда → «Створити угоду» або натисніть «＋».'}</div>`}</div>`;
  $$('[data-ds]', v).forEach((b) => b.addEventListener('click', () => { ui.dealStage = ui.dealStage === b.dataset.ds ? 'all' : b.dataset.ds; render(); }));
  $('#dClear', v)?.addEventListener('click', () => { ui.dealStage = 'all'; render(); });
  const q = $('#dealQ', v);
  q.addEventListener('input', () => { ui.dealQuery = q.value; const pos = q.selectionStart; render(); const n = $('#dealQ'); n.focus(); n.setSelectionRange(pos, pos); });
}

function dealFromLead(l) {
  editDeal(null, { lead_id: l.id, client: l.name, contact: l.contact || '', title: (l.request || '').split('\n')[0].slice(0, 120) || 'Замовлення', amount: l.amount || '', currency: l.currency || entryCur() });
}

function showDeal(x) {
  if (!x) return;
  const st = DEAL_STAGE[x.stage];
  const lead = x.lead_id ? byId('leads', x.lead_id) : null;
  const inc = dealTx(x, 'income'); const exp = dealTx(x, 'expense');
  const paid = dealPaid(x); const spent = sum(exp.map(B));
  const cur = x.currency || 'UAH'; const paidC = sum(inc.map((t) => t['amount_' + cur.toLowerCase()] || 0));
  const tasks = S.tasks.filter((t) => t.deal_id === x.id).sort((a, b) => (a.done - b.done) || (a.date || '9999').localeCompare(b.date || '9999'));
  const txs = [...inc, ...exp].sort((a, b) => b.date.localeCompare(a.date));
  openSheet(`
    <h2>🤝 ${esc(x.client)}</h2>
    <div class="meta"><span class="pill ${st.cls}">${st.icon} ${st.label}</span><span class="pill gray">${fDateY(x.date)}</span>${lead ? srcBadge(srcOf(lead)) : ''}</div>
    <div class="detail"><b>${esc(x.title)}</b>${x.note ? `\n\n${esc(x.note)}` : ''}</div>
    <div class="f"><label>Етап угоди</label><div class="tog" id="dst">${Object.entries(DEAL_STAGE).map(([k, s]) => `<button type="button" data-v="${k}" class="${x.stage === k ? 'active' : ''}" style="font-size:12px;padding:9px 2px">${s.label}</button>`).join('')}</div></div>
    <div class="grid2" style="margin-bottom:12px">
      <div class="kpi" style="box-shadow:none;background:var(--surface-2)"><div class="lbl">Сума угоди</div><div class="val" style="font-size:17px">${x.amount ? moneyC(x.amount, x.currency) : '—'}</div>${x.amount && x.currency !== baseCode() ? `<div class="sub">≈ ${money(B(x))}</div>` : ''}</div>
      <div class="kpi" style="box-shadow:none;background:var(--surface-2)"><div class="lbl">Отримано</div><div class="val" style="font-size:17px;color:var(--green)">${x.amount ? moneyC(paidC, cur) : money(paid)}</div>${x.amount ? `<div class="sub">${x.amount - paidC > 0.5 ? 'залишок ' + moneyC(x.amount - paidC, cur) : 'оплачено повністю'}</div>` : ''}</div>
    </div>
    <div class="btns" style="margin-top:0"><button class="btn" id="dPay">⬇️ Надходження</button><button class="btn ghost" id="dTask">📅 ${x.stage === 'measure' ? 'Замір' : 'Справа'}</button></div>
    ${contactLinks({ name: x.client, contact: x.contact, request: x.title })}
    ${tasks.length ? `<h3 style="margin:14px 0 6px">Справи</h3><div class="list">${tasks.map((t) => taskHtml(t, { showDate: true, inDeal: true })).join('')}</div>` : ''}
    ${txs.length ? `<h3 style="margin:14px 0 6px">Рух коштів${spent ? ` <span class="muted" style="font-weight:600">· витрати ${money(spent)}</span>` : ''}</h3><div class="list">${txs.map((t) => `<div class="item click" data-tx="${t.id}"><div class="ico" style="background:${t.type === 'income' ? 'var(--green-soft)' : 'var(--red-soft)'}">${t.type === 'income' ? '⬇️' : '⬆️'}</div><div class="grow"><div class="t">${esc(t.category)}</div><div class="s">${fDateY(t.date)}${t.note ? ' · ' + esc(t.note) : ''}</div></div><div class="amt ${t.type === 'income' ? 'plus' : ''}">${t.type === 'income' ? '+' : '−'}${moneyX(t)}</div></div>`).join('')}</div>` : ''}
    <div class="btns">${lead ? '<button class="btn ghost" id="dLead">🎯 Лід</button>' : ''}<button class="btn ghost" id="dExp">⬆️ Витрата</button><button class="btn ghost" id="dEdit">✏️ Редагувати</button></div>
  `, (root) => {
    $('#dst', root).addEventListener('click', async (e) => {
      const b = e.target.closest('button'); if (!b || b.dataset.v === x.stage) return;
      await update('deals', x, { stage: b.dataset.v });
      if (x.stage === 'sale' && lead && lead.status !== 'won') update('leads', lead, { status: 'won' }).catch(() => {});
      refreshTop(); toast(`Етап: ${DEAL_STAGE[x.stage].label}`);
    });
    $('#dPay', root).addEventListener('click', () => editTx(null, { type: 'income', kind: 'client', deal_id: x.id, counterparty: x.client, currency: x.currency || entryCur(), amount: x.amount && B(x) > paid && !paid ? x.amount : '', note: x.title }));
    $('#dExp', root).addEventListener('click', () => editTx(null, { type: 'expense', scope: 'production', deal_id: x.id, note: x.title }));
    $('#dTask', root).addEventListener('click', () => editTask(null, { deal_id: x.id, title: `${x.stage === 'measure' ? 'Замір' : x.stage === 'calc' ? 'Прорахунок' : 'Звʼязатися'}: ${x.client}`, note: [x.title, x.contact].filter(Boolean).join(' · '), date: addDays(today(), 1), time: '10:00', duration: 60, remind_minutes: 60, priority: 'mid' }));
    $('#dEdit', root).addEventListener('click', () => editDeal(x));
    $('#dLead', root)?.addEventListener('click', () => showLead(lead));
    $$('[data-msg]', root).forEach((b) => b.addEventListener('click', () => sendLeadMessage({ name: x.client, contact: x.contact }, b.dataset.msg, $('#leadMsg', root)?.value.trim() || '')));
    $$('[data-tx]', root).forEach((el) => el.addEventListener('click', () => editTx(byId('transactions', el.dataset.tx))));
    $$('[data-task]', root).forEach((el) => el.addEventListener('click', () => editTask(byId('tasks', el.dataset.task))));
    $$('[data-check]', root).forEach((el) => el.addEventListener('click', async (e) => { e.stopPropagation(); await toggleTask(el.dataset.check); refreshTop(); }));
  }, { reopen: () => showDeal(byId('deals', x.id)) });
}

function editDeal(x, preset = {}) {
  const isNew = !x;
  const v = x ? { ...x, ...preset } : { stage: 'measure', date: today(), currency: entryCur(), ...preset };
  openForm({
    title: isNew ? 'Нова угода' : 'Редагувати угоду', values: v,
    fields: [
      { name: 'client', label: 'Клієнт', required: true, party: true, placeholder: 'Імʼя клієнта' },
      { name: 'title', label: 'Що робимо', required: true, mic: true, placeholder: 'Кухня 3 м, шафа-купе…' },
      { name: 'contact', label: 'Телефон', type: 'tel', placeholder: '+380…' },
      { name: 'stage', label: 'Етап', type: 'toggle', options: Object.fromEntries(Object.entries(DEAL_STAGE).map(([k, s]) => [k, `${s.icon} ${s.label}`])) },
      { name: 'amount', label: 'Сума угоди', type: 'number', half: true },
      { name: 'date', label: 'Дата', type: 'date', required: true, half: true },
      CUR_FIELD(),
      { name: 'note', label: 'Нотатки (розміри, побажання, адреса)', type: 'textarea', mic: true }
    ],
    onSave: async (d) => {
      d.amount = d.amount === '' || d.amount == null ? null : Number(d.amount);
      await ensureParty(d.client, 'client');
      if (isNew) {
        if (preset.lead_id) d.lead_id = preset.lead_id;
        const it = await create('deals', d);
        const lead = d.lead_id ? byId('leads', d.lead_id) : null;
        if (lead && ['new', 'work'].includes(lead.status)) update('leads', lead, { status: 'offer' }).catch(() => {});
        toast('Угоду створено');
        ui.leadsMode = 'deals'; render();
        return it;
      }
      await update('deals', x, d); toast('Збережено');
    },
    onDelete: isNew ? null : async () => {
      if (!confirm('Видалити угоду? Надходження й справи залишаться без привʼязки.')) throw new Error('cancel');
      await remove('deals', x, { reload: true });
    }
  });
}

/* ---------- Рекламні канали ---------- */
let newSourceId = null;
function manageSources() {
  openSheet(`<h2>📣 Рекламні канали</h2>
    <p class="hint" style="margin-top:0">Канали — це джерела, з яких приходять ліди. Додайте рекламу в Instagram, Facebook, сайт, OLX, рекомендації тощо.</p>
    <div class="list">${S.sources.length ? S.sources.map((s) => {
      const n = S.leads.filter((l) => l.source_id === s.id).length;
      return `<div class="item click" data-src="${s.id}"><div class="ico" style="background:color-mix(in srgb, ${chOf(s).color} 15%, transparent)">${chOf(s).icon}</div><div class="grow"><div class="t">${esc(s.name)}</div><div class="s">${chOf(s).label} · лідів: ${n}</div></div><span class="muted">›</span></div>`;
    }).join('') : '<div class="empty" style="padding:20px">Каналів ще немає</div>'}</div>
    <button class="btn" id="srcNew">＋ Додати канал</button>`, (root) => {
    $$('[data-src]', root).forEach((el) => el.addEventListener('click', () => editSource(byId('sources', el.dataset.src))));
    $('#srcNew', root).addEventListener('click', () => editSource());
  }, { reopen: manageSources });
}

function editSource(src) {
  const isNew = !src;
  openForm({
    title: isNew ? 'Новий рекламний канал' : 'Редагувати канал', values: src ? { ...src } : { channel: 'instagram' },
    fields: [
      { name: 'name', label: 'Назва каналу', required: true, placeholder: 'Напр.: Реклама Instagram, Сайт, OLX' },
      { name: 'channel', label: 'Тип', type: 'select', options: Object.fromEntries(Object.entries(CHANNELS).map(([k, c]) => [k, `${c.icon} ${c.label}`])) }
    ],
    onSave: async (d) => {
      if (isNew) { const it = await create('sources', { ...d, position: S.sources.length + 1 }); S.sources.push(S.sources.shift()); newSourceId = it.id; S.sources.sort((a, b) => a.position - b.position || a.id - b.id); render(); }
      else await update('sources', src, d);
      toast('Канал збережено');
    },
    onDelete: isNew ? null : async () => {
      const n = S.leads.filter((l) => l.source_id === src.id).length;
      if (n && !confirm(`Канал використовують ${n} лід(ів) — вони залишаться без джерела. Продовжити?`)) throw new Error('cancel');
      await remove('sources', src, { reload: true });
    }
  });
}

/* ================= Додати (FAB) ================= */
function walletAdd() {
  const opts = [
    ['out', '⬆️', 'Витрата', () => editTx(null, { type: 'expense' })],
    ['in', '⬇️', 'Надходження', () => editTx(null, { type: 'income' })],
    ['move', '🔄', 'Переказ / обмін', () => editTransfer()],
    ['acc', '💳', 'Нова картка', () => editAccount()]
  ];
  openSheet(`<h2>Гаманець</h2><div class="grid2">${opts.map(([k, i, l]) => `<button class="kpi click" data-add="${k}" style="border:0;text-align:left;display:flex;gap:10px;align-items:center"><span class="ico" style="width:38px;height:38px">${i}</span><b style="font-size:14px">${l}</b></button>`).join('')}</div>`, (root) => {
    $$('[data-add]', root).forEach((b) => b.addEventListener('click', () => { closeAll(); opts.find((o) => o[0] === b.dataset.add)[3](); }));
  });
}

function fab() {
  if (ui.tab === 'finance') {
    return ({
      due: () => editSettlement(null, { direction: 'payable' }),
      spent: () => editTx(),
      income: () => (ui.incFilter === 'invest' ? editInvestment() : editTx(null, { type: 'income' })),
      report: () => editTx(), utilities: () => editUtility(), parties: () => editParty(),
      wallet: () => walletAdd()
    })[ui.sub]();
  }
  if (ui.tab === 'planner') return editTask(null, { date: ui.taskView === 'list' ? today() : ui.taskDate });
  if (ui.tab === 'projects') return ui.projectId ? editTask(null, { project_id: ui.projectId, date: '' }) : editProject();
  if (ui.tab === 'leads') return ui.leadsMode === 'deals' ? editDeal() : editLead();
  const opts = [
    ['voice', '🎤', 'Справа голосом', () => voiceTask()],
    ['task', '✅', 'Справа', () => editTask(null, ({ today: { date: today() }, overdue: { date: today() }, tomorrow: { date: addDays(today(), 1) }, important: { date: today(), priority: 'high' }, nodate: { date: '' } })[ui.homeFilter])],
    ['routine', '🔁', 'Регулярна справа', () => editRoutine()],
    ['list', '☰', 'Справи списком', () => bulkTasks({ date: ui.homeFilter === 'nodate' ? '' : today() })],
    ['inc', '⬇️', 'Надходження', () => editTx(null, { type: 'income', kind: 'client' })],
    ['exp', '⬆️', 'Витрата', () => editTx()],
    ['due', '💸', 'Треба оплатити', () => editSettlement(null, { direction: 'payable' })],
    ['deal', '🤝', 'Угода', () => editDeal()]
  ];
  openSheet(`<h2>Додати</h2><div class="grid2">${opts.map(([k, i, l]) => `<button class="kpi click" data-add="${k}" style="border:0;text-align:left;display:flex;gap:10px;align-items:center"><span class="ico" style="width:38px;height:38px">${i}</span><b style="font-size:14px">${l}</b></button>`).join('')}</div>`, (root) => {
    $$('[data-add]', root).forEach((b) => b.addEventListener('click', () => { closeAll(); opts.find((o) => o[0] === b.dataset.add)[3](); }));
  });
}

/* ================= Сповіщення та звук ================= */
let audio = null;
function unlockAudio() {
  try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch { /* немає звуку */ }
}
function playSound(name = ls.get('sound', 'chime')) {
  if (name === 'none') return;
  unlockAudio(); if (!audio) return;
  const t0 = audio.currentTime + 0.02;
  const tone = (f, start, dur, type = 'sine', vol = 0.25) => {
    const o = audio.createOscillator(); const g = audio.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0 + start);
    g.gain.setValueAtTime(0.0001, t0 + start); g.gain.exponentialRampToValueAtTime(vol, t0 + start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
    o.connect(g).connect(audio.destination); o.start(t0 + start); o.stop(t0 + start + dur + 0.05);
  };
  const P = {
    chime: () => { tone(1318, 0, 0.6); tone(1760, 0.18, 0.9); },
    melody: () => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.14, 0.3, 'triangle', 0.22)),
    alarm: () => [0, 0.25, 0.5, 0.9, 1.15, 1.4].forEach((s) => tone(880, s, 0.16, 'square', 0.12)),
    drop: () => { tone(1200, 0, 0.25); tone(800, 0.12, 0.3); tone(600, 0.26, 0.45); },
    soft: () => [440, 554, 659].forEach((f) => tone(f, 0, 1.4, 'sine', 0.12))
  };
  (P[name] || P.chime)();
}
document.addEventListener('pointerdown', unlockAudio, { once: true });

function banner(title, body) {
  $('.banner')?.remove();
  const b = document.createElement('div');
  b.className = 'banner';
  b.innerHTML = `<div class="ico">🔔</div><div class="grow"><b>${esc(title)}</b><div class="small muted">${esc(body || '')}</div></div><button class="icon-btn" style="width:34px;height:34px">✕</button>`;
  document.body.appendChild(b);
  b.querySelector('button').addEventListener('click', () => b.remove());
  setTimeout(() => b.remove(), 12000);
}

const b64ToU8 = (b) => { const p = '='.repeat((4 - (b.length % 4)) % 4); const r = atob((b + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map((c) => c.charCodeAt(0))); };
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent);
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

async function pushStatus() {
  if (!pushSupported()) return 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  const reg = await navigator.serviceWorker.ready;
  return (await reg.pushManager.getSubscription()) ? 'on' : 'off';
}

async function enablePush() {
  if (!pushSupported()) {
    toast(isIOS() && !isStandalone() ? 'На iPhone спершу встановіть додаток: Поділитися → На екран «Додому»' : 'Цей браузер не підтримує сповіщення');
    return false;
  }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { toast('Сповіщення не дозволено'); return false; }
  const reg = await navigator.serviceWorker.ready;
  const { publicKey } = await api('GET', '/api/push/key');
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(publicKey) });
  await api('POST', '/api/push/subscribe', sub.toJSON());
  ls.set('pushAsked', true);
  toast('🔔 Сповіщення увімкнено на цьому пристрої');
  return true;
}

async function disablePush() {
  const reg = await navigator.serviceWorker.ready;
  const sub = await reg.pushManager.getSubscription();
  if (sub) { await api('POST', '/api/push/unsubscribe', { endpoint: sub.endpoint }); await sub.unsubscribe(); }
  toast('Сповіщення вимкнено на цьому пристрої');
}

async function ensurePushAsked() {
  if (!pushSupported() || ls.get('pushAsked', false)) return;
  if ((await pushStatus()) === 'off' && confirm('Увімкнути сповіщення на цьому пристрої, щоб нагадування приходили навіть коли додаток закритий?')) await enablePush();
  ls.set('pushAsked', true);
}

/* Повідомлення від service worker */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('message', (e) => {
    const m = e.data || {};
    if (m.type === 'reminder') { playSound(); navigator.vibrate?.([200, 100, 200]); banner(m.payload?.title, m.payload?.body); refresh(); }
    if (m.type === 'refresh') refresh();
    if (m.type === 'open' && m.url) openUrl(m.url);
  });
}

/* Резерв: коли push не увімкнено, нагадування спрацьовують у відкритому додатку */
const fired = new Set(ls.get('fired', []));
setInterval(async () => {
  if (document.hidden) return;
  if ((await pushStatus().catch(() => 'off')) === 'on') return;
  const now = nowLocal(); const ago = (() => { const d = new Date(Date.now() - 10 * 60000); return `${iso(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; })();
  S.tasks.filter((t) => !t.done && t.remind_at && t.remind_at <= now && t.remind_at >= ago && !fired.has(t.id + '@' + t.remind_at)).forEach((t) => {
    fired.add(t.id + '@' + t.remind_at); ls.set('fired', [...fired].slice(-200));
    playSound(); banner('🔔 ' + t.title, t.time ? 'О ' + t.time : '');
  });
}, 30000);

/* ================= Голосове введення ================= */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let activeRec = null;
/** Надиктувати текст у поле (українська). append — дописати новим рядком. */
function dictate(input, btn, { append = false, onFinal } = {}) {
  if (activeRec) { activeRec.stop(); return; }
  if (!SR) {
    input.focus();
    toast('Голос: натисніть 🎤 на клавіатурі телефону й говоріть');
    return;
  }
  const r = new SR();
  r.lang = 'uk-UA'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  const before = append && input.value.trim() ? input.value.replace(/\s+$/, '') + '\n' : '';
  let text = '';
  activeRec = r;
  btn?.classList.add('rec');
  navigator.vibrate?.(15);
  r.onresult = (e) => {
    text = [...e.results].map((x) => x[0].transcript).join(' ').trim();
    input.value = before + text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  r.onerror = (e) => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') toast('Дозвольте доступ до мікрофона в налаштуваннях браузера');
    else if (e.error === 'no-speech') toast('Не почув — спробуйте ще раз');
    else if (e.error !== 'aborted') toast('Розпізнавання недоступне. Скористайтеся 🎤 на клавіатурі');
  };
  r.onend = () => {
    activeRec = null;
    btn?.classList.remove('rec');
    if (text) { text = text.charAt(0).toUpperCase() + text.slice(1); input.value = before + text; onFinal?.(text); }
  };
  try { r.start(); } catch { activeRec = null; btn?.classList.remove('rec'); input.focus(); }
}

const WEEKDAYS = [['неділ', 0], ['понеділ', 1], ['вівтор', 2], ['серед', 3], ['четвер', 4], ['пʼятниц', 5], ["п'ятниц", 5], ['пятниц', 5], ['субот', 6]];
/**
 * Розбір фрази: «завтра о 15:30 подзвонити постачальнику» → дата, час, нагадування.
 * Якщо названо час — нагадування ставиться на цей час.
 */
function parseTaskText(raw, baseDate) {
  let t = ' ' + String(raw || '').replace(/[’`]/g, 'ʼ').trim() + ' ';
  let date = null; let time = null; let remind = null;
  const cut = (re) => { const m = t.match(re); if (m) t = t.replace(m[0], ' '); return m; };
  if (cut(/\s(?:нагадай|нагадати|нагадування)(?:\s+мені)?[,]?\s/i)) remind = 0;
  if (cut(/\sпіслязавтра[,]?\s/i)) date = addDays(today(), 2);
  else if (cut(/\sзавтра[,]?\s/i)) date = addDays(today(), 1);
  else if (cut(/\sсьогодні[,]?\s/i)) date = today();
  else {
    const m = cut(/\s(?:в|у|во)?\s?(понеділ\S*|вівтор\S*|серед\S*|четвер\S*|пʼ?ятниц\S*|п'ятниц\S*|субот\S*|неділ\S*)[,]?\s/i);
    if (m) {
      const w = m[1].toLowerCase(); const wd = WEEKDAYS.find(([k]) => w.startsWith(k))?.[1];
      if (wd !== undefined) { let d = new Date(); let n = (wd - d.getDay() + 7) % 7; if (n === 0) n = 7; date = addDays(today(), n); }
    }
  }
  const tm = cut(/\s(?:о|об)\s+(\d{1,2})(?:(?:[:.]|\s)(\d{2}))?(?:\s*год\S*)?[,]?\s/i) || cut(/\s(?:в|у)\s+(\d{1,2})[:.](\d{2})[,]?\s/i) || cut(/\s(\d{1,2})[:.](\d{2})[,]?\s/);
  if (tm) { const h = +tm[1]; const mi = +(tm[2] || 0); if (h < 24 && mi < 60) time = `${pad(h)}:${pad(mi)}`; }
  let title = t.replace(/\s+/g, ' ').trim().replace(/^[,.;:\s-]+|[,.;:\s-]+$/g, '');
  title = title.charAt(0).toUpperCase() + title.slice(1);
  if ((time || remind !== null) && !date) date = baseDate || today();
  if (time && remind === null) remind = 0;
  return { title, date, time, remind_minutes: remind };
}

function voiceTask(preset = {}) {
  const projOpts = projOptions();
  openSheet(`<h2>🎤 Справа голосом</h2>
    <div class="voice-box"><button class="voice-big" id="vBig" aria-label="Говорити">🎤</button>
      <div class="small muted">Натисніть і скажіть, наприклад:<br><b>«Завтра о 10 подзвонити постачальнику»</b></div></div>
    <div class="f"><label>Розпізнаний текст</label><textarea id="vText" placeholder="Тут зʼявиться текст — його можна виправити"></textarea></div>
    <div class="parsed" id="vParsed"></div>
    <div class="f"><label>Проєкт</label><select id="vProj">${Object.entries(projOpts).map(([k, l]) => `<option value="${esc(k)}" ${String(k) === String(preset.project_id || '') ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div>
    <button class="btn" id="vSave">Зберегти справу</button>`, (root) => {
    const ta = $('#vText', root); const big = $('#vBig', root);
    const preview = () => {
      const p = parseTaskText(ta.value);
      $('#vParsed', root).innerHTML = ta.value.trim() ? [
        `<span class="pill">✅ ${esc(p.title || '—')}</span>`,
        p.date ? `<span class="pill gray">📅 ${fDate(p.date)}</span>` : '<span class="pill gray">без дати</span>',
        p.time ? `<span class="pill gray">🕒 ${p.time}</span>` : '',
        p.remind_minutes !== null ? '<span class="pill blue">🔔 нагадаю</span>' : ''
      ].join('') : '';
    };
    ta.addEventListener('input', preview);
    big.addEventListener('click', () => dictate(ta, big, { onFinal: preview }));
    $('#vSave', root).addEventListener('click', async () => {
      const raw = ta.value.trim(); if (!raw) { toast('Скажіть або впишіть справу'); return; }
      const p = parseTaskText(raw);
      const data = { title: p.title || raw, priority: 'low', project_id: $('#vProj', root).value ? Number($('#vProj', root).value) : null };
      if (p.date) data.date = p.date;
      if (p.time) data.time = p.time;
      if (p.remind_minutes !== null) { data.remind_minutes = p.remind_minutes; ensurePushAsked(); }
      await create('tasks', data);
      toast(`Справу додано${p.date ? ' на ' + fDate(p.date) : ''}${p.time ? ' о ' + p.time : ''}`);
      back();
    });
    setTimeout(() => big.click(), 150);
  });
}

/* ================= Налаштування ================= */
async function openSettings() {
  const st = await pushStatus().catch(() => 'unsupported');
  const stLabel = { on: '<span class="pill green">увімкнено</span>', off: '<span class="pill gray">вимкнено</span>', denied: '<span class="pill red">заблоковано в браузері</span>', unsupported: '<span class="pill gray">недоступно</span>' }[st];
  const sound = ls.get('sound', 'chime');
  const theme = ls.get('theme', 'auto');
  openSheet(`
    <h2>⚙️ Налаштування</h2>
    <div class="card flat"><h3>🔔 Сповіщення ${stLabel}</h3>
      <p class="small muted" style="margin:0 0 10px">Нагадування про справи, контакти з лідами, оплати постачальникам і комуналку приходять із сервера, навіть коли додаток закритий.</p>
      ${isIOS() && !isStandalone() ? '<p class="small" style="color:var(--amber);font-weight:700">На iPhone сповіщення працюють лише у встановленому додатку: Safari → Поділитися → «На екран „Додому“».</p>' : ''}
      <div class="btns" style="margin-top:0">${st === 'on' ? '<button class="btn sm sec" id="pTest">Надіслати тест</button><button class="btn sm ghost" id="pOff">Вимкнути</button>' : '<button class="btn sm" id="pOn">Увімкнути на цьому пристрої</button>'}</div>
    </div>
    <div class="card flat"><h3>🎵 Звук нагадування</h3>
      <div class="f" style="margin-bottom:8px"><label>У відкритому додатку</label><div class="row"><select id="snd" class="grow" style="padding:11px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface)">${Object.entries(SOUNDS).map(([k, l]) => `<option value="${k}" ${k === sound ? 'selected' : ''}>${l}</option>`).join('')}</select><button class="btn sm sec" id="sndPlay">▶︎</button></div></div>
      <details class="small muted"><summary style="font-weight:700;cursor:pointer;color:var(--ink-2)">Як поставити власний звук для сповіщень на телефоні</summary>
        <p><b>Android:</b> встановіть додаток (Chrome → ⋮ → «Встановити додаток»). Потім: Налаштування телефону → Програми → <b>Mini CRM</b> → Сповіщення → категорія сповіщень → <b>Звук</b> → оберіть будь-яку мелодію, зокрема свою.</p>
        <p><b>iPhone:</b> iOS використовує системний звук для сповіщень вебзастосунків, змінити його окремо для Mini CRM не можна. Можна ввімкнути «Важливі сповіщення» у Фокусі для Mini CRM, щоб вони пробивалися в режимі «Не турбувати». Вибраний вище звук грає, коли додаток відкритий.</p>
      </details>
    </div>
    <div class="card flat"><h3>💱 Валюти</h3>
      <div class="f"><label>Облікова валюта (звіти, підсумки, борги)</label><div class="tog" id="curSel">${Object.entries(CUR_LABEL).map(([k, l]) => `<button data-v="${k}" class="${baseCode() === k ? 'active' : ''}">${l}</button>`).join('')}</div></div>
      <div class="f" style="margin-bottom:6px"><label>Валюта внесення за замовчуванням</label><div class="tog" id="curEntry">${Object.entries(CUR_LABEL).map(([k, l]) => `<button data-v="${k}" class="${entryCur() === k ? 'active' : ''}">${l}</button>`).join('')}</div></div>
      <p class="small muted" style="margin:0">Кожну суму можна внести в ₴, $ або € — вона перераховується за курсом НБУ на дату операції.${S.fx ? ` Сьогодні: $1 = ${fmtNum(S.fx.USD)} ₴, €1 = ${fmtNum(S.fx.EUR)} ₴.` : ''}</p></div>
    <div class="card flat"><h3>📋 Статті витрат</h3><button class="btn sm sec" id="catsSet">Додати / змінити статті</button></div>
    <div class="card flat"><h3>🎨 Тема</h3><div class="tog" id="theme">${[['auto', 'Авто'], ['light', 'Світла'], ['dark', 'Темна']].map(([k, l]) => `<button data-v="${k}" class="${theme === k ? 'active' : ''}">${l}</button>`).join('')}</div></div>
    <div class="card flat"><h3>🔐 Обліковий запис</h3>
      <form id="pwd"><div class="f"><label>Поточний пароль</label><input type="password" name="current" autocomplete="current-password"></div>
      <div class="f"><label>Новий пароль (мін. 10 символів)</label><input type="password" name="password" autocomplete="new-password"></div>
      <button class="btn sm sec" type="submit">Змінити пароль</button></form>
    </div>
    <div class="btns"><a class="btn ghost" href="/api/export">⬇️ Резервна копія (JSON)</a><button class="btn danger" id="logout">Вийти</button></div>
    <p class="hint" style="text-align:center">Mini CRM 2.0 · дані зберігаються на вашому сервері</p>
  `, (root) => {
    $('#pOn', root)?.addEventListener('click', async () => { if (await enablePush()) refreshTop(); });
    $('#pOff', root)?.addEventListener('click', async () => { await disablePush(); refreshTop(); });
    $('#pTest', root)?.addEventListener('click', async () => { const r = await api('POST', '/api/push/test'); toast(r.sent ? `Надіслано на пристроїв: ${r.sent}` : 'Немає підписаних пристроїв'); });
    $('#snd', root).addEventListener('change', (e) => { ls.set('sound', e.target.value); playSound(e.target.value); });
    $('#sndPlay', root).addEventListener('click', () => playSound($('#snd', root).value));
    $('#curSel', root).addEventListener('click', async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const r = await api('POST', '/api/settings', { currency: b.dataset.v });
      Object.assign(S.settings, r); render(); refreshTop(); toast('Облікову валюту змінено');
    });
    $('#curEntry', root).addEventListener('click', async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const r = await api('POST', '/api/settings', { entry_currency: b.dataset.v });
      Object.assign(S.settings, r); refreshTop(); toast('Валюту внесення змінено');
    });
    $('#catsSet', root).addEventListener('click', () => manageCategories());
    $('#theme', root).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; ls.set('theme', b.dataset.v); applyTheme(); $$('#theme button', root).forEach((x) => x.classList.toggle('active', x === b)); });
    $('#pwd', root).addEventListener('submit', async (e) => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(e.target).entries());
      await api('POST', '/api/account/password', d); e.target.reset(); toast('Пароль змінено');
    });
    $('#logout', root).addEventListener('click', async () => {
      await fetch('/logout', { method: 'POST', headers: { 'X-CSRF-TOKEN': CSRF }, credentials: 'same-origin' });
      location.href = '/login';
    });
  }, { reopen: openSettings });
}

function applyTheme() {
  const t = ls.get('theme', 'auto');
  if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = t;
}

/* ================= Старт ================= */
function openUrl(url) {
  const p = new URL(url, location.origin).searchParams;
  const tab = p.get('tab');
  if (tab) go(tab, p.get('sub') ? { sub: p.get('sub') } : {});
  if (p.get('task')) { const t = byId('tasks', p.get('task')); if (t) { if (t.date) { ui.taskDate = t.date; ui.taskView = 'day'; render(); } editTask(t); } }
  if (p.get('lead')) showLead(byId('leads', p.get('lead')));
}

$$('#tabbar button').forEach((b) => b.addEventListener('click', () => go(b.dataset.tab)));
$('#settingsBtn').addEventListener('click', openSettings);
$('#fab').addEventListener('click', fab);
$('#backBtn').addEventListener('click', () => { ui.projectId = null; render(); window.scrollTo(0, 0); });
// Системна кнопка «Назад» (Android, жест у браузері): спершу закриває вікна по одному, потім проєкт
window.addEventListener('popstate', () => {
  if (stack.length) { back(); if (stack.length) history.pushState({ sheet: true }, ''); return; }
  if (ui.projectId) { ui.projectId = null; render(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') back(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh().catch(() => {}); });
applyTheme();
['gesturestart', 'gesturechange'].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));

refresh().then(() => {
  if (location.search) { openUrl(location.href); history.replaceState(null, '', '/'); }
}).catch(() => { $('#view').innerHTML = '<div class="empty"><div class="e">📡</div>Немає звʼязку з сервером.<br><button class="btn sm sec" onclick="location.reload()" style="margin-top:12px">Спробувати ще</button></div>'; });
