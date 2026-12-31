/* ==========================================================================
   L'Affaire du 404 — moteur d'interface du téléphone saisi
   Dépend de window.PHONE_DATA (assets/js/data-a.js, data-b.js ou data-c.js)
   ========================================================================== */
(function () {
  'use strict';

  var D = window.PHONE_DATA;
  var phoneEl = document.getElementById('phone');
  if (!D || !phoneEl) return;

  var STORE_KEY = 'enquete404_phone_' + D.id;
  var APP_META = {
    messages: { label: 'Messages', icon: 'messages' },
    phone: { label: 'Téléphone', icon: 'phone' },
    photos: { label: 'Galerie', icon: 'photos' },
    files: { label: 'Fichiers', icon: 'files' },
    notes: { label: 'Notes', icon: 'notes' },
    browser: { label: 'Navigateur', icon: 'browser' },
    gps: { label: 'Localisation', icon: 'gps' },
    recorder: { label: 'Enregistreur', icon: 'recorder' },
    settings: { label: 'Infos scellé', icon: 'settings' },
    notebook: { label: 'Carnet', icon: 'notebook' }
  };

  var ICONS = {
    messages: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12.5h5"/>',
    phone: '<path d="M6.6 3.5 9 8 7 9.7a15 15 0 0 0 7.3 7.3L16 15l4.5 2.4-.7 2.6a1.5 1.5 0 0 1-1.7 1.1A17.8 17.8 0 0 1 2.9 5.9a1.5 1.5 0 0 1 1.1-1.7l2.6-.7Z"/>',
    photos: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/>',
    files: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    notes: '<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    browser: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    gps: '<path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
    recorder: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z"/>',
    notebook: '<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M6 3v18M10 8h5M10 12h5"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    pin: '<path d="M12 17v5M8 3h8l-1 6 3 3v2H6v-2l3-3-1-6Z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    voice: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    callIn: '<path d="M17 7 7 17M7 9v8h8"/>',
    callOut: '<path d="M7 17 17 7M9 7h8v8"/>',
    callMissed: '<path d="m5 5 14 14M19 5 5 19"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M10 6H5v13h13v-5"/>'
  };

  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function byId(list, id) {
    for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* ---------------- état local (carnet) ---------------- */
  var store = loadStore();
  var gpsSelected = (D.gps && D.gps.points && D.gps.points.length) ? D.gps.points.length - 1 : 0;

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.pins)) return { pins: parsed.pins.filter(function (p) { return p && p.id; }) };
      }
    } catch (e) { /* stockage indisponible : on reste en mémoire */ }
    return { pins: [] };
  }

  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* silencieux */ }
  }

  function isPinned(id) {
    return store.pins.some(function (p) { return p.id === id; });
  }

  function pinBtn(ev, app, extraClass) {
    if (!ev) return '';
    var on = isPinned(ev.id);
    return '<button type="button" class="pin-btn ' + (on ? 'is-on ' : '') + (extraClass || '') + '" data-pin="' + esc(ev.id) + '" data-pin-label="' + esc(ev.label) + '" data-pin-app="' + esc(app || '') + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + icon('pin') + '<span class="pin-label">' + (on ? 'Épinglé' : 'Épingler') + '</span></button>';
  }

  function togglePin(id, label, app) {
    if (isPinned(id)) {
      store.pins = store.pins.filter(function (p) { return p.id !== id; });
      showToast('Retiré du carnet');
    } else {
      store.pins.push({ id: id, label: label, app: app || '' });
      showToast('Épinglé au carnet');
    }
    saveStore();
    if (currentRoute().name === 'app' && currentRoute().app === 'notebook') { render(); return; }
    var buttons = document.querySelectorAll('[data-pin]');
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      if (b.getAttribute('data-pin') !== id) continue;
      var on = isPinned(id);
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var lab = b.querySelector('.pin-label');
      if (lab) lab.textContent = on ? 'Épinglé' : 'Épingler';
    }
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('phone-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'phone-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 1600);
  }

  function copyText(text, okMsg, failMsg) {
    function done(ok) { showToast(ok ? okMsg : failMsg); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta); done(ok);
    } catch (e) { done(false); }
  }

  /* ---------------- routage ---------------- */
  function currentRoute() {
    var raw = (location.hash || '').replace(/^#\/?/, '');
    var parts = raw.split('/');
    var name = parts[0] || '';
    if (name === 'home') return { name: 'home' };
    if (name === 'app' && parts[1]) return { name: 'app', app: decodeURIComponent(parts[1]) };
    if (name === 'thread' && parts[1]) return { name: 'thread', id: decodeURIComponent(parts[1]) };
    if (name === 'doc' && parts[1]) return { name: 'doc', id: decodeURIComponent(parts[1]) };
    if (name === 'photo' && parts[1]) return { name: 'photo', id: decodeURIComponent(parts[1]) };
    return { name: 'lock' };
  }

  function go(hash) {
    if (location.hash.replace(/^#/, '') === hash) render(); else location.hash = hash;
  }

  /* ---------------- briques d'interface ---------------- */
  function statusbar() {
    return '<div class="statusbar"><span>' + esc(D.clock) + '</span><span class="status-right">SANS RÉSEAU<span class="status-battery"><i></i></span></span></div>';
  }

  function appHead(title, sub, back, right) {
    return '<div class="app-head"><a class="icon-btn" href="' + back + '" aria-label="Retour">' + icon('back') + '</a><div class="app-titles"><h2>' + esc(title) + '</h2><p>' + esc(sub || '') + '</p></div>' + (right || '<span class="app-head-spacer"></span>') + '</div>';
  }

  function topBarBack(back) {
    return '<div class="app-head"><a class="icon-btn" href="' + back + '" aria-label="Retour">' + icon('back') + '</a><div class="app-titles"><h2>' + esc(D.owner.name) + '</h2><p>Téléphone ' + esc(D.id.toUpperCase()) + ' · ' + esc(D.tokenLine || '') + '</p></div><span class="app-head-spacer"></span></div>';
  }

  function badgeFor(app) {
    if (app === 'messages') return (D.threads || []).filter(function (t) { return t.unread; }).length;
    if (app === 'phone') return ((D.calls && D.calls.voicemails) || []).length;
    if (app === 'notebook') return store.pins.length;
    return 0;
  }

  function renderLock() {
    return '<div class="screen"><div class="lock-screen">' +
      '<div class="lock-date">' + esc(D.lockDate) + '</div>' +
      '<div class="lock-time">' + esc(D.clock) + '</div>' +
      '<div class="lock-case">' + esc(D.caseLine) + '</div>' +
      '<div class="lock-spacer"></div>' +
      '<div class="lock-notif"><span class="lock-notif-icon">' + esc(D.assetTag || '404') + '</span><div><strong>Scellé ' + esc(D.seizure) + ' — analyse autorisée</strong><span>' + esc(D.lockNotice) + '</span></div></div>' +
      '<div class="lock-owner"><strong>' + esc(D.owner.name) + '</strong><span>' + esc(D.owner.role) + ' · ' + esc(D.owner.age) + ' ans</span></div>' +
      '<a class="unlock-btn" href="#home">' + icon('lock') + ' Déverrouiller le scellé</a>' +
      '<p class="unlock-note">' + esc(D.unlockNote) + ' · <a href="index.html">Accueil du jeu</a></p>' +
      '</div></div>';
  }

  function renderHome() {
    var tiles = (D.apps || []).map(function (app) {
      var meta = APP_META[app];
      if (!meta) return '';
      var n = badgeFor(app);
      return '<a class="app-tile" data-app="' + esc(app) + '" href="#app/' + esc(app) + '">' +
        '<span class="app-icon">' + icon(meta.icon) + (n > 0 ? '<span class="app-badge">' + n + '</span>' : '') + '</span>' +
        '<span class="app-label">' + esc(meta.label) + '</span></a>';
    }).join('');
    return '<div class="screen"><div class="home-screen">' +
      '<p class="home-date">' + esc(D.lockDate) + ' · ' + esc(D.clock) + '</p>' +
      '<h2 class="home-hello">' + esc(D.homeHello || 'Bonjour, analyste.') + '</h2>' +
      '<p class="home-sub">Téléphone de <strong>' + esc(D.owner.name) + '</strong> — ' + esc(D.owner.role) + '</p>' +
      '<div class="home-pill"><i></i> Scellé ' + esc(D.seizure) + ' · ' + esc(D.id.toUpperCase()) + '</div>' +
      '<div class="app-grid">' + tiles + '</div>' +
      '<div class="home-links"><a class="home-link" href="dossier.html">' + icon('notebook') + ' Dossier de synthèse</a><a class="home-link" href="index.html">' + icon('back') + ' Accueil du jeu</a></div>' +
      '<p class="home-foot">' + esc(D.homeFoot || 'Astuce : épinglez les pièces utiles dans votre carnet.') + '</p>' +
      '</div></div>';
  }

  /* ---------------- applications ---------------- */
  function renderMessages() {
    var rows = (D.threads || []).map(function (t) {
      var msgs = t.messages || [];
      var last = msgs[msgs.length - 1] || {};
      var preview = last.audio ? 'Message vocal · ' + last.audio.duration : (last.text || '');
      return '<a class="list-row as-link" href="#thread/' + esc(t.id) + '">' +
        '<span class="avatar ' + esc(t.avatarClass || '') + '">' + esc(t.avatar || t.name.charAt(0)) + '</span>' +
        '<div class="row-main"><div class="row-top"><strong>' + esc(t.name) + '</strong><time>' + esc(last.time || t.lastTime || '') + '</time></div>' +
        '<p class="row-sub">' + esc(preview) + '</p></div>' +
        (t.unread ? '<span class="unread-dot" aria-label="Non lu"></span>' : icon('chevron', 'row-chevron')) +
        '</a>';
    }).join('');
    return appHead('Messages', (D.threads || []).length + ' conversation' + ((D.threads || []).length > 1 ? 's' : ''), '#home') +
      '<div class="list-card">' + rows + '</div>' +
      (D.messagesNote ? '<p class="browser-note">' + esc(D.messagesNote) + '</p>' : '');
  }

  function renderThread(id) {
    var t = byId(D.threads, id);
    if (!t) return appHead('Conversation introuvable', '', '#app/messages') + '<div class="empty-note">Cette conversation n’existe pas.</div>';
    var out = appHead(t.name, t.kind === 'bulles' ? 'Conversation chiffrée' : 'Messages', '#app/messages');
    out += '<div class="thread-pinbar"><span>' + esc(t.subtitle || '') + '</span>' + pinBtn(t.evidence, 'messages', '') + '</div>';
    if (t.note) out += '<p class="thread-encrypted">' + icon('lock') + esc(t.note) + '</p>';
    out += '<div class="thread">';
    var lastDay = null;
    (t.messages || []).forEach(function (m) {
      if (m.day && m.day !== lastDay) {
        out += '<div class="day-sep">' + esc(m.day) + '</div>';
        lastDay = m.day;
      }
      if (m.system) {
        out += '<div class="bubble system">' + esc(m.text) + '</div>';
        return;
      }
      var side = m.me ? 'me' : 'them';
      if (m.audio) {
        out += '<div class="bubble ' + side + ' bubble-voice">' +
          '<div class="voice-head">' + icon('voice') + '<span>Message vocal · ' + esc(m.audio.duration) + '</span></div>' +
          '<audio controls preload="metadata" src="' + esc(m.audio.src) + '"></audio>' +
          '<details class="transcript"><summary>Afficher la transcription</summary><p>' + esc(m.audio.transcript) + '</p></details>' +
          '<div class="msg-meta"><span>' + esc(m.time) + '</span>' + (m.status ? '<span class="msg-status">' + esc(m.status) + '</span>' : '') + '</div>' +
          '</div>';
      } else {
        out += '<div class="bubble ' + side + '"><p class="msg-text">' + esc(m.text) + '</p>' +
          '<div class="msg-meta"><span>' + esc(m.time) + '</span>' + (m.status ? '<span class="msg-status">' + esc(m.status) + '</span>' : '') + '</div></div>';
      }
    });
    out += '</div>';
    return out;
  }

  function renderPhone() {
    var calls = (D.calls && D.calls.log) || [];
    var vms = (D.calls && D.calls.voicemails) || [];
    var out = appHead('Téléphone', 'Appels & messagerie vocale', '#home');
    out += '<p class="section-label">Appels récents</p><div class="list-card">';
    calls.forEach(function (c) {
      var dirLabel = c.dir === 'missed' ? 'Appel manqué' : (c.dir === 'in' ? 'Entrant' : 'Sortant');
      var sub = (c.number ? c.number + ' · ' : '') + dirLabel + (c.duration ? ' · ' + c.duration : '');
      out += '<div class="list-row"><span class="call-dir ' + esc(c.dir) + '">' + icon(c.dir === 'in' ? 'callIn' : (c.dir === 'out' ? 'callOut' : 'callMissed')) + '</span>' +
        '<div class="row-main"><div class="call-name">' + esc(c.name) + '</div><p class="call-sub">' + esc(sub) + '</p></div>' +
        '<div class="call-when"><strong>' + esc(c.time) + '</strong>' + esc(c.day || '') + '</div></div>';
    });
    out += '</div>';
    out += '<p class="section-label">Messagerie vocale</p>';
    if (!vms.length) {
      out += '<div class="empty-note">Aucun message vocal.</div>';
    } else {
      vms.forEach(function (v) {
        out += '<div class="vm-card">' +
          '<div class="vm-top"><span class="avatar ' + esc(v.avatarClass || 'amber') + ' sq">' + icon('voice') + '</span>' +
          '<div class="vm-who"><strong>' + esc(v.from) + '</strong><span>' + esc(v.number || 'Numéro masqué') + ' · ' + esc(v.day || '') + ' ' + esc(v.time || '') + '</span></div>' +
          '<span class="vm-dur">' + esc(v.duration) + '</span></div>' +
          '<audio controls preload="metadata" src="' + esc(v.src) + '"></audio>' +
          '<div class="vm-foot"><details class="vm-transcript"><summary>Afficher la transcription</summary><p>' + esc(v.transcript) + '</p></details>' + pinBtn(v.evidence, 'phone', '') + '</div>' +
          '</div>';
      });
    }
    return out;
  }

  function photoImg(p) {
    if (!p.src) return '<img src="' + esc(p.fallback) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy">';
    return '<img src="' + esc(p.src) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + esc(p.fallback) + '\'">';
  }

  function renderPhotos() {
    var photos = D.photos || [];
    var grid = photos.map(function (p) {
      return '<a class="photo-thumb" href="#photo/' + esc(p.id) + '">' + photoImg(p) +
        '<span class="ph-cap"><strong>' + esc(p.title) + '</strong><span>' + esc(p.shortDate || p.date) + '</span></span></a>';
    }).join('');
    return appHead('Galerie', photos.length + ' élément' + (photos.length > 1 ? 's' : ''), '#home') + '<div class="photo-grid">' + grid + '</div>';
  }

  function renderPhoto(id) {
    var p = byId(D.photos, id);
    if (!p) return appHead('Photo introuvable', '', '#app/photos') + '<div class="empty-note">Cette photo n’existe pas.</div>';
    return appHead(p.title, p.date || 'Galerie', '#app/photos') +
      '<div class="photo-viewer">' + photoImg(p) +
      '<div class="photo-meta"><strong>' + esc(p.title) + '</strong><span>' + esc(p.date) + (p.location ? ' · ' + esc(p.location) : '') + '</span>' + (p.source ? '<em>' + esc(p.source) + '</em>' : '') + '</div>' +
      '<p class="photo-caption">' + esc(p.caption) + '</p>' +
      '<div class="pin-row">' + pinBtn(p.evidence, 'photos', 'block') + '</div></div>';
  }

  function renderFiles() {
    var files = D.files || [];
    var rows = files.map(function (f) {
      var isVideo = f.kind === 'video';
      return '<a class="file-row" href="#doc/' + esc(f.id) + '">' +
        '<span class="file-ico ' + (isVideo ? 'video' : '') + '">' + icon(isVideo ? 'video' : 'files') + '</span>' +
        '<div class="row-main"><div class="file-title">' + esc(f.title) + '</div><p class="file-meta">' + esc(f.meta) + '</p></div>' + icon('chevron', 'row-chevron') + '</a>';
    }).join('');
    return appHead('Fichiers', files.length + ' document' + (files.length > 1 ? 's' : ''), '#home') + '<div class="list-card">' + rows + '</div>';
  }

  function renderDoc(id) {
    var f = byId(D.files, id);
    if (!f) return appHead('Document introuvable', '', '#app/files') + '<div class="empty-note">Ce document n’existe pas.</div>';
    var out = appHead(f.shortTitle || f.title, f.meta || 'Document', '#app/files');
    out += '<div class="doc-viewer">';
    if (f.kind === 'video') {
      out += '<div class="video-card"><video controls playsinline preload="metadata" poster="' + esc(f.poster) + '"><source src="' + esc(f.src) + '" type="video/mp4">Votre navigateur ne peut pas lire cette vidéo.</video></div>' +
        '<p class="video-desc">' + esc(f.description) + '</p><p class="video-meta">' + esc(f.videoMeta || f.meta) + '</p>';
    } else {
      out += f.html;
    }
    out += '<div class="pin-row">' + pinBtn(f.evidence, 'files', 'block') + '</div></div>';
    return out;
  }

  function renderNotes() {
    var notes = D.notes || [];
    var out = appHead('Notes', notes.length + ' note' + (notes.length > 1 ? 's' : ''), '#home');
    notes.forEach(function (n) {
      out += '<div class="note-phone"><div class="n-head"><h3>' + esc(n.title) + '</h3><time>' + esc(n.date || '') + '</time></div><p>' + esc(n.body) + '</p>' + pinBtn(n.evidence, 'notes', '') + '</div>';
    });
    return out;
  }

  function renderBrowser() {
    var b = D.browser || { history: [] };
    var out = appHead('Navigateur', 'Historique & favoris', '#home');
    out += '<div class="browser-bar">' + icon('lock') + '<span>' + esc(b.bar || 'sirene.port-saintaubin.local — archive locale') + '</span></div>';
    out += '<p class="section-label">' + esc(b.section || 'Historique récent') + '</p><div class="list-card">';
    (b.history || []).forEach(function (h) {
      out += '<div class="history-item"><span class="h-ico">' + icon(h.href ? 'globe' : 'clock') + '</span>' +
        '<div class="history-main"><strong>' + esc(h.title) + '</strong><span>' + esc(h.url) + (h.when ? ' · ' + esc(h.when) : '') + '</span></div>' +
        (h.href ? '<a class="history-open" href="' + esc(h.href) + '" target="_blank" rel="noopener">' + esc(h.cta || 'Ouvrir') + ' ' + icon('external') + '</a>' : '') +
        '</div>';
    });
    out += '</div>';
    if (b.note) out += '<p class="browser-note">' + esc(b.note) + '</p>';
    return out;
  }

  function gpsMapSvg() {
    var pts = D.gps.points || [];
    function coords(p) { return p.x + ',' + p.y; }
    var route = [0, 1, 2, 3, 4].map(function (i) { return pts[i] ? coords(pts[i]) : ''; }).filter(Boolean).join(' ');
    var dots = pts.map(function (p, i) {
      var active = i === gpsSelected;
      var red = p.blocked;
      return '<g data-gps-point="' + i + '" style="cursor:pointer">' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (active ? 17 : 13) + '" fill="' + (red ? '#ff6b6b' : '#ffb454') + '" opacity="' + (active ? 0.28 : 0.12) + '"/>' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (active ? 7 : 5.5) + '" fill="' + (red ? '#ff6b6b' : '#ffb454') + '" stroke="#071019" stroke-width="2"/>' +
        '<text x="' + (p.x + 12) + '" y="' + (p.y - 10) + '" font-family="Consolas, monospace" font-size="11" font-weight="700" fill="' + (active ? '#ffffff' : '#c8d5e4') + '">' + esc(p.time) + '</text>' +
        '</g>';
    }).join('');
    return '<svg viewBox="0 0 400 400" role="img" aria-label="Carte schématique du trajet de Karim">' +
      '<defs><pattern id="gridmap" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#1c3447" stroke-width="1"/></pattern></defs>' +
      '<rect width="400" height="400" fill="#0a1722"/><rect width="400" height="400" fill="url(#gridmap)" opacity="0.8"/>' +
      '<path d="M330 0 C310 90 350 170 330 250 C318 310 360 350 400 400 L400 0 Z" fill="#0d2a3b" opacity="0.9"/>' +
      '<path d="M330 0 C310 90 350 170 330 250 C318 310 360 350 400 400" fill="none" stroke="#1e4b63" stroke-width="2"/>' +
      '<text x="352" y="190" font-family="Consolas, monospace" font-size="9" fill="#3f718c" letter-spacing="1" transform="rotate(78 352 190)">CHENAL</text>' +
      '<g fill="none" stroke="#263c50" stroke-linecap="round"><path d="M20 310 C90 280 160 320 210 300 S300 230 390 245" stroke-width="9"/><path d="M60 300 C80 220 100 160 120 20" stroke-width="6"/><path d="M100 235 C160 200 250 200 330 150" stroke-width="5"/><path d="M40 90 C120 110 250 80 320 60" stroke-width="4"/></g>' +
      '<g fill="none" stroke="#e9b25b" stroke-width="1.4" stroke-dasharray="3 5" opacity="0.6"><path d="M20 310 C90 280 160 320 210 300 S300 230 390 245" stroke-width="9"/><path d="M60 300 C80 220 100 160 120 20" stroke-width="6"/></g>' +
      /* quartiers & points de repère */
      '<g font-family="Segoe UI, Arial, sans-serif" fill="#58748c"><text x="24" y="350" font-size="10" letter-spacing="1.4">SAINT-AUBIN</text><text x="262" y="378" font-size="10" letter-spacing="1.2">ZONE PORTUAIRE</text><text x="256" y="118" font-size="10">Hangar Nord</text><text x="262" y="132" font-size="8" fill="#3f5a70">(zone 4)</text><text x="26" y="60" font-size="10">Aire des Salins</text><text x="26" y="74" font-size="8" fill="#3f5a70">Dépôt des Salins ↑</text><text x="158" y="30" font-size="9" fill="#3f5a70">← centre-ville</text></g>' +
      (route ? '<polyline points="' + route + '" fill="none" stroke="#55d6c2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>' : '') +
      '<path d="M' + (pts[3] ? pts[3].x + ',' + pts[3].y : '0,0') + ' L' + (pts[4] ? pts[4].x + ',' + pts[4].y : '0,0') + '" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/>' +
      dots + '</svg>';
  }

  function renderGps() {
    var g = D.gps;
    var out = appHead('Localisation', 'Historique de trajet', '#home');
    out += '<div class="map-card">' + gpsMapSvg() + '<div class="gps-legend"><span><i></i>Points du trajet</span><span><i style="background:#ff6b6b"></i>Dernier point avant immobilisation</span><span>Carte schématique · précision ± 8 m</span></div></div>';
    out += '<div class="list-card">';
    g.points.forEach(function (p, i) {
      out += '<button type="button" class="gps-point ' + (i === gpsSelected ? 'is-active' : '') + '" data-gps-point="' + i + '">' +
        '<span class="gps-time">' + esc(p.time) + '</span><span class="gps-body"><strong>' + esc(p.title) + '</strong><span>' + esc(p.detail) + '</span></span></button>';
    });
    out += '</div>';
    out += '<div class="gps-summary" data-gps-summary><strong>Point sélectionné :</strong> ' + esc(g.points[gpsSelected].long || g.points[gpsSelected].detail) + '</div>';
    if (g.evidence) out += '<div class="pin-row">' + pinBtn(g.evidence, 'gps', 'block') + '</div>';
    return out;
  }

  function selectGpsPoint(idx) {
    gpsSelected = idx;
    var g = D.gps;
    var list = document.querySelectorAll('[data-gps-point]');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      var isPoint = el.getAttribute('data-gps-point') === String(idx);
      if (el.classList.contains('gps-point')) el.classList.toggle('is-active', isPoint);
      if (el.tagName.toLowerCase() === 'g') {
        var circles = el.querySelectorAll('circle');
        if (circles.length >= 2) {
          circles[0].setAttribute('r', isPoint ? '17' : '13');
          circles[0].setAttribute('opacity', isPoint ? '0.28' : '0.12');
          circles[1].setAttribute('r', isPoint ? '7' : '5.5');
        }
        var txt = el.querySelector('text');
        if (txt) txt.setAttribute('fill', isPoint ? '#ffffff' : '#c8d5e4');
      }
    }
    var summary = document.querySelector('[data-gps-summary]');
    if (summary && g.points[idx]) summary.innerHTML = '<strong>Point sélectionné :</strong> ' + esc(g.points[idx].long || g.points[idx].detail);
  }

  function renderRecorder() {
    var recs = D.recorder || [];
    var out = appHead('Enregistreur', recs.length + ' mémo' + (recs.length > 1 ? 's' : '') + ' vocal' + (recs.length > 1 ? 'ux' : ''), '#home');
    recs.forEach(function (r) {
      out += '<div class="rec-card"><div class="rec-head"><span class="rec-dot">' + icon('mic') + '</span><div><strong>' + esc(r.title) + '</strong><span>' + esc(r.meta) + '</span></div></div>' +
        '<audio controls preload="metadata" src="' + esc(r.src) + '"></audio>' +
        '<details class="transcript"><summary>Afficher la transcription</summary><p>' + esc(r.transcript) + '</p></details>' +
        '<div class="vm-foot"><span class="call-sub">' + esc(r.duration) + ' · ' + esc(r.format || 'M4A') + '</span>' + pinBtn(r.evidence, 'recorder', '') + '</div></div>';
    });
    return out;
  }

  function renderNotebook() {
    var out = appHead('Carnet', store.pins.length + ' pièce' + (store.pins.length > 1 ? 's' : '') + ' épinglée' + (store.pins.length > 1 ? 's' : ''), '#home');
    out += '<p class="carnet-intro">Votre carnet rassemble les pièces que vous jugez utiles. Il reste sur cet appareil. Copiez-le pour le partager avec votre équipe.</p>';
    if (!store.pins.length) {
      out += '<div class="empty-note">Votre carnet est vide. Ouvrez une conversation, un document, une photo ou un message vocal et appuyez sur « Épingler ».</div>';
    } else {
      store.pins.forEach(function (p) {
        var meta = APP_META[p.app];
        out += '<div class="pin-card"><div class="p-main"><span class="p-app">' + esc(meta ? meta.label : 'Pièce') + '</span><p>' + esc(p.label) + '</p></div>' + pinBtn(p, p.app, '') + '</div>';
      });
      out += '<button type="button" class="act-btn accent" data-copy-notebook>' + icon('copy') + ' Copier le carnet</button>';
    }
    return out;
  }

  function renderSettings() {
    var d = D.deviceInfo || [];
    var out = appHead('Infos scellé', 'Scellé ' + D.seizure, '#home');
    out += '<div class="token-card"><p class="token-kicker">Jeton de recoupement · fragment ' + esc(D.tokenLabel || D.id.toUpperCase()) + ' / 3</p><p class="token-big">' + esc(D.token) + '</p><p class="token-desc">' + esc(D.tokenDesc || 'Rejoignez les trois jetons dans le dossier de synthèse pour déverrouiller l’accusation.') + '</p></div>';
    out += '<div class="info-card">';
    d.forEach(function (row) {
      var mono = row[2] === 'mono';
      out += '<div class="info-row ' + (mono ? 'mono' : '') + '"><span>' + esc(row[0]) + '</span><strong>' + esc(row[1]) + '</strong></div>';
    });
    out += '<div class="info-row"><span>Pièces épinglées</span><strong>' + store.pins.length + '</strong></div></div>';
    out += '<div class="settings-actions"><a class="act-btn accent" href="dossier.html">' + icon('notebook') + ' Ouvrir le dossier de synthèse</a><a class="act-btn" href="index.html">' + icon('back') + ' Retour à l’accueil du jeu</a><button type="button" class="act-btn danger" data-reset-phone>Vider mon carnet</button></div>';
    return out;
  }

  function renderApp(app) {
    switch (app) {
      case 'messages': return renderMessages();
      case 'phone': return renderPhone();
      case 'photos': return renderPhotos();
      case 'files': return renderFiles();
      case 'notes': return renderNotes();
      case 'browser': return renderBrowser();
      case 'gps': return D.gps ? renderGps() : '<div class="empty-note">Aucune donnée de localisation.</div>';
      case 'recorder': return renderRecorder();
      case 'notebook': return renderNotebook();
      case 'settings': return renderSettings();
      default: return appHead('Application indisponible', '', '#home') + '<div class="empty-note">Cette application ne contient rien.</div>';
    }
  }

  /* ---------------- rendu principal ---------------- */
  function render() {
    var r = currentRoute();
    var html;
    if (r.name === 'lock') {
      phoneEl.setAttribute('data-mode', 'lock');
      html = statusbar() + renderLock();
    } else if (r.name === 'home') {
      phoneEl.setAttribute('data-mode', 'home');
      html = statusbar() + renderHome();
    } else {
      phoneEl.setAttribute('data-mode', 'app');
      var inner;
      if (r.name === 'thread') inner = renderThread(r.id);
      else if (r.name === 'doc') inner = renderDoc(r.id);
      else if (r.name === 'photo') inner = renderPhoto(r.id);
      else inner = renderApp(r.app);
      html = statusbar() + '<div class="screen"><div class="app-view">' + inner + '</div></div>';
    }
    phoneEl.innerHTML = html;
    var sc = phoneEl.querySelector('.screen');
    if (sc && r.name !== 'lock') sc.scrollTop = 0;
  }

  /* ---------------- événements ---------------- */
  document.addEventListener('click', function (e) {
    var pin = e.target.closest ? e.target.closest('[data-pin]') : null;
    if (pin) {
      e.preventDefault();
      togglePin(pin.getAttribute('data-pin'), pin.getAttribute('data-pin-label'), pin.getAttribute('data-pin-app'));
      return;
    }
    var gpsEl = e.target.closest ? e.target.closest('[data-gps-point]') : null;
    if (gpsEl && D.gps) {
      selectGpsPoint(parseInt(gpsEl.getAttribute('data-gps-point'), 10));
      return;
    }
    var copyBtn = e.target.closest ? e.target.closest('[data-copy-notebook]') : null;
    if (copyBtn) {
      var text = 'CARNET D’ENQUÊTE — Téléphone ' + D.id.toUpperCase() + ' (' + D.owner.name + ')\n' + store.pins.map(function (p) { return '• ' + p.label; }).join('\n');
      copyText(text, 'Carnet copié', 'Copie impossible sur cet appareil');
      return;
    }
    var resetBtn = e.target.closest ? e.target.closest('[data-reset-phone]') : null;
    if (resetBtn) {
      if (window.confirm('Vider le carnet de ce téléphone ? Les pièces épinglées seront perdues.')) {
        store.pins = [];
        saveStore();
        render();
        showToast('Carnet vidé');
      }
      return;
    }
  });

  window.addEventListener('hashchange', function () {
    if (document.activeElement && document.activeElement.tagName === 'AUDIO') { /* on laisse le lecteur natif */ }
    render();
  });

  // Un hash vide = écran verrouillé. On normalise pour que le bouton précédent fonctionne.
  if (!location.hash) {
    try { history.replaceState(null, '', '#lock'); } catch (e) { /* file:// */ }
  }
  render();
})();
