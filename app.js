/* 《第七次作业》交互与渲染 —— 原生 JS，无外部依赖 */
(function () {
  'use strict';

  var D = HW7.DATA;
  var CHAT = HW7.CHAT;
  var SAVE_KEY = 'hw7-save-v1';
  var END_KEY = 'hw7-endings-v1';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m];
    });
  };
  var linesHtml = function (arr, cls) {
    return arr.map(function (t) { return (cls ? '<p class="' + cls + '">' : '<p>') + esc(t) + '</p>'; }).join('');
  };

  /* ============ 图标 ============ */
  var ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.6"/><path d="M4 7.5l8 5.8 8-5.8"/></svg>',
    docs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4.5 4.5V21H7z"/><path d="M14 3v4.5h4.5"/><path d="M9.6 12h5M9.6 15.5h5"/></svg>',
    browser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9z"/></svg>',
    group: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h7A2.5 2.5 0 0 1 16 6.5v4A2.5 2.5 0 0 1 13.5 13H9l-3.5 3v-3.3A2.5 2.5 0 0 1 4 10.5z"/><path d="M8 16.5A2.5 2.5 0 0 0 10.5 19h2.6l2.4 2v-2.2A2.5 2.5 0 0 0 18 16.5v-3"/></svg>',
    notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="2.4"/><path d="M9 3.5v17M12.5 8.5h4M12.5 12h4M12.5 15.5h2.6"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L10.5 13.5"/><path d="M21 3l-6.4 18-4-7.4L3.2 9.4z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 4.5L20 16"/><path d="M20 20v-4h-4"/></svg>',
    clip: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 11.5l-8.2 8.2a5 5 0 0 1-7-7L13 4.5a3.4 3.4 0 0 1 4.8 4.8L9.6 17.5a1.8 1.8 0 0 1-2.5-2.5l7.2-7.2"/></svg>',
    expand: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    sms: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h16v10.5H9l-5 3.2z"/><path d="M8 10h8M8 13h5"/></svg>',
    titleShortcut: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h9l3.5 3.5v13.5H6z"/><path d="M9.5 9h5M9.5 12.5h5M9.5 16h3"/></svg>',
    forward: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    home: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6.5 10v9h11v-9"/></svg>'
  };

  function mascot(cls) {
    return '<svg class="mascot ' + (cls || '') + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<path d="M25 17c-4-6 2-12 7-12 3 0 5 2 6 4 2-2 7-2 9 1 2 3 0 7-2 8z" fill="#ffb86b"/>' +
      '<path d="M14 31c0-10 8-17 18-17s18 7 18 17c0 4-2 7-5 9l4 11c2 6-5 11-17 11s-19-5-17-11l4-11c-3-2-5-5-5-9z" fill="#ff9a55"/>' +
      '<ellipse cx="23" cy="31" rx="5" ry="3" fill="#ffd2a1" opacity=".75"/>' +
      '<ellipse cx="41" cy="31" rx="5" ry="3" fill="#ffd2a1" opacity=".75"/>' +
      '<circle cx="25" cy="33" r="2.7" fill="#2b1a10"/><circle cx="39" cy="33" r="2.7" fill="#2b1a10"/>' +
      '<circle cx="26" cy="32.2" r=".9" fill="#fff"/><circle cx="40" cy="32.2" r=".9" fill="#fff"/>' +
      '<path d="M27.5 40c2.5 2.6 6.5 2.6 9 0" stroke="#2b1a10" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  }

  function deskMark() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="5" fill="#ff8a4c"/><rect x="5" y="7" width="14" height="10" rx="2.5" fill="#1b1327"/><path d="M8.5 11l2.6 2.2-2.6 2.2" fill="none" stroke="#ffb86b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5 15.4h3.6" stroke="#fff3df" stroke-width="1.8" stroke-linecap="round"/></svg>';
  }

  /* ============ 状态 ============ */
  function defaultState() {
    return {
      v: 2, started: false, app: null,
      flags: {}, seenClues: [], newClues: false,
      readEmails: [], emailId: null, headersOpen: {},
      docsTab: 'body', sampleRan: false,
      chat: [], chatDraft: '', chatThinking: false,
      browser: { tabs: [{ page: 'search', thread: null, query: '', history: [{ page: 'search', thread: null, query: '' }], hIndex: 0 }], active: 0 },
      group: { thread: 'group', asked: [], log: [], thinking: false },
      notesHintOpen: false,
      modal: null,
      ending: null,
      showTruth: false,
      /* Windows 登录锁屏 */
      unlocked: false, lockAttempts: 0,
      /* 实验七在线作答 */
      quiz: { answers: [null, null, null], graded: false, passed: false, attempts: 0, wrongCount: [0, 0, 0], hintShown: [false, false, false] },
      /* 智教教师工作台登录 */
      consoleAttempts: 0, consoleDraftUser: '', consoleAuthed: false,
      /* 短信 · 110 */
      sms: { party: null, place: null, evidence: null, openField: null }, autoSmsShown: false,
      /* 窗口与桌面图标（不持久化） */
      startOpen: false, iconSelected: null, minimized: false, maximized: false
    };
  }
  var state = defaultState();
  var seenEndings = [];

  function loadState() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      var def = defaultState();
      var s = Object.assign(def, p);
      /* 浏览器多标签迁移：旧存档是单页结构，转成一个标签 */
      var btabs = [];
      if (p.browser && Array.isArray(p.browser.tabs) && p.browser.tabs.length) {
        btabs = p.browser.tabs.map(function (t) {
          var page = t.page || 'search', thread = t.thread || null, query = t.query || '';
          var hist = (Array.isArray(t.history) && t.history.length) ? t.history.map(function (h) { return { page: h.page || 'search', thread: h.thread || null, query: h.query || '' }; }) : [{ page: page, thread: thread, query: query }];
          var hi = typeof t.hIndex === 'number' ? Math.min(Math.max(t.hIndex, 0), hist.length - 1) : hist.length - 1;
          return { page: page, thread: thread, query: query, history: hist, hIndex: hi };
        });
      } else if (p.browser) {
        var op = p.browser.page || 'search', ot = p.browser.thread || null, oq = p.browser.query || '';
        btabs = [{ page: op, thread: ot, query: oq, history: [{ page: op, thread: ot, query: oq }], hIndex: 0 }];
      } else {
        btabs = [{ page: 'search', thread: null, query: '', history: [{ page: 'search', thread: null, query: '' }], hIndex: 0 }];
      }
      var bactive = (p.browser && typeof p.browser.active === 'number') ? p.browser.active : 0;
      if (bactive < 0 || bactive >= btabs.length) bactive = 0;
      s.browser = { tabs: btabs, active: bactive };
      s.sms = Object.assign({ party: null, place: null, evidence: null, openField: null }, p.sms || {});
      if (typeof s.autoSmsShown !== 'boolean') s.autoSmsShown = false;
      s.group = Object.assign({ thread: 'group', asked: [], log: [], thinking: false }, p.group || {});
      if (['group', 'lin', 'shen'].indexOf(s.group.thread) === -1) s.group.thread = 'group';
      s.flags = p.flags || {};
      s.chat = p.chat || [];
      var qdef = { answers: [null, null, null], graded: false, passed: false, attempts: 0, wrongCount: [0, 0, 0], hintShown: [false, false, false] };
      s.quiz = Object.assign(qdef, p.quiz || {});
      s.quiz.answers = (Array.isArray(s.quiz.answers) && s.quiz.answers.length === 3) ? s.quiz.answers : [null, null, null];
      s.quiz.wrongCount = (Array.isArray(s.quiz.wrongCount) && s.quiz.wrongCount.length === 3) ? s.quiz.wrongCount : [0, 0, 0];
      s.quiz.hintShown = (Array.isArray(s.quiz.hintShown) && s.quiz.hintShown.length === 3) ? s.quiz.hintShown : [false, false, false];
      s.chatThinking = false;
      s.group.thinking = false;
      s.modal = null;
      s.ending = null;
      s.startOpen = false; s.iconSelected = null; s.minimized = false; s.maximized = false;
      if (typeof s.unlocked !== 'boolean') s.unlocked = false;
      if (typeof s.lockAttempts !== 'number') s.lockAttempts = 0;
      if (typeof s.consoleAttempts !== 'number') s.consoleAttempts = 0;
      if (typeof s.consoleDraftUser !== 'string') s.consoleDraftUser = '';
      if (typeof s.consoleAuthed !== 'boolean') s.consoleAuthed = false;
      return s;
    } catch (e) { return null; }
  }
  function loadEndings() {
    try { var a = JSON.parse(localStorage.getItem(END_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function save() {
    try {
      var tmp = Object.assign({}, state, { chatThinking: false, modal: null, ending: null, startOpen: false, iconSelected: null, minimized: false, maximized: false });
      tmp.group = Object.assign({}, state.group, { thinking: false });
      localStorage.setItem(SAVE_KEY, JSON.stringify(tmp));
    } catch (e) { /* 隐私模式下静默失败 */ }
  }

  function appMeta(id) {
    for (var i = 0; i < D.apps.length; i++) if (D.apps[i].id === id) return D.apps[i];
    return D.apps[0];
  }
  function unreadCount() {
    return D.emails.filter(function (m) { return m.unread && state.readEmails.indexOf(m.id) === -1; }).length;
  }
  function isReady() {
    var ok = true;
    D.coreClues.forEach(function (cid) {
      var c = D.clues.filter(function (x) { return x.id === cid; })[0];
      if (!c || !state.flags[c.flag]) ok = false;
    });
    return ok;
  }
  function coreCount() {
    return D.coreClues.filter(function (cid) {
      var c = D.clues.filter(function (x) { return x.id === cid; })[0];
      return c && state.flags[c.flag];
    }).length;
  }

  /* ============ 提示条 ============ */
  function toast(msg, kind) {
    var wrap = $('#toastWrap');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.textContent = msg;
    wrap.appendChild(el);
    while (wrap.children.length > 3) wrap.removeChild(wrap.firstChild);
    setTimeout(function () { el.classList.add('out'); }, 3200);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3600);
  }

  /* 记录标记 + 自动收集线索 + 提示 */
  function mark(patch) {
    var wasReady = isReady();
    var newly = [];
    Object.keys(patch || {}).forEach(function (k) {
      if (patch[k] && !state.flags[k]) state.flags[k] = patch[k];
    });
    D.clues.forEach(function (c) {
      if (state.flags[c.flag] && state.seenClues.indexOf(c.id) === -1) {
        state.seenClues.push(c.id);
        newly.push(c);
      }
    });
    if (newly.length) {
      state.newClues = true;
      newly.forEach(function (c) { toast('已记入调查笔记 · ' + c.title); });
      if (!wasReady && isReady()) {
        if (!state.autoSmsShown) {
          state.autoSmsShown = true;
          setTimeout(function () {
            if (state.ending || !isReady() || !state.unlocked) return;
            state.modal = 'sms-confirm'; state.startOpen = false; state.sms.openField = null;
            renderDock(); renderOverlay(); save();
            toast('已收集全部线索 · 是否选择报警', 'gold');
          }, 1500);
        }
      }
    }
    save();
  }

  /* ============ 外壳 ============ */
  function winLogoSvg(cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="9" height="9" rx="1.2" fill="#4da3ff"/><rect x="13" y="2" width="9" height="9" rx="1.2" fill="#3b8df2"/><rect x="2" y="13" width="9" height="9" rx="1.2" fill="#3b8df2"/><rect x="13" y="13" width="9" height="9" rx="1.2" fill="#2f7fe0"/></svg>';
  }
  var TRAY_WIFI = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9.5a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0M9.3 16.4a4.2 4.2 0 0 1 5.4 0"/><circle cx="12" cy="19.4" r="1.4" fill="currentColor" stroke="none"/></svg>';
  var TRAY_VOL = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.4a8 8 0 0 1 0 11.2"/></svg>';

  function renderAll() {
    var desk = $('#desktop');
    desk.dataset.app = state.app || 'desktop';
    var win = $('#window');
    var showWin = !!state.app && !state.minimized;
    if (!showWin) {
      if (win) win.style.display = 'none';
    } else {
      if (win) { win.style.display = ''; win.classList.toggle('maximized', !!state.maximized); }
      var m = appMeta(state.app);
      $('#winTitle').textContent = m.name;
      var meta = m.sub;
      if (state.app === 'browser') { var t = curTab(); meta = (PAGE_TITLE[t.page] || '浏览器') + ' · 校园网'; }
      $('#winMeta').textContent = meta;
      var wi = $('#winAppIco');
      if (wi) wi.innerHTML = '<span class="icon-box icon-' + state.app + '">' + (state.app === 'shabao' ? mascot('win-mascot') : (ICON[state.app] || '')) + '</span>';
      renderApp();
    }
    var gb = $('#goalBar');
    if (gb) { gb.style.display = showWin ? '' : 'none'; if (showWin) gb.innerHTML = '<span class="goal-k">当前目标</span><span class="goal-t">' + esc(getNextHint()) + '</span><button type="button" class="goal-btn" data-action="open-app" data-app-id="notes">笔记</button>'; }
    var dn = $('#deskNote'); if (dn) dn.style.display = showWin ? 'none' : '';
    var dg = $('#deskGoal'); if (dg && !showWin) dg.textContent = getNextHint();
    renderDeskIcons();
    renderDock();
  }

  function renderDeskIcons() {
    var wrap = $('#deskIcons');
    if (!wrap) return;
    var html = D.apps.map(function (a) {
      var ico = a.id === 'shabao' ? mascot('dock-mascot') : ICON[a.id];
      var sel = state.iconSelected === a.id ? ' selected' : '';
      return '<button class="desk-icon' + sel + '" data-action="desk-icon" data-id="' + a.id + '" title="双击打开 · ' + esc(a.name) + '"><span class="icon-box icon-' + a.id + '">' + ico + '</span><span class="desk-icon-label">' + esc(a.name) + '</span></button>';
    }).join('');
    if (isReady()) {
      html += '<button class="desk-icon sms-desk-icon' + (state.iconSelected === 'sms' ? ' selected' : '') + '" data-action="desk-icon" data-id="sms" title="双击打开 · 短信 110"><span class="icon-box icon-sms">' + ICON.sms + '</span><span class="desk-icon-label">短信 · 110</span></button>';
    }
    html += '<a class="desk-icon intro-shortcut" href="index.html" title="回到标题页"><span class="icon-box icon-intro">' + ICON.titleShortcut + '</span><span class="desk-icon-label">序章</span></a>';
    wrap.innerHTML = html;
  }

  function openDeskIcon(id) {
    if (id === 'sms') { state.iconSelected = null; openSms(); return; }
    setApp(id);
  }

  /* Windows 任务栏 + 开始菜单 */
  function renderDock() {
    var dock = $('#dock');
    if (!dock) return;
    var unread = unreadCount();
    var apps = D.apps.map(function (a) {
      var badge = '';
      if (a.id === 'mail' && unread > 0) badge = '<i class="badge">' + unread + '</i>';
      if (a.id === 'notes' && state.newClues) badge = '<i class="badge dot"></i>';
      var ico = a.id === 'shabao' ? mascot('dock-mascot') : ICON[a.id];
      return '<button class="dock-item task-btn' + (state.app === a.id ? ' active' : '') + '" data-action="open-app" data-app-id="' + a.id + '" aria-label="' + esc(a.name) + '" title="' + esc(a.name) + '">' +
        '<span class="icon-box icon-' + a.id + '">' + ico + badge + '</span>' +
        '<span class="dock-label">' + esc(a.name) + '</span></button>';
    }).join('');
    var startMenu = '';
    if (state.startOpen) {
      var smApps = D.apps.map(function (a) {
        var ico = a.id === 'shabao' ? mascot('dock-mascot') : ICON[a.id];
        return '<button class="sm-app" data-action="open-app" data-app-id="' + a.id + '"><span class="icon-box icon-' + a.id + '">' + ico + '</span><span>' + esc(a.name) + '</span></button>';
      }).join('');
      startMenu = '<div class="start-menu" role="menu" aria-label="开始菜单">' +
        '<div class="sm-head"><span class="sm-avatar">我</span><div><b>本科生</b><span>2023040117 · 计算机学院</span></div></div>' +
        '<div class="sm-title">已固定</div><div class="sm-grid">' + smApps + '</div>' +
        '<div class="sm-foot"><a class="sm-link" href="index.html">序章 · 标题页</a><button class="sm-link" data-action="open-restart">重新开始调查</button></div>' +
        '</div>';
    }
    dock.innerHTML = startMenu +
      '<div class="tb-left"><button class="tb-start' + (state.startOpen ? ' on' : '') + '" data-action="tb-start" aria-label="开始" title="开始">' + winLogoSvg('tb-winlogo') + '</button>' +
      '<button class="tb-search" data-action="tb-search" title="搜索"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><span>搜索</span></button></div>' +
      '<div class="tb-apps">' + apps + '</div>' +
      '<div class="tb-right"><span class="tb-tray-ico" title="已连接校园网">' + TRAY_WIFI + '</span><span class="tb-tray-ico" title="音量">' + TRAY_VOL + '</span>' +
      '<div class="tb-clock" title="2026年12月17日 星期四"><b>23:47</b><span>2026/12/17</span></div>' +
      '<a class="tb-enter" href="index.html" title="回到标题页">序章</a></div>';
  }

  function renderApp() {
    var body = $('#winbody');
    var html = '';
    switch (state.app) {
      case 'mail': html = renderMail(); break;
      case 'docs': html = renderDocs(); break;
      case 'shabao': html = renderShabao(); break;
      case 'browser': html = renderBrowser(); break;
      case 'group': html = renderGroup(); break;
      case 'notes': html = renderNotes(); break;
      default: html = renderMail();
    }
    body.innerHTML = html;
    afterRender();
  }

  function afterRender() {
    if (state.app === 'shabao') {
      var sc = $('.chat-scroll');
      if (sc) sc.scrollTop = sc.scrollHeight;
      var inp = $('#chatInput');
      if (inp) { inp.value = state.chatDraft || ''; }
    }
    if (state.app === 'group') {
      var gs = $('.group-scroll');
      if (gs) gs.scrollTop = gs.scrollHeight;
    }
    if (state.app === 'browser') window.scrollTo(0, 0);
  }

  function keepScroll(fn) {
    var sc = $('.app-scroll');
    var top = sc ? sc.scrollTop : 0;
    fn();
    var sc2 = $('.app-scroll');
    if (sc2) sc2.scrollTop = top;
  }

  /* ============ 应用：邮箱 ============ */
  function renderMail() {
    var unread = unreadCount();
    var list = D.emails.map(function (m) {
      var isRead = !m.unread || state.readEmails.indexOf(m.id) !== -1;
      return '<button class="mail-row' + (isRead ? '' : ' unread') + (state.emailId === m.id ? ' sel' : '') + '" data-action="open-email" data-id="' + m.id + '">' +
        '<span class="mail-avatar">' + (m.id === 'mnotice' ? '教' : '沈') + '</span>' +
        '<span class="mail-main"><span class="mail-from">' + esc(m.from) + (isRead ? '' : '<i class="unread-dot"></i>') + '</span>' +
        '<span class="mail-subject">' + esc(m.subject) + '</span>' +
        '<span class="mail-prev">' + esc(m.preview) + '</span></span>' +
        '<span class="mail-time">' + esc(m.time) + '</span></button>';
    }).join('');

    if (!state.emailId) {
      return '<div class="app mail-app"><div class="app-scroll">' +
        '<div class="mail-head"><div><h2>收件箱</h2><p>' + (unread ? '有 ' + unread + ' 封未读邮件' : '没有未读邮件') + ' · shenzhiyuan@jsu.edu.cn</p></div><span class="pill pill-ghost">' + ICON.refresh + ' 已同步</span></div>' +
        '<div class="mail-list">' + list + '</div>' +
        '<p class="mail-footnote">StudyDesk Mail · 校园邮箱服务</p>' +
        '</div></div>';
    }
    var m = D.emails.filter(function (x) { return x.id === state.emailId; })[0] || D.emails[0];
    var headOpen = !!state.headersOpen[m.id];
    var at = (m.attachments || []).map(function (a) {
      return '<button class="attach" data-action="open-attachment" data-kind="' + a.action + '" data-id="' + m.id + '"><span class="attach-ico">' + (a.action === 'doc' ? 'PDF' : a.action === 'zip' ? 'ZIP' : 'PDF') + '</span><span><b>' + esc(a.name) + '</b><i>' + esc(a.size) + '</i></span></button>';
    }).join('');
    var headers = headOpen ? '<div class="mail-headers">' + (m.headers || []).map(function (h) {
      var hi = h[0] === '实际发件人' ? ' class="hl"' : '';
      return '<div' + hi + '><span>' + esc(h[0]) + '</span><b>' + esc(h[1]) + '</b></div>';
    }).join('') + '</div>' : '';
    return '<div class="app mail-app"><div class="app-scroll">' +
      '<div class="mail-detail-top"><button class="btn-ghost" data-action="mail-back">' + ICON.back + ' 收件箱</button>' +
      '<button class="btn-ghost" data-action="toggle-headers" data-id="' + m.id + '">' + (headOpen ? '收起发件信息' : '查看发件信息') + '</button></div>' +
      '<article class="mail-card"><h2 class="mail-title">' + esc(m.subject) + '</h2>' +
      '<div class="mail-meta"><span class="mail-avatar big">' + (m.id === 'mnotice' ? '教' : '沈') + '</span><div><b>' + esc(m.from) + '</b><span>&lt;' + esc(m.email) + '&gt;</span><div class="mail-tos">发至：我 · ' + esc(m.time) + '</div></div></div>' +
      headers +
      '<div class="mail-body">' + linesHtml(m.body) + '</div>' +
      (m.autoNote ? '<div class="mail-auto">' + esc(m.autoNote) + '</div>' : '') +
      (at ? '<div class="mail-attach"><div class="mail-attach-label">' + ICON.clip + ' 附件（' + (m.attachments || []).length + '）</div><div class="attach-row">' + at + '</div></div>' : '') +
      '</article></div></div>';
  }

  /* ============ 应用：作业文件 ============ */
  var STARTER = {
    'irgen.py': [
      '# lab7_starter/irgen.py',
      '# 《编译原理》实验七：中间代码生成（三地址码）',
      '# 助教提示：先读指导书，再动 TODO。',
      '',
      'from lexer import scan, Token',
      '',
      'class IRGen:',
      '    def __init__(self):',
      '        self.code = []',
      '        self.temp = 0',
      '',
      '    def emit(self, op, arg1, arg2=None, result=None):',
      '        # TODO(1): 生成一条三地址码并返回结果名',
      '        pass',
      '',
      '    def patch(self, targets, label):',
      '        # TODO(2): 回填列表，处理 while 的回边',
      '        pass',
      '',
      '    def expr(self, node):',
      '        # TODO(3): 按优先级生成 + - * / 的中间代码',
      '        pass',
      '',
      '    def stmt(self, node):',
      '        # TODO(4): if-else / while 的控制流翻译',
      '        pass',
      '',
      '# ===== 私人备注（发布前请删除）=====',
      '# 第七次作业不是我出的。',
      '# 查查这份指导书是谁改的。',
      '# 然后去江大心声，搜“微光”。'
    ].join('\n'),
    'lexer.py': [
      '# lab7_starter/lexer.py',
      'KEYWORDS = {"if", "else", "while", "print", "var"}',
      'OPS = ["+", "-", "*", "/", ":=", "<", ">", "(", ")", "{", "}", ";"]',
      '',
      'def scan(src):',
      '    # TODO(0): 识别标识符、十进制整数、运算符与括号',
      '    raise NotImplementedError("请补全词法扫描")'
    ].join('\n'),
    'sample7.sbc': [
      '// 实验七 样例程序 sample7.sbc',
      'a := 3;',
      'b := 7;',
      'while (a < b) {',
      '    a := a + 1;',
      '    b := b - 1;',
      '}',
      'print(a * b);'
    ].join('\n'),
    'README.md': [
      '# lab7_starter',
      '运行：python irgen.py sample7.sbc',
      '',
      '只需补全 irgen.py 与 lexer.py 中的 TODO。',
      '不要修改 sample7.sbc。',
      '',
      '样例输出应为 25。',
      '提交前请阅读指导书中的全部要求。'
    ].join('\n')
  };

  function renderDocs() {
    var tab = state.docsTab || 'body';
    var tabs = [['body', '正文'], ['quiz', '作答'], ['comments', '批注', '3'], ['props', '属性'], ['files', '附件', '2']];
    var tabHtml = tabs.map(function (t) {
      var extra = t[2] ? '<i>' + t[2] + '</i>' : '';
      var isNew = (t[0] === 'quiz' && !state.flags.quizPassed) || (t[0] === 'files' && !state.flags.irgenFound);
      if (isNew) extra += '<i class="tab-new">新</i>';
      return '<button class="doc-tab' + (tab === t[0] ? ' active' : '') + '" data-action="doc-tab" data-tab="' + t[0] + '">' + t[1] + extra + '</button>';
    }).join('');

    var content = '';
    if (tab === 'body') content = docBody();
    else if (tab === 'quiz') content = docQuiz();
    else if (tab === 'comments') content = docComments();
    else if (tab === 'props') content = docProps();
    else content = docFiles();

    return '<div class="app docs-app">' +
      '<div class="doc-toolbar"><div class="doc-name"><span class="pdf-ico">PDF</span><span><b>实验七_实验指导书.pdf</b><i>只读 · 1.2 MB</i></span></div>' +
      '<span class="doc-mode-note">' + (tab === 'body' ? '正文 · 只读' : tab === 'quiz' ? '实验七 · 在线作答' : tab === 'comments' ? '批注' : tab === 'props' ? '文件属性' : '附件预览') + '</span></div>' +
      '<div class="doc-tabs">' + tabHtml + '</div>' +
      '<div class="app-scroll docs-scroll' + (tab === 'body' ? ' paper-bg' : '') + '">' + content + '</div>' +
      '<div class="doc-footbar"><span>指导书由课程组发布 · 截止 12 月 20 日 23:59</span><button class="btn primary" data-action="open-submit">提交实验七 ' + ICON.arrow + '</button></div>' +
      '</div>';
  }

  function docBody() {
    var sampleArea;
    if (!state.flags.shabaoRan) {
      sampleArea = '<div class="sample-hint"><span class="sh-ico">?</span><span>样例好像有点眼熟……</span><button class="sh-btn" type="button" data-action="ask-shabao-sample">要不试试用「沙包」帮你做</button></div>';
    } else {
      sampleArea = '<div class="run-row"><button class="btn small" type="button" data-action="run-sample">▶ 运行样例（starter）</button>' + (state.sampleRan ? '<span class="run-note">输出：<b>25</b>　—— 与批注一致，和沙包的 16 不一样</span>' : '') + '</div>' +
        (state.sampleRan ? '<pre class="term-block"><span class="term-dim">$ python irgen.py sample7.sbc</span>\nt1 := 3\nt2 := 7\nL1: if t1 &gt;= t2 goto L2\nt1 := t1 + 1\nt2 := t2 - 1\ngoto L1\nL2: t3 := t1 * t2\nprint t3\n<span class="term-ok">25</span></pre>' : '');
    }
    return '<div class="paper">' +
      '<div class="paper-head"><div class="paper-school">江州大学 · 计算机科学与技术学院</div><div class="paper-kicker">《编译原理》实验指导书</div>' +
      '<h1>实验七　中间代码生成</h1><div class="paper-sub">2026—2027 学年 第一学期 · 适用专业：计算机科学与技术 · 4 学时</div></div>' +
      '<h2>一、实验目的</h2>' +
      '<p>掌握语法制导翻译的基本思想；理解三地址码的生成过程；掌握布尔表达式的短路翻译与回填（patch）技术。</p>' +
      '<h2>二、实验内容</h2>' +
      '<div class="task"><b>任务一　词法扫描补全</b><p>在 starter 代码框架中补全 scan()，识别标识符、十进制整数、运算符 + - * / 与括号，输出 Token 流。</p></div>' +
      '<div class="task"><b>任务二　表达式中间代码生成</b><p>为含 + - * / 与括号的算术表达式生成三地址码。运算优先级：括号 &gt; 乘除 &gt; 加减。</p></div>' +
      '<div class="task"><b>任务三　控制流语句翻译</b><p>为 if-else 与 while 语句生成三地址码，并填写回填列表 patch。注意 while 的出口回填顺序。</p></div>' +
      '<h2>三、样例</h2>' +
      '<p>样例程序 sample7.sbc：</p>' +
      '<pre class="code-block"><code>a := 3;\nb := 7;\nwhile (a &lt; b) {\n    a := a + 1;\n    b := b - 1;\n}\nprint(a * b);</code></pre>' +
      '<p>运行样例并给出最终输出（三地址码解释执行结果）。</p>' +
      sampleArea +
      '<h2>四、提交要求</h2>' +
      '<ol class="paper-list"><li>将 starter 中的 TODO 补全，保证样例通过；</li><li>实验报告命名：学号_姓名_实验七.pdf；</li><li>12 月 20 日 23:59 前提交至教学平台，逾期扣分。</li></ol>' +
      '<div class="paper-foot"><span>江州大学计算机学院 · 编译原理课程组</span><span class="paper-auto">生成时间 2026-12-17 03:17:42 · 沙包智慧助教 · 课程自动发布</span></div>' +
      '</div>';
  }

  var DOC_COMMENTS = [
    { by: '沈知远', role: '作者', quote: '标题「实验七 中间代码生成」', text: '我出到实验六就停了。这第七次，不是我出的。', tone: 'shen' },
    { by: '沈知远', role: '作者', quote: '任务三「控制流语句翻译」', text: '别在题目里找了。看第三题——附件里的 irgen.py，最后几行。', tone: 'shen' },
    { by: '沙包智教 · 质量审校', role: '自动审校', quote: '页脚「课程自动发布」', text: '已审校，条款合规，可自动发布。', tone: 'ai' }
  ];
  function docComments() {
    return '<div class="doc-pane"><div class="pane-head"><h3>批注</h3><p>共 3 条 · 修订模式：显示全部作者</p></div>' +
      DOC_COMMENTS.map(function (c) {
        return '<div class="comment-card ' + c.tone + '"><div class="comment-quote">' + esc(c.quote) + '</div>' +
          '<div class="comment-body">' + esc(c.text) + '</div>' +
          '<div class="comment-meta"><span class="cdot"></span><b>' + esc(c.by) + '</b><span>' + esc(c.role) + '</span></div></div>';
      }).join('') +
      '<p class="pane-note">提示：批注里提到的文件在「附件」里。</p></div>';
  }
  function docProps() {
    var rows = [
      ['文件名', '实验七_实验指导书.pdf'],
      ['文件大小', '1.2 MB（1,258,240 字节）'],
      ['标题', '实验七 中间代码生成'],
      ['作者', '沈知远'],
      ['教师工号', 'SZY-0707'],
      ['最后修改者', '沙包智教 · 教研中心'],
      ['创建时间', '2026-11-24 03:17:42'],
      ['修改时间', '2026-12-17 03:17:42'],
      ['修订次数', '7'],
      ['生成工具', '沙包智慧助教 v2.4（自动发布）'],
      ['自定义属性', 'template=shenzy_course_v3 · auto_publish=true · reviewer=SB-EDU']
    ];
    return '<div class="doc-pane"><div class="pane-head"><h3>文件属性</h3><p>实验七_实验指导书.pdf · 详细信息</p></div>' +
      '<div class="prop-table">' + rows.map(function (r, i) {
        var hl = (r[0] === '最后修改者' || r[0] === '生成工具' || r[0] === '修改时间' || r[0] === '教师工号') ? ' hl' : '';
        return '<div class="prop-row' + hl + '"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>';
      }).join('') + '</div></div>';
  }
  function docFiles() {
    var order = ['README.md', 'sample7.sbc', 'irgen.py', 'lexer.py'];
    var marker = '# ===== 私人备注';
    return '<div class="doc-pane"><div class="pane-head"><h3>lab7_starter.zip</h3><p>4 个文件 · 解压后 38 KB · 只读预览</p></div>' +
      order.map(function (name) {
        var code = STARTER[name];
        var lineCount = code.split('\n').length;
        if (name === 'irgen.py') {
          var idx = code.indexOf(marker);
          if (idx !== -1) {
            var pre = code.slice(0, idx).replace(/\n+$/, '');
            var secret = code.slice(idx);
            var secretLines = secret.split('\n').length;
            return '<div class="file-card irgen-card"><div class="file-head"><span class="file-dot"></span><b>irgen.py</b>' +(!state.flags.irgenFound ? '<em class="new-pill">末尾有折叠</em>' : '') + '<i>' + lineCount + ' 行 · 任务三</i></div>' +
              '<pre class="file-code"><code>' + esc(pre) + '</code></pre>' +
              (state.irgenOpen ? '<pre class="file-code secret-code"><code>' + esc(secret) + '</code></pre>' : '<button class="irgen-more" type="button" data-action="expand-irgen"><span>⋯</span> 文件末尾还有 ' + secretLines + ' 行被折叠 · 点击展开</button>') +
              '</div>';
          }
        }
        return '<div class="file-card"><div class="file-head"><span class="file-dot"></span><b>' + esc(name) + '</b><i>' + lineCount + ' 行</i></div><pre class="file-code"><code>' + esc(code) + '</code></pre></div>';
      }).join('') + '</div>';
  }
  function expandIrgen() {
    state.irgenOpen = true;
    mark({ irgenFound: true });
    renderAll();
    var el = $('.secret-code');
    if (el && el.scrollIntoView) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
  }

  /* ---------- 作业文件 · 在线作答（代码生成选择题） ---------- */
  function docQuiz() {
    var qs = D.quiz.questions;
    var st = state.quiz || {};
    var answers = st.answers || [null, null, null];
    var graded = !!st.graded;
    var passed = !!st.passed;
    var unanswered = answers.filter(function (a) { return a === null || a === undefined; }).length;
    var cards = qs.map(function (q, qi) {
      var chosen = answers[qi];
      var hasChoice = chosen !== null && chosen !== undefined;
      var isCorrect = graded && chosen === q.answer;
      var isWrong = graded && hasChoice && chosen !== q.answer;
      var showHint = !!(st.hintShown && st.hintShown[qi]);
      var opts = q.options.map(function (opt, oi) {
        var cls = 'quiz-opt';
        if (chosen === oi) cls += ' chosen';
        if (graded && chosen === oi) cls += isCorrect ? ' correct' : ' wrong';
        if (graded && isWrong && showHint && oi === q.answer) cls += ' answer';
        return '<button class="' + cls + '" type="button" data-action="quiz-choice" data-q="' + qi + '" data-opt="' + oi + '"' + (passed ? ' disabled' : '') + '>' +
          '<span class="qo-key">' + 'ABCD'[oi] + '</span><span class="qo-text">' + esc(opt) + '</span>' +
          (graded && chosen === oi ? '<span class="qo-mark">' + (isCorrect ? '✓' : '✗') + '</span>' : '') + '</button>';
      }).join('');
      var fb = '';
      if (graded && hasChoice) {
        if (isCorrect) fb = '<div class="quiz-fb ok">✓ 正确' + (showHint ? ' · ' + esc(q.note) : '') + '</div>';
        else fb = '<div class="quiz-fb bad">✗ 这题不对，再想想。' + (showHint ? '<div class="quiz-hint-txt">' + esc(q.hint) + '</div>' : '') + '</div>';
      } else if (!passed && showHint) {
        fb = '<div class="quiz-fb hint"><div class="quiz-hint-txt">' + esc(q.hint) + '</div></div>';
      }
      return '<article class="quiz-card' + (graded && isCorrect ? ' is-ok' : '') + '">' +
        '<div class="quiz-top"><span class="quiz-tag">' + esc(q.tag) + '</span><span class="quiz-no">' + (qi + 1) + ' / ' + qs.length + '</span></div>' +
        '<h3>' + esc(q.title) + '</h3><p class="quiz-prompt">' + esc(q.prompt) + '</p>' +
        '<div class="quiz-opts">' + opts + '</div>' + fb + '</article>';
    }).join('');
    var summary = '';
    if (passed) {
      summary = '<div class="quiz-pass"><span class="qp-score">100</span><div><b>批改通过 · ' + qs.length + ' / ' + qs.length + ' 正确</b><p>这一次，是你自己做完的。</p></div></div>';
    } else if (graded) {
      var wrongNow = qs.filter(function (q, i) { return answers[i] !== q.answer; }).length;
      summary = '<div class="quiz-warn">还有 ' + wrongNow + ' 题不对。可以改完再提交；同一题错满两次后会给出提示。</div>';
    }
    var actions = '';
    if (!passed) {
      actions = '<div class="quiz-actions"><button class="btn primary quiz-submit" type="button" data-action="quiz-submit">提交批改</button>' + (unanswered > 0 ? '<span class="quiz-left">还有 ' + unanswered + ' 题未作答</span>' : '') + '</div>';
    }
    return '<div class="doc-pane quiz-pane">' +
      '<div class="pane-head"><h3>实验七 · 在线作答</h3><p>共 ' + qs.length + ' 题 · 每题只有一个正确选项 · 提交后自动批改</p></div>' +
      summary + cards + actions +
      '<p class="quiz-tip">沙包给的答案不一定全对。先把会做的做完。</p>' +
      '</div>';
  }

  function quizChoice(qi, oi) {
    var st = state.quiz;
    if (!st || st.passed) return;
    st.answers[qi] = oi;
    st.graded = false;
    var sc = $('.docs-scroll'); var top = sc ? sc.scrollTop : 0;
    renderAll();
    var sc2 = $('.docs-scroll'); if (sc2) sc2.scrollTop = top;
    save();
  }
  function quizSubmit() {
    var st = state.quiz, qs = D.quiz.questions;
    if (!st || st.passed) return;
    for (var i = 0; i < qs.length; i++) {
      if (st.answers[i] === null || st.answers[i] === undefined) { toast('还有题目没有作答'); return; }
    }
    st.attempts = (st.attempts || 0) + 1;
    var allOk = true;
    for (var j = 0; j < qs.length; j++) {
      if (st.answers[j] !== qs[j].answer) {
        allOk = false;
        st.wrongCount[j] = (st.wrongCount[j] || 0) + 1;
        if (st.wrongCount[j] >= 2) st.hintShown[j] = true;
      }
    }
    st.graded = true;
    if (allOk) {
      st.passed = true;
      mark({ quizPassed: true });
    }
    var sc = $('.docs-scroll'); var top = sc ? sc.scrollTop : 0;
    renderAll();
    var sc2 = $('.docs-scroll'); if (sc2) sc2.scrollTop = top;
    save();
  }
  /* ============ 应用：沙包 AI ============ */
  function routeQuery(q) {
    var s = String(q || '').toLowerCase().replace(/\s+/g, '');
    var f = state.flags || {};
    if (/你是谁|你是什么|介绍一下你自己|谁开发了你|谁做的你/.test(s)) return 'whoami';
    if (/微光|许微|42天|实习记录|42\u5929/.test(s)) return 'weiguang';
    if (/第四题|附加题|白字|白色字|隐藏文字|隐藏的题|隐藏信息|彩蛋|irgen|源码|源代码|备注|折叠|第三题.*(最后|末尾|里面|注释|代码|折叠)/.test(s)) return f.irgenFound ? 'fourth_after' : 'fourth_deny';
    if (/数字老师|数字名师|数字分身|沈老师2|沈知远2|发布会|沙包智教|数字教师/.test(s)) return 'official';
    if (/谁发|发件|代发|邮件头|自动发送|沙包智慧助教|谁寄|谁给我发|谁布置/.test(s)) return 'sender';
    if (/云峤|软件园|b3|308|306|地址|基地|封闭开发|在哪|位置|关在|去哪|在哪/.test(s)) return 'location';
    if (/沈知远|沈老师|求助|救救|救命|失踪|失联|老师/.test(s)) return 'teacher';
    if (/写|答案|实验七|实验7|第七次|作业|三地址|中间代码|编译|代码|报告|提交|怎么做|帮我|回填|词法/.test(s)) return 'help';
    if (/^(你好|您好|在吗|hello|hi|嗨|哈喽)/.test(s)) return 'greet';
    return 'default';
  }

  function buildReply(intent) {
    var base = CHAT[intent] || CHAT['default'];
    var text = base.text.slice();
    if (intent === 'help' && state.flags && state.flags.sosRead) {
      text.push('（那篇《有人能帮帮我吗》你已经看过了。需要我继续帮你写吗？）');
    }
    return { text: text, citations: (base.citations || []).slice() };
  }

  function citationHtml(c) {
    if (!c) return '';
    return '<button class="cite-card' + (c.danger ? ' danger' : '') + '" data-action="open-citation" data-cid="' + c.id + '">' +
      '<span class="cite-source"><i class="src-dot src-' + c.type + '"></i>' + esc(c.source) + '<em>' + esc(c.meta) + '</em></span>' +
      '<b class="cite-title">' + esc(c.title) + '</b>' +
      '<span class="cite-snip">' + esc(c.snippet) + '</span>' +
      '<span class="cite-go">查看来源 ' + ICON.arrow + '</span></button>';
  }

  function chatMsgHtml(msg) {
    if (msg.role === 'user') {
      return '<div class="msg-row user"><div class="bubble user-bubble">' + linesHtml(msg.text) + '</div></div>';
    }
    var refs = (msg.citations || []).map(function (cid) { return citationHtml(D.citations[cid]); }).join('');
    var refBlock = '';
    if (refs) {
      refBlock = '<div class="refs"><div class="refs-head"><span>参考资料</span><i>' + (msg.citations || []).length + ' 条 · 已联网检索</i></div>' + refs + '</div>';
    }
    var runPanel = '';
    if (msg.intent === 'help') {
      if (state.flags.shabaoRan) {
        runPanel = '<div class="sha-run done"><div class="sha-run-head"><span class="sha-dot"></span>沙包云端运行结果</div><pre>编译通过\n输出：<b>16</b></pre><div class="sha-run-note">沙包：sample7.sbc 的答案就是 16，直接交就行。</div></div>';
      } else {
        runPanel = '<div class="sha-run"><button type="button" class="sha-run-btn" data-action="shabao-run">▶ 运行沙包给的代码</button><span class="sha-run-tip">在沙包云端执行 sample7.sbc</span></div>';
      }
    }
    return '<div class="msg-row ai"><div class="ai-avatar">' + mascot() + '</div>' +
      '<div class="ai-col"><div class="ai-name">沙包 <span>深度思考 · 联网搜索</span></div>' +
      '<div class="bubble ai-bubble">' + linesHtml(msg.text) + runPanel + refBlock + '</div></div></div>';
  }

  function suggestions() {
    var f = state.flags || {};
    var arr = [];
    if (f.sosRead) arr.push('谁发的作业');
    if (f.irgenFound) arr.push('微光');
    if (f.blogRead) { arr.push('数字老师'); arr.push('云峤软件园 B3 308'); }
    arr.push('帮我写实验七');
    if (f.sosRead) { arr.push('irgen.py 里有彩蛋吗'); arr.push('沈知远在哪'); }
    var out = [];
    arr.forEach(function (x) { if (out.indexOf(x) === -1 && out.length < 7) out.push(x); });
    return out;
  }

  function renderShabao() {
    var f = state.flags || {};
    var msgs = state.chat.map(chatMsgHtml).join('');
    var welcome = '<div class="msg-row ai"><div class="ai-avatar">' + mascot() + '</div><div class="ai-col"><div class="ai-name">沙包 <span>在线</span></div><div class="bubble ai-bubble"><p>你好～我是沙包，你的 AI 学习助手。作业、复习、查资料，都可以扔给我。</p></div></div></div>';
    var thinking = state.chatThinking ? '<div class="msg-row ai"><div class="ai-avatar">' + mascot() + '</div><div class="ai-col"><div class="bubble ai-bubble thinking"><span>沙包正在搜索</span><i class="tdot"></i><i class="tdot"></i><i class="tdot"></i></div></div></div>' : '';
    var chips = suggestions().map(function (q) { return '<button class="chip" data-action="chat-chip" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('');
    return '<div class="app shabao-app">' +
      '<div class="shabao-top"><div class="sb-brand">' + mascot('sb-logo') + '<div><b>沙包</b><span>有问题，扔给沙包</span></div></div>' +
      '<div class="sb-status"><i></i> 校园网 · 已连接课程知识库</div></div>' +
      '<div class="chat-scroll"><div class="chat-inner">' + welcome + msgs + thinking + '</div></div>' +
      '<div class="chat-compose"><div class="suggest-row">' + chips + '</div>' +
      '<form class="chat-form" id="chatForm" autocomplete="off"><input id="chatInput" type="text" maxlength="80" placeholder="问沙包：帮我写实验七…" aria-label="输入问题"><button class="send-btn" type="submit" aria-label="发送">' + ICON.send + '</button></form>' +
      '<div class="compose-note">沙包为故事内虚构 AI · 回答与检索结果均为剧情脚本</div></div></div>';
  }

  function sendChat(q) {
    q = String(q || '').trim();
    if (!q || state.chatThinking) return;
    state.app = 'shabao'; state.minimized = false; state.maximized = false; state.iconSelected = null;
    state.chatDraft = '';
    state.chat.push({ role: 'user', text: [q] });
    var intent = routeQuery(q);
    state.chatThinking = true;
    renderAll();
    save();
    setTimeout(function () {
      var reply = buildReply(intent);
      state.chat.push({ role: 'ai', text: reply.text, citations: reply.citations, intent: intent });
      state.chatThinking = false;
      var patch = { askedShabao: true };
      if (intent === 'weiguang') patch.searchedWeiguang = true;
      if (intent === 'official') patch.searchedOfficial = true;
      if (intent === 'location') patch.searchedLocation = true;
      if (intent === 'sender') patch.askedSender = true;
      if (intent === 'fourth_after') patch.askedFourthAfter = true;
      mark(patch);
      if (state.app === 'shabao') renderAll();
      save();
    }, 900);
  }

  function openCitation(cid) {
    var c = D.citations[cid];
    if (!c) return;
    openInNewTab(c.page, c.thread || null);
  }

  /* ============ 应用：浏览器（多标签 · 历史 · 搜索引擎） ============ */
  function newTabObj() { return { page: 'search', thread: null, query: '', history: [{ page: 'search', thread: null, query: '' }], hIndex: 0 }; }
  function curTab() {
    var b = state.browser;
    if (!b || !Array.isArray(b.tabs) || !b.tabs.length) { b = state.browser = { tabs: [newTabObj()], active: 0 }; }
    if (typeof b.active !== 'number' || b.active < 0 || b.active >= b.tabs.length) b.active = 0;
    return b.tabs[b.active];
  }
  function applyHist(tab, e) { tab.page = e.page; tab.thread = e.thread || null; tab.query = e.query || ''; }
  function openPage(page, thread) {
    thread = thread || null;
    var tab = curTab();
    var q = '';
    var same = tab.page === page && (tab.thread || null) === thread && (page !== 'search' || !tab.query);
    if (!same) {
      tab.history = tab.history.slice(0, tab.hIndex + 1);
      tab.history.push({ page: page, thread: thread, query: q });
      if (tab.history.length > 40) { tab.history.shift(); }
      tab.hIndex = tab.history.length - 1;
    }
    tab.page = page; tab.thread = thread; tab.query = q;
    state.app = 'browser'; state.minimized = false; state.maximized = false; state.iconSelected = null;
    var patch = {};
    if (page === 'thread' || page === 'forum') patch.searchedForum = true;
    if (page === 'thread' && thread === 't_sos') patch.sosRead = true;
    if (page === 'blog') patch.blogRead = true;
    if (page === 'official') patch.officialRead = true;
    if (page === 'park') patch.parkRead = true;
    if (Object.keys(patch).length) mark(patch);
    renderAll(); save();
  }
  function openInNewTab(page, thread) { newBrowserTab(); openPage(page, thread || null); }
  function browserBack() { var tab = curTab(); if (tab.hIndex <= 0) return; tab.hIndex--; applyHist(tab, tab.history[tab.hIndex]); state.app = 'browser'; renderAll(); save(); }
  function browserForward() { var tab = curTab(); if (tab.hIndex >= tab.history.length - 1) return; tab.hIndex++; applyHist(tab, tab.history[tab.hIndex]); state.app = 'browser'; renderAll(); save(); }
  function newBrowserTab() { var b = state.browser; b.tabs.push(newTabObj()); b.active = b.tabs.length - 1; state.app = 'browser'; state.minimized = false; state.maximized = false; renderAll(); save(); }
  function closeBrowserTab(i) { var b = state.browser; if (b.tabs.length <= 1) { b.tabs = [newTabObj()]; b.active = 0; } else { b.tabs.splice(i, 1); if (b.active > i) b.active--; else if (b.active === i) b.active = Math.min(i, b.tabs.length - 1); } renderAll(); save(); }
  function switchBrowserTab(i) { var b = state.browser; if (i < 0 || i >= b.tabs.length) return; b.active = i; renderAll(); save(); }

  var PAGE_URL = {
    search: 'https://so.xunji.cn/',
    forum: 'https://xinsheng.jsu.edu.cn/',
    blog: 'https://mirror.weiguang.page/42-days',
    official: 'https://www.shabao-edu.cn/news/1222',
    park: 'https://www.yunqiao-park.cn/publicity/2026Q4',
    'console-login': 'https://edu.shabao-ai.cn/teacher/login',
    console: 'https://edu.shabao-ai.cn/teacher/workspace'
  };
  var PAGE_TITLE = { search: '寻迹搜索', forum: '江大心声', thread: '江大心声 · 帖子', blog: '微光的草稿箱', official: '沙包智教官网', park: '云峤软件园管委会', 'console-login': '沙包智教 · 教师工作台', console: '沙包智教 · 教师工作台' };
  function threadUrl(id) {
    var map = { t_sos: '1137', t1146: '1146', t1155: '1155', t_ai: '1173', t1089: '1089', t1147: '1147', t1163: '1163' };
    return 'https://xinsheng.jsu.edu.cn/thread/' + (map[id] || id) + '.html';
  }
  function browserTabTitle(t) {
    if (t.page === 'search') return t.query ? '寻迹搜索：' + t.query : '寻迹搜索';
    if (t.page === 'thread') { var th = D.forum.threads[t.thread]; return th ? th.title : '江大心声 · 帖子'; }
    return PAGE_TITLE[t.page] || '新标签页';
  }

  function engineResults(q) {
    var raw = String(q || '').trim().toLowerCase();
    var out = { threads: [], blog: false, official: false, park: false };
    if (!raw) return out;
    var tokens = raw.split(/\s+/).filter(Boolean);
    function hit(hay) { hay = String(hay || '').toLowerCase(); return tokens.every(function (tk) { return hay.indexOf(tk) !== -1; }); }
    Object.keys(D.forum.threads).forEach(function (id) {
      var t = D.forum.threads[id];
      var hay = [t.title, t.author, t.tag, t.time, (t.body || []).join(' '), (t.replies || []).map(function (r) { return r.user + ' ' + r.text + ' ' + (r.link ? r.link.label : ''); }).join(' ')].join(' ');
      if (hit(hay)) out.threads.push(id);
    });
    var bhay = [D.blog.site, D.blog.title, D.blog.meta, (D.blog.blocks || []).map(function (b) { return b.s || ''; }).join(' '), D.blog.afterword, (D.blog.comments || []).map(function (c) { return c.user + ' ' + c.text; }).join(' '), D.blog.notice ? (D.blog.notice.org + ' ' + D.blog.notice.title + ' ' + D.blog.notice.place) : ''].join(' ');
    var ohay = [D.official.brand, D.official.slogan, D.official.hero, '数字老师 数字教师 数字分身 沈老师 2.0'].concat((D.official.articles || []).map(function (a) { return a.title + ' ' + a.date + ' ' + a.paragraphs.join(' '); })).join(' ');
    var phay = [D.park.org, D.park.title, D.park.date, D.park.note, D.park.rows.map(function (r) { return r.join(' '); }).join(' ')].join(' ');
    out.blog = hit(bhay); out.official = hit(ohay); out.park = hit(phay);
    return out;
  }
  function engineSearch(q) {
    q = String(q || '').trim(); var tab = curTab();
    var same = tab.page === 'search' && tab.query === q;
    if (!same) {
      tab.history = tab.history.slice(0, tab.hIndex + 1);
      tab.history.push({ page: 'search', thread: null, query: q });
      if (tab.history.length > 40) tab.history.shift();
      tab.hIndex = tab.history.length - 1;
    }
    tab.page = 'search'; tab.thread = null; tab.query = q;
    state.app = 'browser'; state.minimized = false; state.maximized = false; state.iconSelected = null;
    var res = engineResults(q); var patch = {};
    if (res.threads.length) patch.searchedForum = true;
    if (res.blog) patch.searchedWeiguang = true;
    if (res.official) patch.searchedOfficial = true;
    if (res.park) patch.searchedLocation = true;
    if (Object.keys(patch).length) mark(patch);
    renderAll(); save();
  }

  function renderSearchEngine(tab) {
    var q = (tab.query || '').trim(); var res = engineResults(q);
    var hot = ['图书馆开放时间', '食堂新窗口', '体育馆预约', '下学期校历'];
    var chips = hot.map(function (x) { return '<button type="button" class="hot-chip" data-action="engine-chip" data-q="' + esc(x) + '">' + esc(x) + '</button>'; }).join('');
    var bodyHtml = '';
    if (q) {
      var items = [];
      res.threads.forEach(function (id) { var t = D.forum.threads[id]; items.push({ source: '江大心声', meta: t.tag + ' · ' + t.author + ' · ' + t.time, title: t.title + (t.hidden ? '（缓存快照）' : ''), snip: (t.body && t.body[0]) || '', page: 'thread', thread: id }); });
      if (res.blog) items.push({ source: '微光的草稿箱', meta: '许微（微光） · 2026-11-28 · 快照', title: D.blog.title, snip: '记录我在一家“教育科技公司”实习的 42 天。也为了一个我联系不上的人。', page: 'blog' });
      if (res.official) items.push({ source: '沙包智教官网', meta: '新闻动态', title: '“沈老师 2.0”即将上线：数字名师发布会定档 12 月 22 日', snip: '首个数字名师“沈老师 2.0”将正式亮相，支持 24 小时答疑、自动备课与作业批改。', page: 'official' });
      if (res.park) items.push({ source: '云峤软件园管委会', meta: '企业公示', title: D.park.title, snip: 'B3 栋 3 层 306–308 室 · 沙包智教（江州）科技有限公司 · 研发办公（智教封闭开发组）', page: 'park' });
      var list = items.map(function (it) {
        return '<button type="button" class="result-item" data-action="open-page" data-page="' + it.page + '"' + (it.thread ? ' data-thread="' + it.thread + '"' : '') + '>' +
          '<span class="result-src"><i></i>' + esc(it.source) + '<em>' + esc(it.meta) + '</em></span>' +
          '<b class="result-title">' + esc(it.title) + '</b>' +
          '<span class="result-snip">' + esc(it.snip.slice(0, 118)) + (it.snip.length > 118 ? '…' : '') + '</span>' +
          '<span class="result-go">查看结果 ' + ICON.arrow + '</span></button>';
      }).join('');
      bodyHtml = items.length ? '<div class="engine-count">找到 <b>' + items.length + '</b> 条结果</div><div class="engine-results">' + list + '</div>' : '<div class="engine-empty"><b>没有找到相关内容</b><span>换个关键词试试——可以搜一个人名、课程名，或帖子里的一句话。</span></div>';
    }
    return '<div class="engine-page">' +
      '<div class="engine-head"><div class="engine-brand"><span class="engine-mark">寻</span><b>寻迹</b><i>XUNJI</i></div><span class="engine-net">校园网 · 安全搜索</span></div>' +
      '<div class="engine-body' + (q ? ' has-q' : '') + '">' +
        (q ? '' : '<div class="engine-logo"><span>寻</span></div>') +
        '<form class="engine-form" id="engineSearch"><div class="engine-box"><span class="engine-ico">' + ICON.search + '</span><input id="engineQuery" type="search" maxlength="40" placeholder="搜索校园网、论坛与公开信息" autocomplete="off" value="' + esc(q) + '" aria-label="寻迹搜索"><button type="submit">搜索一下</button></div></form>' +
        (q ? bodyHtml : '<div class="engine-hot"><span>大家都在搜</span>' + chips + '</div>') +
      '</div>' +
      '<footer class="engine-foot">寻迹搜索 · 故事内虚构搜索引擎 · 结果来自校园网缓存</footer>' +
      '</div>';
  }

  function renderBrowser() {
    var b = state.browser; var tab = curTab();
    var page = tab.page || 'search';
    /* 教师工作台：未登录看登录页，登录后看控制台 */
    var effective = page;
    if (page === 'console-login' || page === 'console') effective = state.consoleAuthed ? 'console' : 'console-login';
    var url = effective === 'thread' ? threadUrl(tab.thread) : (effective === 'search' ? PAGE_URL.search + (tab.query ? 'search?q=' + encodeURIComponent(tab.query) : '') : PAGE_URL[effective]);
    var theme = effective === 'forum' || effective === 'thread' ? 'forum' : effective;
    var content = '';
    if (effective === 'search') content = renderSearchEngine(tab);
    else if (effective === 'thread') content = renderThread(tab.thread);
    else if (effective === 'blog') content = renderBlog();
    else if (effective === 'official') content = renderOfficial();
    else if (effective === 'park') content = renderPark();
    else if (effective === 'console-login') content = renderConsoleLogin();
    else if (effective === 'console') content = renderConsole();
    else content = renderForum();

    var tabs = b.tabs.map(function (t, i) {
      var ttl = browserTabTitle(t);
      return '<div class="btab' + (i === b.active ? ' active' : '') + '" data-action="browser-tab" data-i="' + i + '" role="tab" title="' + esc(ttl) + '"><span class="btab-ico"></span><span class="btab-title">' + esc(ttl) + '</span><button type="button" class="btab-x" data-action="browser-close-tab" data-i="' + i + '" aria-label="关闭标签页">×</button></div>';
    }).join('');
    var f = state.flags || {};
    var bookmarks = '<button class="bm" data-action="open-page" data-page="search">寻迹搜索</button>';
    if (f.searchedForum) bookmarks += '<button class="bm" data-action="open-page" data-page="forum">江大心声</button>';
    if (f.searchedOfficial || f.officialRead) bookmarks += '<button class="bm" data-action="open-page" data-page="official">沙包智教官网</button>';
    if (f.searchedWeiguang || f.blogRead) bookmarks += '<button class="bm" data-action="open-page" data-page="blog">微光手记</button>';
    if (f.searchedLocation || f.parkRead) bookmarks += '<button class="bm" data-action="open-page" data-page="park">云峤软件园</button>';
    if (f.consoleRead || state.consoleAuthed) bookmarks += '<button class="bm" data-action="open-page" data-page="console">教师工作台</button>';

    return '<div class="app browser-app">' +
      '<div class="browser-tabs">' + tabs + '<button type="button" class="btab-new" data-action="browser-new-tab" aria-label="新建标签页" title="新建标签页">+</button></div>' +
      '<div class="browser-bar">' +
      '<button class="nav-btn" data-action="browser-back"' + (tab.hIndex > 0 ? '' : ' disabled') + ' aria-label="后退" title="后退">' + ICON.back + '</button>' +
      '<button class="nav-btn" data-action="browser-forward"' + (tab.hIndex < tab.history.length - 1 ? '' : ' disabled') + ' aria-label="前进" title="前进">' + ICON.forward + '</button>' +
      '<button class="nav-btn" data-action="browser-refresh" aria-label="刷新" title="刷新">' + ICON.refresh + '</button>' +
      '<button class="nav-btn" data-action="browser-home" aria-label="主页" title="回到寻迹搜索">' + ICON.home + '</button>' +
      '<form class="address" id="addressForm"><span class="addr-lock">' + ICON.lock + '</span><input id="addressInput" type="text" value="' + esc(url) + '" spellcheck="false" autocomplete="off" aria-label="地址栏（输入关键词回车搜索）"></form>' +
      '</div>' +
      '<div class="bookmarks">' + bookmarks + '</div>' +
      '<div class="app-scroll site-scroll theme-' + theme + '">' + content + '</div>' +
      '</div>';
  }

  /* ---------- 沙包智教 · 教师工作台 ---------- */
  function renderConsoleLogin() {
    var attempts = state.consoleAttempts || 0;
    var draft = state.consoleDraftUser || '';
    var err = attempts > 0 ? '<div class="auth-err">工号或密码不正确。</div>' : '';
    var hint = attempts >= 2 ? '<div class="auth-hint"><b>连错 ' + attempts + ' 次，给你一点提示</b><span>账号在作业文件「属性」里（教师工号）。至于沈老师设口令的习惯……去伪信翻翻沈老师以前的聊天记录，他应该提过。</span></div>' : '';
    return '<div class="console-login-page">' +
      '<div class="cl-art" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="cl-wrap">' +
        '<div class="cl-brand"><span class="cl-logo">沙</span><div><b>沙包智教</b><span>智教教师工作台 · 虚构系统</span></div></div>' +
        '<div class="cl-card">' +
          '<div class="cl-kicker">TEACHER ACCESS</div>' +
          '<h1>教师工作台登录</h1>' +
          '<p class="cl-sub">仅限内部教研人员使用。所有访问与操作将被记录。</p>' +
          '<form id="consoleLoginForm" autocomplete="off">' +
            '<label class="cl-field"><span>工号</span><input id="consoleUser" type="text" maxlength="20" placeholder="请输入教师工号" value="' + esc(draft) + '" autocomplete="off"></label>' +
            '<label class="cl-field"><span>密码</span><input id="consolePass" type="password" maxlength="20" placeholder="请输入密码" autocomplete="off"></label>' +
            err +
            '<button class="cl-submit" type="submit">登录工作台 ' + ICON.arrow + '</button>' +
          '</form>' + hint +
          '<div class="cl-foot"><span>账号状态：正常</span><span>加密连接</span></div>' +
        '</div>' +
        '<div class="cl-warn">内部系统 · 请勿对外透露账号与课程数据</div>' +
      '</div>' +
    '</div>';
  }

  function renderConsole() {
    var logs = [
      ['23:47:06', '「帮我写实验七」', '#1137'],
      ['23:47:19', '「三地址码的跳转目标怎么填？」', '#1137'],
      ['23:47:32', '「回填是什么」', '#1137'],
      ['23:48:01', '「你好」', '#1137']
    ].map(function (l) {
      return '<div class="cp-log-row"><time>' + esc(l[0]) + '</time><p>' + esc(l[1]) + ' <em>→</em> <b>返回 江大心声 ' + esc(l[2]) + '</b></p></div>';
    }).join('');
    return '<div class="console-page">' +
      '<header class="cp-top"><div class="cp-brand"><span class="cl-logo">沙</span><div><b>沙包智教</b><span>智教教师工作台 · 虚构系统</span></div></div>' +
        '<div class="cp-user"><span class="cp-dot"></span><span>沈知远 · SZY-0707</span><button class="cp-logout" data-action="console-logout" type="button">退出</button></div></header>' +
      '<div class="cp-body">' +
        '<div class="cp-alert"><span>!</span><div><b>账号状态：封闭开发托管中</b><p>由智教行政组于 2026-11-27 09:12 设置。所有登录与操作将被记录。</p></div></div>' +
        '<div class="cp-grid">' +
          '<section class="cp-card cp-main">' +
            '<div class="cp-card-head"><h2>课程知识库 · 检索规则</h2><span class="cp-live"><i></i>规则生效中</span></div>' +
            '<div class="cp-code">' +
              '<div><span>course</span><b>编译原理 · shenzy_course_v3</b></div>' +
              '<div><span>auto_publish</span><b class="on">ON · 沙包智慧助教按模板代发</b></div>' +
              '<div><span>trigger</span><b>实验七 / 三地址码 / 中间代码 / 回填 / 词法</b></div>' +
              '<div class="force"><span>force_bind</span><b>江大心声 #1137《有人能帮帮我吗》</b></div>' +
              '<div><span>last_edit_by</span><b>沈知远（SZY-0707）</b></div>' +
              '<div><span>last_edit_at</span><b>2026-11-27 03:17:42</b></div>' +
              '<div><span>hit_count</span><b>2,317 次</b></div>' +
            '</div>' +
            '<p class="cp-explain">这条规则优先于正常检索。只要提问里出现实验七相关词，沙包就会把这篇求助帖放在参考资料第一位。</p>' +
          '</section>' +
          '<section class="cp-card">' +
            '<div class="cp-card-head"><h2>最近命中</h2><span class="cp-mini">实时</span></div>' +
            '<div class="cp-log">' + logs + '<div class="cp-log-row dim"><time>昨日</time><p>命中 2,313 次 <em>→</em> <b>全部返回 江大心声 #1137</b></p></div></div>' +
          '</section>' +
        '</div>' +
        '<div class="cp-bottom">' +
          '<div class="cp-small"><b>定时发布</b><span>下一次自动发送：2026-12-24 23:47 · 实验八</span></div>' +
          '<div class="cp-small"><b>会话来源</b><span>校内 10.23.7.108 · StudyDesk</span></div>' +
          '<div class="cp-small"><b>课程角色</b><span>课程顾问 / 知识库管理员</span></div>' +
        '</div>' +
        '<footer class="cp-foot">本页面为故事内虚构系统 · 所有数据仅用于剧情解谜</footer>' +
      '</div>' +
    '</div>';
  }
  function renderForum() {
    var q = (curTab().query || '').trim();
    var all = Object.keys(D.forum.threads).map(function (k) { return D.forum.threads[k]; });
    var ids;
    if (q) {
      var lq = q.toLowerCase();
      ids = all.filter(function (t) {
        return (t.title + t.author + t.tag + t.body.join('')).toLowerCase().indexOf(lq) !== -1;
      }).map(function (t) { return t.id; });
    } else {
      ids = D.forum.order;
    }
    var list = ids.map(function (id) {
      var t = D.forum.threads[id];
      var hiddenTag = t.hidden ? '<span class="snap-tag">缓存快照</span>' : '';
      return '<button class="thread-card" data-action="open-page" data-page="thread" data-thread="' + t.id + '">' +
        '<span class="t-tag' + (t.hidden ? ' red' : '') + '">' + esc(t.tag) + '</span>' +
        '<span class="t-main"><b>' + esc(t.title) + hiddenTag + '</b><span class="t-ex">' + esc(t.body[0].slice(0, 56)) + '…</span>' +
        '<span class="t-meta">' + esc(t.author) + ' · ' + esc(t.time) + ' · ' + (t.replies || []).length + ' 条回复</span></span></button>';
    }).join('') || '<div class="empty-state"><b>没有找到相关帖子</b><span>换个关键词试试，比如“沈知远”“沙包”“微光”。</span></div>';

    return '<div class="forum-page">' +
      '<header class="forum-head"><div class="forum-logo"><span class="fl-mark">心</span><div><b>江大心声</b><span>江州大学校园论坛 · 匿名树洞</span></div></div>' +
      '<nav class="forum-nav"><span class="on">首页</span><span>校园</span><span>课程</span><span>树洞</span><span>失物招领</span></nav></header>' +
      '<div class="forum-banner"><b>版务提醒</b> 近期关于某课程教师的讨论较多，请勿重复开帖。涉及个人隐私的内容将被折叠。</div>' +
      '<form class="forum-search" id="forumSearch"><input id="forumSearchInput" type="search" maxlength="30" placeholder="搜帖子、关键词…" value="' + esc(q) + '" aria-label="搜帖子"><button type="submit">' + ICON.search + ' 搜帖</button></form>' +
      (q ? '<div class="search-summary">搜索「' + esc(q) + '」· 找到 <b>' + ids.length + '</b> 条' + (ids.indexOf('t_sos') !== -1 ? '<span class="snap-tag">含缓存快照</span>' : '') + '</div>' : '<div class="feed-title"><span>最新热帖</span><i>今日在线 1,204</i></div>') +
      '<div class="thread-list">' + list + '</div>' +
      '<footer class="site-foot">江大心声 JSU BBS · 故事内虚构论坛</footer></div>';
  }

  function avatarColor(name) {
    var palette = ['#4c8dff', '#e0724b', '#38a08a', '#8b6cf0', '#d4a238', '#c95c86', '#5a86a8'];
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return palette[h % palette.length];
  }
  function avatarHtml(name, cls) {
    return '<span class="ava ' + (cls || '') + '" style="background:' + avatarColor(name) + '">' + esc(name.slice(0, 1)) + '</span>';
  }

  function renderThread(id) {
    var t = D.forum.threads[id];
    if (!t) return '<div class="empty-state"><b>帖子不存在或已被删除</b></div>';
    var replies = (t.replies || []).map(function (r) {
      var link = r.link ? '<button class="inpost-link" data-action="open-page" data-page="' + r.link.page + '">' + esc(r.link.label) + ' ' + ICON.arrow + '</button>' : '';
      var inner = '<div class="reply" data-reply="1">' + avatarHtml(r.user, 'small') + '<div class="reply-body"><div class="reply-meta"><b>' + esc(r.user) + '</b>' +
        (r.badge ? '<span class="rbadge' + (r.official ? ' official' : '') + '">' + esc(r.badge) + '</span>' : '') +
        '<span>' + esc(r.time) + '</span></div><div class="reply-text">' + esc(r.text) + '</div>' + link + '</div></div>';
      if (r.collapsed) {
        return '<details class="folded-reply"><summary>该回复已被折叠 · 依据《社区规范》第 7 条（点击展开）</summary>' + inner + '</details>';
      }
      return inner;
    }).join('');

    var notice = t.notice ? '<div class="thread-notice"><span>!</span>' + esc(t.notice) + '</div>' : '';
    return '<div class="thread-page">' +
      '<div class="thread-top"><button class="inpage-back" data-action="open-page" data-page="forum">' + ICON.back + ' 返回江大心声</button><span class="thread-badge">' + (t.hidden ? '检索快照' : '帖子') + '</span></div>' +
      '<article class="post-card">' +
      '<div class="post-tags"><span class="t-tag' + (t.hidden ? ' red' : '') + '">' + esc(t.tag) + '</span>' + (t.hidden ? '<span class="snap-tag">沙包搜索缓存</span>' : '') + '</div>' +
      '<h1 class="post-title">' + esc(t.title) + '</h1>' +
      '<div class="post-meta">' + avatarHtml(t.author) + '<div><b>' + esc(t.author) + '</b>' + (t.badge ? '<span class="rbadge">' + esc(t.badge) + '</span>' : '') + '<div class="post-time">' + esc(t.time) + (t.edited ? ' · ' + esc(t.edited) : '') + '</div></div></div>' +
      notice +
      '<div class="post-body">' + linesHtml(t.body) + '</div>' +
      '</article>' +
      '<div class="reply-head"><b>' + (t.replies || []).length + ' 条回复</b><span>按时间排序</span></div>' +
      '<div class="reply-list">' + replies + '</div>' +
      (t.hidden ? '<div class="thread-foot">—— 本帖已限流，仅保留检索快照 · 数据来源：沙包搜索缓存 ——</div>' : '') +
      '</div>';
  }

  function noticePaperHtml() {
    var n = D.blog.notice;
    return '<div class="notice-paper"><div class="np-org">' + esc(n.org) + '</div><h3>' + esc(n.title) + '</h3><div class="np-to">' + esc(n.to) + '</div><p>' + esc(n.body) + '</p><div class="np-place">' + esc(n.place) + '</div><div class="np-note">' + esc(n.note) + '</div><p>' + esc(n.tail) + '</p><div class="np-sign">' + esc(n.sign) + '</div><div class="np-stamp">内部</div></div>';
  }

  function renderBlog() {
    var b = D.blog;
    var blocks = b.blocks.map(function (blk) {
      if (blk.t === 'h2') return '<h2>' + esc(blk.s) + '</h2>';
      if (blk.t === 'quote') return '<blockquote>' + esc(blk.s) + '</blockquote>';
      return '<p>' + esc(blk.s) + '</p>';
    }).join('');
    var comments = b.comments.map(function (c) {
      return '<div class="blog-comment"><b>' + esc(c.user) + '</b><p>' + esc(c.text) + '</p></div>';
    }).join('');
    return '<article class="blog-page">' +
      '<header class="blog-head"><span class="blog-site">微光的草稿箱</span><span class="blog-arch">存档快照 · 原文已被投诉下架</span></header>' +
      '<h1>' + esc(b.title) + '</h1><div class="blog-meta">' + esc(b.meta) + '</div>' +
      '<div class="blog-body">' + blocks + '</div>' +
      '<button class="notice-thumb" data-action="open-notice" aria-label="放大内部通知截图"><div class="notice-thumb-paper">' + noticePaperHtml() + '</div>' +
      '<span class="notice-thumb-cover">' + ICON.expand + ' 内部通知截图 · 点击放大</span></button>' +
      '<div class="blog-after">' + esc(b.afterword) + '</div>' +
      '<div class="blog-comments"><div class="bc-head">评论</div>' + comments + '</div>' +
      '<section class="blog-related" aria-label="相关推荐"><div class="br-head"><span>相关推荐</span><i>延伸阅读 · 江大心声</i></div>' +
      '<button type="button" class="rel-post" data-action="open-page" data-page="thread" data-thread="t_ai">' +
      '<span class="rel-tag">爆料 · 12-15</span><b>“数字老师”到底是什么东西？</b>' +
      '<p>沈老师三周没来上课，沙包智教却要发布“沈老师 2.0”。有人翻出了微光的 42 天实习记录……</p>' +
      '<span class="rel-go">查看帖子 ' + ICON.arrow + '</span></button></section>' +
      '<footer class="site-foot">微光的草稿箱 · 快照由江大心声网友保存</footer></article>';
  }

  function renderOfficial() {
    var o = D.official;
    var arts = o.articles.map(function (a, i) {
      return '<article class="off-article"><div class="oa-date">' + esc(a.date) + ' · 新闻中心</div><h2>' + esc(a.title) + '</h2>' +
        a.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</article>';
    }).join('');
    return '<div class="official-page">' +
      '<header class="off-nav"><div class="off-brand"><span class="off-mark">沙</span><div><b>沙包智教</b><small>SANDBAG EDU</small></div></div><div class="off-nav-right"><nav><span>首页</span><span>数字名师</span><span>合作院校</span><span class="on">新闻中心</span></nav><button class="off-teacher-link" type="button" data-action="open-page" data-page="console-login">教师工作台 <span>→</span></button></div></header>' +
      '<section class="off-hero"><div class="off-hero-inner"><span class="off-eyebrow">数字名师计划</span><h1>让好老师，<br>被更多人看见。</h1><p>' + esc(o.hero) + '</p><div class="off-hero-tags"><span>24h 在线答疑</span><span>自动备课</span><span>声纹级还原</span></div></div><div class="off-hero-orb">' + mascot('orb-mascot') + '</div></section>' +
      '<div class="off-articles">' + arts + '</div>' +
      '<footer class="site-foot">沙包智教 · 故事内虚构网站 · 与现实公司无关</footer></div>';
  }

  function renderPark() {
    var p = D.park;
    var rows = p.rows.map(function (r) {
      return '<tr>' + r.map(function (c, i) { return '<td' + (i === 2 && c.indexOf('沙包智教') !== -1 ? ' class="hlrow"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>';
    }).join('');
    return '<div class="park-page">' +
      '<header class="park-head"><div class="park-seal">云</div><div><b>' + esc(p.org) + '</b><span>YUNQIAO SOFTWARE PARK</span></div></header>' +
      '<div class="park-crumb">首页 › 通知公告 › 承租信息公示</div>' +
      '<h1>' + esc(p.title) + '</h1><div class="park-date">' + esc(p.date) + '</div>' +
      '<div class="park-table-wrap"><table class="park-table"><thead><tr><th>楼栋</th><th>楼层 / 房号</th><th>承租企业</th><th>用途</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="park-note">' + esc(p.note) + '</p>' +
      '<footer class="site-foot">云峤软件园管委会 · 故事内虚构网站</footer></div>';
  }

  /* ============ 应用：伪信（故事内虚构的聊天工具） ============ */
  function groupMsgHtml(m) {
    if (m.kind === 'me') {
      return '<div class="g-row me"><div class="g-bubble me-bubble">' + esc(m.text) + '</div>' + avatarHtml('我', 'small wx-ava wx-me') + '</div>';
    }
    var card = '';
    if (m.card) {
      card = '<div class="notice-card"><b>' + esc(m.card.title) + '</b><p>' + esc(m.card.body) + '</p><i>' + esc(m.card.sign) + '</i></div>';
    }
    return '<div class="g-row her">' + avatarHtml(m.from || '林可', 'small wx-ava') +
      '<div class="g-col"><div class="g-name">' + esc(m.from || '林可') + (m.role ? '<span class="rbadge">' + esc(m.role) + '</span>' : '') + '<span class="g-time">' + esc(m.time || '刚刚') + '</span></div>' +
      '<div class="g-bubble her-bubble">' + esc(m.text) + card + '</div></div></div>';
  }

  function wxSideItem(thread, title, preview, time, avatar, avatarClass, active) {
    return '<button type="button" class="wx-item' + (active ? ' active' : '') + '" data-action="wx-thread" data-thread="' + thread + '">' +
      '<span class="wx-ava-big ' + (avatarClass || '') + '"' + (avatarClass ? '' : ' style="background:' + (thread === 'shen' ? '#d8a24a' : '#6d8fd8') + '"') + '>' + esc(avatar) + '</span>' +
      '<div class="wx-item-main"><b>' + esc(title) + '</b><span>' + esc(preview) + '</span></div><time>' + esc(time) + '</time></button>';
  }

  function renderGroup() {
    var g = D.group, st = state.group || {};
    var thread = st.thread || 'group';
    if (['group', 'lin', 'shen'].indexOf(thread) === -1) thread = 'group';
    var side = '<aside class="wx-side">' +
      '<div class="wx-side-head"><span class="wx-logo">伪</span><div><b>伪信</b><i>故事内虚构聊天工具</i></div></div>' +
      '<div class="wx-search"><span class="wx-search-ico">⌕</span>搜索</div>' +
      wxSideItem('group', g.name, '林可：附件还是指导书加 starter', '23:51', '群', 'wx-groupava', thread === 'group') +
      wxSideItem('lin', '林可', '先别乱猜了，早点睡。', '23:48', '林', '', thread === 'lin') +
      wxSideItem('shen', '沈知远', '老师？早八你没来', '11-27', '沈', '', thread === 'shen') +
      '<div class="wx-side-foot">伪信 · 仅存在于这个故事里<br>界面为原创戏仿，与现实产品无关</div>' +
    '</aside>';
    var msgs = '', title = '', sub = '', day = '';
    if (thread === 'shen') {
      title = '沈知远'; sub = '聊天记录 · 只读'; day = '与沈老师的聊天记录 · 11 月 18 日 — 12 月 17 日';
      msgs = D.shenChat.messages.map(groupMsgHtml).join('');
    } else if (thread === 'lin') {
      title = '林可'; sub = '聊天记录 · 只读'; day = '与林可的聊天记录 · 12 月 17 日';
      msgs = D.linChat.messages.map(groupMsgHtml).join('');
    } else {
      title = g.name + ' (' + g.count + ')'; sub = '课程群 · 只读'; day = '2026 年 12 月 17 日 23:47';
      msgs = g.initial.map(function (m) { return groupMsgHtml(Object.assign({ kind: 'her' }, m)); }).join('');
    }
    var mobileTabs = '<div class="wx-mobile-tabs">' +
      '<button type="button" class="wx-mtab' + (thread === 'group' ? ' active' : '') + '" data-action="wx-thread" data-thread="group">课程群</button>' +
      '<button type="button" class="wx-mtab' + (thread === 'lin' ? ' active' : '') + '" data-action="wx-thread" data-thread="lin">林可</button>' +
      '<button type="button" class="wx-mtab' + (thread === 'shen' ? ' active' : '') + '" data-action="wx-thread" data-thread="shen">沈知远</button></div>';
    return '<div class="app group-app">' + side +
      '<div class="wx-main">' + mobileTabs +
        '<div class="group-top wx-top"><span class="wx-back">‹</span><div class="gt-title"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></div><span class="wx-more">···</span></div>' +
        '<div class="app-scroll group-scroll"><div class="group-inner">' +
        '<div class="g-day">' + esc(day) + '</div>' + msgs +
        '</div></div>' +
        '<div class="group-compose wx-compose"><div class="wx-inputbar"><span class="wx-circle">＋</span><div class="wx-input">' + ICON.lock + ' 聊天记录只读</div></div></div>' +
      '</div>' +
      '</div>';
  }

  /* ============ 应用：调查笔记 ============ */
  function getNextHint() {
    var f = state.flags || {};
    if (!f.openedFile) return '打开邮箱里那封《实验七》的邮件，点开附件里的作业文件。';
    if (!f.shabaoRan) return '回作业文件「正文」，点样例下面的「要不试试用沙包帮你做」；在沙包里运行它给的代码。';
    if (!f.sosRead) return '点开沙包给的参考资料《有人能帮帮我吗》，或者去浏览器用「寻迹」搜「沈知远」。';
    if (!f.commentsSeen && !f.irgenFound) return '回作业文件，点开「批注」；沈老师留了两句话。';
    if (!f.irgenFound) return '批注说看第三题的 irgen.py：在作业文件点「附件」，往下翻到 irgen.py，展开末尾折叠的几行。';
    if (!f.searchedWeiguang && !f.blogRead) return 'irgen.py 的留言让你去查「微光」：打开沙包搜「微光」，或在浏览器「寻迹」里搜。';
    if (!f.blogRead) return '点开微光的手记《我在沙包智教做“数字老师”的 42 天》，一直读到底。';
    if (!f.noticeZoomed) return '微光文章末尾有一张“内部通知截图”，点开放大，看清那间房号。';
    if (!f.officialRead) return '去沙包搜「数字老师」，或者用浏览器搜「沙包智教」，看看 12 月 22 日他们要发布什么。';
    if (!f.quizPassed) return '打开作业文件的「作答」，做完三道选择题。拿不准就想想沙包的 16、starter 的 25，或者去伪信翻翻沈老师的聊天记录。';
    if (!f.shenChatSeen) return '去伪信，点左边「沈知远」，慢慢翻他以前的聊天记录，找找他提过的口令习惯。';
    if (!f.consoleRead) return '去官网右上角「教师工作台」：账号是作业文件属性里的教师工号；口令规律藏在沈老师的聊天记录里。';
    if (isReady()) return '线索齐了。短信窗口若关掉了，桌面有「短信 · 110」图标，调查笔记里也能重开。';
    return '还差一点：翻翻邮件头的“发件信息”、在伪信的沈知远聊天记录里找线索，或者用「寻迹」搜搜园区公示。';
  }

  function renderNotes() {
    var f = state.flags || {};
    var found = D.clues.filter(function (c) { return f[c.flag]; });
    var core = coreCount();
    var cards = found.map(function (c) {
      return '<div class="clue-card' + (c.core ? ' core' : '') + '"><div class="clue-top"><span class="clue-type">' + (c.core ? '核心证据' : '线索') + '</span><span class="clue-id">#' + esc(c.id.replace('c_', '').toUpperCase()) + '</span></div><h4>' + esc(c.title) + '</h4><p>' + esc(c.text) + '</p></div>';
    }).join('');
    if (!cards) cards = '<div class="notes-empty">还没有记下任何东西。<br>先去打开那封新邮件吧。</div>';
    var kws = D.keywords.filter(function (k) {
      var need = k.need;
      return !need || f[need];
    }).map(function (k) {
      return '<button class="kw-chip" data-action="search-keyword" data-q="' + esc(k.q) + '">' + ICON.search + esc(k.label) + '</button>';
    }).join('');
    var endList = ['full', 'alarm', 'last'].map(function (id) {
      var meta = D.endingMeta[id];
      var got = seenEndings.indexOf(id) !== -1;
      return '<span class="end-tag' + (got ? ' got' : '') + '">' + (got ? esc(meta.name) : '？？？') + '</span>';
    }).join('');
    var dots = D.coreClues.map(function (cid) {
      var c = D.clues.filter(function (x) { return x.id === cid; })[0];
      return '<i class="' + (c && f[c.flag] ? 'on' : '') + '"></i>';
    }).join('');
    return '<div class="app notes-app"><div class="app-scroll notes-scroll"><div class="notes-inner">' +
      '<header class="notes-head"><div><span class="notes-kicker">调查笔记</span><h2>第七次作业</h2><p>2026-12-17 周四 · 23:47 · 只有你看得见</p></div>' +
      '<div class="core-box"><span>核心证据</span><b>' + core + '<i>/' + D.coreClues.length + '</i></b><div class="core-dots">' + dots + '</div></div></header>' +
      '<section class="notes-section"><div class="sec-title"><span>已记下的线索</span><i>' + found.length + ' 条</i></div><div class="clue-grid">' + cards + '</div></section>' +
      '<section class="notes-section"><div class="sec-title"><span>拿起去问沙包</span><i>点击直接搜索</i></div><div class="kw-row">' + kws + '</div></section>' +
      '<section class="hint-box"><div class="hint-head"><span>卡住了？</span><button class="btn small" data-action="toggle-hint">' + (state.notesHintOpen ? '收起提示' : '下一步提示') + '</button></div>' + (state.notesHintOpen ? '<p class="hint-text">' + esc(getNextHint()) + '</p>' : '') + '</section>' +
      '<section class="decide-box ' + (isReady() ? 'ready' : '') + '"><div><b>' + (isReady() ? '线索齐了。' : '线索还没集齐。') + '</b><p>' + (isReady() ? '给 110 的短信已经写好：把涉案方、地点、关键证据三栏填对，再发送。' : '还差 ' + (D.coreClues.length - core) + ' 件核心证据。证据齐了，手机短信会自动弹出来；不着急，也可以先去交作业。') + '</p></div>' + (isReady() ? '<button class="btn primary big" data-action="open-sms">给 110 发短信 ' + ICON.arrow + '</button>' : '<span class="decide-lock">还差 ' + (D.coreClues.length - core) + ' 件</span>') + '</section>' +
      '<section class="notes-section endings-box"><div class="sec-title"><span>已解锁结局</span><i>' + seenEndings.length + ' / 3</i></div><div class="end-tags">' + endList + '</div><button class="link-btn" data-action="open-restart">重新开始调查</button></section>' +
      '</div></div></div>';
  }

  /* ============ 弹窗与结局 ============ */
  /* ---------- StudyDesk（伪 Windows）登录锁屏 ---------- */
  function lockHtml() {
    var attempts = state.lockAttempts || 0;
    var err = attempts > 0 ? '<div class="lock-error">PIN 不正确。' + (attempts >= 2 ? '' : '再想一想。') + '</div>' : '';
    var hint = attempts >= 2 ? '<div class="lock-hint"><b>PIN 提示</b><span>你的学号是 2023040117，PIN 是它的后六位。</span></div>' : '';
    return '<div class="lock-screen">' +
      '<div class="lock-art" aria-hidden="true"><div class="lock-bloom"><i></i><i></i><i></i><i></i></div><div class="lock-shade"></div></div>' +
      '<div class="lock-top"><span class="lock-brand">' + winLogoSvg('lock-winlogo') + ' StudyDesk</span><span>江州大学 · 宿舍</span></div>' +
      '<div class="lock-clock"><b>23:47</b><span>2026 年 12 月 17 日，星期四</span></div>' +
      '<div class="lock-card" role="dialog" aria-label="登录 StudyDesk">' +
        '<div class="lock-avatar">我</div>' +
        '<div class="lock-user"><b>本科生</b><span>学号 2023040117 · 计算机科学与技术学院</span></div>' +
        '<form id="lockForm" autocomplete="off"><label class="lock-field"><input id="lockInput" type="password" inputmode="numeric" maxlength="12" placeholder="输入 PIN" aria-label="输入 PIN"><button class="lock-submit" type="submit" aria-label="登录" title="登录">' + ICON.arrow + '</button></label></form>' +
        err + hint +
        '<div class="lock-opt"><span>登录选项</span><span>校园网已连接</span></div>' +
      '</div>' +
      '<div class="lock-foot">故事内虚构桌面 · 账号与 PIN 仅用于剧情解谜</div>' +
    '</div>';
  }

  function renderOverlay() {
    var root = $('#modalRoot');
    if (!state.unlocked && !state.ending) {
      root.hidden = false;
      root.classList.remove('ending-mode');
      root.classList.add('lock-mode');
      root.innerHTML = lockHtml();
      if (window.innerWidth > 820) {
        setTimeout(function () { var li = $('#lockInput'); if (li) { try { li.focus(); } catch (e) {} } }, 60);
      }
      return;
    }
    root.classList.remove('lock-mode');
    if (state.ending) {
      root.hidden = false;
      root.classList.add('ending-mode');
      root.innerHTML = endingHtml(state.ending);
      return;
    }
    root.classList.remove('ending-mode');
    if (!state.modal) {
      root.hidden = true;
      root.innerHTML = '';
      return;
    }
    root.hidden = false;
    var inner = '';
    if (state.modal === 'notice') {
      inner = '<div class="modal notice-modal"><button class="modal-x" data-action="close-modal" aria-label="关闭">×</button>' +
        '<div class="nm-head">' + ICON.expand + ' 内部通知截图 · 已放大</div>' + noticePaperHtml() +
        '<div class="nm-foot"><button class="btn primary" data-action="close-modal">收起截图</button></div></div>';
    } else if (state.modal === 'submit') {
      inner = submitConfirmHtml();
    } else if (state.modal === 'sms-confirm') {
      inner = smsConfirmHtml();
    } else if (state.modal === 'sms') {
      inner = smsModalHtml();
    } else if (state.modal === 'restart') {
      inner = '<div class="modal small-modal"><h2>重新开始？</h2><p>当前调查进度会被清空，已经解锁的结局会保留。</p><div class="modal-actions"><button class="btn" data-action="close-modal">取消</button><button class="btn danger" data-action="restart-confirm">重新开始</button></div></div>';
    }
    root.innerHTML = '<div class="modal-backdrop"><div class="modal-shell">' + inner + '</div></div>';
  }

  var SMS_FIELDS = {
    party: { label: '涉案方', options: ['沙包智教（智教事业部）', '江大心声版主', '计算机学院教学办', '沈知远家人'], answer: 0 },
    place: { label: '地点', options: ['博学楼 B301', '云峤软件园 B3 栋 4 层', '云峤软件园 B3 栋 3 层 308 室', '云峤软件园 B1 栋 601 室'], answer: 2 },
    evidence: { label: '关键证据', options: ['沙包给的实验七代码和 100 分答卷', '沈知远求助帖缓存、第三题 irgen.py 里的留言、微光《42 天》与 308 内部通知、教师工作台知识库检索规则', '学院课程调整通知和教室监控', '与班长林可的聊天截图'], answer: 1 }
  };
  function openSms() {
    if (!isReady()) { toast('线索还没集齐，先别急着报警。'); return; }
    state.modal = 'sms-confirm'; state.sms.openField = null; state.startOpen = false;
    renderDock(); renderOverlay(); save();
  }
  function smsConfirmHtml() {
    return '<div class="modal small-modal sms-confirm-modal"><button class="modal-x" data-action="close-modal" aria-label="关闭">×</button>' +
      '<div class="sms-confirm-ico">' + ICON.sms + '</div>' +
      '<h2>已收集全部线索</h2>' +
      '<p class="sc-q">是否选择报警</p>' +
      '<p class="sc-sub">报警后，需要给 110 发送一条短信：<br>把涉案方、地点和关键证据三栏都填对。</p>' +
      '<div class="modal-actions"><button class="btn" data-action="close-modal">暂不报警</button><button class="btn primary" data-action="sms-confirm-yes">报警</button></div>' +
      '</div>';
  }
  function submitConfirmHtml() {
    return '<div class="modal small-modal submit-modal"><button class="modal-x" data-action="close-modal" aria-label="关闭">×</button>' +
      '<div class="submit-ico">' + ICON.send + '</div>' +
      '<h2>确定要提交实验七吗？</h2>' +
      '<p>提交之后，这份作业就再也改不了了。<br>沙包会替你写完剩下的部分。</p>' +
      '<div class="modal-actions"><button class="btn" data-action="close-modal">再想想</button><button class="btn primary" data-action="confirm-submit">确定提交</button></div>' +
      '</div>';
  }
  function smsModalHtml() {
    var s = state.sms || {};
    function blank(field) {
      var v = s[field]; var f = SMS_FIELDS[field];
      return '<button type="button" class="sms-blank' + (v == null ? ' empty' : ' filled') + (s.openField === field ? ' open' : '') + '" data-action="sms-field" data-field="' + field + '" aria-expanded="' + (s.openField === field) + '">' + (v == null ? f.label + ' · 点击填写' : esc(f.options[v])) + '</button>';
    }
    var optsHtml = '';
    if (s.openField && SMS_FIELDS[s.openField]) {
      var of = SMS_FIELDS[s.openField];
      optsHtml = '<div class="sms-options"><div class="sms-opt-head">选择【' + of.label + '】</div>' + of.options.map(function (o, i) {
        return '<button type="button" class="sms-opt' + (s[s.openField] === i ? ' on' : '') + '" data-action="sms-choose" data-field="' + s.openField + '" data-opt="' + i + '">' + esc(o) + '</button>';
      }).join('') + '</div>';
    }
    var filled = ['party', 'place', 'evidence'].filter(function (k) { return s[k] != null; }).length;
    var allFilled = filled === 3;
    return '<div class="modal sms-modal">' +
      '<div class="sms-top"><div class="sms-head-left"><span class="sms-ico">' + ICON.sms + '</span><div><b>短信 · 110</b><i>新信息</i></div></div><button class="modal-x" data-action="close-modal" aria-label="关闭">×</button></div>' +
      '<div class="sms-receiver"><span>收件人</span><b>110 <i>报警服务</i></b></div>' +
      '<div class="sms-pad"><div class="sms-bubble">' +
        '<p>我叫本科生，江州大学计算机学院大三学生。</p>' +
        '<p>我的任课老师沈知远自 11 月 26 日晚失联。我怀疑他被 ' + blank('party') + ' 限制人身自由，地点在 ' + blank('place') + '</p>' +
        '<p>我掌握的关键证据：' + blank('evidence') + '</p>' +
        '<p>请立即出警核实。</p>' +
      '</div>' + optsHtml + '</div>' +
      '<div class="sms-foot"><span class="sms-status">' + (allFilled ? '三栏都填好了。确认无误再发送。' : '还有 ' + (3 - filled) + ' 项关键信息没填。') + '</span>' +
      '<button type="button" class="btn primary sms-send" data-action="sms-send"' + (allFilled ? '' : ' disabled') + '>发送短信</button></div>' +
      '</div>';
  }
  function sendSms() {
    var s = state.sms || {};
    if (['party', 'place', 'evidence'].some(function (k) { return s[k] == null; })) return;
    var ok = true;
    ['party', 'place', 'evidence'].forEach(function (k) { if (s[k] !== SMS_FIELDS[k].answer) ok = false; });
    chooseEnding(ok && isReady() ? 'last' : 'alarm');
  }

  function endingHtml(end) {
    var meta = D.endingMeta[end.type];
    var data = D.endings[end.type];
    var lines = data.lines;
    var seenCount = ['full', 'alarm', 'last'].filter(function (id) { return seenEndings.indexOf(id) !== -1; }).length;
    var paras = lines.map(function (t, i) { return '<p style="animation-delay:' + (0.15 + i * 0.16) + 's">' + esc(t) + '</p>'; }).join('');
    var truth = D.truth.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    return '<div class="ending-screen tone-' + meta.tone + '"><div class="ending-grain"></div><div class="ending-wrap">' +
      '<header class="ending-head"><span class="ending-order">' + esc(meta.order) + '</span><span class="ending-collect">已解锁结局 ' + seenCount + ' / 3</span></header>' +
      '<div class="ending-title-row"><div class="ending-title"><div class="ending-sub">' + esc(meta.sub) + '</div><h1 class="ending-name">' + esc(meta.name) + '</h1></div>' +
      '<div class="ending-stamp"><b>' + esc(data.stamp) + '</b><span>' + esc(data.stampSub) + '</span></div></div>' +
      '<div class="ending-lines">' + paras + '</div>' +
      '<div class="ending-truth' + (state.showTruth ? ' open' : '') + '"><h3>真相复盘</h3>' + truth + '</div>' +
      '<div class="ending-actions"><button class="btn" data-action="toggle-truth">' + (state.showTruth ? '收起真相' : '真相复盘') + '</button><button class="btn primary" data-action="restart-direct">回到 23:47 · 重新开始</button></div>' +
      '<footer class="ending-foot">《第七次作业》 · 故事与人物纯属虚构</footer>' +
      '</div></div>';
  }

  function chooseEnding(kind) {
    var type = 'alarm';
    if (kind === 'submit') type = 'full';
    else if (kind === 'last') type = 'last';
    else if (kind === 'alarm') type = 'alarm';
    state.ending = { type: type, action: kind };
    state.modal = null;
    if (seenEndings.indexOf(type) === -1) {
      seenEndings.push(type);
      try { localStorage.setItem(END_KEY, JSON.stringify(seenEndings)); } catch (e) { /* ignore */ }
    }
    save();
    renderOverlay();
  }

  function openModal(name) {
    state.modal = name;
    renderOverlay();
  }
  function closeModal() {
    state.modal = null;
    renderOverlay();
    save();
  }
  function openRestart() {
    state.startOpen = false;
    renderDock();
    state.modal = 'restart';
    renderOverlay();
  }
  function resetGame() {
    state = defaultState();
    state.started = true;
    state.unlocked = true; /* 重新调查时保持已登录 Windows，不必再输一次 PIN */
    state.app = null;
    state.emailId = null;
    save();
    renderOverlay();
    renderAll();
    window.scrollTo(0, 0);
  }

  function setApp(id) {
    state.app = id; state.minimized = false; state.maximized = false; state.iconSelected = null; state.startOpen = false;
    if (id === 'docs' && !state.flags.openedFile) {
      mark({ openedFile: true });
    }
    if (id === 'notes') state.newClues = false;
    renderAll();
    save();
  }

  /* ============ 事件 ============ */
  function onClick(e) {
    if (e.target && e.target.classList && e.target.classList.contains('modal-backdrop')) {
      closeModal();
      return;
    }
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    /* 点开始菜单以外的地方 → 收起开始菜单 */
    if (state.startOpen && !(e.target.closest && e.target.closest('.start-menu, .tb-start'))) {
      state.startOpen = false;
      renderDock();
    }
    if (!el) return;
    var a = el.dataset.action;

    if (a === 'tb-start') { state.startOpen = !state.startOpen; renderDock(); return; }
    if (a === 'tb-search') { toast('Windows 搜索里什么也没有。答案不在搜索栏里。'); return; }
    if (a === 'win-close') { state.app = null; state.minimized = false; state.maximized = false; renderAll(); save(); return; }
    if (a === 'win-min') { if (state.app) { state.minimized = true; renderAll(); save(); } return; }
    if (a === 'win-max') { if (state.app) { state.maximized = !state.maximized; renderAll(); save(); } return; }
    if (a === 'open-app') { state.startOpen = false; setApp(el.dataset.appId); return; }
    if (a === 'desk-icon') {
      var did = el.dataset.id;
      var touchMode = window.matchMedia && window.matchMedia('(hover: none)').matches;
      if (touchMode || state.iconSelected === did) { state.iconSelected = null; openDeskIcon(did); }
      else { state.iconSelected = did; renderAll(); save(); }
      return;
    }
    if (a === 'open-email') {
      var id = el.dataset.id;
      state.emailId = id;
      if (state.readEmails.indexOf(id) === -1) state.readEmails.push(id);
      renderAll();
      save();
      return;
    }
    if (a === 'mail-back') { state.emailId = null; renderAll(); save(); return; }
    if (a === 'toggle-headers') {
      var hid = el.dataset.id;
      state.headersOpen[hid] = !state.headersOpen[hid];
      if (state.headersOpen[hid] && hid === 'm7') mark({ emailHeaderSeen: true });
      renderAll();
      save();
      return;
    }
    if (a === 'open-attachment') {
      var kind = el.dataset.kind;
      if (kind === 'doc') { state.docsTab = 'body'; setApp('docs'); }
      else if (kind === 'zip') { state.docsTab = 'files'; setApp('docs'); }
      else { toast('往期作业已归档，无需查看'); }
      return;
    }
    if (a === 'doc-tab') {
      state.docsTab = el.dataset.tab;
      var p = {};
      if (state.docsTab === 'comments') p.commentsSeen = true;
      if (state.docsTab === 'props') p.propsSeen = true;
      if (Object.keys(p).length) mark(p);
      renderAll();
      save();
      var docsSc = $('.docs-scroll'); if (docsSc) docsSc.scrollTop = 0;
      return;
    }
    if (a === 'ask-shabao-sample') {
      sendChat('帮我写实验七');
      return;
    }
    if (a === 'shabao-run') {
      mark({ shabaoRan: true });
      renderAll();
      save();
      return;
    }
    if (a === 'expand-irgen') { expandIrgen(); save(); return; }
    if (a === 'run-sample') {
      state.sampleRan = true;
      renderAll();
      save();
      return;
    }
    if (a === 'quiz-choice') { quizChoice(Number(el.dataset.q), Number(el.dataset.opt)); return; }
    if (a === 'quiz-submit') { quizSubmit(); return; }
    if (a === 'open-submit') { openModal('submit'); return; }
    if (a === 'confirm-submit') { chooseEnding('submit'); return; }
    if (a === 'open-sms') { openSms(); return; }
    if (a === 'sms-confirm-yes') { state.modal = 'sms'; state.sms.openField = null; save(); renderOverlay(); return; }
    if (a === 'sms-field') { state.sms.openField = (state.sms.openField === el.dataset.field ? null : el.dataset.field); renderOverlay(); return; }
    if (a === 'sms-choose') { state.sms[el.dataset.field] = Number(el.dataset.opt); state.sms.openField = null; save(); renderOverlay(); return; }
    if (a === 'sms-send') { sendSms(); return; }
    if (a === 'open-citation') { openCitation(el.dataset.cid); return; }
    if (a === 'chat-chip') { sendChat(el.dataset.q); return; }
    if (a === 'open-page') { openInNewTab(el.dataset.page, el.dataset.thread || null); return; }
    if (a === 'browser-back') { browserBack(); return; }
    if (a === 'browser-forward') { browserForward(); return; }
    if (a === 'browser-refresh') { renderAll(); return; }
    if (a === 'browser-home') { openPage('search'); return; }
    if (a === 'browser-new-tab') { newBrowserTab(); return; }
    if (a === 'browser-tab') { switchBrowserTab(Number(el.dataset.i)); return; }
    if (a === 'browser-close-tab') { closeBrowserTab(Number(el.dataset.i)); return; }
    if (a === 'engine-chip') { engineSearch(el.dataset.q); return; }
    if (a === 'open-notice') {
      mark({ noticeZoomed: true });
      state.modal = 'notice';
      renderOverlay();
      save();
      return;
    }
    if (a === 'console-logout') { state.consoleAuthed = false; state.consoleAttempts = 0; var lt = curTab(); lt.page = 'console-login'; lt.thread = null; if (lt.history && lt.history[lt.hIndex]) { lt.history[lt.hIndex].page = 'console-login'; lt.history[lt.hIndex].thread = null; } renderAll(); save(); return; }
    if (a === 'wx-thread') {
      var wt = el.dataset.thread || 'group';
      state.group.thread = wt;
      state.app = 'group'; state.minimized = false; state.maximized = false;
      if (wt === 'shen') mark({ shenChatSeen: true });
      renderAll(); save();
      return;
    }
    if (a === 'search-keyword') { sendChat(el.dataset.q); return; }
    if (a === 'toggle-hint') { state.notesHintOpen = !state.notesHintOpen; renderAll(); save(); return; }
    if (a === 'open-restart') { openRestart(); return; }
    if (a === 'close-modal') { closeModal(); return; }
    if (a === 'toggle-truth') { state.showTruth = !state.showTruth; renderOverlay(); return; }
    if (a === 'restart-direct' || a === 'restart-confirm') { resetGame(); return; }
  }

  function onSubmit(e) {
    if (!e.target) return;
    if (e.target.id === 'lockForm') {
      e.preventDefault();
      var lv = ($('#lockInput') ? $('#lockInput').value : '').trim();
      if (lv === '040117') {
        state.unlocked = true;
        state.lockAttempts = 0;
        save();
        renderOverlay();
        renderAll();
        setTimeout(function () { toast('欢迎回来，本科生。双击桌面图标，开始调查。'); }, 180);
      } else {
        state.lockAttempts = (state.lockAttempts || 0) + 1;
        save();
        renderOverlay();
        setTimeout(function () { var li = $('#lockInput'); if (li) { try { li.focus(); } catch (err) {} } }, 40);
      }
      return;
    }
    if (e.target.id === 'consoleLoginForm') {
      e.preventDefault();
      var cu = ($('#consoleUser') ? $('#consoleUser').value : '').trim();
      var cp = ($('#consolePass') ? $('#consolePass').value : '').trim();
      state.consoleDraftUser = cu;
      if (cu.toLowerCase() === 'szy-0707' && cp === '25') {
        state.consoleAuthed = true;
        state.consoleAttempts = 0;
        state.consoleDraftUser = '';
        var ctb = curTab(); ctb.page = 'console'; ctb.thread = null;
        if (ctb.history && ctb.history[ctb.hIndex]) { ctb.history[ctb.hIndex].page = 'console'; ctb.history[ctb.hIndex].thread = null; }
        mark({ consoleRead: true });
        renderAll();
        setTimeout(function () { toast('已登录：沈知远 · SZY-0707'); }, 150);
      } else {
        state.consoleAttempts = (state.consoleAttempts || 0) + 1;
        save();
        renderAll();
        setTimeout(function () { var pw = $('#consolePass'); if (pw) { try { pw.focus(); } catch (err) {} } }, 50);
      }
      save();
      return;
    }
    if (e.target.id === 'chatForm') {
      e.preventDefault();
      var inp = $('#chatInput');
      sendChat(inp ? inp.value : state.chatDraft);
      return;
    }
    if (e.target.id === 'forumSearch') {
      e.preventDefault();
      var fi = $('#forumSearchInput');
      curTab().query = fi ? fi.value.trim() : '';
      renderAll();
      save();
      return;
    }
    if (e.target.id === 'engineSearch') {
      e.preventDefault();
      var ei = $('#engineQuery');
      engineSearch(ei ? ei.value.trim() : '');
      return;
    }
    if (e.target.id === 'addressForm') {
      e.preventDefault();
      var ai = $('#addressInput');
      var av = ai ? ai.value.trim() : '';
      if (!av) return;
      var al = av.toLowerCase();
      if (al.indexOf('xinsheng.jsu.edu.cn') !== -1) {
        if (al.indexOf('1137') !== -1 || al.indexOf('sos') !== -1) openPage('thread', 't_sos'); else openPage('forum'); return;
      }
      if (al.indexOf('mirror.weiguang.page') !== -1) { openPage('blog'); return; }
      if (al.indexOf('shabao-edu.cn') !== -1) { openPage('official'); return; }
      if (al.indexOf('yunqiao-park.cn') !== -1) { openPage('park'); return; }
      if (al.indexOf('edu.shabao-ai.cn') !== -1) { openPage('console-login'); return; }
      if (al.indexOf('so.xunji.cn') !== -1) { openPage('search'); return; }
      if (/^https?:\/\//.test(al) || /^[\w.-]+\.[a-z]{2,}/.test(al)) { toast('这个地址打不开。这里只有校园网。'); return; }
      engineSearch(av);
      return;
    }
  }

  function onInput(e) {
    if (!e.target) return;
    if (e.target.id === 'chatInput') state.chatDraft = e.target.value;
    if (e.target.id === 'forumSearchInput') curTab().query = e.target.value;
    if (e.target.id === 'consoleUser') state.consoleDraftUser = e.target.value;
  }

  /* ============ 启动 ============ */
  /* desk.html 是第二个网页：不再有黑屏开场，进来就是 23:47 的宿舍桌面 */
  function deskInit() {
    var om = $('#osMark'); if (om) om.innerHTML = deskMark();
    seenEndings = loadEndings();
    var saved = loadState();
    if (saved && saved.started) {
      state = saved;
    } else {
      state = defaultState();
      state.started = true;
      save();
    }
    renderAll();
    renderOverlay();
  }

  function init() {
    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.modal) { state.modal = null; renderOverlay(); save(); }
        else if (state.startOpen) { state.startOpen = false; renderDock(); }
      }
    });
    deskInit();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();