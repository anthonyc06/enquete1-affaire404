/* ==========================================================================
   L'Affaire du 404 — portail SIRENE (fictif)
   Connexion : MD-1107 / 1107 (indices dans le téléphone C)
   ========================================================================== */
(function () {
  'use strict';

  var LOGIN_ID = 'MD-1107';
  var LOGIN_CODE = '1107';
  var SESSION_KEY = 'enquete404_sirene';

  var JOURNAL = [
    {
      date: 'Vendredi 13 novembre 2026',
      entries: [
        { time: '09:12', title: 'Inventaire conteneurs — zone 4', body: 'Contrôle matinal : SC-404 (scellés — dossier Quai 9) présent en zone 4 / hangar Nord. SC-410 (câbles électriques usagés) présent au quai 7, poste 3.', meta: ['Acteur : Exploitation', 'Source : inventaire'] },
        { time: '16:05', title: 'Sortie conteneur SC-410 — quai 7', body: 'Le conteneur SC-410 (câbles électriques usagés) est déclaré sorti du quai 7, poste 3, pour mise à quai. Ordre de transfert OT-403.', meta: ['Acteur : Exploitation — quai 7', 'Source : mouvements conteneurs'], highlight: true },
        { time: '17:50', title: 'Pré-enregistrement du ticket visiteur 0417', body: 'Ticket 0417 pré-enregistré pour une entrée véhicule par la porte Sud. Motif : enlèvement. Zone autorisée : quai 7, poste 3. Validité : 1 heure à compter de la première présentation.', meta: ['Demandeur : HV-0412 — Direction des opérations', 'Source : contrôle d’accès'], highlight: true },
        { time: '18:12', title: 'Validation de l’ordre de transfert OT-404', body: 'OT-404 validé : transfert du conteneur SC-404 (scellés — dossier Quai 9) depuis la zone 4 / hangar Nord vers le Dépôt des Salins, route de la Pointe. Transporteur : Salins Environnement (CAM-12). Sortie prévue : porte Nord.', meta: ['Validé par : HV-0412 — Direction des opérations', 'Source : ordres de transfert'], highlight: true }
      ]
    },
    {
      date: 'Samedi 14 novembre 2026',
      entries: [
        { time: '21:12', title: 'Export tableur — inventaire conteneurs', body: 'Export de l’inventaire « zone 4 et quai 7 » vers le poste de supervision.', meta: ['Session : MD-1107', 'Source : exports'] },
        { time: '22:36', title: 'Sortie SC-404 — porte Nord', body: 'Le conteneur SC-404 franchit la porte Nord du port sur le véhicule CAM-12 de Salins Environnement, conformément à OT-404. Destination déclarée : Dépôt des Salins, route de la Pointe.', meta: ['Acteur : Salins Environnement (CAM-12)', 'Ordre : OT-404 — HV-0412', 'Source : contrôle d’accès porte Nord'], highlight: true },
        { time: '22:41', title: 'Création du ticket de maintenance M-2211', body: 'Demande de coupure vidéo : CAM-07 (quai 7, poste 3) et CAM-12 (porte Nord), de 23:10 à 23:35. Exécutant déclaré : MD-1107. Motif : maintenance réseau.', meta: ['Demandeur : HV-0412 — Direction des opérations', 'Source : tickets de maintenance'], highlight: true },
        { time: '23:02', title: 'Entrée porte Sud — ticket 0417', body: 'Entrée d’un véhicule par la porte Sud avec le ticket visiteur 0417 (pré-enregistré par HV-0412). Zone : quai 7, poste 3.', meta: ['Ticket : 0417', 'Source : contrôle d’accès'], highlight: true },
        { time: '23:10', title: 'Caméras hors ligne', body: 'Interruption des flux CAM-07 (quai 7, poste 3) et CAM-12 (porte Nord) — ticket M-2211 en cours. Aucune autre caméra affectée.', meta: ['Source : supervision vidéo'] },
        { time: '23:12', title: 'Appel du poste 4412 à la sûreté', body: 'Le poste 4412 demande à la sûreté portuaire de ne pas intervenir à la porte Sud : « incident en cours de traitement, rien d’anormal ».', meta: ['Appelant : poste 4412', 'Source : main courante sûreté'], highlight: true },
        { time: '23:13', title: 'Consigne consignée par la sûreté', body: 'Consigne transmise par le poste 4412, notée mot pour mot par l’agent de permanence : « Laissez-le. Tout se passe comme prévu. »', meta: ['Source : main courante sûreté'], highlight: true },
        { time: '23:14', title: 'Porte Sud — sortie refusée', body: 'Véhicule présenté à la barrière de sortie porte Sud avec le ticket 0417. Sortie refusée : ticket d’entrée sans bon de sortie véhicule.', meta: ['Source : contrôle d’accès'] },
        { time: '23:17', title: 'Porte Sud — véhicule stationné devant la barrière', body: 'Le véhicule reste immobilisé devant la barrière de sortie. Conducteur non localisé. Ticket 0417 non restitué.', meta: ['Source : poste de garde porte Sud'] },
        { time: '23:34', title: 'Export vidéo CAM-12', body: 'Export de la séquence CAM-12 porte Nord, fenêtre 22:30–22:45 (fichier CAM12_PORTE-NORD_2230-2245.mp4).', meta: ['Demandé par : HV-0412', 'Session : MD-1107', 'Source : exports SIRENE'], highlight: true },
        { time: '23:35', title: 'Fin de fenêtre M-2211', body: 'CAM-12 rétablie. CAM-07 reste hors ligne : le ticket M-2211 n’est pas clôturé.', meta: ['Source : supervision vidéo'] },
        { time: '23:36', title: 'OT-404 — statut mis à jour', body: 'OT-404 : « sortie effectuée — livraison au destinataire différée ». Nouvelle date de remise non renseignée.', meta: ['Modifié par : HV-0412', 'Source : ordres de transfert'], highlight: true }
      ]
    }
  ];

  var ANNUAIRE = [
    { name: 'Hélène Ferrand', role: 'Directrice des opérations', poste: '4412', badge: 'HV-0412', mobile: '—', bureau: 'B-12', lead: true },
    { name: 'Bruno Tissier', role: 'Chef d’équipe manutention', poste: '4420', badge: 'BT-0851', mobile: '06 44 71 09 12', bureau: 'Quai 7 — vestiaire' },
    { name: 'Marc Delaunay', role: 'Agent de sécurité — supervision vidéo', poste: '4410', badge: 'MD-1107', mobile: '06 74 09 31 58', bureau: 'Local technique' },
    { name: 'Yann Vasseur', role: 'Agent de sécurité — supervision vidéo', poste: '4411', badge: 'YV-0311', mobile: '06 71 03 44 26', bureau: 'Local technique' },
    { name: 'Sûreté portuaire', role: 'Poste de garde — permanence 24 h', poste: '12', badge: '—', mobile: '02 99 44 12 12', bureau: 'Poste de sûreté — entrée principale' },
    { name: 'Nadia Roux', role: 'Responsable ressources humaines', poste: '4402', badge: 'NR-0610', mobile: '06 19 55 80 22', bureau: 'B-03' },
    { name: 'Thierry Lemoine', role: 'Directeur général', poste: '4400', badge: 'TL-0001', mobile: '—', bureau: 'A-01' },
    { name: 'Accueil / standard', role: 'Standard téléphonique du port', poste: '4401', badge: '—', mobile: '02 99 44 12 00', bureau: 'Hall principal' }
  ];

  var OT404 = {
    title: 'Ordre de transfert OT-404',
    subtitle: 'Conteneur SC-404 · sortie porte Nord',
    rows: [
      ['Référence', 'OT-404'],
      ['Créé le', 'Vendredi 13 novembre 2026 · 18:12'],
      ['Émis par', 'HV-0412 — Direction des opérations (H. Ferrand)'],
      ['Conteneur', 'SC-404'],
      ['Contenu', 'Scellés judiciaires — dossier Quai 9 (accident de la grue, 12/03/2025)'],
      ['Détail du contenu', '14 cartons scellés · 3 pièces à conviction · 1 disque dur'],
      ['Origine', 'Zone 4 — hangar Nord'],
      ['Destination', 'Dépôt des Salins — route de la Pointe, Saint-Aubin'],
      ['Transporteur', 'Salins Environnement — véhicule CAM-12'],
      ['Sortie', 'Porte Nord'],
      ['Fenêtre de sortie', 'Samedi 14 novembre 2026 · 22:30 – 23:00']
    ],
    timeline: [
      ['Ven. 13 nov. 18:12', 'OT-404 créé et validé par HV-0412.'],
      ['Sam. 14 nov. 22:36', 'Sortie constatée à la porte Nord (CAM-12, Salins Environnement).'],
      ['Sam. 14 nov. 23:36', 'Statut modifié par HV-0412 : « sortie effectuée — livraison au destinataire différée ». Nouvelle date de remise non renseignée.']
    ],
    related: [
      ['OT-403', 'SC-410 — câbles usagés — sortie quai 7 le 13/11 à 16:05 — clôturé.'],
      ['Inventaire', 'SC-410 réapparaît au quai 7 le 14/11 à 23:07 : sortie non validée (barrière).']
    ]
  };

  var M2211 = {
    title: 'Ticket de maintenance M-2211',
    subtitle: 'Coupure vidéo CAM-07 & CAM-12',
    rows: [
      ['Référence', 'M-2211'],
      ['Créé le', 'Samedi 14 novembre 2026 · 22:41'],
      ['Demandeur', 'HV-0412 — Direction des opérations'],
      ['Exécutant', 'MD-1107 — M. Delaunay'],
      ['Caméras', 'CAM-07 (quai 7, poste 3) et CAM-12 (porte Nord)'],
      ['Fenêtre', '23:10 → 23:35'],
      ['Motif déclaré', 'Maintenance réseau — remplacement d’un module de liaison'],
      ['Consigne', 'Ne pas consigner la coupure au registre de sécurité ; prévenir le poste 4412 en fin d’intervention.']
    ],
    timeline: [
      ['Sam. 14 nov. 22:41', 'Ticket créé par HV-0412.'],
      ['Sam. 14 nov. 23:10', 'CAM-07 et CAM-12 hors ligne.'],
      ['Sam. 14 nov. 23:35', 'Fenêtre écoulée : CAM-12 rétablie. CAM-07 toujours hors ligne.'],
      ['Dim. 15 nov. 06:05', 'Ticket toujours non clôturé. CAM-07 hors ligne.']
    ]
  };

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---------------- rendu des panneaux ---------------- */
  function renderJournal() {
    var html = '<div class="panel-head"><h2>Journal d’activité</h2><p>Événements horodatés du vendredi 13 et du samedi 14 novembre 2026. Les entrées surlignées concernent le périmètre SC-404 / SC-410.</p></div>';
    JOURNAL.forEach(function (day) {
      html += '<h3 class="journal-day">' + esc(day.date) + '</h3><ol class="timeline">';
      day.entries.forEach(function (e) {
        html += '<li class="tl-item' + (e.highlight ? ' is-key' : '') + '"><div class="tl-time">' + esc(e.time) + '</div><div class="tl-card"><h4>' + esc(e.title) + '</h4><p>' + esc(e.body) + '</p><ul class="tl-meta">' + e.meta.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div></li>';
      });
      html += '</ol>';
    });
    $('panel-journal').innerHTML = html;
  }

  function renderAnnuaire(filter) {
    var q = (filter || '').trim().toLowerCase();
    var list = ANNUAIRE.filter(function (a) {
      if (!q) return true;
      return [a.name, a.role, a.poste, a.badge, a.mobile, a.bureau].join(' ').toLowerCase().indexOf(q) !== -1;
    });
    var rows = list.map(function (a) {
      return '<article class="dir-card' + (a.lead ? ' is-lead' : '') + '">' +
        '<div class="dir-top"><div><h3>' + esc(a.name) + '</h3><p>' + esc(a.role) + '</p></div><span class="dir-badge">' + esc(a.badge) + '</span></div>' +
        '<dl class="dir-grid">' +
        '<div><dt>Poste</dt><dd>' + esc(a.poste) + '</dd></div>' +
        '<div><dt>Mobile</dt><dd>' + esc(a.mobile) + '</dd></div>' +
        '<div><dt>Localisation</dt><dd>' + esc(a.bureau) + '</dd></div>' +
        '</dl></article>';
    }).join('');
    $('panel-annuaire').innerHTML = '<div class="panel-head"><h2>Annuaire du personnel</h2><p>Postes internes, badges et numéros mobiles professionnels. ' + list.length + ' fiche' + (list.length > 1 ? 's' : '') + ' affichée' + (list.length > 1 ? 's' : '') + '.</p></div>' +
      '<label class="search-box"><span class="sr-only">Rechercher dans l’annuaire</span><input type="search" id="dir-search" placeholder="Rechercher un nom, un poste, un badge, un numéro…" value="' + esc(filter || '') + '" autocomplete="off"></label>' +
      '<div class="dir-grid-wrap">' + (rows || '<p class="empty-note">Aucune fiche ne correspond à cette recherche.</p>') + '</div>';
    var input = $('dir-search');
    if (input) {
      input.addEventListener('input', function () {
        var val = input.value;
        var pos = input.selectionStart;
        renderAnnuaire(val);
        var again = $('dir-search');
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
      });
      input.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { input.value = ''; renderAnnuaire(''); } });
    }
  }

  function renderDocCard(d, token) {
    var rows = d.rows.map(function (r) { return '<div class="kv"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    var tl = d.timeline.map(function (t) { return '<li><time>' + esc(t[0]) + '</time><span>' + esc(t[1]) + '</span></li>'; }).join('');
    var out = '<div class="panel-head"><h2>' + esc(d.title) + '</h2><p>' + esc(d.subtitle) + '</p></div>' +
      '<div class="ot-layout"><article class="ot-card"><p class="ot-kicker">SIRENE · document officiel</p><h3>' + esc(d.title) + '</h3><dl class="kv-list">' + rows + '</dl></article>' +
      '<aside class="ot-side"><h3>Historique</h3><ol class="ot-timeline">' + tl + '</ol></aside></div>';
    if (d.related) {
      out += '<div class="ot-related"><h3>Documents liés</h3><ul>' + d.related.map(function (r) { return '<li><strong>' + esc(r[0]) + '</strong> — ' + esc(r[1]) + '</li>'; }).join('') + '</ul></div>';
    }
    out += '<div class="panel-actions"><button type="button" class="btn-quiet" data-goto-journal>Consulter le journal complet</button></div>';
    $(token).innerHTML = out;
  }

  function renderAll() {
    renderJournal();
    renderAnnuaire('');
    renderDocCard(OT404, 'panel-ot');
    renderDocCard(M2211, 'panel-maintenance');
  }

  /* ---------------- onglets ---------------- */
  function showTab(name) {
    var tabs = document.querySelectorAll('.stab');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === name;
      tabs[i].classList.toggle('is-active', on);
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    ['journal', 'annuaire', 'ot', 'maintenance'].forEach(function (n) {
      $('panel-' + n).hidden = n !== name;
    });
    try { history.replaceState(null, '', '#sirene/' + name); } catch (e) { /* file:// */ }
  }

  document.addEventListener('click', function (e) {
    var tab = e.target.closest ? e.target.closest('.stab') : null;
    if (tab) {
      showTab(tab.getAttribute('data-tab'));
      return;
    }
    if (e.target.closest && e.target.closest('[data-goto-journal]')) {
      showTab('journal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* ---------------- session ---------------- */
  function openSession(id, code) {
    var okId = String(id || '').trim().toUpperCase().replace(/\s+/g, '');
    var okCode = String(code || '').trim();
    return okId === LOGIN_ID && okCode === LOGIN_CODE;
  }

  function showApp(logged) {
    $('sirene-login').hidden = logged;
    $('sirene-app').hidden = !logged;
    if (logged) {
      $('session-label').textContent = 'Session ' + LOGIN_ID + ' · Supervision vidéo';
      var m = /^#sirene\/(journal|annuaire|ot|maintenance)$/.exec(location.hash || '');
      showTab(m ? m[1] : 'journal');
    }
  }

  $('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = $('login-id').value;
    var code = $('login-code').value;
    var msg = $('login-msg');
    if (!id.trim() || !code.trim()) {
      msg.textContent = 'Renseignez l’identifiant de session et le code personnel.';
      msg.className = 'form-msg is-error';
      return;
    }
    if (openSession(id, code)) {
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (err) { /* stockage indisponible */ }
      $('login-code').value = '';
      msg.textContent = '';
      showApp(true);
      window.scrollTo(0, 0);
    } else {
      msg.textContent = 'Identifiant ou code incorrect. Vérifiez les notes du téléphone de Marc Delaunay.';
      msg.className = 'form-msg is-error';
      $('login-code').select();
    }
  });

  $('logout-btn').addEventListener('click', function () {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (err) { /* silencieux */ }
    $('login-msg').textContent = '';
    $('login-code').value = '';
    showApp(false);
    window.scrollTo(0, 0);
  });

  /* ---------------- démarrage ---------------- */
  renderAll();
  var logged = false;
  try { logged = sessionStorage.getItem(SESSION_KEY) === '1'; } catch (err) { logged = false; }
  showApp(logged);
})();
