/* ==========================================================================
   L'Affaire du 404 — dossier de synthèse
   Code de recoupement : jetons A (HV) + B (04) + C (12) = HV0412
   ========================================================================== */
(function () {
  'use strict';

  var CODE = 'HV0412';
  var STORE_KEY = 'enquete404_dossier_v1';

  var QUESTIONS = [
    {
      id: 'q1',
      title: 'Qui se cache derrière « Le Conservateur » ?',
      hint: 'Le commanditaire qui a monté toute l’opération.',
      options: ['Léa Marchand', 'Hélène Ferrand', 'Bruno Tissier', 'Thierry Lemoine', 'Yann Vasseur'],
      answer: 1,
      why: 'Le poste 4412 et le badge HV-0412 signent tous les actes de l’opération (OT-404, M-2211, ticket 0417, export CAM-12). L’annuaire SIRENE relie le poste 4412 à Hélène Ferrand, directrice des opérations. Sa voix et son vocabulaire (« je conserve », « Le Conservateur ») reviennent dans le message vocal du téléphone A et l’e-mail du 12 novembre.'
    },
    {
      id: 'q2',
      title: 'Quel était le rôle de Léa, Karim et Marc ?',
      hint: 'Ils croyaient voler des câbles et organiser un coup…',
      options: [
        'Les commanditaires de toute l’opération',
        'Des lampistes manipulés, destinés à servir de faux coupables',
        'Des agents du port chargés de protéger les scellés',
        'De simples témoins, extérieurs au vol'
      ],
      answer: 1,
      why: 'Léa est payée 15 000 € pour « sortir le 404 » qu’on lui présente comme du fret ; Karim reçoit 2 000 € pour déplacer un conteneur de câbles ; Marc 800 € pour une « coupure de maintenance ». Aucun des trois ne sait ce que contient réellement SC-404. Le « 404 » qu’ils manipulent est un leurre : leur interpellation devait clore l’affaire.'
    },
    {
      id: 'q3',
      title: 'Que contient réellement le conteneur SC-404 ?',
      hint: 'Ce que le port Cache depuis mars 2025.',
      options: [
        'Des câbles électriques usagés',
        'Des palettes de pièces détachées',
        'Les scellés du dossier Quai 9 — l’enquête sur l’accident de la grue du 12 mars 2025',
        'Du matériel de maintenance réseau'
      ],
      answer: 2,
      why: 'L’export d’inventaire du téléphone C et le détail d’OT-404 dans SIRENE l’indiquent : SC-404 renferme les scellés du dossier Quai 9 (accident de la grue du 12/03/2025) — 14 cartons, 3 pièces à conviction et un disque dur. Les câbles, c’est SC-410, le conteneur que Karim a chargé au quai 7.'
    },
    {
      id: 'q4',
      title: 'Où doit se dérouler la remise finale ?',
      hint: 'Léa y a pris une photo pour un devis le 10 novembre.',
      options: [
        'Hangar Nord, zone 4',
        'Quai 7, poste 3',
        'Dépôt des Salins, route de la Pointe — portail bleu',
        'Station du Pont, 24 route de la Pointe'
      ],
      answer: 2,
      why: 'Le contrat de Léa (article 3) et la photo du 10 novembre désignent le Dépôt des Salins, route de la Pointe, portail bleu, code 0417. Le message de Bruno Tissier précise « pas le hangar nord… le dépôt » : le hangar Nord n’est qu’un prétexte à caméras.'
    },
    {
      id: 'q5',
      title: 'Quand la remise finale est-elle fixée ?',
      hint: 'L’heure a été changée pendant la nuit.',
      options: [
        'Samedi 14 novembre à 23 h 15',
        'Dimanche 15 novembre à 6 h 30',
        'Dimanche 15 novembre à 16 h 30',
        'Lundi 16 novembre à 8 h 00'
      ],
      answer: 2,
      why: 'Le message vocal de Bruno Tissier (dim. 00:14, téléphone B) annonce : « Ils ont changé l’heure. La remise, c’est dimanche, seize heures trente. » L’échéance initiale du samedi soir est caduque, et l’OT-404 est passé en « livraison différée » à 23:36.'
    }
  ];

  var SOLUTION_HTML = '' +
    '<p class="sol-kicker">Résolution de l’enquête</p>' +
    '<h3 id="solution-title">Hélène Ferrand, « Le Conservateur », a organisé le vol de son propre port.</h3>' +
    '<p class="sol-lead">Directrice des opérations du port de Saint-Aubin, elle voulait faire disparaître les scellés du dossier Quai 9 — l’enquête sur l’accident de la grue du 12 mars 2025 — et faire porter le chapeau à trois petites mains.</p>' +

    '<h4>Les cinq réponses</h4>' +
    '<ol class="sol-answers">' +
    '<li><strong>Le cerveau :</strong> Hélène Ferrand, directrice des opérations, poste 4412, badge HV-0412.</li>' +
    '<li><strong>Le rôle de Léa, Karim et Marc :</strong> des lampistes manipulés, destinés à servir de faux coupables.</li>' +
    '<li><strong>Le contenu réel de SC-404 :</strong> les scellés du dossier Quai 9 (accident de la grue, 12/03/2025).</li>' +
    '<li><strong>Le lieu de la remise :</strong> le Dépôt des Salins, route de la Pointe, portail bleu (code 0417).</li>' +
    '<li><strong>L’heure de la remise :</strong> dimanche 15 novembre 2026, 16 h 30.</li>' +
    '</ol>' +

    '<h4>Le montage, étape par étape</h4>' +
    '<ol class="sol-timeline">' +
    '<li><time>Ven. 13 nov. · 16:05</time><span>Le conteneur SC-410 (câbles électriques usagés) est déclaré sorti du quai 7 pour « mise à quai ». Les caméras du quai 7 le verront ailleurs.</span></li>' +
    '<li><time>Ven. 13 nov. · 17:50</time><span>Le ticket visiteur 0417 est pré-enregistré pour la porte Sud par HV-0412 : l’entrée de Karim est déjà prévue.</span></li>' +
    '<li><time>Ven. 13 nov. · 18:12</time><span>HV-0412 valide l’ordre de transfert OT-404 : le conteneur SC-404 (les scellés) doit sortir par la porte Nord, sur le camion CAM-12 de Salins Environnement, direction le Dépôt des Salins.</span></li>' +
    '<li><time>Ven. 13 nov. · 18:42</time><span>Le Conservateur envoie à Léa la photo d’un conteneur gris marqué « 404 » au quai 7. Léa croit avoir affaire à du fret ; le contrat prévoit 15 000 € et 5 000 € d’avance.</span></li>' +
    '<li><time>Ven. 13 nov. · 21:14 → 22:20</time><span>Léa recrute Karim (2 000 € pour « un conteneur de câbles ») et Marc (800 € pour couper CAM-07 et CAM-12). Le Conservateur lui a soufflé : « Évitez le hangar nord, c’est un piège à caméras. »</span></li>' +
    '<li><time>Sam. 14 nov. · 22:36</time><span><strong>Le vrai vol a lieu maintenant :</strong> SC-404 sort par la porte Nord sur le camion Salins Environnement. La caméra CAM-12 filme tout — et personne n’a encore coupé les caméras.</span></li>' +
    '<li><time>Sam. 14 nov. · 22:41</time><span>HV-0412 crée le ticket M-2211 : coupure de CAM-07 et CAM-12 de 23:10 à 23:35, « ne pas consigner au registre ».</span></li>' +
    '<li><time>Sam. 14 nov. · 22:47</time><span>Léa, elle, attend sagement sur l’aire des Salins, sa camionnette immortalisée en photo.</span></li>' +
    '<li><time>Sam. 14 nov. · 22:53</time><span>Karim fait le plein à la Station du Pont : 20 € de gasoil, reçu conservé.</span></li>' +
    '<li><time>Sam. 14 nov. · 23:02</time><span>Karim entre par la porte Sud avec le ticket 0417 pré-enregistré par HV-0412.</span></li>' +
    '<li><time>Sam. 14 nov. · 23:06 → 23:07</time><span>Au quai 7, poste 3, il charge « le 404 » : en réalité SC-410, le conteneur de câbles. Sa photo montre la plaque SC-410 sous le « 404 » bombé.</span></li>' +
    '<li><time>Sam. 14 nov. · 23:10</time><span>Marc coupe CAM-07 et CAM-12. Le noir est total sur le quai 7 — et sur la porte Nord, dont la sortie de 22:36 a déjà été filmée.</span></li>' +
    '<li><time>Sam. 14 nov. · 23:12 → 23:13</time><span>Le poste 4412 appelle la sûreté : « Laissez-le. Tout se passe comme prévu. » La même phrase, mot pour mot, est envoyée à Léa sur Bulles.</span></li>' +
    '<li><time>Sam. 14 nov. · 23:14</time><span>Karim enregistre son mémo : « C’est pas des palettes, c’est un conteneur entier… la barrière refuse le ticket. » Le ticket 0417 est un ticket d’entrée, sans bon de sortie : la barrière le bloque. C’était prévu.</span></li>' +
    '<li><time>Sam. 14 nov. · 23:16</time><span>Hélène Ferrand laisse un message à Marc : « Les caméras sont bien coupées… ne parlez à personne du conteneur 404. On se reverra à l’audit. »</span></li>' +
    '<li><time>Sam. 14 nov. · 23:17</time><span>Karim voit arriver une camionnette de sécurité, abandonne le camion et fuit à pied sans son téléphone.</span></li>' +
    '<li><time>Sam. 14 nov. · 23:34 → 23:36</time><span>Marc exporte pour HV-0412 la séquence CAM-12 de 22:30–22:45. Deux minutes plus tard, HV-0412 passe OT-404 en « livraison différée » : la remise est reportée.</span></li>' +
    '<li><time>Dim. 15 nov. · 00:14</time><span>Bruno Tissier, de la manutention (06 44 71 09 12, annuaire SIRENE), prévient Karim : « Ils ont changé l’heure. La remise, c’est dimanche, seize heures trente. Et pas le hangar nord, hein ! Le dépôt, tu sais lequel. »</span></li>' +
    '<li><time>Dim. 15 nov. · 06:05 → 06:43</time><span>Les téléphones de Léa, Karim et Marc sont saisis. Le portail SIRENE est ouvert par l’équipe : le journal, l’annuaire et l’export CAM-12 confirment tout.</span></li>' +
    '<li><time>Dim. 15 nov. · 16:30</time><span><strong>La remise que l’enquête devait empêcher :</strong> Dépôt des Salins, route de la Pointe, portail bleu, code 0417.</span></li>' +
    '</ol>' +

    '<h4>Pourquoi Hélène Ferrand ne pouvait pas être « Le Conservateur » sans laisser de traces</h4>' +
    '<ul class="sol-points">' +
    '<li><strong>Le badge :</strong> HV-0412 revient sur le ticket 0417 (téléphone B), sur OT-404 et M-2211 (SIRENE), sur l’export CAM-12 (téléphone C). L’annuaire SIRENE donne HV-0412 = Hélène Ferrand, poste 4412.</li>' +
    '<li><strong>Le mot :</strong> « je conserve personnellement les pièces du dossier 404 » (message vocal et e-mail du téléphone A) — c’est elle qui a choisi le pseudonyme « Le Conservateur ».</li>' +
    '<li><strong>La voix :</strong> le message vocal du Conservateur à Léa et le message vocal « Hélène Ferrand » à Marc sont la même voix, au timbre près.</li>' +
    '<li><strong>L’heure :</strong> la coupure des caméras de 23:10 ne sert qu’à couvrir un faux vol déjà prévu par elle ; son véritable intérêt était l’export de la séquence de 22:36, qu’elle a fait télécharger par Marc avant que la porte Nord ne soit « en maintenance ».</li>' +
    '<li><strong>Le mobile :</strong> l’audit externe du lundi 16 novembre portait sur le port. Si les scellés du dossier Quai 9 disparaissaient et que trois voleurs étaient arrêtés avec un conteneur marqué « 404 », l’affaire était classée.</li>' +
    '</ul>' +

    '<h4>Indices croisés, téléphone par téléphone</h4>' +
    '<div class="sol-cols">' +
    '<div><h5>Téléphone A · Léa — jeton HV</h5><ul><li>Fil « Le Conservateur » : 15 000 €, 5 000 € d’avance, « Laissez-le. Tout se passe comme prévu. »</li><li>Contrat : remise au Dépôt des Salins, portail bleu 0417.</li><li>E-mail et message vocal de H. Ferrand : poste 4412, « je conserve ».</li><li>Photos : conteneur « 404 » au quai 7 (18:42), camionnette à l’aire des Salins (22:47), Dépôt des Salins (10 nov.).</li></ul></div>' +
    '<div><h5>Téléphone B · Karim — jeton 04</h5><ul><li>Ticket porte Sud 0417, pré-enregistré par HV-0412, entrée à 23:02.</li><li>Photo du conteneur chargé : plaque SC-410.</li><li>Mémo de 23:14 et trajet GPS (domicile → Station du Pont 22:53 → porte Sud 23:02 → quai 7 23:06 → barrière 23:14–23:17).</li><li>Message de Bruno (00:14) : remise dimanche 16 h 30, au dépôt, pas au hangar nord.</li></ul></div>' +
    '<div><h5>Téléphone C · Marc — jeton 12</h5><ul><li>Note M-2211 et messages de Yann : coupure ordonnée par « la direction » via le compte de Marc.</li><li>Message vocal d’Hélène Ferrand (23:16) : « Les caméras sont bien coupées… »</li><li>SIRENE : OT-404 signé HV-0412, SC-404 = scellés du dossier Quai 9, sortie porte Nord à 22:36.</li><li>Vidéo CAM-12 et capture d’export : le camion Salins Environnement quitte le port avec le « 404 ».</li></ul></div>' +
    '</div>';

  /* ---------------- stockage ---------------- */
  function defaultState() {
    return { unlocked: false, unlockedCode: '', lockAttempts: 0, quizAttempts: 0, solved: false, answers: {}, board: '', revealed: false, bad: [] };
  }
  function loadState() {
    var s = defaultState();
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          s.unlocked = !!p.unlocked;
          s.unlockedCode = typeof p.unlockedCode === 'string' ? p.unlockedCode : '';
          s.lockAttempts = p.lockAttempts | 0;
          s.quizAttempts = p.quizAttempts | 0;
          s.solved = !!p.solved;
          s.answers = p.answers && typeof p.answers === 'object' ? p.answers : {};
          s.board = typeof p.board === 'string' ? p.board : '';
          s.revealed = !!p.revealed;
          s.bad = Array.isArray(p.bad) ? p.bad : [];
        }
      }
    } catch (e) { /* stockage indisponible */ }
    return s;
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* silencieux */ }
  }

  var state = loadState();
  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function normalizeCode(raw) {
    return String(raw || '').toUpperCase().replace(/[\s\-_.·]/g, '');
  }
  function correctCount() {
    var n = 0;
    QUESTIONS.forEach(function (q) {
      if (state.answers[q.id] !== undefined && Number(state.answers[q.id]) === q.answer) n++;
    });
    return n;
  }

  /* ---------------- verrou ---------------- */
  function paintTokens() {
    var parts = state.unlocked ? ['HV', '04', '12'] : ['?', '?', '?'];
    ['a', 'b', 'c'].forEach(function (letter, i) {
      var el = $('ltok-' + letter);
      if (!el) return;
      el.querySelector('strong').textContent = parts[i];
      el.classList.toggle('is-found', state.unlocked);
    });
  }

  function paintProgress() {
    var el = $('dossier-progress');
    if (!state.unlocked) {
      el.textContent = 'Dossier verrouillé. Réunissez les trois jetons (Infos scellé) pour composer le code de recoupement.';
      el.className = 'dossier-progress';
      return;
    }
    if (state.solved) {
      el.textContent = 'Dossier résolu ! Les cinq réponses sont justes' + (state.quizAttempts > 1 ? ' (après ' + state.quizAttempts + ' validations).' : ' du premier coup.');
      el.className = 'dossier-progress is-solved';
    } else {
      var answered = QUESTIONS.filter(function (q) { return state.answers[q.id] !== undefined; }).length;
      el.textContent = 'Dossier déverrouillé — ' + answered + ' réponse' + (answered > 1 ? 's' : '') + ' sur 5.';
      el.className = 'dossier-progress is-open';
    }
  }

  function showLock() {
    $('lock-panel').hidden = false;
    $('quiz-panel').hidden = true;
    paintTokens();
    paintProgress();
  }

  function showQuiz() {
    $('lock-panel').hidden = true;
    $('quiz-panel').hidden = false;
    $('unlocked-code').textContent = 'HV0412';
    paintTokens();
    paintProgress();
    renderQuestions();
  }

  function handleLock(e) {
    e.preventDefault();
    var input = $('lock-code');
    var msg = $('lock-msg');
    var val = normalizeCode(input.value);
    if (!val) {
      msg.textContent = 'Saisissez les trois fragments, dans l’ordre A → B → C.';
      msg.className = 'form-msg is-error';
      return;
    }
    if (val === CODE) {
      state.unlocked = true;
      state.unlockedCode = CODE;
      saveState();
      msg.textContent = '';
      input.value = '';
      showQuiz();
      var badge = $('quiz-attempts');
      if (badge) badge.textContent = state.quizAttempts ? 'Validations déjà effectuées : ' + state.quizAttempts + '.' : '';
      window.scrollTo({ top: Math.max(0, $('quiz-panel').offsetTop - 80), behavior: 'smooth' });
    } else {
      state.lockAttempts += 1;
      saveState();
      $('lock-attempts').textContent = 'Tentatives : ' + state.lockAttempts;
      msg.textContent = 'Code refusé. Vérifiez l’ordre A → B → C : chaque fragment provient de l’application « Infos scellé » d’un téléphone.';
      msg.className = 'form-msg is-error';
      input.select();
    }
  }

  /* ---------------- questions ---------------- */
  function renderQuestions() {
    var form = $('quiz-form');
    // 1re validation : seul le nombre de bonnes réponses est donné.
    // À partir de la 2e, les questions erronées sont signalées.
    var showMarks = state.quizAttempts >= 2 && !state.solved;
    var html = '';
    QUESTIONS.forEach(function (q, qi) {
      var selected = state.answers[q.id];
      html += '<fieldset class="question' + (showMarks && state.bad.indexOf(q.id) !== -1 ? ' is-wrong' : '') + (state.solved ? ' is-right' : '') + '" data-q="' + q.id + '">' +
        '<legend><span class="q-num">' + (qi + 1) + '</span><span class="q-title">' + esc(q.title) + '</span></legend>' +
        '<p class="q-hint">' + esc(q.hint) + '</p><div class="q-options">';
      q.options.forEach(function (opt, oi) {
        var checked = selected !== undefined && Number(selected) === oi;
        var cls = 'opt';
        if (state.solved && oi === q.answer) cls += ' is-correct';
        else if (showMarks) {
          if (oi === q.answer) cls += ' is-correct';
          else if (checked) cls += ' is-wrong';
        }
        html += '<label class="' + cls + '"><input type="radio" name="' + q.id + '" value="' + oi + '"' + (checked ? ' checked' : '') + (state.solved ? ' disabled' : '') + '><span class="opt-mark" aria-hidden="true"></span><span class="opt-text">' + esc(opt) + '</span></label>';
      });
      html += '</div>';
      if (showMarks && state.bad.indexOf(q.id) !== -1) {
        html += '<p class="q-feedback">Réponse incorrecte. Relisez les pièces liées à cette question avant de modifier votre choix.</p>';
      } else if (state.solved) {
        html += '<p class="q-why"><strong>Pourquoi :</strong> ' + esc(q.why) + '</p>';
      }
      html += '</fieldset>';
    });
    form.innerHTML = html;

    // Résultat de la dernière validation
    if (state.quizAttempts > 0) {
      var res = $('quiz-result');
      res.hidden = false;
      if (state.solved) {
        res.className = 'quiz-result is-success';
        res.innerHTML = '<strong>Dossier résolu.</strong> Les cinq réponses sont justes' + (state.quizAttempts === 1 ? ' du premier coup' : ' (validation n° ' + state.quizAttempts + ')') + '. La solution complète est affichée ci-dessous.';
      } else {
        var n = correctCount();
        res.className = 'quiz-result is-fail';
        if (state.quizAttempts === 1) {
          res.innerHTML = '<strong>Dossier incomplet :</strong> ' + n + ' réponse' + (n > 1 ? ' sont justes' : ' est juste') + ' sur 5. Il reste des erreurs. Reprenez vos pièces, puis modifiez vos réponses et validez à nouveau.';
        } else {
          res.innerHTML = '<strong>' + n + ' réponse' + (n > 1 ? ' sont justes' : ' est juste') + ' sur 5.</strong> Les questions signalées en rouge contiennent une erreur.';
        }
      }
    } else {
      $('quiz-result').hidden = true;
    }

    // Boutons / compteurs
    $('quiz-attempts').textContent = state.quizAttempts ? 'Validations effectuées : ' + state.quizAttempts + '.' : '';
    $('quiz-submit').disabled = state.solved;
    $('quiz-submit').textContent = state.solved ? 'Dossier verrouillé ✓' : 'Verrouiller mes réponses';
    $('reveal-box').hidden = false;
    $('reveal-btn').hidden = state.solved;
    $('solution-panel').hidden = !(state.revealed || state.solved);
    $('solution-panel').innerHTML = SOLUTION_HTML;
    $('reveal-btn').setAttribute('aria-expanded', (state.revealed || state.solved) ? 'true' : 'false');
    $('reveal-btn').textContent = state.revealed ? 'Masquer la solution' : 'Afficher la solution complète et la chronologie';
    paintProgress();
  }

  function handleQuiz(e) {
    e.preventDefault();
    if (state.solved) return;
    var res = $('quiz-result');
    // Lecture des réponses
    var missing = 0;
    QUESTIONS.forEach(function (q) {
      var checked = document.querySelector('input[name="' + q.id + '"]:checked');
      if (checked) state.answers[q.id] = Number(checked.value);
      else delete state.answers[q.id];
      if (state.answers[q.id] === undefined) missing++;
    });
    if (missing > 0) {
      res.hidden = false;
      res.className = 'quiz-result is-fail';
      res.innerHTML = '<strong>Il manque ' + missing + ' réponse' + (missing > 1 ? 's' : '') + '.</strong> Cochez une option pour chaque question avant de verrouiller le dossier.';
      saveState();
      paintProgress();
      return;
    }
    state.quizAttempts += 1;
    var n = correctCount();
    if (n === 5) {
      state.solved = true;
      state.bad = [];
      state.revealed = true;
    } else {
      state.bad = QUESTIONS.filter(function (q) { return Number(state.answers[q.id]) !== q.answer; }).map(function (q) { return q.id; });
    }
    saveState();
    renderQuestions();
    res.hidden = false;
    var top = res.getBoundingClientRect().top + window.pageYOffset - 120;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function clearAnswers() {
    state.answers = {};
    state.bad = [];
    saveState();
    renderQuestions();
    $('quiz-result').hidden = true;
    window.scrollTo({ top: Math.max(0, $('quiz-panel').offsetTop - 80), behavior: 'smooth' });
  }

  /* ---------------- tableau blanc ---------------- */
  var boardTimer = null;
  function initBoard() {
    var ta = $('board-text');
    ta.value = state.board || '';
    ta.addEventListener('input', function () {
      state.board = ta.value;
      $('board-save').textContent = 'Enregistrement…';
      clearTimeout(boardTimer);
      boardTimer = setTimeout(function () {
        saveState();
        $('board-save').textContent = 'Enregistré sur cet appareil';
      }, 350);
    });
  }

  /* ---------------- événements ---------------- */
  $('lock-form').addEventListener('submit', handleLock);
  $('quiz-form').addEventListener('submit', handleQuiz);
  $('quiz-reset').addEventListener('click', clearAnswers);

  $('reveal-btn').addEventListener('click', function () {
    state.revealed = !state.revealed;
    saveState();
    renderQuestions();
    if (state.revealed) {
      var el = $('solution-panel');
      var top = el.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  });

  $('board-clear').addEventListener('click', function () {
    if (!state.board) return;
    if (!window.confirm('Effacer toutes les notes du tableau blanc ?')) return;
    state.board = '';
    saveState();
    $('board-text').value = '';
    $('board-save').textContent = 'Notes effacées';
  });

  $('dossier-reset').addEventListener('click', function () {
    if (!window.confirm('Réinitialiser tout le dossier ? Le code, les réponses et les notes du tableau blanc seront effacés.')) return;
    state = defaultState();
    try { localStorage.removeItem(STORE_KEY); } catch (err) { /* silencieux */ }
    $('board-text').value = '';
    $('board-save').textContent = 'Dossier réinitialisé';
    $('lock-code').value = '';
    $('lock-msg').textContent = '';
    $('lock-attempts').textContent = 'Tentatives : 0';
    $('quiz-result').hidden = true;
    showLock();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Autoriser le rechargement d'un état "déverrouillé" sans perdre les marques
  if (state.unlocked) {
    showQuiz();
  } else {
    $('lock-attempts').textContent = 'Tentatives : ' + state.lockAttempts;
    showLock();
  }
  initBoard();
})();
