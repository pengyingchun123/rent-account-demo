/* ========== 示例数据（仅用于教学演示） ========== */
const GAMES = [
  { id: 'lol', name: '英雄联盟' },
  { id: 'wzry', name: '王者荣耀' },
  { id: 'hpjy', name: '和平精英' },
  { id: 'genshin', name: '原神' },
  { id: 'valorant', name: '无畏契约' },
  { id: 'tft', name: '金铲铲之战' },
  { id: 'delta', name: '三角洲行动' }
];

const COUNT_LABEL = {
  lol: '皮肤数量',
  wzry: '皮肤数量',
  hpjy: '皮肤数量',
  genshin: '五星角色数量',
  valorant: '皮肤数量',
  tft: '小小英雄数量',
  delta: '皮肤数量'
};

const RENT_OPTIONS = [
  { days: 1, label: '1 天', rate: 1, note: '' },
  { days: 3, label: '3 天', rate: 0.95, note: '9.5 折' },
  { days: 7, label: '7 天', rate: 0.9, note: '9 折' },
  { days: 30, label: '30 天', rate: 0.8, note: '8 折' }
];

const ACCOUNTS = [
  { id: 'lol-01', game: 'lol', title: '钻石 II 账号，皮肤 150 个', rank: '钻石 II', server: '微信区', count: 150, price: 8, deposit: 200, rating: 99.2, rentCount: 326, listed: '2026-11-18', tags: ['实名认证', '长租优惠'] },
  { id: 'lol-02', game: 'lol', title: '大师段位账号，皮肤 210 个', rank: '大师', server: 'QQ区', count: 210, price: 25, deposit: 500, rating: 98.7, rentCount: 188, listed: '2026-11-25', tags: ['实名认证', '担保交易'] },
  { id: 'lol-03', game: 'lol', title: '黄金 I 账号，适合新手练习', rank: '黄金 I', server: '微信区', count: 68, price: 3, deposit: 80, rating: 97.5, rentCount: 512, listed: '2026-11-10', tags: ['实名认证'] },
  { id: 'wzry-01', game: 'wzry', title: '王者段位账号，皮肤 95 个', rank: '王者', server: '安卓区', count: 95, price: 12, deposit: 300, rating: 99.0, rentCount: 241, listed: '2026-11-22', tags: ['实名认证', '长租优惠'] },
  { id: 'wzry-02', game: 'wzry', title: '星耀 II 账号，英雄齐全', rank: '星耀 II', server: 'iOS区', count: 60, price: 5, deposit: 150, rating: 98.1, rentCount: 133, listed: '2026-11-28', tags: ['实名认证', '担保交易'] },
  { id: 'wzry-03', game: 'wzry', title: '最强王者账号，限定皮肤多', rank: '最强王者', server: '安卓区', count: 120, price: 30, deposit: 600, rating: 98.9, rentCount: 77, listed: '2026-12-01', tags: ['实名认证', '担保交易'] },
  { id: 'hpjy-01', game: 'hpjy', title: '皇冠段位账号，枪皮较多', rank: '皇冠', server: '安卓区', count: 80, price: 10, deposit: 250, rating: 97.8, rentCount: 156, listed: '2026-11-15', tags: ['实名认证', '长租优惠'] },
  { id: 'hpjy-02', game: 'hpjy', title: '王牌段位账号，载具皮肤齐', rank: '王牌', server: 'iOS区', count: 105, price: 18, deposit: 400, rating: 98.4, rentCount: 98, listed: '2026-11-27', tags: ['实名认证', '担保交易'] },
  { id: 'hpjy-03', game: 'hpjy', title: '钻石段位账号，新手友好', rank: '钻石', server: '安卓区', count: 45, price: 4, deposit: 100, rating: 96.9, rentCount: 260, listed: '2026-11-05', tags: ['实名认证'] },
  { id: 'genshin-01', game: 'genshin', title: '冒险等级 60，五星角色多', rank: '冒险等级 60', server: '亚服', count: 18, price: 15, deposit: 300, rating: 98.6, rentCount: 142, listed: '2026-11-20', tags: ['实名认证', '担保交易'] },
  { id: 'genshin-02', game: 'genshin', title: '冒险等级 55，日常养成方便', rank: '冒险等级 55', server: '欧服', count: 9, price: 6, deposit: 150, rating: 97.9, rentCount: 88, listed: '2026-11-30', tags: ['实名认证'] },
  { id: 'genshin-03', game: 'genshin', title: '冒险等级 45，新手开荒', rank: '冒险等级 45', server: '亚服', count: 5, price: 3, deposit: 80, rating: 96.5, rentCount: 210, listed: '2026-11-08', tags: ['实名认证', '长租优惠'] },
  { id: 'valorant-01', game: 'valorant', title: '钻石 3 账号，皮肤 60 个', rank: '钻石 3', server: '国服', count: 60, price: 6, deposit: 150, rating: 98.3, rentCount: 174, listed: '2026-11-19', tags: ['实名认证', '担保交易'] },
  { id: 'valorant-02', game: 'valorant', title: '超凡入圣账号，皮肤 110 个', rank: '超凡入圣', server: '国服', count: 110, price: 20, deposit: 400, rating: 98.8, rentCount: 92, listed: '2026-11-26', tags: ['实名认证', '担保交易'] },
  { id: 'valorant-03', game: 'valorant', title: '铂金 2 账号，适合新手', rank: '铂金 2', server: '国服', count: 35, price: 3, deposit: 80, rating: 97.1, rentCount: 231, listed: '2026-11-07', tags: ['实名认证'] },
  { id: 'tft-01', game: 'tft', title: '钻石 II 账号，小小英雄 120 个', rank: '钻石 II', server: '微信区', count: 120, price: 8, deposit: 200, rating: 98.5, rentCount: 147, listed: '2026-11-21', tags: ['实名认证', '长租优惠'] },
  { id: 'tft-02', game: 'tft', title: '大师段位账号，小小英雄 80 个', rank: '大师', server: 'QQ区', count: 80, price: 15, deposit: 300, rating: 97.6, rentCount: 66, listed: '2026-11-29', tags: ['实名认证', '担保交易'] },
  { id: 'tft-03', game: 'tft', title: '黄金 I 账号，适合练习阵容', rank: '黄金 I', server: '微信区', count: 45, price: 3, deposit: 80, rating: 96.8, rentCount: 198, listed: '2026-11-12', tags: ['实名认证'] },
  { id: 'delta-01', game: 'delta', title: '大师段位账号，皮肤 70 个', rank: '大师', server: '微信区', count: 70, price: 10, deposit: 250, rating: 98.0, rentCount: 115, listed: '2026-11-24', tags: ['实名认证', '长租优惠'] },
  { id: 'delta-02', game: 'delta', title: '传奇段位账号，皮肤 130 个', rank: '传奇', server: 'QQ区', count: 130, price: 22, deposit: 450, rating: 98.9, rentCount: 58, listed: '2026-12-01', tags: ['实名认证', '担保交易'] },
  { id: 'delta-03', game: 'delta', title: '精英 I 账号，适合入门', rank: '精英 I', server: '微信区', count: 25, price: 4, deposit: 100, rating: 96.7, rentCount: 176, listed: '2026-11-09', tags: ['实名认证'] }
];

