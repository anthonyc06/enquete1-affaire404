/* ==========================================================================
   Téléphone B — Karim Belkacem (scellé SA-2604-B)
   ========================================================================== */
window.PHONE_DATA = {
  id: 'b',
  theme: 'b',
  assetTag: 'B',
  clock: '06:42',
  lockDate: 'Dimanche 15 novembre 2026',
  lockNotice: 'Téléphone de Karim Belkacem. Déverrouillé pour expertise le 15/11/2026 à 06 h 42. Batterie faible : ne pas éteindre.',
  unlockNote: 'Mode avion · batterie 9 %',
  seizure: 'SA-2604-B',
  caseLine: 'SCELLÉ SA-2604-B · UNITÉ D’ANALYSE NUMÉRIQUE',
  homeHello: 'Bonjour, analyste.',
  homeFoot: 'Votre jeton de recoupement se trouve dans « Infos scellé ». Épinglez les pièces utiles à votre carnet.',
  owner: { name: 'Karim Belkacem', role: 'Conducteur routier indépendant', age: 41 },
  token: '04',
  tokenLabel: 'B',
  tokenLine: 'jeton B',
  tokenDesc: 'Fragment B / 3. Réunissez les trois jetons de recoupement dans le dossier de synthèse pour déverrouiller l’accusation.',
  apps: ['messages', 'phone', 'photos', 'files', 'notes', 'gps', 'recorder', 'browser', 'settings', 'notebook'],

  threads: [
    {
      id: 'lea',
      name: 'Léa M.',
      avatar: 'L',
      avatarClass: '',
      kind: 'sms',
      subtitle: 'SMS · 06 88 41 20 17',
      unread: true,
      evidence: { id: 'b-lea', label: 'Léa promet 2 000 € à Karim pour sortir le conteneur 404 par la porte sud' },
      messages: [
        { day: 'Vendredi 13 novembre', time: '22:02', text: 'Salut Karim. J’ai un plan pour samedi soir : 2 000 € pour déplacer un conteneur au port.' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:04', text: 'Un conteneur de quoi ?' },
        { day: 'Vendredi 13 novembre', time: '22:05', text: 'De câbles. Rien de dangereux. Quai 7, 23 h 15. Tu entres par le sud avec le ticket 0417.' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:07', text: 'Ok. 1 000 € d’avance.' },
        { day: 'Vendredi 13 novembre', time: '22:08', text: '1 000 à la sortie. Tu auras 2 000 en tout.' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:09', text: 'Ça marche.' },
        { day: 'Samedi 14 novembre', me: true, time: '22:40', text: 'Je sors de la station, j’arrive.' },
        { day: 'Samedi 14 novembre', time: '23:09', text: 'Tu es au quai ?' },
        { day: 'Samedi 14 novembre', me: true, time: '23:08', text: 'Oui, je charge le 404.' },
        { day: 'Samedi 14 novembre', time: '23:12', text: 'Tu sors par où ?' },
        { day: 'Samedi 14 novembre', me: true, time: '23:13', text: 'Sud. La barrière refuse le ticket.' },
        { day: 'Samedi 14 novembre', time: '23:13', text: 'Attends. Je demande au client.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:15', text: 'Il y a une camionnette de sécu qui arrive. Je me tire.' },
        { day: 'Samedi 14 novembre', time: '23:16', text: 'Karim ? Réponds !', status: 'Non remis' }
      ]
    },
    {
      id: 'sofiane',
      name: 'Sofiane',
      avatar: 'S',
      avatarClass: 'green',
      kind: 'sms',
      subtitle: 'SMS · 06 25 90 14 33 · frère',
      messages: [
        { day: 'Samedi 14 novembre', time: '21:48', text: 'Tu bosses encore cette nuit ?' },
        { day: 'Samedi 14 novembre', me: true, time: '21:50', text: 'Oui, un dépannage. Je rentre tard. Dis à maman que je passe dimanche.' },
        { day: 'Samedi 14 novembre', time: '21:51', text: 'Fais gaffe à toi.' }
      ]
    },
    {
      id: 'bureau',
      name: 'Bureau 4412',
      avatar: '44',
      avatarClass: 'dark',
      kind: 'sms',
      subtitle: 'SMS · 02 99 44 12 00',
      evidence: { id: 'b-bureau-sms', label: 'SMS du « Bureau 4412 » : accès Porte Sud, ticket 0417, quai 7 poste 3' },
      messages: [
        { day: 'Vendredi 13 novembre', time: '22:31', text: 'Accès confirmé : Porte Sud, ticket 0417, quai 7 poste 3. Présentez-vous à 23 h. — Bureau des opérations.' }
      ]
    }
  ],

  calls: {
    log: [
      { name: 'Bureau 4412', number: '02 99 44 12 00', dir: 'missed', duration: '', day: 'Sam. 14 nov.', time: '23:17' },
      { name: 'Bureau 4412', number: '02 99 44 12 00', dir: 'out', duration: '1:08', day: 'Sam. 14 nov.', time: '22:58' },
      { name: 'Léa M.', number: '06 88 41 20 17', dir: 'out', duration: '0:08', day: 'Sam. 14 nov.', time: '23:13' },
      { name: 'Léa M.', number: '06 88 41 20 17', dir: 'in', duration: '1:42', day: 'Sam. 14 nov.', time: '23:12' },
      { name: 'Sofiane', number: '06 25 90 14 33', dir: 'in', duration: '0:35', day: 'Sam. 14 nov.', time: '21:47' }
    ],
    voicemails: [
      {
        id: 'vm-bruno',
        from: 'Numéro inconnu — 06 44 71 09 12',
        number: '06 44 71 09 12',
        day: 'Dim. 15 nov.',
        time: '00:14',
        duration: '0:13',
        src: 'assets/audio/b-vm-bruno.mp3',
        avatarClass: 'amber',
        transcript: 'Karim ? C’est Bruno, de la manutention. Écoute, je ne peux pas te parler longtemps. Ils ont changé l’heure. La remise, c’est dimanche, seize heures trente. Et pas le hangar nord, hein ! Le dépôt, tu sais lequel. Ne garde pas ce message. Brûle-le. Il faut que je raccroche.',
        evidence: { id: 'b-vm-bruno', label: 'Message de Bruno (06 44 71 09 12) : « Changé l’heure… dimanche, seize heures trente… pas le hangar nord… le dépôt »' }
      },
      {
        id: 'vm-sofiane',
        from: 'Sofiane',
        number: '06 25 90 14 33',
        day: 'Dim. 15 nov.',
        time: '08:12',
        duration: '0:08',
        src: 'assets/audio/b-vm-sofiane.mp3',
        avatarClass: 'green',
        transcript: 'Allô, c’est Sofiane. Maman est inquiète, les gendarmes ont appelé à la maison ce matin. Rappelle-nous dès que tu peux. On t’aime.'
      }
    ]
  },

  photos: [
    {
      id: 'conteneur',
      title: 'Conteneur au quai 7',
      shortDate: 'Sam. 23:07',
      date: 'Samedi 14 novembre 2026 · 23:07',
      location: 'Quai 7, poste 3 — Port de Saint-Aubin',
      source: 'Galerie de Karim — photo prise par lui',
      alt: 'Conteneur gris marqué 404 sur un camion plateau, de nuit, avec une petite plaque SC-410',
      src: 'assets/img/b-conteneur.jpg',
      fallback: 'assets/img/fallback/b-conteneur.svg',
      caption: 'Le conteneur que j’ai chargé sur le plateau. Il est marqué « 404 » à la bombe. Mais sur la plaque métallique, en bas à gauche, c’est écrit « SC-410 ».',
      evidence: { id: 'b-photo-conteneur', label: 'Photo de Karim : le conteneur marqué « 404 » porte la plaque SC-410' }
    }
  ],

  files: [
    {
      id: 'ticket',
      title: 'Ticket porte Sud — 0417',
      shortTitle: 'Ticket porte Sud',
      meta: 'Port de Saint-Aubin · 14 nov. 2026 23:02 · reçu thermique',
      kind: 'paper',
      evidence: { id: 'b-ticket', label: 'Ticket 0417 : pré-enregistré par le badge HV-0412' },
      html: `<div class="paper ticket">
        <p class="center" style="letter-spacing:2px;font-size:10px;margin-bottom:4px">PORT DE SAINT-AUBIN</p>
        <h2>ACCÈS VISITEURS</h2>
        <p class="center" style="letter-spacing:1.5px">PORTE SUD</p>
        <hr class="dashed">
        <div class="row"><span>TICKET</span><strong class="ticket-big">0417</strong></div>
        <div class="row"><span>ENTRÉE</span><span>14/11/2026 23:02:11</span></div>
        <div class="row"><span>PRÉ-ENREGISTRÉ PAR</span><strong>HV-0412</strong></div>
        <div class="row"><span>MOTIF</span><span>ENLÈVEMENT</span></div>
        <div class="row"><span>ZONE</span><span>QUAI 7 / POSTE 3</span></div>
        <hr class="dashed">
        <p class="center">Valable 1 h — à restituer au poste de garde</p>
        <div class="barcode"><i style="width:3px"></i><i style="width:1px"></i><i style="width:2px"></i><i style="width:4px"></i><i style="width:1px"></i><i style="width:2px"></i><i style="width:3px"></i><i style="width:1px"></i><i style="width:4px"></i><i style="width:2px"></i><i style="width:1px"></i><i style="width:3px"></i><i style="width:2px"></i><i style="width:1px"></i><i style="width:4px"></i><i style="width:2px"></i><i style="width:3px"></i><i style="width:1px"></i><i style="width:2px"></i><i style="width:4px"></i><i style="width:1px"></i><i style="width:3px"></i><i style="width:2px"></i><i style="width:1px"></i><i style="width:4px"></i><i style="width:2px"></i><i style="width:3px"></i><i style="width:1px"></i><i style="width:2px"></i><i style="width:4px"></i><i style="width:1px"></i><i style="width:3px"></i><i style="width:2px"></i><i style="width:1px"></i><i style="width:3px"></i><i style="width:4px"></i><i style="width:2px"></i><i style="width:1px"></i><i style="width:2px"></i><i style="width:3px"></i></div>
        <p class="center" style="font-size:9px;letter-spacing:1px">SA-2604-B · PIÈCE 2</p>
      </div>`
    },
    {
      id: 'station',
      title: 'Reçu — Station du Pont',
      shortTitle: 'Reçu Station du Pont',
      meta: 'Station du Pont · 14 nov. 2026 22:53 · reçu thermique',
      kind: 'paper',
      evidence: { id: 'b-station', label: 'Reçu d’essence : 22 h 53 à la Station du Pont, 20 € de gasoil' },
      html: `<div class="paper ticket">
        <h2 style="font-size:19px">STATION DU PONT</h2>
        <p class="center">24 route de la Pointe — Saint-Aubin</p>
        <hr class="dashed">
        <div class="row"><span>CB</span><span>**** 4417</span></div>
        <div class="row"><span>DATE</span><span>14/11/2026</span></div>
        <div class="row"><span>HEURE</span><span>22:53:04</span></div>
        <hr class="dashed">
        <div class="row"><span>GASOIL</span><span>13,42 L × 1,49 €</span></div>
        <div class="row"><span>TOTAL</span><strong>20,00 €</strong></div>
        <hr class="dashed">
        <p class="center">Paiement accepté — merci de votre visite</p>
        <p class="center" style="font-size:9px;letter-spacing:1px">TICKET 0417 · CAISSE 2</p>
      </div>`
    }
  ],

  notes: [
    { id: 'station', title: 'Station du Pont', date: 'Sam. 14 nov.', body: 'Plein à 22 h 53. 20 €. Garder le reçu pour la note de frais.', evidence: { id: 'b-note-station', label: 'Note de Karim : plein effectué à la Station du Pont à 22 h 53' } },
    { id: 'bureau', title: 'Bureau 4412', date: 'Ven. 13 nov.', body: 'Le régisseur du port. M’a dit : ticket 0417, porte sud, quai 7 poste 3. Ne pas descendre du camion avant le quai.', evidence: { id: 'b-note-bureau', label: 'Note de Karim : le « régisseur » du bureau 4412 lui a donné ses consignes d’accès' } },
    { id: 'faire', title: 'À faire', date: 'Sam. 14 nov.', body: '1 000 € à la sortie avec Léa.\nDimanche midi : maman. Ne pas oublier.' }
  ],

  gps: {
    points: [
      { time: '22:38', title: 'Domicile', detail: '12 rue des Lilas — départ du camion', long: '22 h 38 — Le téléphone quitte le domicile de Karim (12 rue des Lilas) et se dirige vers le sud.', x: 62, y: 302 },
      { time: '22:53', title: 'Station du Pont', detail: 'Arrêt de 6 min — plein de gasoil', long: '22 h 53 — Arrêt de 6 minutes à la Station du Pont, 24 route de la Pointe. Achat de 20 € de gasoil (reçu dans les fichiers).', x: 112, y: 232 },
      { time: '23:02', title: 'Porte Sud — Port de Saint-Aubin', detail: 'Entrée véhicule — ticket 0417', long: '23 h 02 — Le téléphone franchit la Porte Sud du port. C’est l’heure exacte d’émission du ticket 0417.', x: 196, y: 302 },
      { time: '23:06', title: 'Quai 7 — poste 3', detail: 'Chargement du conteneur', long: '23 h 06 — Le téléphone est au quai 7, poste 3, à l’emplacement du conteneur. Photo prise à 23 h 07.', x: 306, y: 242 },
      { time: '23:14', title: 'Porte Sud — barrière de sortie', detail: 'Arrêt prolongé — dernier signal à 23:17', long: '23 h 14 — Le téléphone est de nouveau à la Porte Sud, côté sortie. Il y reste immobile jusqu’à 23 h 17, dernier signal émis (batterie 9 %). Aucune donnée ensuite avant la saisie.', x: 206, y: 316, blocked: true }
    ],
    evidence: { id: 'b-gps', label: 'Trajet GPS : domicile → Station du Pont (22:53) → Porte Sud (23:02) → Quai 7 (23:06) → Porte Sud (23:14–23:17), puis plus rien' }
  },

  recorder: [
    {
      id: 'memo-karim',
      title: 'Mémo vocal — 23 h 14',
      meta: 'Cabine du camion · 14 nov. 2026 · 23:14',
      src: 'assets/audio/b-memo-karim.mp3',
      duration: '0:18',
      format: 'M4A',
      transcript: 'Bon… vingt-trois heures quatorze. C’est pas des palettes, c’est un conteneur entier. Le type du bureau m’a dit de prendre le quatre cent quatre, quai sept, et de sortir par le sud. Sauf que la barrière refuse le ticket. Léa répond plus. Si ça tourne mal, je laisse tout et je me tire. J’aurais jamais dû accepter.',
      evidence: { id: 'b-memo-karim', label: 'Mémo de Karim : « C’est pas des palettes, c’est un conteneur entier… la barrière refuse le ticket »' }
    }
  ],

  browser: {
    bar: 'navigation.privee — historique local',
    section: 'Historique de navigation',
    history: [
      { title: 'Station du Pont — horaires et prix', url: 'stationdupont.local', when: 'Sam. 22:31' },
      { title: 'Itinéraire — Port de Saint-Aubin', url: 'maps.local/port-saint-aubin', when: 'Ven. 22:35' },
      { title: 'Pneus hiver — promos', url: 'bonnesaffaires.local/pneus', when: 'Ven. 18:12' }
    ],
    note: 'Aucune connexion à un portail interne ni à SIRENE depuis cet appareil.'
  },

  deviceInfo: [
    ['Appareil', 'Xiaomi Redmi Note 12', ''],
    ['IMEI', '861 042 27 7031 9', 'mono'],
    ['Propriétaire', 'Karim Belkacem (41 ans)', ''],
    ['Saisie', 'Dim. 15 nov. 2026 · 06:20', ''],
    ['Lieu', 'Camion plateau, sortie sud du port (Porte Sud)', ''],
    ['Batterie', '9 %']
  ]
};
