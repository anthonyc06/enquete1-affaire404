/* ==========================================================================
   L'Affaire du 404 — lecture à voix haute (synthèse vocale du navigateur)
   - Bouton flottant « Écouter / Arrêter » sur toutes les pages.
   - Lit le texte visible du contenu principal (ou de l'écran du téléphone).
   - Ouvre et lit les transcriptions de messages vocaux (details.transcript).
   - Ne lit pas les MP3 : ils restent lus par leurs lecteurs <audio> natifs.
   - API : window.speechSynthesis (aucune donnée envoyée, aucune dépendance).
   ========================================================================== */
(function () {
  'use strict';

  var synth = window.speechSynthesis;
  var Utter = window.SpeechSynthesisUtterance;
  if (!synth || typeof Utter !== 'function' || typeof synth.speak !== 'function') return;

  var BLOCK = {
    ADDRESS: 1, ARTICLE: 1, ASIDE: 1, BLOCKQUOTE: 1, BR: 1, DD: 1, DETAILS: 1, DIV: 1, DL: 1, DT: 1,
    FIELDSET: 1, FIGCAPTION: 1, FIGURE: 1, FOOTER: 1, FORM: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1,
    HEADER: 1, HR: 1, LI: 1, MAIN: 1, NAV: 1, OL: 1, P: 1, PRE: 1, SECTION: 1, SUMMARY: 1, TABLE: 1,
    TBODY: 1, TD: 1, TFOOT: 1, TH: 1, THEAD: 1, TR: 1, UL: 1
  };
  var SKIP_TAG = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, SVG: 1, CANVAS: 1, AUDIO: 1, VIDEO: 1,
    BUTTON: 1, INPUT: 1, SELECT: 1, TEXTAREA: 1, OPTION: 1
  };
  var SKIP_CLASS = { 'tts-fab': 1, toast: 1, 'tts-status': 1, 'pin-btn': 1, 'unlock-btn': 1 };

  var state = { speaking: false, started: false, chunks: [], watchdog: 0, resetTimer: 0 };
  var btn = null;
  var labelEl = null;

  /* ---------------- voix ---------------- */
  function pickVoice() {
    var voices = [];
    try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
    if (!voices.length) return null;
    var fr = voices.filter(function (v) { return v && v.lang && /^fr(\b|[-_])/i.test(v.lang); });
    if (!fr.length) return null;
    var preferred = /(amelie|amélie|audrey|denise|vivienne|hortense|thomas|julie|celine|céline|paul|google français|microsoft|natural|premium|enhanced)/i;
    function score(v) {
      var s = 0;
      if (/^fr[-_]fr/i.test(v.lang)) s += 4;
      if (preferred.test(v.name || '')) s += 2;
      if (v.localService) s += 1;
      if (v.default) s += 1;
      return s;
    }
    fr.sort(function (a, b) { return score(b) - score(a); });
    return fr[0];
  }

  /* ---------------- extraction du texte ---------------- */
  function getRoot() {
    return document.querySelector('[data-tts-root]') ||
      document.querySelector('#phone .screen') ||
      document.querySelector('#phone') ||
      document.querySelector('main') ||
      document.body;
  }

  function clean(s) {
    return String(s || '').replace(/\u00a0/g, ' ').replace(/[ \t\r\f\v]+/g, ' ').trim();
  }

  function isTranscript(details) {
    return details.classList && (details.classList.contains('transcript') || details.classList.contains('vm-transcript'));
  }

  function directSummary(details) {
    for (var i = 0; i < details.children.length; i++) {
      if (details.children[i].tagName === 'SUMMARY') return details.children[i];
    }
    return null;
  }

  function walk(node, parts) {
    if (!node) return;
    if (node.nodeType === 3) {
      var t = clean(node.nodeValue);
      if (t) parts.push(t);
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.tagName ? node.tagName.toUpperCase() : '';
    if (SKIP_TAG[tag]) return;
    if (node.hidden || node.getAttribute('aria-hidden') === 'true' || node.hasAttribute('data-tts-skip')) return;
    if (node.classList) {
      for (var c in SKIP_CLASS) {
        if (SKIP_CLASS.hasOwnProperty(c) && node.classList.contains(c)) return;
      }
    }
    if (tag === 'DETAILS') {
      var transcript = isTranscript(node);
      if (transcript && !node.open) node.open = true; // montre la transcription pendant la lecture
      var sum = directSummary(node);
      if (!node.open) {
        // fermé : on ne lit que le résumé
        if (sum) walk(sum, parts);
      } else {
        for (var j = 0; j < node.children.length; j++) {
          var ch = node.children[j];
          if (ch.tagName === 'SUMMARY' && transcript) continue; // « Afficher la transcription » inutile à l'oral
          walk(ch, parts);
        }
      }
      if (BLOCK[tag]) parts.push('\n');
      return;
    }
    for (var k = 0; k < node.childNodes.length; k++) walk(node.childNodes[k], parts);
    if (BLOCK[tag]) parts.push('\n');
  }

  function collectText(root) {
    var parts = [];
    walk(root, parts);
    return parts.join(' ')
      .replace(/[ \t]*\n[ \t]*/g, '\n')
      .replace(/\n{2,}/g, '\n')
      .replace(/ +\n/g, '\n')
      .replace(/\n +/g, '\n')
      .trim();
  }

  function splitLong(par, max) {
    var out = [];
    var sentences = par.match(/[^.!?…]+[.!?…]+[»"”’)]*|[^.!?…]+$/g) || [par];
    var buf = '';
    function pushBuf() { if (buf) { out.push(clean(buf)); buf = ''; } }
    function hard(s) {
      // phrase très longue : découpe après les virgules / points-virgules / deux-points, puis les mots
      var bits = s.replace(/([,;:])\s+/g, '$1|').split('|');
      var cur = '';
      function pushCur() { if (cur) { out.push(clean(cur)); cur = ''; } }
      bits.forEach(function (b) {
        if (cur && (cur + ' ' + b).length > max) pushCur();
        cur = cur ? cur + ' ' + b : b;
      });
      cur = clean(cur);
      while (cur.length > max) {
        var cut = cur.lastIndexOf(' ', max);
        if (cut < max * 0.4) cut = max;
        out.push(clean(cur.slice(0, cut)));
        cur = cur.slice(cut);
      }
      if (cur) out.push(clean(cur));
    }
    sentences.forEach(function (s) {
      s = clean(s);
      if (!s) return;
      if (s.length > max) { pushBuf(); hard(s); return; }
      if (buf && (buf + ' ' + s).length > max) pushBuf();
      buf = buf ? buf + ' ' + s : s;
    });
    pushBuf();
    return out;
  }

  function chunkText(text, max) {
    max = max || 190;
    var chunks = [];
    text.split(/\n+/).forEach(function (par) {
      par = clean(par);
      if (!par) return;
      if (/^[•·\-–—\s]+$/.test(par)) return;
      splitLong(par, max).forEach(function (c) { if (c) chunks.push(c); });
    });
    return chunks;
  }

  /* ---------------- lecture ---------------- */
  function clearTimers() {
    if (state.watchdog) { clearTimeout(state.watchdog); state.watchdog = 0; }
  }

  function updateButton() {
    if (!btn) return;
    btn.setAttribute('aria-pressed', state.speaking ? 'true' : 'false');
    btn.setAttribute('aria-label', state.speaking ? 'Arrêter la lecture à voix haute' : 'Écouter la page à voix haute');
    btn.setAttribute('title', state.speaking ? 'Arrêter la lecture à voix haute' : 'Lire la page à voix haute (synthèse vocale du téléphone)');
    if (labelEl) labelEl.textContent = state.speaking ? 'Arrêter' : 'Écouter';
    btn.classList.toggle('is-speaking', state.speaking);
  }

  function flashButton(msg) {
    if (!btn || !labelEl) return;
    if (state.resetTimer) { clearTimeout(state.resetTimer); state.resetTimer = 0; }
    labelEl.textContent = msg;
    btn.setAttribute('data-state', 'error');
    state.resetTimer = setTimeout(function () {
      state.resetTimer = 0;
      btn.removeAttribute('data-state');
      updateButton();
    }, 3200);
  }

  function pauseMedia() {
    var media = document.querySelectorAll('audio, video');
    for (var i = 0; i < media.length; i++) {
      try { if (!media[i].paused) media[i].pause(); } catch (e) { /* ignore */ }
    }
  }

  function finish() {
    clearTimers();
    state.speaking = false;
    state.started = false;
    state.chunks = [];
    updateButton();
  }

  function stop(userInitiated) {
    clearTimers();
    var was = state.speaking;
    state.speaking = false;
    state.started = false;
    state.chunks = [];
    try { synth.cancel(); } catch (e) { /* ignore */ }
    updateButton();
    return was;
  }

  function fail(msg) {
    clearTimers();
    state.speaking = false;
    state.started = false;
    state.chunks = [];
    try { synth.cancel(); } catch (e) { /* ignore */ }
    updateButton();
    flashButton(msg || 'Voix indisponible');
  }

  function start() {
    var root = getRoot();
    var text = collectText(root);
    var chunks = chunkText(text);
    if (!chunks.length) { flashButton('Rien à lire'); return; }

    try { synth.cancel(); } catch (e) { /* ignore */ }
    pauseMedia();

    state.speaking = true;
    state.started = false;
    state.chunks = chunks;
    updateButton();

    var voice = pickVoice();
    for (var i = 0; i < chunks.length; i++) {
      (function (idx) {
        var u = new Utter(chunks[idx]);
        u.lang = 'fr-FR';
        u.rate = 1;
        u.pitch = 1;
        u.volume = 1;
        if (voice) u.voice = voice;
        u.onstart = function () {
          if (!state.speaking) return;
          state.started = true;
          if (state.watchdog) { clearTimeout(state.watchdog); state.watchdog = 0; }
        };
        if (idx === chunks.length - 1) {
          u.onend = function () { if (state.speaking) finish(); };
        }
        if (idx === 0) {
          u.onerror = function (ev) {
            var err = ev && ev.error ? String(ev.error) : '';
            if (err === 'interrupted' || err === 'canceled') return;
            if (state.speaking) fail('Voix indisponible');
          };
        }
        try { synth.speak(u); } catch (e) { if (state.speaking) fail('Voix indisponible'); }
      })(i);
    }
    try { if (synth.paused) synth.resume(); } catch (e) { /* ignore */ }

    // Si la synthèse ne démarre pas (aucune voix installée, moteur muet…), on prévient proprement.
    state.watchdog = setTimeout(function () {
      state.watchdog = 0;
      if (state.speaking && !state.started) fail('Voix indisponible');
    }, 3000);
  }

  function toggle() {
    if (state.speaking) stop(true); else start();
  }

  /* ---------------- bouton ---------------- */
  function mount() {
    if (btn || !document.body) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tts-fab';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Écouter la page à voix haute');
    btn.setAttribute('title', 'Lire la page à voix haute (synthèse vocale du téléphone)');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>' +
      '<span class="tts-fab-label">Écouter</span>';
    labelEl = btn.querySelector('.tts-fab-label');
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      toggle();
    });
    document.body.appendChild(btn);
  }

  /* ---------------- arrêt automatique ---------------- */
  window.addEventListener('hashchange', function () { stop(false); });
  window.addEventListener('popstate', function () { stop(false); });
  window.addEventListener('pagehide', function () { stop(false); });
  window.addEventListener('beforeunload', function () { try { synth.cancel(); } catch (e) { /* ignore */ } });
  document.addEventListener('play', function (e) {
    var t = e.target;
    if (!t || !t.tagName) return;
    var tag = t.tagName.toUpperCase();
    if ((tag === 'AUDIO' || tag === 'VIDEO') && state.speaking) stop(false);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.speaking) stop(true);
  });
  // si la vue du téléphone est re-rendue sans changement de hash, on coupe la lecture
  document.addEventListener('click', function (e) {
    if (!state.speaking) return;
    var t = e.target;
    if (t && t.closest && t.closest('a[href^="#"]')) stop(false);
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
