/* =========================================================================
   IronBand — Bibliothèque Calisthénie
   45 exercices au poids du corps (dataset exercises-dataset, © Gym visual)
   - equipment : 'none' (sans matériel) ou 'gear' (barre, banc, mur…)
   ========================================================================= */

'use strict';

const CALI_LEVELS = [
  { id: 'bw', label: 'Poids du corps', short: 'PDC', color: '#34d399' },
  { id: 'assist', label: 'Assisté élastique', short: 'Assisté', color: '#22d3ee' },
  { id: 'lest5', label: 'Lesté +5 kg', short: '+5 kg', color: '#fbbf24' },
  { id: 'lest10', label: 'Lesté +10 kg', short: '+10 kg', color: '#f97316' }
];

const CALI_EXERCISES = [
  /* ------------------------------- PECTORAUX ------------------------------ */
  {
    id: 'cali-pushup', mode: 'cali', name: 'Pompes classiques',
    equipment: 'none', focus: 'chest', group: 'Pectoraux',
    gif: 'videos/0662-I4hDWkc.gif', source: 'Push-Up',
    reps: '8–15',
    charge: 'Poids du corps. Quand 3 × 12 passent propres, surélève les pieds ou ajoute un lest.',
    setup: 'Mains un peu plus larges que les épaules, doigts vers l’avant, corps gainé, pieds largeur de bassin.',
    steps: [
      'Descends en 3 secondes, coudes à 45° du buste, poitrine près du sol.',
      'Le bassin reste dans l’alignement épaules-talons.',
      'Pousse le sol en expirant et verrouille les coudes sans les bloquer.',
      'Garde les abdos et les fessiers serrés pendant toute la série.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Laisser le bassin monter ou les coudes s’écarter à 90° : le gainage lâche et les épaules prennent tout.'
  },
  {
    id: 'cali-knee-pushup', mode: 'cali', name: 'Pompes sur les genoux',
    equipment: 'none', focus: 'chest', group: 'Pectoraux',
    gif: 'videos/3211-ZOuKWir.gif', source: 'Kneeling Push-Up',
    reps: '10–15',
    charge: 'Version d’apprentissage : 3 × 10 propres avant de passer aux pompes complètes.',
    setup: 'Genoux au sol, mains largeur d’épaules, corps aligné des genoux à la tête.',
    steps: [
      'Descends la poitrine vers le sol en gardant le dos droit.',
      'Les coudes restent à 45°, les épaules basses.',
      'Pousse jusqu’à l’extension, sans creuser le bas du dos.',
      'Garde le regard légèrement devant les mains.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Cambrer le dos ou avancer la tête pour aller plus bas. Réduis l’amplitude.'
  },
  {
    id: 'cali-archer-pushup', mode: 'cali', name: 'Pompes archer',
    equipment: 'none', focus: 'chest', group: 'Pectoraux',
    gif: 'videos/3294-A9qxk2F.gif', source: 'Archer Push Up',
    reps: '6–10 par côté',
    charge: 'Poids du corps. Exercice unilatéral : commence avec 2 séries par côté.',
    setup: 'Mains très écartées, un bras fléchi, l’autre tendu sur le côté.',
    steps: [
      'Descends vers le bras fléchi en gardant l’autre bras presque tendu.',
      'La poitrine se rapproche de la main fléchie.',
      'Pousse pour revenir au centre, puis change de côté.',
      'Le bassin reste stable, sans rotation.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Tourner le buste et laisser les hanches s’affaisser. Garde le gainage et réduis la profondeur.'
  },
  {
    id: 'cali-decline-pushup', mode: 'cali', name: 'Pompes déclinées (pieds surélevés)',
    equipment: 'gear', gearLabel: 'Banc / chaise', focus: 'chest', group: 'Pectoraux',
    gif: 'videos/0279-i5cEhka.gif', source: 'Decline Push-Up',
    reps: '8–12',
    charge: 'Plus dur que les pompes classiques : 3 × 8 propres avant de monter la hauteur.',
    setup: 'Pieds sur un banc ou une chaise, mains au sol largeur d’épaules, corps gainé.',
    steps: [
      'Descends la poitrine vers le sol en gardant l’alignement.',
      'Les épaules restent au-dessus des mains.',
      'Pousse en expirant, sans creuser le dos.',
      'Plus les pieds sont hauts, plus les épaules travaillent.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Monter les fesses et décoller les talons du banc pour aider. Allège la hauteur.'
  },
  {
    id: 'cali-chest-dip', mode: 'cali', name: 'Dips buste penché',
    equipment: 'gear', gearLabel: 'Barres parallèles / chaise', focus: 'chest', group: 'Pectoraux',
    gif: 'videos/0251-9WTm7dq.gif', source: 'Chest Dip',
    reps: '6–12',
    charge: 'Poids du corps. Si les épaules tirent, utilise une chaise sous les pieds pour t’aider.',
    setup: 'Bras tendus sur les barres, buste légèrement penché en avant, jambes fléchies.',
    steps: [
      'Descends jusqu’à sentir l’étirement des pectoraux, coudes dans l’axe.',
      'Garde le buste penché et les épaules basses.',
      'Pousse jusqu’à l’extension sans bloquer violemment les coudes.',
      'Ne descends pas plus bas que la tolérance de ton épaule.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Descendre trop bas et laisser les épaules remonter vers les oreilles.'
  },

  /* -------------------------------- ÉPAULES ------------------------------- */
  {
    id: 'cali-hindu-pushup', mode: 'cali', name: 'Pompes hindoues',
    equipment: 'none', focus: 'shoulders', group: 'Épaules',
    gif: 'videos/3217-epOSYUZ.gif', source: 'Modified Hindu Push-Up',
    reps: '8–12',
    charge: 'Poids du corps. Mouvement fluide : privilégie l’amplitude à la vitesse.',
    setup: 'Position de pompe, hanches hautes, regard vers les mains.',
    steps: [
      'Plonge la poitrine vers le sol en fléchissant les coudes.',
      'Enchaîne en poussant les hanches vers l’avant et vers le haut.',
      'Termine en extension, épaules au-dessus des mains.',
      'Reviens en cercle vers la position de départ.'
    ],
    tempo: 'Mouvement fluide 2–3 s',
    mistake: 'Forcer la nuque en arrière ou arrondir le dos. Garde le regard neutre.'
  },
  {
    id: 'cali-handstand-pushup', mode: 'cali', name: 'Pompes en poirier (au mur)',
    equipment: 'gear', gearLabel: 'Mur', focus: 'shoulders', group: 'Épaules',
    gif: 'videos/0471-rQxwMxO.gif', source: 'Handstand Push-Up',
    reps: '4–8',
    charge: 'Exercice avancé : utilise un coussin sous la tête et commence par 2 × 4.',
    setup: 'Pieds contre le mur, mains largeur d’épaules, corps gainé, tête dégagée.',
    steps: [
      'Descends lentement la tête vers le coussin, coudes à 45°.',
      'Garde le dos plat et les abdos serrés.',
      'Pousse jusqu’à l’extension complète.',
      'Redescends avec contrôle, sans te laisser tomber.'
    ],
    tempo: 'Descente 2 s · montée 1 s',
    mistake: 'Cambrer le dos et descendre sur la nuque. Réduis l’amplitude et sécurise la zone.'
  },

  /* -------------------------------- TRICEPS ------------------------------- */
  {
    id: 'cali-diamond-pushup', mode: 'cali', name: 'Pompes diamant',
    equipment: 'none', focus: 'triceps', group: 'Bras',
    gif: 'videos/0283-soIB2rj.gif', source: 'Diamond Push-Up',
    reps: '8–12',
    charge: 'Poids du corps. Si les coudes tirent, élargis légèrement les mains.',
    setup: 'Mains jointes sous la poitrine, pouces et index formant un diamant.',
    steps: [
      'Descends la poitrine vers les mains, coudes près du corps.',
      'Garde le corps gainé et les épaules basses.',
      'Pousse en expirant jusqu’à l’extension.',
      'Ne verrouille pas brutalement les coudes.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Écarter les coudes et cambrer le dos. Le triceps doit rester le moteur.'
  },
  {
    id: 'cali-close-pushup', mode: 'cali', name: 'Pompes prise serrée',
    equipment: 'none', focus: 'triceps', group: 'Bras',
    gif: 'videos/0259-x6KpKpq.gif', source: 'Close-Grip Push-Up',
    reps: '8–12',
    charge: 'Poids du corps. Variante plus accessible que le diamant.',
    setup: 'Mains largeur d’épaules ou légèrement plus étroites, corps gainé.',
    steps: [
      'Descends en gardant les coudes proches du buste.',
      'La poitrine frôle les mains.',
      'Pousse jusqu’à l’extension en expirant.',
      'Garde les omoplates stables.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Avancer les épaules et laisser les coudes s’écarter.'
  },
  {
    id: 'cali-side-pushup', mode: 'cali', name: 'Pompes latérales',
    equipment: 'none', focus: 'triceps', group: 'Bras',
    gif: 'videos/0717-wpbD28t.gif', source: 'Side Push-Up',
    reps: '8–12 par côté',
    charge: 'Poids du corps. Exercice de finition : privilégie le contrôle.',
    setup: 'Sur le côté, main au sol sous l’épaule, jambes empilées ou fléchies.',
    steps: [
      'Descends le buste vers le sol en fléchissant le coude.',
      'Garde l’épaule au-dessus de la main.',
      'Pousse pour revenir, sans tourner le bassin.',
      'Change de côté à la série suivante.'
    ],
    tempo: 'Descente 2 s · montée 1 s',
    mistake: 'Laisser le bassin basculer en arrière. Garde le corps aligné.'
  },
  {
    id: 'cali-bench-dip', mode: 'cali', name: 'Dips sur banc',
    equipment: 'gear', gearLabel: 'Banc / chaise', focus: 'triceps', group: 'Bras',
    gif: 'videos/0129-RrLske5.gif', source: 'Bench Dip (Knees Bent)',
    reps: '10–15',
    charge: 'Poids du corps. Pieds au sol ; avance-les pour augmenter la difficulté.',
    setup: 'Mains au bord du banc, doigts vers l’avant, fesses devant le banc, pieds au sol.',
    steps: [
      'Descends en fléchissant les coudes vers l’arrière.',
      'Les épaules restent basses, le buste proche du banc.',
      'Pousse jusqu’à l’extension sans bloquer les coudes.',
      'Garde les genoux fléchis si besoin.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Descendre trop bas et rouler les épaules vers l’avant.'
  },
  {
    id: 'cali-triceps-dip', mode: 'cali', name: 'Dips triceps',
    equipment: 'gear', gearLabel: 'Barres / chaise', focus: 'triceps', group: 'Bras',
    gif: 'videos/0814-X6C6i5Y.gif', source: 'Triceps Dip',
    reps: '6–12',
    charge: 'Poids du corps. Version plus exigeante pour les épaules : reste dans une amplitude confortable.',
    setup: 'Bras tendus sur les barres, buste droit, jambes fléchies.',
    steps: [
      'Descends en gardant le buste vertical, coudes vers l’arrière.',
      'Arrête-toi quand les coudes atteignent 90°.',
      'Pousse jusqu’à l’extension complète.',
      'Garde les épaules basses et le gainage actif.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Descendre trop bas ou laisser les coudes s’écarter.'
  },

  /* ---------------------------------- DOS --------------------------------- */
  {
    id: 'cali-standing-row', mode: 'cali', name: 'Tirage debout au poids du corps',
    equipment: 'none', focus: 'back', group: 'Dos',
    gif: 'videos/3166-wd4ds3s.gif', source: 'Bodyweight Standing Row',
    reps: '12–15',
    charge: 'Poids du corps : tire avec les coudes, pas avec les mains.',
    setup: 'Debout, bras tendus devant toi, mains l’une dans l’autre, dos droit.',
    steps: [
      'Tire les coudes vers l’arrière en serrant les omoplates.',
      'Le buste reste droit, les épaules basses.',
      'Reviens lentement en tendant les bras.',
      'Contracte le dos 1 seconde en fin de tirage.'
    ],
    tempo: 'Tirage 1 s · retour 3 s',
    mistake: 'Hausser les épaules et cambrer pour tirer plus fort.'
  },
  {
    id: 'cali-squat-row', mode: 'cali', name: 'Tirage en squat',
    equipment: 'none', focus: 'back', group: 'Dos',
    gif: 'videos/3168-3xK09Sk.gif', source: 'Bodyweight Squatting Row',
    reps: '10–15',
    charge: 'Poids du corps. Le squat sert de mise en tension : ne cherche pas la vitesse.',
    setup: 'Squat profond, mains jointes devant les genoux, dos droit.',
    steps: [
      'Tire les mains vers le buste en serrant les omoplates.',
      'Reste en squat, sans relever les hanches.',
      'Reviens lentement, bras tendus.',
      'Garde la poitrine ouverte.'
    ],
    tempo: 'Tirage 1 s · retour 3 s',
    mistake: 'Remonter le buste pour aider le tirage.'
  },
  {
    id: 'cali-elbow-lift', mode: 'cali', name: 'Élévations des coudes au sol',
    equipment: 'none', focus: 'back', group: 'Dos',
    gif: 'videos/1772-wbUYILZ.gif', source: 'Elbow Lift - Reverse Push-Up',
    reps: '10–12',
    charge: 'Poids du corps. Mouvement de contrôle pour le haut du dos.',
    setup: 'Allongé sur le ventre, coudes fléchis sous les épaules, front au sol.',
    steps: [
      'Pousse les coudes dans le sol pour décoller les omoplates.',
      'Le bassin et les jambes restent au sol.',
      'Marque 2 secondes en haut.',
      'Redescends lentement, sans relâcher complètement.'
    ],
    tempo: 'Montée 1 s · pic 2 s · descente 3 s',
    mistake: 'Cambrer le dos et décoller le bassin. Le mouvement vient des omoplates.'
  },
  {
    id: 'cali-pullup', mode: 'cali', name: 'Tractions pronation',
    equipment: 'gear', gearLabel: 'Barre fixe', focus: 'back', group: 'Dos',
    gif: 'videos/0652-lBDjFxJ.gif', source: 'Pull-Up',
    reps: '4–10',
    charge: 'Poids du corps. Utilise un élastique d’assistance ou des négatives pour progresser.',
    setup: 'Suspendu à la barre, prise pronation un peu plus large que les épaules, corps gainé.',
    steps: [
      'Baisse les omoplates puis tire les coudes vers le bas.',
      'Amène le menton au-dessus de la barre sans balancer.',
      'Redescends lentement jusqu’à l’extension.',
      'Garde le gainage et les jambes stables.'
    ],
    tempo: 'Montée 1 s · descente 3 s',
    mistake: 'Donner des coups de reins ou partir les bras tendus sans engager les omoplates.'
  },
  {
    id: 'cali-inverted-row', mode: 'cali', name: 'Tirage inversé',
    equipment: 'gear', gearLabel: 'Barre / table', focus: 'back', group: 'Dos',
    gif: 'videos/0499-bZGHsAZ.gif', source: 'Inverted Row',
    reps: '8–12',
    charge: 'Poids du corps. Plus le corps est horizontal, plus c’est dur.',
    setup: 'Sous une barre basse, corps aligné, talons au sol, prise pronation.',
    steps: [
      'Tire la poitrine vers la barre, coudes près du corps.',
      'Le corps reste gainé, sans casser les hanches.',
      'Marque 1 seconde en haut.',
      'Redescends lentement jusqu’aux bras tendus.'
    ],
    tempo: 'Tirage 1 s · descente 3 s',
    mistake: 'Laisser les hanches descendre et tirer avec les bras.'
  },
  {
    id: 'cali-scapular-pullup', mode: 'cali', name: 'Tractions scapulaires',
    equipment: 'gear', gearLabel: 'Barre fixe', focus: 'back', group: 'Dos',
    gif: 'videos/0688-uTBt1HV.gif', source: 'Scapular Pull-Up',
    reps: '8–12',
    charge: 'Poids du corps. Petit mouvement, échauffement idéal avant les tractions.',
    setup: 'Suspendu bras tendus, épaules relâchées, corps gainé.',
    steps: [
      'Baisse les omoplates sans plier les coudes.',
      'Le corps monte de quelques centimètres.',
      'Marque 1 seconde en haut.',
      'Relâche lentement pour revenir.'
    ],
    tempo: 'Montée 1 s · pic 1 s · descente 3 s',
    mistake: 'Plier les coudes : ce sont les omoplates qui bougent.'
  },

  /* ---------------------------- ARRIÈRE D’ÉPAULE -------------------------- */
  {
    id: 'cali-archer-stand', mode: 'cali', name: 'Archer debout (arrière d’épaule)',
    equipment: 'none', focus: 'rear_delts', group: 'Épaules',
    gif: 'videos/3669-JF8AkMX.gif', source: 'Standing Archer',
    reps: '12–15',
    charge: 'Poids du corps. Le geste est lent et contrôlé.',
    setup: 'Debout, buste légèrement penché, un bras tendu devant, l’autre fléchi.',
    steps: [
      'Ouvre le bras tendu vers l’arrière en serrant l’omoplate.',
      'Garde le buste stable et les épaules basses.',
      'Reviens lentement au centre.',
      'Alterne les côtés.'
    ],
    tempo: 'Ouverture 1 s · retour 3 s',
    mistake: 'Cambrer le dos et tourner le buste.'
  },

  /* --------------------------------- BICEPS -------------------------------- */
  {
    id: 'cali-side-lying-curl', mode: 'cali', name: 'Curl allongé sur le côté',
    equipment: 'none', focus: 'biceps', group: 'Bras',
    gif: 'videos/1769-gscGLOU.gif', source: 'Bodyweight Side Lying Biceps Curl',
    reps: '12–15 par bras',
    charge: 'Poids du corps : résiste avec la main libre pour créer la tension.',
    setup: 'Allongé sur le côté, bras sous toi, main libre sur le poignet.',
    steps: [
      'Fléchis le coude en résistant avec la main libre.',
      'Serre le biceps en haut.',
      'Redescends lentement en contrôlant.',
      'Garde l’épaule stable.'
    ],
    tempo: 'Montée 2 s · descente 3 s',
    mistake: 'Aider avec l’épaule ou le buste.'
  },
  {
    id: 'cali-leg-concentration-curl', mode: 'cali', name: 'Curl concentré contre la cuisse',
    equipment: 'none', focus: 'biceps', group: 'Bras',
    gif: 'videos/1770-sJFIDIp.gif', source: 'Biceps Leg Concentration Curl',
    reps: '12–15 par bras',
    charge: 'Poids du corps. La résistance vient de la jambe : appuie progressivement.',
    setup: 'Assis, coude contre l’intérieur de la cuisse, main sous la cuisse.',
    steps: [
      'Monte la main vers l’épaule en appuyant contre la cuisse.',
      'Serre le biceps 2 secondes.',
      'Redescends très lentement.',
      'Garde le dos droit.'
    ],
    tempo: 'Montée 1 s · pic 2 s · descente 3 s',
    mistake: 'Décoller le coude ou pousser avec la jambe d’un coup.'
  },
  {
    id: 'cali-chinup', mode: 'cali', name: 'Tractions supination',
    equipment: 'gear', gearLabel: 'Barre fixe', focus: 'biceps', group: 'Bras',
    gif: 'videos/1326-T2mxWqc.gif', source: 'Chin-Up',
    reps: '4–10',
    charge: 'Poids du corps. Version la plus accessible pour les biceps.',
    setup: 'Suspendu, prise supination largeur d’épaules, corps gainé.',
    steps: [
      'Tire la poitrine vers la barre en gardant les coudes proches.',
      'Monte sans balancer, menton au-dessus de la barre.',
      'Redescends lentement jusqu’à l’extension.',
      'Garde les abdos serrés.'
    ],
    tempo: 'Montée 1 s · descente 3 s',
    mistake: 'Balancer les jambes et relâcher les omoplates en bas.'
  },

  /* ------------------------------- JAMBES ---------------------------------- */
  {
    id: 'cali-split-squat', mode: 'cali', name: 'Squats fendus',
    equipment: 'none', focus: 'quads', group: 'Jambes & Fessiers',
    gif: 'videos/2368-9E25EOx.gif', source: 'Split Squats',
    reps: '10–12 par jambe',
    charge: 'Poids du corps. Le genou arrière effleure le sol, sans rebondir.',
    setup: 'Pied avant à un pas, pied arrière reculé, buste droit.',
    steps: [
      'Descends verticalement, genou arrière vers le sol.',
      'Le genou avant reste au-dessus de la cheville.',
      'Pousse sur le talon avant pour remonter.',
      'Termine une jambe puis change.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Pas trop court et genou avant qui s’effondre vers l’intérieur.'
  },
  {
    id: 'cali-pistol', mode: 'cali', name: 'Pistol squat',
    equipment: 'none', focus: 'quads', group: 'Jambes & Fessiers',
    gif: 'videos/1476-C31LMnP.gif', source: 'One Leg Squat',
    reps: '3–8 par jambe',
    charge: 'Poids du corps. Utilise une chaise ou un appui pour la version assistée.',
    setup: 'Sur une jambe, l’autre tendue devant, bras devant pour l’équilibre.',
    steps: [
      'Descends en contrôlant, hanche vers l’arrière.',
      'Le talon reste au sol, le genou suit la pointe de pied.',
      'Descends aussi bas que possible sans arrondir le dos.',
      'Remonte en poussant fort dans le talon.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Laisser le genou rentrer et le talon se soulever.'
  },
  {
    id: 'cali-sissy-squat', mode: 'cali', name: 'Sissy squat au poids du corps',
    equipment: 'none', focus: 'quads', group: 'Jambes & Fessiers',
    gif: 'videos/1489-xdYPUtE.gif', source: 'Sissy Squat',
    reps: '8–12',
    charge: 'Poids du corps. Exercice exigeant pour les genoux : amplitude progressive.',
    setup: 'Debout, talons légèrement surélevés si besoin, une main sur un appui.',
    steps: [
      'Laisse les genoux avancer lentement, buste en arrière.',
      'Descends jusqu’où les quadriceps brûlent, sans douleur.',
      'Remonte en contrôlant, sans à-coup.',
      'Garde les talons au sol.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Descendre trop vite ou décoller les talons : réduis l’amplitude.'
  },
  {
    id: 'cali-curtsey-squat', mode: 'cali', name: 'Curtsey squat',
    equipment: 'none', focus: 'glutes', group: 'Jambes & Fessiers',
    gif: 'videos/3769-gUjqdei.gif', source: 'Curtsey Squat',
    reps: '10–12 par côté',
    charge: 'Poids du corps. Bon exercice pour les fessiers et l’équilibre.',
    setup: 'Debout, pieds largeur de bassin, mains devant.',
    steps: [
      'Croise une jambe derrière l’autre en descendant.',
      'Garde le buste droit et le genou avant dans l’axe.',
      'Pousse sur le talon pour revenir.',
      'Alterne les côtés.'
    ],
    tempo: 'Descente 3 s · montée 1 s',
    mistake: 'Tourner le bassin et laisser le genou avant rentrer.'
  },
  {
    id: 'cali-walking-lunge', mode: 'cali', name: 'Fentes marchées',
    equipment: 'none', focus: 'quads', group: 'Jambes & Fessiers',
    gif: 'videos/1460-IZVHb27.gif', source: 'Walking Lunge',
    reps: '10–12 par jambe',
    charge: 'Poids du corps. Un pas long, un genou qui frôle le sol.',
    setup: 'Debout, mains sur les hanches, regard devant.',
    steps: [
      'Fais un pas long et descends le genou arrière.',
      'Pousse sur le talon avant pour avancer.',
      'Enchaîne avec l’autre jambe.',
      'Garde le buste droit et les abdos serrés.'
    ],
    tempo: 'Descente 2 s · montée 1 s',
    mistake: 'Pas trop court : le genou avant dépasse trop les orteils.'
  },
  {
    id: 'cali-wall-sit', mode: 'cali', name: 'Chaise contre le mur',
    equipment: 'gear', gearLabel: 'Mur', focus: 'quads', group: 'Jambes & Fessiers',
    gif: 'videos/0624-sVQCCeG.gif', source: 'March Sit (Wall)',
    reps: '30–60 s',
    charge: 'Poids du corps. Isométrie : tiens la position sans bouger.',
    setup: 'Dos au mur, pieds à environ 50 cm, genoux à 90°.',
    steps: [
      'Descends le long du mur jusqu’à 90° aux genoux.',
      'Garde les genoux dans l’axe des pieds.',
      'Tiens la position en respirant calmement.',
      'Remonte en poussant dans les talons.'
    ],
    tempo: 'Maintien 30–60 s',
    mistake: 'Laisser les genoux rentrer ou glisser trop bas.'
  },

  /* ------------------------------- FESSIERS -------------------------------- */
  {
    id: 'cali-glute-bridge', mode: 'cali', name: 'Pont fessier',
    equipment: 'none', focus: 'glutes', group: 'Jambes & Fessiers',
    gif: 'videos/3013-u0cNiij.gif', source: 'Low Glute Bridge on Floor',
    reps: '15–20',
    charge: 'Poids du corps. Serre les fessiers 2 secondes en haut.',
    setup: 'Allongé sur le dos, genoux fléchis, pieds à plat, bras au sol.',
    steps: [
      'Pousse dans les talons et monte le bassin.',
      'Aligne genoux, hanches et épaules.',
      'Serre les fessiers 2 secondes.',
      'Redescends lentement sans poser complètement.'
    ],
    tempo: 'Montée 1 s · pic 2 s · descente 2 s',
    mistake: 'Cambrer le bas du dos au lieu de serrer les fessiers.'
  },
  {
    id: 'cali-single-leg-bridge', mode: 'cali', name: 'Pont fessier une jambe',
    equipment: 'none', focus: 'glutes', group: 'Jambes & Fessiers',
    gif: 'videos/3645-rmEukuS.gif', source: 'Single Leg Bridge with Outstretched Leg',
    reps: '10–12 par jambe',
    charge: 'Poids du corps. Garde le bassin horizontal.',
    setup: 'Allongé, un pied au sol, l’autre jambe tendue.',
    steps: [
      'Monte le bassin en poussant sur le talon.',
      'Le bassin reste parallèle au sol.',
      'Serre le fessier 2 secondes.',
      'Redescends lentement.'
    ],
    tempo: 'Montée 1 s · pic 2 s · descente 2 s',
    mistake: 'Laisser la hanche libre tomber ou cambrer.'
  },
  {
    id: 'cali-bench-glute-bridge', mode: 'cali', name: 'Hip thrust sur banc',
    equipment: 'gear', gearLabel: 'Banc / canapé', focus: 'glutes', group: 'Jambes & Fessiers',
    gif: 'videos/3523-aWedzZX.gif', source: 'Glute Bridge Two Legs on Bench',
    reps: '12–20',
    charge: 'Poids du corps. Amplitude plus grande qu’au sol.',
    setup: 'Haut du dos sur un banc, pieds au sol, genoux fléchis.',
    steps: [
      'Pousse dans les talons et monte le bassin à l’alignement.',
      'Serre les fessiers 2 secondes en haut.',
      'Redescends lentement sans poser.',
      'Garde le menton rentré.'
    ],
    tempo: 'Montée 1 s · pic 2 s · descente 2 s',
    mistake: 'Cambrer le dos en haut et pousser sur les orteils.'
  },

  /* ------------------------------ ISCHIOS ---------------------------------- */
  {
    id: 'cali-inverse-curl', mode: 'cali', name: 'Curl ischios au sol',
    equipment: 'none', focus: 'hamstrings', group: 'Jambes & Fessiers',
    gif: 'videos/0697-GwYwElT.gif', source: 'Self Assisted Inverse Leg Curl',
    reps: '8–12',
    charge: 'Poids du corps. Aide-toi des mains au début.',
    setup: 'Allongé sur le dos, jambes fléchies, talons au sol.',
    steps: [
      'Souleve le bassin et amène les talons vers les fessiers.',
      'Le bassin reste haut pendant le mouvement.',
      'Tends les jambes lentement.',
      'Aide-toi des mains si nécessaire.'
    ],
    tempo: 'Tirage 2 s · extension 3 s',
    mistake: 'Laisser le bassin retomber à chaque répétition.'
  },
  {
    id: 'cali-standing-leg-curl', mode: 'cali', name: 'Curl ischios debout une jambe',
    equipment: 'none', focus: 'hamstrings', group: 'Jambes & Fessiers',
    gif: 'videos/0795-C5jncD2.gif', source: 'Standing Single Leg Curl',
    reps: '12–15 par jambe',
    charge: 'Poids du corps. Contracte lentement, sans élan.',
    setup: 'Debout, appui sur un mur si besoin, une jambe légèrement fléchie.',
    steps: [
      'Fléchis le genou et amène le talon vers la fesse.',
      'Serre l’ischio 1 seconde.',
      'Redescends lentement.',
      'Garde le bassin neutre.'
    ],
    tempo: 'Montée 2 s · descente 3 s',
    mistake: 'Cambrer le dos et balancer la jambe.'
  },
  {
    id: 'cali-bench-inverse-curl', mode: 'cali', name: 'Curl ischios sur banc',
    equipment: 'gear', gearLabel: 'Banc', focus: 'hamstrings', group: 'Jambes & Fessiers',
    gif: 'videos/0496-ms7tjSG.gif', source: 'Inverse Leg Curl (Bench Support)',
    reps: '6–10',
    charge: 'Poids du corps. Exercice avancé : garde les hanches hautes.',
    setup: 'Allongé sur un banc, talons calés, mains en appui.',
    steps: [
      'Souleve le bassin et fléchis les genoux.',
      'Amène les talons vers les fessiers.',
      'Redescends lentement, jambes tendues.',
      'Garde le bassin haut.'
    ],
    tempo: 'Tirage 2 s · extension 3 s',
    mistake: 'Laisser les hanches tomber ou pousser avec les bras.'
  },

  /* -------------------------------- MOLLETS -------------------------------- */
  {
    id: 'cali-calf-raise', mode: 'cali', name: 'Élévations de mollets debout',
    equipment: 'none', focus: 'calves', group: 'Jambes & Fessiers',
    gif: 'videos/1373-bJYHBIN.gif', source: 'Bodyweight Standing Calf Raise',
    reps: '15–25',
    charge: 'Poids du corps. Amplitude complète, pause en haut.',
    setup: 'Debout, pieds largeur de bassin, main sur un appui.',
    steps: [
      'Monte sur la pointe des pieds.',
      'Marque 1 seconde en haut.',
      'Redescends lentement jusqu’à l’étirement.',
      'Garde les genoux presque tendus.'
    ],
    tempo: 'Montée 1 s · pic 1 s · descente 3 s',
    mistake: 'Rebondir et faire des petits mouvements.'
  },
  {
    id: 'cali-donkey-calf', mode: 'cali', name: 'Mollets âne',
    equipment: 'none', focus: 'calves', group: 'Jambes & Fessiers',
    gif: 'videos/0284-u5ESqzH.gif', source: 'Donkey Calf Raise',
    reps: '15–20',
    charge: 'Poids du corps. Buste penché pour cibler le gastrocnémien.',
    setup: 'Buste penché, mains en appui, pieds joints, talons au sol.',
    steps: [
      'Monte sur la pointe des pieds.',
      'Serre les mollets en haut.',
      'Redescends lentement.',
      'Garde le buste penché.'
    ],
    tempo: 'Montée 1 s · descente 3 s',
    mistake: 'Plier les genoux et pousser avec les cuisses.'
  },

  /* --------------------------------- GAINAGE ------------------------------- */
  {
    id: 'cali-dead-bug', mode: 'cali', name: 'Dead bug',
    equipment: 'none', focus: 'core', group: 'Gainage',
    gif: 'videos/0276-iny3m5y.gif', source: 'Dead Bug',
    reps: '8–10 par côté',
    charge: 'Poids du corps. Le bas du dos reste plaqué au sol.',
    setup: 'Allongé sur le dos, bras vers le plafond, genoux à 90°.',
    steps: [
      'Descends un bras et la jambe opposée.',
      'Le bas du dos reste en contact avec le sol.',
      'Reviens lentement au centre.',
      'Alterne les côtés.'
    ],
    tempo: 'Descente 3 s · retour 2 s',
    mistake: 'Creuser le dos pour descendre plus bas.'
  },
  {
    id: 'cali-plank-twist', mode: 'cali', name: 'Planche avec rotation',
    equipment: 'none', focus: 'core', group: 'Gainage',
    gif: 'videos/0464-CosupLu.gif', source: 'Front Plank with Twist',
    reps: '8–10 par côté',
    charge: 'Poids du corps. Garde le bassin bas et stable.',
    setup: 'Planche sur les avant-bras ou mains, corps aligné.',
    steps: [
      'Tourne le buste d’un côté en amenant la main vers le ciel.',
      'Le bassin reste face au sol.',
      'Reviens et change de côté.',
      'Garde les abdos serrés.'
    ],
    tempo: 'Rotation 2 s · retour 2 s',
    mistake: 'Laisser le bassin tourner et les hanches monter.'
  },
  {
    id: 'cali-side-plank', mode: 'cali', name: 'Planche latérale',
    equipment: 'none', focus: 'core', group: 'Gainage',
    gif: 'videos/3544-5VXmnV5.gif', source: 'Bodyweight Incline Side Plank',
    reps: '30–45 s par côté',
    charge: 'Poids du corps. Version inclinée si la version au sol est trop dure.',
    setup: 'Sur le côté, coude sous l’épaule, jambes alignées.',
    steps: [
      'Souleve le bassin pour aligner le corps.',
      'Garde l’épaule au-dessus du coude.',
      'Tiens en respirant calmement.',
      'Change de côté.'
    ],
    tempo: 'Maintien 30–45 s',
    mistake: 'Laisser la hanche descendre et l’épaule s’affaisser.'
  },
  {
    id: 'cali-reverse-crunch', mode: 'cali', name: 'Crunch inversé',
    equipment: 'none', focus: 'core', group: 'Gainage',
    gif: 'videos/0872-nCU1Ekp.gif', source: 'Reverse Crunch',
    reps: '12–15',
    charge: 'Poids du corps. Enroule le bassin, ne balance pas les jambes.',
    setup: 'Allongé sur le dos, genoux fléchis, mains au sol.',
    steps: [
      'Ramène les genoux vers la poitrine en enroulant le bassin.',
      'Décolle légèrement les fesses.',
      'Redescends lentement sans poser les pieds.',
      'Garde les abdos engagés.'
    ],
    tempo: 'Montée 2 s · descente 3 s',
    mistake: 'Donner un élan avec les jambes et cambrer.'
  },
  {
    id: 'cali-cross-crunch', mode: 'cali', name: 'Crunch croisé',
    equipment: 'none', focus: 'core', group: 'Gainage',
    gif: 'videos/0262-rbu5UUb.gif', source: 'Cross Body Crunch',
    reps: '12–15 par côté',
    charge: 'Poids du corps. Mouvement lent, sans tirer sur la nuque.',
    setup: 'Allongé sur le dos, mains derrière la tête, genoux fléchis.',
    steps: [
      'Amène le coude vers le genou opposé.',
      'Enroule le buste, sans tirer la tête.',
      'Reviens au centre et change.',
      'Garde le bas du dos au sol.'
    ],
    tempo: 'Enroulement 2 s · retour 2 s',
    mistake: 'Tirer sur la nuque et relever tout le dos.'
  },
  {
    id: 'cali-hanging-leg-raise', mode: 'cali', name: 'Relevés de jambes suspendu',
    equipment: 'gear', gearLabel: 'Barre fixe', focus: 'core', group: 'Gainage',
    gif: 'videos/0472-I3tsCnC.gif', source: 'Hanging Leg Raise',
    reps: '8–12',
    charge: 'Poids du corps. Version genoux si les jambes tendues sont trop dures.',
    setup: 'Suspendu à la barre, corps gainé, jambes tendues.',
    steps: [
      'Monte les jambes tendues vers l’horizontale.',
      'Enroule légèrement le bassin en haut.',
      'Redescends lentement sans balancer.',
      'Garde les épaules basses.'
    ],
    tempo: 'Montée 2 s · descente 3 s',
    mistake: 'Se balancer et cambrer le dos.'
  },
  {
    id: 'cali-bench-leg-raise', mode: 'cali', name: 'Relevés de jambes sur banc',
    equipment: 'gear', gearLabel: 'Banc', focus: 'core', group: 'Gainage',
    gif: 'videos/0620-WhuFnR7.gif', source: 'Lying Leg Raise Flat Bench',
    reps: '12–15',
    charge: 'Poids du corps. Le bassin reste plaqué au banc.',
    setup: 'Allongé sur un banc, mains derrière la tête ou sur les côtés.',
    steps: [
      'Monte les jambes tendues vers la verticale.',
      'Décolle légèrement le bassin en haut.',
      'Redescends lentement sans poser.',
      'Garde le bas du dos au contact.'
    ],
    tempo: 'Montée 2 s · descente 3 s',
    mistake: 'Cambrer et laisser les jambes retomber.'
  },

  /* -------------------------------- FULL BODY ------------------------------ */
  {
    id: 'cali-burpee', mode: 'cali', name: 'Burpees',
    equipment: 'none', focus: 'full', group: 'Full body',
    gif: 'videos/1160-dK9394r.gif', source: 'Burpee',
    reps: '8–12',
    charge: 'Poids du corps. Rythme régulier, sans sacrifier la technique.',
    setup: 'Debout, puis descends en planche, une pompe, remonte et saute.',
    steps: [
      'Accroupis-toi et pose les mains au sol.',
      'Envoie les pieds en planche et fais une pompe.',
      'Ramène les pieds sous toi.',
      'Remonte et saute en tendant les bras.'
    ],
    tempo: 'Fluide · 2 s par cycle',
    mistake: 'Poser les genoux et cambrer en planche.'
  },
  {
    id: 'cali-bear-crawl', mode: 'cali', name: 'Marche de l’ours',
    equipment: 'none', focus: 'full', group: 'Full body',
    gif: 'videos/3360-0Yz8WdV.gif', source: 'Bear Crawl',
    reps: '20–30 m',
    charge: 'Poids du corps. Déplacements courts et contrôlés.',
    setup: 'À quatre pattes, genoux décollés de 5 cm, dos plat.',
    steps: [
      'Avance main droite et pied gauche en même temps.',
      'Alterne sans relever les hanches.',
      'Garde les abdos serrés.',
      'Recule de la même façon.'
    ],
    tempo: 'Marche lente et contrôlée',
    mistake: 'Hanches trop hautes et genoux qui touchent le sol.'
  }
];

/* -------------------------------------------------------------------------
   Plans 7 jours — Calisthénie
   70 % sans matériel / 30 % avec matériel (mêmes volumes que IronBand)
   ------------------------------------------------------------------------- */
const PLANS_CALI = {
  j1: {
    dow: 1, day: 'Lundi', short: 'Poussée',
    title: 'Calisthénie — Poussée',
    focus: 'Pectoraux · Épaules · Triceps',
    intention: 'Aujourd’hui, tu pousses ton propre poids. Chaque répétition lente vaut mieux qu’une répétition arrachée.',
    none: ['chest', 'chest', 'triceps', 'triceps', 'core'],
    gear: ['chest', 'triceps', 'shoulders']
  },
  j2: {
    dow: 2, day: 'Mardi', short: 'Bas du corps',
    title: 'Calisthénie — Jambes & fessiers',
    focus: 'Quadriceps · Fessiers · Ischios',
    intention: 'Le poids du corps suffit pour construire des jambes solides. Descends proprement, sans rebondir.',
    none: ['quads', 'glutes', 'hamstrings', 'quads', 'glutes'],
    gear: ['glutes', 'hamstrings', 'quads']
  },
  rest3: {
    dow: 3, day: 'Mercredi', short: 'Repos', rest: true,
    title: 'Repos actif',
    focus: 'Marche · mobilité · récupération',
    intention: 'Le muscle se construit au repos. Marche 20 à 30 minutes, hydrate-toi, dors 7 à 9 heures.'
  },
  j4: {
    dow: 4, day: 'Jeudi', short: 'Tirage',
    title: 'Calisthénie — Dos & biceps',
    focus: 'Dos · Arrière d’épaule · Biceps',
    intention: 'Tire avec les omoplates, pas avec les bras. Les tractions et tirages inversés construisent le dos.',
    none: ['back', 'back', 'rear_delts', 'biceps', 'core'],
    gear: ['back', 'back', 'biceps']
  },
  j5: {
    dow: 5, day: 'Vendredi', short: 'Full body',
    title: 'Calisthénie — Full body',
    focus: 'Corps entier · Gainage',
    intention: 'Séance de rappel : un peu de tout, beaucoup de contrôle. Termine la semaine en beauté.',
    none: ['glutes', 'chest', 'back', 'core', 'core'],
    gear: ['back', 'triceps', 'core']
  },
  rest6: {
    dow: 6, day: 'Samedi', short: 'Repos', rest: true,
    title: 'Repos', focus: 'Récupération',
    intention: 'Profite de ta journée : les protéines et le sommeil font la moitié du travail.'
  },
  rest7: {
    dow: 7, day: 'Dimanche', short: 'Repos', rest: true,
    title: 'Repos', focus: 'Récupération',
    intention: 'Prépare les repas de la semaine. Un corps nourri est un corps qui progresse.'
  }
};

const CALI_WARMUP = {
  duration: '3 min',
  intro: 'Prépare les poignets, les épaules et les hanches : le poids du corps demande du contrôle.',
  items: [
    { t: '0:00 – 0:30', title: 'Jumping jacks légers', desc: 'Rythme tranquille, respiration régulière.' },
    { t: '0:30 – 1:00', title: 'Cercles de poignets et d’épaules', desc: '10 cercles dans chaque sens.' },
    { t: '1:00 – 1:30', title: 'Squats au poids du corps', desc: '10 squats lents, genoux vers l’extérieur.' },
    { t: '1:30 – 2:00', title: 'Chat-chameau', desc: '8 allers-retours, colonne mobile.' },
    { t: '2:00 – 2:30', title: 'Planche 20 s', desc: 'Gainage, corps aligné, respiration calme.' },
    { t: '2:30 – 3:00', title: 'Pompes au mur', desc: '10 répétitions pour activer les épaules.' }
  ]
};

const CALI_COOLDOWN = {
  duration: '3 min',
  intro: 'Respire lentement et étire sans rebondir. C’est le moment où le système nerveux redescend.',
  items: [
    { t: '0:00 – 0:30', title: 'Étirement des pectoraux au mur', desc: '30 s par côté, coude à hauteur d’épaule.' },
    { t: '0:30 – 1:00', title: 'Étirement des épaules', desc: 'Bras croisé devant la poitrine, 30 s par côté.' },
    { t: '1:00 – 1:30', title: 'Ischios-jambiers assis', desc: '30 s par jambe, dos long.' },
    { t: '1:30 – 2:00', title: 'Étirement fessier (pigeon au sol)', desc: '30 s par côté, respiration profonde.' },
    { t: '2:00 – 2:30', title: 'Quadriceps debout', desc: '30 s par jambe, genoux serrés.' },
    { t: '2:30 – 3:00', title: 'Respiration diaphragmatique', desc: '5 cycles : 4 s d’inspiration, 6 s d’expiration.' }
  ]
};

const CALI_GUIDE = [
  { name: 'Poids du corps', use: 'Base : maîtrise 3 × 8 à 12 répétitions propres avant de complexifier.' },
  { name: 'Assisté élastique', use: 'Pour les tractions, dips ou pompes : l’élastique aide à passer plus de répétitions propres.' },
  { name: 'Lesté +5 kg', use: 'Gilet lesté ou haltère entre les pieds quand 3 × 12 deviennent faciles.' },
  { name: 'Lesté +10 kg', use: 'Progression avancée, à réserver aux mouvements parfaitement maîtrisés.' }
];

const CALI_TIPS = [
  'Progresse d’un seul paramètre à la fois : +1 répétition OU une variante plus dure.',
  'Tempo lent (3 s de descente) : le temps sous tension construit le muscle.',
  'Vise 10 à 20 séries par groupe musculaire et par semaine.',
  'Laisse 48 h entre deux séances qui ciblent les mêmes muscles.',
  'Protéines : 1,6 à 2 g par kg de poids de corps, réparties sur la journée.',
  'Dors 7 à 9 heures : la récupération fait partie de l’entraînement.',
  'La technique avant le volume : une répétition propre vaut deux répétitions approximatives.'
];
