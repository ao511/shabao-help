/* 第一页 · 标题主菜单：开始 / 继续 / 关闭 + 确认与熄屏弹层 */
(function () {
  'use strict';
  var SAVE_KEY = 'hw7-save-v1';
  var overlay = document.getElementById('titleOverlay');
  var menuContinue = document.getElementById('menuContinue');
  var continueSub = document.getElementById('continueSub');

  function readSave() {
    try {
      var s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      return (s && s.started) ? s : null;
    } catch (e) { return null; }
  }

  function refreshMenu() {
    var save = readSave();
    var has = !!save;
    menuContinue.disabled = !has;
    menuContinue.classList.toggle('returning', has);
    if (continueSub) continueSub.textContent = has ? '读取上次的存档，回到 23:47' : '暂无存档';
  }

  function closeOverlay() {
    overlay.hidden = true;
    overlay.className = 'title-overlay';
    overlay.innerHTML = '';
  }

  function showConfirm() {
    overlay.hidden = false;
    overlay.className = 'title-overlay';
    overlay.innerHTML = '<div class="t-modal" role="dialog" aria-modal="true" aria-label="开始新游戏">' +
      '<h2>重新开始？</h2>' +
      '<p>当前调查进度会被清空，已解锁的结局会保留。<br>新的故事会从那封 23:47 的邮件重新开始。</p>' +
      '<div class="t-modal-actions"><button class="t-btn" type="button" data-t="cancel">取消</button><button class="t-btn primary" type="button" data-t="confirm-start">开始游戏</button></div>' +
      '</div>';
    setTimeout(function () { var b = overlay.querySelector('[data-t="cancel"]'); if (b) b.focus(); }, 30);
  }

  function showQuit() {
    overlay.hidden = false;
    overlay.className = 'title-overlay quitting';
    overlay.innerHTML = '<div class="t-quit">' +
      '<div class="tq-small">23:47 · 屏幕已熄灭</div>' +
      '<h2>你关掉了电脑。<br>可那封邮件，还躺在收件箱里。</h2>' +
      '<p>「本邮件由沙包智慧助教自动发送，请勿直接回复。」</p>' +
      '<button class="t-btn" type="button" data-t="relight">重新点亮屏幕</button>' +
      '</div>';
    setTimeout(function () { var b = overlay.querySelector('[data-t="relight"]'); if (b) b.focus(); }, 30);
  }

  function goDeskFresh() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    window.location.href = 'desk.html';
  }
  function goDeskContinue() {
    if (!readSave()) return;
    window.location.href = 'desk.html';
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-action]') : null;
    if (btn) {
      var a = btn.dataset.action;
      if (a === 'start-game') { if (readSave()) showConfirm(); else goDeskFresh(); return; }
      if (a === 'continue-game') { goDeskContinue(); return; }
      if (a === 'quit-game') { showQuit(); return; }
    }
    var tb = e.target.closest ? e.target.closest('[data-t]') : null;
    if (tb) {
      var t = tb.dataset.t;
      if (t === 'cancel' || t === 'relight') { closeOverlay(); refreshMenu(); return; }
      if (t === 'confirm-start') { goDeskFresh(); return; }
    }
    if (e.target === overlay) closeOverlay();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) closeOverlay();
  });

  window.addEventListener('pageshow', function () { refreshMenu(); if (!overlay.hidden) closeOverlay(); });
  refreshMenu();
})();