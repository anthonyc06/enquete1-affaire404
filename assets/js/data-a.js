/* ==========================================================================
   Téléphone A — Léa Marchand (scellé SA-2604-A)
   Données 100 % fictives. Contenu du scénario « L'Affaire du 404 ».
   ========================================================================== */
window.PHONE_DATA = {
  id: 'a',
  theme: 'a',
  assetTag: 'A',
  clock: '06:42',
  lockDate: 'Dimanche 15 novembre 2026',
  lockNotice: 'Téléphone de Léa Marchand. Déverrouillé pour expertise le 15/11/2026 à 06 h 42. Ne pas éteindre.',
  unlockNote: 'Mode avion · données locales',
  seizure: 'SA-2604-A',
  caseLine: 'SCELLÉ SA-2604-A · UNITÉ D’ANALYSE NUMÉRIQUE',
  homeHello: 'Bonjour, analyste.',
  homeFoot: 'Votre jeton de recoupement se trouve dans « Infos scellé ». Épinglez les pièces utiles à votre carnet.',
  owner: { name: 'Léa Marchand', role: 'Courtière en transit maritime', age: 34 },
  token: 'HV',
  tokenLabel: 'A',
  tokenLine: 'jeton A',
  tokenDesc: 'Fragment A / 3. Réunissez les trois jetons de recoupement dans le dossier de synthèse pour déverrouiller l’accusation.',
  apps: ['messages', 'phone', 'photos', 'files', 'notes', 'browser', 'settings', 'notebook'],

  threads: [
    {
      id: 'conservateur',
      name: 'Le Conservateur',
      avatar: 'C',
      avatarClass: 'dark',
      kind: 'bulles',
      subtitle: 'Bulles · contact chiffré',
      note: 'Conversation chiffrée de bout en bout. Les messages restent stockés sur cet appareil.',
      unread: true,
      evidence: { id: 'a-client', label: 'Conversation avec « Le Conservateur » : « Laissez-le. Tout se passe comme prévu. »' },
      messages: [
        { day: 'Vendredi 13 novembre', time: '21:14', text: 'Bonsoir Léa. Le lot est prêt. Conteneur 404, quai 7. Un conteneur de câbles, rien de plus. Ça vous convient ?' },
        { day: 'Vendredi 13 novembre', me: true, time: '21:16', text: 'Faut voir le prix.' },
        { day: 'Vendredi 13 novembre', time: '21:17', text: '15 000 €. 5 000 d’avance, le reste à la remise. Marché conclu ?' },
        { day: 'Vendredi 13 novembre', me: true, time: '21:18', text: 'Marché conclu. Il me faut un chauffeur et quelqu’un pour les caméras.' },
        { day: 'Vendredi 13 novembre', time: '21:20', text: 'Prenez les vôtres. Et évitez le hangar nord : c’est un piège à caméras.' },
        { day: 'Vendredi 13 novembre', me: true, time: '21:21', text: 'Compris. On fait comment pour la remise ?' },
        { day: 'Vendredi 13 novembre', time: '21:22', audio: { src: 'assets/audio/a-client-vocal.mp3', duration: '0:16', transcript: 'Alors, on fait le point, Léa. Le conteneur quatre cent quatre vaut beaucoup plus que des câbles pour certaines personnes. Vous n’avez pas besoin de savoir pourquoi. Faites votre travail, encaissez, et disparaissez dimanche. Je vous rappellerai pour la remise.' } },
        { day: 'Vendredi 13 novembre', time: '21:23', text: 'Les détails sont dans le contrat.' },
        { day: 'Vendredi 13 novembre', system: true, time: '21:23', text: 'Document reçu : CONTRAT-404.pdf' },
        { day: 'Samedi 14 novembre', time: '22:05', text: 'Confirmé pour cette nuit. 23 h 15 sur place. Ticket d’accès 0417. Le régisseur vous appellera depuis le bureau 4412.' },
        { day: 'Samedi 14 novembre', me: true, time: '22:06', text: 'C’est bon. Karim est dessus. Marc coupe les caméras de 23 h 10 à 23 h 35.' },
        { day: 'Samedi 14 novembre', time: '22:07', text: 'Parfait. Surtout, ne touchez à rien d’autre.' },
        { day: 'Samedi 14 novembre', time: '23:09', text: 'Le conteneur doit être sorti avant 23 h 20.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:12', text: 'Karim est bloqué à la barrière. Le ticket ne passe pas.' },
        { day: 'Samedi 14 novembre', time: '23:13', text: 'Laissez-le. Tout se passe comme prévu.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:13', text: 'Quoi ? Expliquez-moi.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:15', text: 'Vous êtes là ?', status: 'Non remis' }
      ]
    },
    {
      id: 'karim',
      name: 'Karim B.',
      avatar: 'K',
      avatarClass: '',
      kind: 'sms',
      subtitle: 'SMS · 06 12 44 87 21',
      evidence: { id: 'a-karim', label: 'Léa recrute Karim : 2 000 € pour sortir le conteneur 404' },
      messages: [
        { day: 'Vendredi 13 novembre', me: true, time: '22:02', text: 'Salut Karim. J’ai un plan pour samedi soir : 2 000 € pour déplacer un conteneur au port.' },
        { day: 'Vendredi 13 novembre', time: '22:04', text: 'Un conteneur de quoi ?' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:05', text: 'De câbles. Rien de dangereux. Quai 7, 23 h 15. Tu entres par le sud avec le ticket 0417.' },
        { day: 'Vendredi 13 novembre', time: '22:07', text: 'Ok. 1 000 € d’avance.' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:08', text: '1 000 à la sortie. Tu auras 2 000 en tout.' },
        { day: 'Vendredi 13 novembre', time: '22:09', text: 'Ça marche.' },
        { day: 'Samedi 14 novembre', time: '22:40', text: 'Je sors de la station, j’arrive.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:09', text: 'Tu es au quai ?' },
        { day: 'Samedi 14 novembre', time: '23:08', text: 'Oui, je charge le 404.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:12', text: 'Tu sors par où ?' },
        { day: 'Samedi 14 novembre', time: '23:13', text: 'Sud. La barrière refuse le ticket.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:13', text: 'Attends. Je demande au client.' },
        { day: 'Samedi 14 novembre', time: '23:15', text: 'Il y a une camionnette de sécu qui arrive. Je me tire.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:16', text: 'Karim ? Réponds !', status: 'Non remis' }
      ]
    },
    {
      id: 'marc',
      name: 'Marc D.',
      avatar: 'M',
      avatarClass: 'green',
      kind: 'sms',
      subtitle: 'SMS · 06 74 09 31 58',
      evidence: { id: 'a-marc', label: 'Léa demande à Marc de couper CAM-07 et CAM-12 pour 800 €' },
      messages: [
        { day: 'Vendredi 13 novembre', me: true, time: '22:11', text: 'Salut Marc. Petit service samedi : couper CAM-07 et CAM-12 de 23 h 10 à 23 h 35. 800 €.' },
        { day: 'Vendredi 13 novembre', time: '22:14', text: 'Juste une coupure de maintenance ? Personne ne touche aux quais ?' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:15', text: 'Juste une livraison discrète. Rien de violent.' },
        { day: 'Vendredi 13 novembre', time: '22:19', text: 'Ok. Mais je ne veux pas être mêlé au conteneur.' },
        { day: 'Vendredi 13 novembre', me: true, time: '22:20', text: 'Marché conclu.' },
        { day: 'Samedi 14 novembre', time: '23:11', text: 'Caméras hors ligne. Je suis dans le local technique.' },
        { day: 'Samedi 14 novembre', me: true, time: '23:12', text: 'Parfait. Reste là.' },
        { day: 'Samedi 14 novembre', time: '23:37', text: 'On m’a dit de partir. Qu’est-ce qui se passe au quai 7 ?', status: 'Non lu' }
      ]
    }
  ],

  calls: {
    log: [
      { name: 'Le Conservateur', number: 'Numéro masqué', dir: 'out', duration: '0:07', day: 'Sam. 14 nov.', time: '23:15' },
      { name: 'Karim B.', number: '06 12 44 87 21', dir: 'in', duration: '1:42', day: 'Sam. 14 nov.', time: '23:12' },
      { name: 'H. Ferrand — port', number: '02 99 44 12 00', dir: 'out', duration: '3:05', day: 'Jeu. 12 nov.', time: '16:21' }
    ],
    voicemails: [
      {
        id: 'vm-ferrand',
        from: 'H. Ferrand — direction des opérations',
        number: '02 99 44 12 00',
        day: 'Jeu. 12 nov.',
        time: '16:24',
        duration: '0:22',
        src: 'assets/audio/a-vm-ferrand.mp3',
        transcript: 'Bonjour Léa, c’est Hélène Ferrand, direction des opérations du port. J’ai bien reçu votre dossier de transit pour le quai sept. Alors, on fait le point : l’audit de lundi est maintenu, et je conserve personnellement les pièces du dossier quatre cent quatre jusqu’à nouvel ordre. Ne mentionnez plus le quai sept dans vos échanges. Merci. Bonne journée.',
        evidence: { id: 'a-vm-ferrand', label: 'Message de H. Ferrand : « Je conserve personnellement les pièces du dossier 404 »' }
      }
    ]
  },

  photos: [
    {
      id: 'conteneur',
      title: 'Conteneur « 404 » — quai 7',
      shortDate: 'Ven. 18:42',
      date: 'Vendredi 13 novembre 2026 · 18:42',
      location: 'Quai 7, poste 3 — Port de Saint-Aubin',
      source: 'Pièce jointe reçue dans Bulles (Le Conservateur)',
      alt: 'Conteneur gris marqué 404 au quai 7, au crépuscule',
      src: 'assets/img/a-conteneur.jpg',
      fallback: 'assets/img/fallback/a-conteneur.svg',
      caption: 'Le conteneur que le client m’a envoyé pour que je le reconnaisse : gris, marqué « 404 » à la bombe, posé au quai 7. Sur la photo, aucun numéro de série n’est lisible.',
      evidence: { id: 'a-photo-conteneur', label: 'Photo reçue du Conservateur : le conteneur « 404 » au quai 7' }
    },
    {
      id: 'van',
      title: 'La camionnette',
      shortDate: 'Sam. 22:47',
      date: 'Samedi 14 novembre 2026 · 22:47',
      location: 'Aire de covoiturage des Salins — route de la Pointe',
      source: 'Galerie de Léa — photo prise par elle',
      alt: 'Camionnette blanche Marchand Transit stationnée de nuit sur l’aire des Salins',
      src: 'assets/img/a-van.jpg',
      fallback: 'assets/img/fallback/a-van.svg',
      caption: 'Ma camionnette garée sur l’aire des Salins, à deux kilomètres du port. J’attends le feu vert du client avant de rejoindre l’entrée sud.',
      evidence: { id: 'a-photo-van', label: 'Léa se trouvait à l’aire des Salins à 22 h 47' }
    },
    {
      id: 'depot',
      title: 'Dépôt des Salins',
      shortDate: 'Mar. 10 nov.',
      date: 'Mardi 10 novembre 2026 · 09:12',
      location: 'Route de la Pointe — zone des Salins',
      source: 'Galerie de Léa — dossier « Devis transit »',
      alt: 'Entrée du Dépôt des Salins, portail bleu et enseigne, par temps couvert',
      src: 'assets/img/a-depot.jpg',
      fallback: 'assets/img/fallback/a-depot.svg',
      caption: 'Photo prise la semaine dernière pour un devis. Entrée du dépôt, portail bleu. C’est là que le contrat prévoit la remise.',
      evidence: { id: 'a-photo-depot', label: 'Le Dépôt des Salins : portail bleu, route de la Pointe' }
    }
  ],

  files: [
    {
      id: 'contrat',
      title: 'Contrat-404.pdf',
      shortTitle: 'Contrat-404.pdf',
      meta: 'Reçu dans Bulles · Ven. 13 nov. 21:23 · PDF · 2 pages',
      kind: 'paper',
      evidence: { id: 'a-contrat', label: 'Contrat : remise au Dépôt des Salins, route de la Pointe (portail bleu)' },
      html: `<div class="paper">
        <p class="paper-kicker">Contrat de mission · Lot 404</p>
        <h2>Enlèvement et restitution</h2>
        <p class="small">Entre <strong>Le Conservateur</strong>, ci-après « le Client », et <strong>Marchand Transit</strong>, représentée par Léa Marchand, ci-après « l’Opératrice ».</p>
        <hr>
        <h3>Article 1 — Objet</h3>
        <p>L’Opératrice organise l’enlèvement et la sortie du <strong>conteneur 404</strong> stationné au quai 7 du port de Saint-Aubin, dans la nuit du samedi 14 au dimanche 15 novembre 2026.</p>
        <h3>Article 2 — Rémunération</h3>
        <p><strong>15 000 €</strong>, dont <strong>5 000 € d’avance</strong> à la signature et 10 000 € à la remise. L’Opératrice rémunère elle-même ses intervenants.</p>
        <h3>Article 3 — Lieu de remise</h3>
        <p><strong>Dépôt des Salins — route de la Pointe — Saint-Aubin.</strong><br>Portail bleu, code d’accès <strong>0417</strong>. L’heure exacte sera confirmée par le Client le jour même.</p>
        <h3>Article 4 — Confidentialité</h3>
        <p class="small">Le Client se réserve le choix des sous-traitants et n’apparaît dans aucun document de transport. Toute mention du quai 7 dans un écrit extérieur vaut rupture du présent accord.</p>
        <hr>
        <div class="row"><div><p class="small" style="margin:0">Pour Marchand Transit</p><span class="signature">Léa Marchand</span></div><div class="right"><p class="small" style="margin:0">Pour le Client</p><span class="signature" style="font-size:28px">Le Conservateur</span></div></div>
        <p class="small right" style="margin-top:12px"><span class="stamp-red">Confidentiel</span></p>
      </div>`
    },
    {
      id: 'virement',
      title: 'Avis de virement — 5 000 €',
      shortTitle: 'Virement — 5 000 €',
      meta: 'Reçu dans Bulles · Ven. 13 nov. 21:37 · PDF',
      kind: 'paper',
      evidence: { id: 'a-virement', label: 'Acompte de 5 000 € reçu du Conservateur (référence « AVANCE LOT 404 »)' },
      html: `<div class="paper">
        <p class="paper-kicker">Banque des Deux-Ports · Avis de virement instantané</p>
        <h2>Virement reçu</h2>
        <hr>
        <div class="row"><span class="small">Bénéficiaire</span><strong>Marchand Transit</strong></div>
        <div class="row"><span class="small">Montant</span><strong style="font-size:22px">5 000,00 €</strong></div>
        <div class="row"><span class="small">Date</span><strong>Vendredi 13 novembre 2026 · 21:37</strong></div>
        <div class="row"><span class="small">Émetteur</span><strong>LE CONSERVATEUR</strong></div>
        <div class="row"><span class="small">Référence</span><span class="mono">AVANCE LOT 404</span></div>
        <hr class="dashed">
        <p class="small">Le libellé « Le Conservateur » correspond au nom déclaré par le donneur d’ordre. Aucune identité bancaire réelle n’est communiquée sur cet avis.</p>
      </div>`
    },
    {
      id: 'mail-ferrand',
      title: 'RE: Dossier de transit 404 — pièces scellées',
      shortTitle: 'E-mail — H. Ferrand',
      meta: 'Messagerie pro · Jeu. 12 nov. 16:18 · reçu',
      kind: 'paper',
      evidence: { id: 'a-mail-ferrand', label: 'E-mail de H. Ferrand : elle « conserve » le dossier 404 et impose le silence sur le quai 7' },
      html: `<div class="paper mail">
        <p class="paper-kicker">Messagerie professionnelle · Marchand Transit</p>
        <h2>RE: Dossier de transit 404 — pièces scellées</h2>
        <div class="mail-head">
          <div><b>De :</b> Hélène Ferrand &lt;h.ferrand@port-saintaubin.fr&gt;</div>
          <div><b>À :</b> Léa Marchand &lt;lea@marchand-transit.fr&gt;</div>
          <div><b>Date :</b> jeudi 12 novembre 2026, 16:18</div>
          <div><b>Objet :</b> RE: Dossier de transit 404 — pièces scellées</div>
        </div>
        <p>Bonjour Léa,</p>
        <p>J’ai bien reçu votre demande de mise à jour pour le quai 7.</p>
        <p>L’audit de lundi est maintenu. <strong>Je conserve personnellement les pièces du dossier 404 jusqu’à nouvel ordre</strong> : aucune mention du quai 7 ne doit apparaître dans vos documents de transit, ni dans vos échanges avec les transitaires.</p>
        <p>Merci de votre discrétion.</p>
        <div class="sig"><strong>Hélène Ferrand</strong><br>Directrice des opérations — Port de Saint-Aubin<br>Poste 4412 · Bureau B-12</div>
      </div>`
    }
  ],

  notes: [
    { id: 'mission', title: 'Mission 404 — à faire', date: 'Ven. 13 nov.', body: 'Appeler H. Ferrand (bureau 4412) pour le dossier de transit.\nSamedi : Karim 23 h 15, Marc caméras 23 h 10–23 h 35.\nRécupérer les 10 000 € à la remise.', evidence: { id: 'a-note-mission', label: 'Note de Léa : mission, équipe et solde de 10 000 € à la remise' } },
    { id: 'client', title: 'Le Conservateur', date: 'Ven. 13 nov.', body: 'Jamais vu. Passe uniquement par Bulles.\nVoix bizarre, on dirait qu’elle est trafiquée. Il connaît le port par cœur : il sait où sont les caméras.', evidence: { id: 'a-note-client', label: 'Léa note que la voix du Conservateur est trafiquée et qu’il connaît le port par cœur' } },
    { id: 'remise', title: 'Remise', date: 'Sam. 14 nov.', body: 'Dépôt des Salins, route de la Pointe. Portail bleu, code 0417.\nNe pas aller au hangar nord : piège à caméras.', evidence: { id: 'a-note-remise', label: 'Note de Léa : remise au Dépôt des Salins, ne pas aller au hangar nord' } }
  ],

  browser: {
    bar: 'navigation.privee — historique local',
    section: 'Historique de navigation',
    history: [
      { title: 'Aire de covoiturage des Salins — itinéraire', url: 'maps.local/aire-des-salins', when: 'Sam. 22:32' },
      { title: 'Horaires de trafic — quai 7', url: 'port-saintaubin.local/trafic/quai-7', when: 'Jeu. 12 nov.' },
      { title: 'Calcul TVA — auto-entrepreneur', url: 'service-public.local/tva', when: 'Mar. 10 nov.' },
      { title: 'Météo Saint-Aubin — semaine', url: 'meteo.local/saint-aubin', when: 'Mar. 10 nov.' }
    ],
    note: 'Aucune session SIRENE ni portail interne du port n’est enregistrée sur cet appareil.'
  },

  deviceInfo: [
    ['Appareil', 'Samsung Galaxy A54 5G', ''],
    ['IMEI', '356 187 09 4417 03', 'mono'],
    ['Propriétaire', 'Léa Marchand (34 ans)', ''],
    ['Saisie', 'Dim. 15 nov. 2026 · 06:10', ''],
    ['Lieu', 'Camionnette blanche, rue du Môle (entrée sud)', ''],
    ['Batterie', '23 %']
  ]
};