/* ========== 工具函数 ========== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const param = key => new URLSearchParams(location.search).get(key);
const round = n => Math.round(n * 100) / 100;
const fmt = n => '¥' + (Number.isInteger(n) ? n : n.toFixed(2));
const gameName = id => (GAMES.find(g => g.id === id) || { name: '' }).name;
const findAccount = id => ACCOUNTS.find(a => a.id === id);

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};

function showMsg(el, type, html) {
  el.className = 'msg ' + type;
  el.innerHTML = html;
  el.hidden = false;
}

function accountCard(a) {
  const tags = a.tags.map(t => `<span class="tag">${t}</span>`).join('');
  return `
    <a class="acc" href="detail.html?id=${a.id}">
      <div class="acc-cover" data-game="${a.game}">${gameName(a.game)}</div>
      <div class="acc-body">
        <h3>${a.title}</h3>
        <p class="acc-meta">${a.rank} / ${a.server}</p>
        <div class="tags">${tags}</div>
        <div class="acc-foot">
          <span class="price">${fmt(a.price)}<small> / 天</small></span>
          <span class="rating">好评 ${a.rating}%</span>
        </div>
      </div>
    </a>`;
}

/* ========== 顶部导航 ========== */
function initHeader() {
  const page = document.body.dataset.page;
  $$('nav a[data-nav]').forEach(a => {
    if (a.dataset.nav === page) a.setAttribute('aria-current', 'page');
  });
}

