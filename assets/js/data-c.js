/* ==========================================================================
   Téléphone C — Marc Delaunay (scellé SA-2604-C)
   ========================================================================== */
window.PHONE_DATA = {
  id: 'c',
  theme: 'c',
  assetTag: 'C',
  clock: '06:43',
  lockDate: 'Dimanche 15 novembre 2026',
  lockNotice: 'Téléphone de Marc Delaunay. Déverrouillé pour expertise le 15/11/2026 à 06 h 43. Session opérateur active.',
  unlockNote: 'Mode avion · données locales',
  seizure: 'SA-2604-C',
  caseLine: 'SCELLÉ SA-2604-C · UNITÉ D’ANALYSE NUMÉRIQUE',
  homeHello: 'Bonjour, analyste.',
  homeFoot: 'Votre jeton de recoupement se trouve dans « Infos scellé ». Le portail SIRENE s’ouvre depuis votre navigateur.',
  owner: { name: 'Marc Delaunay', role: 'Agent de sécurité — supervision vidéo', age: 46 },
  token: '12',
  tokenLabel: 'C',
  tokenLine: 'jeton C',
  tokenDesc: 'Fragment C / 3. Réunissez les trois jetons de recoupement dans le dossier de synthèse pour déverrouiller l’accusation.',
  apps: ['messages', 'phone', 'photos', 'files', 'notes', 'browser', 'settings', 'notebook'],

  threads: [
    {
      id: 'lea',
      name: 'Léa M.',
      avatar: 'L',
      avatarClass: '',
      kind: 'sms',
      subtitle: 'SMS · 06 88 41 20 17',
      unread: true,
      evidence: { id: 'c-lea', label: 'Léa propose 800 € à Marc pour couper CAM-07 et CAM-12 de 23 h 10 à 23 h 35' },
      messages: [
        { day: 'Vendredi 13 novembre', time: '22:11', text: 'Salut Marc. Petit service samedi : couper CAM-07 et CAM-12 de 23 h 10 à 23 h 35. 800 €.' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:14', text: 'Juste une coupure de maintenance ? Personne ne touche aux quais ?' },
        { day: 'Vendredi 13 novembre', time: '22:15', text: 'Juste une livraison discrète. Rien de violent.' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:19', text: 'Ok. Mais je ne veux pas être mêlé au conteneur.' },
        { day: 'Vendredi 13 novembre', time: '22:20', text: 'Marché conclu.' },
        { day: 'Samedi 14 novembre', time: '23:11', me: true, text: 'Caméras hors ligne. Je suis dans le local technique.' },
        { day: 'Samedi 14 novembre', time: '23:12', text: 'Parfait. Reste là.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:37', text: 'On m’a dit de partir. Qu’est-ce qui se passe au quai 7 ?', status: 'Non lu' }
      ]
    },
    {
      id: 'yann',
      name: 'Yann Vasseur',
      avatar: 'YV',
      avatarClass: 'green',
      kind: 'sms',
      subtitle: 'SMS · 06 71 03 44 26 · collègue supervision',
      evidence: { id: 'c-yann', label: 'Yann Vasseur : le ticket de coupure M-2211 a été ouvert avec le compte de Marc, pas avec le sien' },
      messages: [
        { day: 'Samedi 14 novembre', time: '22:44', text: 'Marc, tu as ouvert un ticket M-2211 pour couper CAM-07 et CAM-12 cette nuit ? Je n’ai reçu aucune demande de ma hiérarchie.' },
        { day: 'Samedi 14 novembre', me: true, time: '22:46', text: 'Ordre de la direction. Ne t’en occupe pas, je gère.' },
        { day: 'Samedi 14 novembre', time: '22:47', text: 'La direction ne passe jamais par un ticket de maintenance à 22 h 40. Tu sais ce que tu fais ?' },
        { day: 'Samedi 14 novembre', me: true, time: '22:49', text: 'C’est bon. Laisse tomber.' },
        { day: 'Dimanche 15 novembre', time: '07:58', text: 'La gendarmerie m’a appelé. Ils ont ton téléphone. J’espère que tu n’as rien fait de grave.', status: 'Non lu' }
      ]
    },
    {
      id: 'surete',
      name: 'Sûreté — alertes',
      avatar: 'S',
      avatarClass: 'amber',
      kind: 'sms',
      subtitle: 'SMS · automate de la sûreté portuaire',
      evidence: { id: 'c-surete-alertes', label: 'Alertes automatiques : CAM-07 et CAM-12 hors ligne à 23 h 10 ; CAM-07 toujours hors ligne à 06 h 05 (ticket M-2211 non clôturé)' },
      messages: [
        { day: 'Samedi 14 novembre', time: '23:10', text: '[AUTOMATE SÛRETÉ] 23:10 — CAM-07 (Quai 7, poste 3) HORS LIGNE. CAM-12 (Porte Nord) HORS LIGNE. Ticket M-2211 — maintenance.' },
        { day: 'Samedi 14 novembre', time: '23:35', text: '[AUTOMATE SÛRETÉ] 23:35 — Fin de la fenêtre de maintenance M-2211. CAM-12 rétablie. CAM-07 TOUJOURS HORS LIGNE.' },
        { day: 'Dimanche 15 novembre', time: '06:05', text: '[AUTOMATE SÛRETÉ] 06:05 — CAM-07 (Quai 7, poste 3) HORS LIGNE. Ticket M-2211 non clôturé. Intervention requise.' }
      ]
    },
    {
      id: 'julie',
      name: 'Julie',
      avatar: 'J',
      avatarClass: '',
      kind: 'sms',
      subtitle: 'SMS · 06 33 18 27 40',
      messages: [
        { day: 'Vendredi 13 novembre', time: '19:22', text: 'Tu rentres tard ce soir ?' },
        { day: 'Vendredi 13 novembre', me: true, time: '19:25', text: 'Non, 21 h. La direction m’a encore appelé pour un tas de choses.' },
        { day: 'Samedi 14 novembre', time: '21:30', text: 'Tu as pris ton cachet pour la tension ?' },
        { day: 'Samedi 14 novembre', me: true, time: '21:32', text: 'Oui. Je fais une ronde cette nuit, je serai rentré vers 1 h.' },
        { day: 'Dimanche 15 novembre', time: '07:12', text: 'Marc ? Les gendarmes sont à la porte. Qu’est-ce qui se passe ?', status: 'Non lu' }
      ]
    }
  ],

  calls: {
    log: [
      { name: 'Sûreté — poste 12', number: '02 99 44 12 12', dir: 'missed', duration: '', day: 'Sam. 14 nov.', time: '23:38' },
      { name: 'Direction des opérations', number: '02 99 44 12 00 — poste 4412', dir: 'missed', duration: '', day: 'Sam. 14 nov.', time: '23:16' },
      { name: 'Léa M.', number: '06 88 41 20 17', dir: 'in', duration: '0:41', day: 'Sam. 14 nov.', time: '23:12' },
      { name: 'Direction des opérations', number: '02 99 44 12 00 — poste 4412', dir: 'out', duration: '0:52', day: 'Sam. 14 nov.', time: '21:58' },
      { name: 'Yann Vasseur', number: '06 71 03 44 26', dir: 'in', duration: '2:10', day: 'Sam. 14 nov.', time: '14:05' }
    ],
    voicemails: [
      {
        id: 'vm-direction',
        from: 'Direction des opérations — poste 4412',
        number: '02 99 44 12 00',
        day: 'Sam. 14 nov.',
        time: '23:16',
        duration: '0:15',
        src: 'assets/audio/c-vm-direction.mp3',
        transcript: 'Marc ? Hélène Ferrand. Les caméras sont bien coupées, parfait. Ne retournez pas sur le quai numéro sept et ne parlez à personne du conteneur quatre cent quatre. La sécurité s’occupe du reste. On se reverra à l’audit. Bonne nuit.',
        evidence: { id: 'c-vm-direction', label: 'Message vocal de « Hélène Ferrand » : « Les caméras sont bien coupées… ne parlez à personne du conteneur 404 »' }
      }
    ]
  },

  photos: [
    {
      id: 'cam07',
      title: 'Capture supervision — 23:11',
      shortDate: 'Sam. 23:11',
      date: 'Samedi 14 novembre 2026 · 23:11:06',
      location: 'Poste de supervision — local technique',
      source: 'Capture d’écran enregistrée sur le téléphone de Marc',
      alt: 'Capture de la supervision vidéo du port montrant CAM-07 et CAM-12 hors ligne, session MD-1107',
      src: 'assets/img/c-cam07.svg',
      fallback: 'assets/img/c-cam07.svg',
      caption: 'Capture de la supervision au moment où les deux caméras tombent. Noter la session ouverte : MD-1107, et la mention « M-2211 — maintenance ».',
      evidence: { id: 'c-photo-cam07', label: 'Capture 23:11 : CAM-07 (Quai 7) et CAM-12 (Porte Nord) hors ligne, ticket M-2211, session MD-1107' }
    },
    {
      id: 'export',
      title: 'Capture SIRENE — export CAM-12',
      shortDate: 'Sam. 23:34',
      date: 'Samedi 14 novembre 2026 · 23:34:12',
      location: 'Intranet SIRENE — session MD-1107',
      source: 'Capture d’écran enregistrée sur le téléphone de Marc',
      alt: 'Capture d’écran de l’intranet SIRENE : export de la vidéo CAM-12 Porte Nord 22:30–22:45, demandeur HV-0412',
      src: 'assets/img/c-export.svg',
      fallback: 'assets/img/c-export.svg',
      caption: 'L’export que j’ai lancé depuis SIRENE : la caméra de la porte Nord entre 22 h 30 et 22 h 45. Le demandeur est le poste de la direction, HV-0412. La direction voulait une copie de cette caméra avant qu’on la coupe.',
      evidence: { id: 'c-photo-export', label: 'Export SIRENE (session MD-1107) : séquence CAM-12 Porte Nord 22:30–22:45 demandée par HV-0412' }
    }
  ],

  files: [
    {
      id: 'note-m2211',
      title: 'Note de service — M-2211',
      shortTitle: 'Note M-2211',
      meta: 'Intranet SIRENE · 14 nov. 2026 22:41 · PDF',
      kind: 'paper',
      evidence: { id: 'c-note-m2211', label: 'Note M-2211 : coupure de CAM-07 et CAM-12 de 23:10 à 23:35, demandée par HV-0412, à ne pas consigner au registre' },
      html: `<div class="paper">
        <p class="paper-kicker">Port de Saint-Aubin · Intranet SIRENE · Ticket de maintenance</p>
        <h2>Note M-2211 — coupure programmée</h2>
        <div class="row"><span class="small">Émis le</span><strong>14/11/2026 · 22:41</strong></div>
        <div class="row"><span class="small">Demandeur</span><strong>HV-0412 — Direction des opérations</strong></div>
        <div class="row"><span class="small">Exécutant</span><strong>MD-1107 — M. Delaunay</strong></div>
        <hr>
        <h3>Caméras concernées</h3>
        <p><strong>CAM-07</strong> — Quai 7, poste 3<br><strong>CAM-12</strong> — Porte Nord</p>
        <h3>Fenêtre d’intervention</h3>
        <p><strong>23 h 10 → 23 h 35</strong> (25 minutes)</p>
        <h3>Motif déclaré</h3>
        <p>« Maintenance réseau — remplacement d’un module de liaison. »</p>
        <hr>
        <p class="small"><strong>Consigne particulière :</strong> ne pas consigner la coupure au registre de sécurité de la nuit ; la Direction des opérations centralise l’information. Prévenir le poste 4412 dès la fin de l’intervention.</p>
        <p class="right" style="margin-top:12px"><span class="stamp-red">Ne pas diffuser</span></p>
      </div>`
    },
    {
      id: 'inventaire',
      title: 'Export inventaire — conteneurs',
      shortTitle: 'Export inventaire',
      meta: 'SIRENE · 14 nov. 2026 21:12 · export tableur',
      kind: 'paper',
      evidence: { id: 'c-inventaire', label: 'Inventaire : SC-404 = scellés du dossier Quai 9 (accident de la grue, 12/03/2025), sorti le 14/11 à 22:36 par la porte Nord sous OT-404' },
      html: `<div class="paper csv">
        <p class="paper-kicker">SIRENE · Port de Saint-Aubin · Export inventaire conteneurs</p>
        <h2>Mouvements — zone 4 &amp; quai 7</h2>
        <p class="small">Extrait généré le 14/11/2026 à 21:12 par MD-1107. Données d’exploitation, sous réserve de rapprochement avec les bordereaux douaniers.</p>
        <table>
          <thead><tr><th>Conteneur</th><th>Contenu déclaré</th><th>Emplacement</th><th>Dernier mouvement</th></tr></thead>
          <tbody>
            <tr><td><strong>SC-410</strong></td><td>Câbles électriques usagés (lot de rebut)</td><td>Quai 7 — poste 3</td><td>Sorti le 13/11 à 16:05 (quai 7) — <span class="tag">OT-403</span></td></tr>
            <tr><td><strong>SC-404</strong></td><td><strong>Scellés — dossier Quai 9 (accident de la grue, 12/03/2025)</strong></td><td>Zone 4 — hangar Nord</td><td>Sorti le 14/11 à 22:36 — porte Nord — <span class="tag red">OT-404</span></td></tr>
            <tr><td>SC-398</td><td>Palettes de pièces détachées</td><td>Quai 7 — poste 3</td><td>Entré le 14/11 à 19:20</td></tr>
            <tr><td>SC-410</td><td>Câbles électriques usagés (lot de rebut)</td><td>Quai 7 — poste 3</td><td>Repris le 14/11 à 23:07 — <em>sortie non validée (barrière)</em></td></tr>
            <tr><td>SC-415</td><td>Produits chimiques (conteneur vide)</td><td>Quai 2 — poste 1</td><td>Aucun mouvement depuis le 09/11</td></tr>
          </tbody>
        </table>
        <hr>
        <p class="small">OT-404 : ordre de transfert émis le 13/11 à 18:12 par HV-0412 — Direction des opérations. Destinataire : Salins Environnement (CAM-12). Statut : <strong>livraison différée</strong>. Pièces jointes : bordereau de scellés, inventaire huissier.</p>
      </div>`
    },
    {
      id: 'cam12',
      title: 'CAM12_PORTE-NORD_2230-2245.mp4',
      shortTitle: 'Vidéo CAM-12',
      meta: 'Vidéo · 960 × 540 · 0:12 · 10,4 Mo',
      kind: 'video',
      poster: 'assets/img/cam12-poster.jpg',
      src: 'assets/video/cam12.mp4',
      videoMeta: 'SIRENE · export du 14/11/2026 23:34 (session MD-1107) · demandeur HV-0412 · caméra CAM-12, porte Nord · fenêtre 22:30–22:45',
      description: 'Vidéo de surveillance, sans son utile : la porte Nord du port, de nuit. À 22:36, un poids lourd blanc « SALINS ENVIRONNEMENT » franchit le portail. À l’arrière, un conteneur gris porte le numéro « 404 » en gros caractères. Le camion tourne à droite, vers la route de la Pointe. Le reste de la séquence est fixe (fenêtre d’export 22:30–22:45).',
      evidence: { id: 'c-cam12', label: 'Vidéo CAM-12 : à 22:36, le camion Salins Environnement sort le conteneur « 404 » par la porte Nord' }
    }
  ],

  notes: [
    { id: 'sirene', title: 'Accès SIRENE', date: 'Sam. 14 nov.', body: 'Portail interne depuis le navigateur du téléphone.\nIdentifiant : MD-1107\nCode : 1107\n(Ne pas noter ailleurs.)', evidence: { id: 'c-note-sirene', label: 'Accès SIRENE noté par Marc : identifiant MD-1107, code 1107' } },
    { id: 'direction', title: 'Appel direction 21:58', date: 'Sam. 14 nov.', body: 'La direction veut deux caméras coupées cette nuit : CAM-07 et CAM-12, de 23 h 10 à 23 h 35.\nOrdre de la direction. Ne rien écrire au registre.', evidence: { id: 'c-note-direction', label: 'Note de Marc : la direction ordonne la coupure de deux caméras cette nuit-là' } },
    { id: 'audit', title: 'Audit de lundi', date: 'Jeu. 12 nov.', body: 'Passage de l’audit externe lundi 16. La direction veut que tout soit propre sur le port.\nH. Ferrand m’a demandé de préparer les enregistrements de la porte Nord.', evidence: { id: 'c-note-audit', label: 'Note de Marc : H. Ferrand lui a demandé de préparer les enregistrements de la porte Nord' } }
  ],

  browser: {
    bar: 'sirene.port-saintaubin.local — intranet sécurisé',
    section: 'Historique de navigation',
    history: [
      { title: 'SIRENE — Système intégré de registre et d’exploitation', url: 'sirene.port-saintaubin.local', when: 'Dim. 06:02', href: 'sirene.html', cta: 'Ouvrir SIRENE' },
      { title: 'SIRENE — Export CAM-12 (porte Nord)', url: 'sirene.port-saintaubin.local/exports/CAM12', when: 'Sam. 23:34', href: 'sirene.html', cta: 'Ouvrir SIRENE' },
      { title: 'SIRENE — Inventaire conteneurs', url: 'sirene.port-saintaubin.local/inventaire', when: 'Sam. 21:12', href: 'sirene.html', cta: 'Ouvrir SIRENE' },
      { title: 'Port de Saint-Aubin — plan du port', url: 'port-saintaubin.local/plan', when: 'Jeu. 12 nov.' }
    ],
    note: 'SIRENE exige un identifiant de session et un code personnel. Les données ci-dessus ne sont visibles qu’après connexion. Les identifiants sont enregistrés dans les notes du téléphone.'
  },

  deviceInfo: [
    ['Appareil', 'iPhone 13', ''],
    ['IMEI', '352 917 44 0812 66', 'mono'],
    ['Propriétaire', 'Marc Delaunay (46 ans)', ''],
    ['Saisie', 'Dim. 15 nov. 2026 · 06:15', ''],
    ['Lieu', 'Local technique — poste de supervision, port', ''],
    ['Batterie', '41 %']
  ]
};