/* ========== 首页 ========== */
function initIndex() {
  $('#featured').innerHTML = ['lol-01', 'wzry-01', 'hpjy-02', 'genshin-01']
    .map(findAccount)
    .map(accountCard)
    .join('');

  $('#homeSearch').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#homeQ').value.trim();
    location.href = 'list.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
}

/* ========== 账号列表 ========== */
function initList() {
  const gameIds = GAMES.map(g => g.id);
  const state = {
    game: gameIds.includes(param('game')) ? param('game') : 'all',
    q: param('q') || '',
    price: 'all',
    sort: 'rating'
  };

  const chipBox = $('#gameChips');
  const qInput = $('#q');
  const priceSel = $('#price');
  const sortSel = $('#sort');

  const chips = [{ id: 'all', name: '全部' }].concat(GAMES);
  chipBox.innerHTML = chips.map(g =>
    `<button type="button" class="chip" data-game="${g.id}" aria-pressed="${g.id === state.game}">${g.name}</button>`
  ).join('');
  qInput.value = state.q;

  const pricePass = {
    all: () => true,
    low: p => p <= 5,
    mid: p => p > 5 && p <= 15,
    high: p => p > 15
  };

  const sorters = {
    rating: (a, b) => b.rating - a.rating,
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    newest: (a, b) => (a.listed < b.listed ? 1 : -1)
  };

  function render() {
    const kw = state.q.trim().toLowerCase();
    const list = ACCOUNTS
      .filter(a => state.game === 'all' || a.game === state.game)
      .filter(a => pricePass[state.price](a.price))
      .filter(a => !kw || [a.title, a.rank, a.server, gameName(a.game)].join(' ').toLowerCase().includes(kw))
      .sort(sorters[state.sort]);

    $('#resultCount').textContent = `共 ${list.length} 个账号`;
    $('#resultGrid').innerHTML = list.map(accountCard).join('');
    $('#empty').hidden = list.length > 0;
  }

  chipBox.addEventListener('click', e => {
    const btn = e.target.closest('button[data-game]');
    if (!btn) return;
    state.game = btn.dataset.game;
    $$('button', chipBox).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    render();
  });
  qInput.addEventListener('input', () => {
    state.q = qInput.value;
    render();
  });
  priceSel.addEventListener('change', () => {
    state.price = priceSel.value;
    render();
  });
  sortSel.addEventListener('change', () => {
    state.sort = sortSel.value;
    render();
  });

  render();
}

/* ========== 账号详情与下单 ========== */
function initDetail() {
  const a = findAccount(param('id'));
  if (!a) {
    $('#detail').innerHTML = `
      <div class="empty">没有找到这个账号，可能已经下架。<br>
      <a class="sec-link" href="list.html">返回账号列表</a></div>`;
    return;
  }

  document.title = a.title + ' · 账号速租';

  const cover = $('#dCover');
  cover.dataset.game = a.game;
  cover.textContent = gameName(a.game);
  $('#dTitle').textContent = a.title;
  $('#dTags').innerHTML = a.tags.map(t => `<span class="tag">${t}</span>`).join('');

  $('#dSpec').innerHTML = [
    ['游戏', gameName(a.game)],
    ['段位 / 等级', a.rank],
    ['区服', a.server],
    [COUNT_LABEL[a.game], a.count],
    ['好评率', a.rating + '%'],
    ['已出租', a.rentCount + ' 次'],
    ['上架时间', a.listed]
  ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');

  $('#dOptions').innerHTML = RENT_OPTIONS.map((o, i) => `
    <label class="opt">
      <span><input type="radio" name="days" value="${o.days}" ${i === 0 ? 'checked' : ''}>${o.label}${o.note ? '（' + o.note + '）' : ''}</span>
      <span class="opt-price">${fmt(round(a.price * o.days * o.rate))}</span>
    </label>`).join('');

  const form = $('#orderForm');

  function selected() {
    const val = Number($('input[name="days"]:checked', form).value);
    const o = RENT_OPTIONS.find(x => x.days === val);
    const rent = round(a.price * o.days * o.rate);
    return { o, rent };
  }

  function updateSummary() {
    const { o, rent } = selected();
    $('#sDays').textContent = o.label;
    $('#sRent').textContent = fmt(rent);
    $('#sDeposit').textContent = fmt(a.deposit);
    $('#sTotal').textContent = fmt(round(rent + a.deposit));
  }

  form.addEventListener('change', updateSummary);
  updateSummary();

  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('#orderMsg');
    const user = store.get('user', null);

    if (!user) {
      const next = encodeURIComponent('detail.html' + location.search);
      showMsg(msg, 'err', `下单前请先 <a href="profile.html?next=${next}">登录</a>。`);
      return;
    }

    const orders = store.get('orders', []);
    const busy = orders.some(x => x.accountId === a.id && !['已完成', '已取消'].includes(x.status));
    if (busy) {
      showMsg(msg, 'err', '这个账号已有进行中的订单，归还后再下单。');
      return;
    }

    const { o, rent } = selected();
    orders.unshift({
      id: 'O' + Date.now(),
      accountId: a.id,
      title: a.title,
      game: gameName(a.game),
      days: o.days,
      rent: rent,
      deposit: a.deposit,
      total: round(rent + a.deposit),
      status: '待支付',
      time: new Date().toLocaleString('zh-CN', { hour12: false })
    });
    store.set('orders', orders);
    showMsg(msg, 'ok', '下单成功，请到 <a href="profile.html">个人中心</a> 完成支付。');
  });
}

/* ========== 个人中心：演示登录与订单 ========== */
const STATUS_STYLE = { '待支付': 'warn', '租用中': 'paid', '已完成': '', '已取消': '' };

function initProfile() {
  const user = store.get('user', null);
  if (user) {
    showAccount(user);
  } else {
    showLogin();
  }
}

function showLogin() {
  $('#loginPanel').hidden = false;

  $('#loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('#loginMsg');
    const phone = $('#phone').value.trim();
    const pwd = $('#pwd').value;

    if (!/^1\d{10}$/.test(phone)) {
      showMsg(msg, 'err', '请输入 11 位手机号。');
      return;
    }
    if (pwd.length < 6) {
      showMsg(msg, 'err', '密码至少 6 位。');
      return;
    }

    store.set('user', { phone: phone, nickname: '用户' + phone.slice(-4) });
    const next = param('next');
    const safe = next && !/^(https?:)?\/\//i.test(next) ? next : 'profile.html';
    location.href = safe;
  });
}

function showAccount(user) {
  $('#accountPanel').hidden = false;
  $('#welcome').textContent = `${user.nickname}，欢迎回来。`;

  $('#logout').addEventListener('click', () => {
    store.remove('user');
    location.reload();
  });

  $('#orderList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const orders = store.get('orders', []);
    const order = orders.find(x => x.id === btn.dataset.id);
    if (!order) return;

    const act = btn.dataset.act;
    if (act === 'pay' && order.status === '待支付') order.status = '租用中';
    if (act === 'cancel' && order.status === '待支付') order.status = '已取消';
    if (act === 'return' && order.status === '租用中') order.status = '已完成';

    store.set('orders', orders);
    renderOrders();
  });

  renderOrders();
}

function renderOrders() {
  const orders = store.get('orders', []);
  $('#noOrders').hidden = orders.length > 0;

  $('#orderList').innerHTML = orders.map(o => {
    const actions = {
      '待支付': `<button class="btn btn-ghost btn-inline" type="button" data-act="pay" data-id="${o.id}">模拟支付</button>
                 <button class="btn btn-ghost btn-inline" type="button" data-act="cancel" data-id="${o.id}">取消订单</button>`,
      '租用中': `<button class="btn btn-ghost btn-inline" type="button" data-act="return" data-id="${o.id}">确认归还</button>`
    }[o.status] || '';

    const done = o.status === '已完成' ? '<div class="order-meta">押金已原路退回（演示）</div>' : '';

    return `
      <div class="order">
        <div class="order-top">
          <strong>${o.title}</strong>
          <span class="status ${STATUS_STYLE[o.status]}">${o.status}</span>
        </div>
        <div class="order-meta">${o.game}，${o.days} 天，租金 ${fmt(o.rent)}，押金 ${fmt(o.deposit)}，合计 ${fmt(o.total)}</div>
        <div class="order-meta">下单时间 ${o.time}</div>
        ${done}
        ${actions ? `<div class="order-actions">${actions}</div>` : ''}
      </div>`;
  }).join('');
}

/* ========== 启动 ========== */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  const pages = {
    index: initIndex,
    list: initList,
    detail: initDetail,
    profile: initProfile
  };
  const init = pages[document.body.dataset.page];
  if (init) init();
});
