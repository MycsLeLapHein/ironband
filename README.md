# IronBand

**Kettlebell & bandes · 70 / 30 — et mode Calisthénie avec / sans matériel**

Application web installable (PWA) pour la prise de masse et le renforcement au poids du corps. 100 % statique : HTML, CSS, JavaScript, sans build ni dépendance. Prête pour GitHub Pages et l’installation depuis Google Chrome sur Android.

**En ligne :** https://mycslelaphein.github.io/Ironband/ (l’URL Pages respecte la casse du nom du dépôt).

---

## 1. Deux modes, une seule app

Un **sélecteur de mode** sous l’en-tête bascule instantanément l’application :

| Mode | Contenu | Couleurs |
|---|---|---|
| **Kettlebell · Bandes** | 50 exercices, 70 % kettlebell / 30 % bandes | **Orange ambré** (kettlebell) + **bleu/violet** (bandes) |
| **Calisthénie** | 45 exercices, 70 % sans matériel / 30 % avec matériel (barre, banc, mur) | **Vert émeraude** + **cyan** |

Le mode est mémorisé dans `localStorage`. Les séances, séries cochées et validations sont **séparées par mode** : passer de l’un à l’autre ne mélange pas la progression. Le titre, le sous-titre, les accents, les boutons, les anneaux et le fond changent de palette pour qu’on sache immédiatement où l’on se trouve.

### Fonctionnalités

| Écran | Contenu |
|---|---|
| **Séance** | Séance du jour, 4 durées (15/30/45/60), 3 variantes A/B/C, « Varier les exercices 🎲 », échauffement/étirements, coche des séries, carnet de charges, GIF agrandissable, validation |
| **Séance guidée** | Plein écran pas à pas : une série à la fois, GIF cliquable, repos automatique, enchaînement, bilan et validation |
| **Programme** | 7 jours, statut, variantes, règles du mode, accès aux GIFs hors-ligne |
| **Biblio** | 95 exercices filtrables par mode, matériel, muscle et recherche |
| **Technique** | GIF en grand, sélecteur de charge/niveau, position de départ, exécution, tempo, erreur de débutant, guide |
| **Hors-ligne** | Cache-first des GIFs, pré-téléchargement en un clic, secours textuel |
| **Minuteur** | 45/60/90 s, anneau, vibration + bip |
| **PWA** | Manifest, icônes, service worker, standalone, « Installer l’app » |

### Zoom des démonstrations

Un clic sur **n’importe quel GIF** (carte de séance, biblio, mode guidé) ouvre un **zoom plein écran** : démo en grand, nom, groupe, bouton « Voir la technique », fermeture par ✕, fond ou `Échap`.

### Durées et volumes

Les volumes sont identiques dans les deux modes :

| Durée | Exercices | Mode Kettlebell/Bandes | Mode Calisthénie | Séries | Repos |
|---|---|---|---|---|---|
| **15 min** | 3 | 2 Kettlebell + 1 Bande | 2 sans matériel + 1 avec | 3 | 45–60 s |
| **30 min** | 5 | 3 Kettlebell + 2 Bandes | 3 sans matériel + 2 avec | 3 | 60–90 s |
| **45 min** | 6 | 4 Kettlebell + 2 Bandes | 4 sans matériel + 2 avec | 4 | 90 s |
| **60 min** | 8 | 5 Kettlebell + 3 Bandes | 5 sans matériel + 3 avec | 4 | 90–120 s |

### Planification

| Jour | Mode Kettlebell / Bandes | Mode Calisthénie |
|---|---|---|
| **Lundi** | Haut du corps — Poussée | Poussée (pompes, dips, triceps) |
| **Mardi** | Bas du corps & chaîne postérieure | Jambes & fessiers (squats, fentes, ponts) |
| **Mercredi** | Repos actif | Repos actif |
| **Jeudi** | Haut du corps — Tirage | Dos & biceps (tractions, tirages inversés) |
| **Vendredi** | Full body — Épaules & bras | Full body (burpees, gainage, rappel) |
| **Samedi / Dimanche** | Repos | Repos |

Le générateur pioche selon les cibles musculaires, évite les doublons de mouvement entre les deux blocs et privilégie les exercices les moins récemment utilisés.

### Mode séance guidée

- reprend à la première série non cochée ;
- plein écran + Wake Lock si autorisé ;
- une série à la fois (GIF, nom, « Série 2 / 4 », reps, tempo, conseil) ;
- « Série terminée » → repos décompté (+15 s / passer) → série suivante ;
- « Passer la série » avance sans cocher ; ✕ ou `Échap` quitte ;
- bilan et validation.

---

## 2. Carnet de charges / niveaux

Chaque carte et la fiche Technique proposent un sélecteur rapide, mémorisé par identifiant d’exercice (indépendant de la séance et de la variante).

- **Kettlebell** : `8`, `12`, `16`, `20`, `24 kg`.
- **Bande** : `Jaune 2–7 kg`, `Rouge 7–16 kg`, `Noire 11–30 kg`, `Violette 16–38 kg`, `Verte 23–57 kg`.
- **Calisthénie (niveau)** : `Poids du corps`, `Assisté élastique`, `Lesté +5 kg`, `Lesté +10 kg`.

Un champ court note les répétitions (`10 reps propres`, `RPE 8`). Un badge rappelle :

> Dernière fois : **KB 12 kg** · aujourd’hui
>
> Dernière fois : **Bande Noire** · 12 nov.
>
> Dernière fois : **Lesté +5 kg** · aujourd’hui

Un `×` efface l’entrée.

---

## 3. Hors-ligne et GIFs

Les démonstrations viennent de `https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/...`.

- **Cache dédié `ironband-gifs-v1`** : cache-first dans le service worker ; un GIF vu une fois est servi sans réseau.
- **Pré-téléchargement** : bouton nuage dans l’en-tête + ligne « GIFs hors-ligne » dans Programme. Feuille avec `X / 93 GIFs en cache`, barre de progression et bouton de téléchargement (4 requêtes parallèles, reprise, `navigator.storage.persist`).
- **Secours visuel** : image remplacée par un encart avec pictogramme ; dans la Technique, l’encart affiche aussi la position de départ et l’exécution.
- Le cache GIFs est conservé quand `CACHE_VERSION` change ; seuls les caches applicatifs sont purgés.

---

## 4. Déploiement sur GitHub Pages

1. Crée un dépôt public (par exemple `ironband`).
2. Dépose **tout le contenu de ce dossier** à la racine.
3. **Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save**.
4. Ouvre `https://<pseudo>.github.io/Ironband/` en **HTTPS**. L’URL Pages respecte la casse du nom du dépôt : `/Ironband/` et non `/ironband/`.

### Mise à jour

Incrémente la version du cache en haut de `sw.js` :

```js
const CACHE_VERSION = 'ironband-v1.3.1';
```

---

## 5. Installation smartphone

- **Chrome Android** : menu **⋮ → Installer l’application**, ou le bouton « Installer l’app ».
- **iPhone/iPad** : Safari → Partager → « Sur l’écran d’accueil ».

---

## 6. Données locales

Clé `ironband.v1` (migration depuis `ketofit.v1` / `kettleband.v1`) :

- mode actif (iron/cali), durée, variante, jour ;
- sessions générées par mode ;
- séries cochées, séances validées ;
- charges/niveaux et notes par exercice ;
- phrases vues, compteur d’utilisation.

Aucune donnée envoyée à un serveur. **Réinitialiser mes données locales** (Programme) efface tout après confirmation.

---

## 7. Bibliothèque et crédits

- **95 exercices** : 50 kettlebell/bandes + 45 calisthénie (31 sans matériel, 14 avec).
- Dataset : `hasaneyldrm/exercises-dataset`, médias dans `videos/<id>-<code>.gif`. Certains mouvements utilisent le clip le plus proche, signalé « démo proche ».
- Médias © [Gym visual](https://gymvisual.com/), crédit conservé dans l’app. Voir leurs conditions avant réutilisation.

---

## 8. Structure

```text
ironband/
├── index.html
├── manifest.json
├── sw.js                   # caches ironband-v1.3.0 + ironband-gifs-v1
├── css/app.css             # thèmes Iron (orange/bleu) et Cali (vert/cyan)
├── js/
│   ├── data.js             # 50 exercices + plans Iron
│   ├── cali-data.js        # 45 exercices + plans Cali + niveaux
│   └── app.js              # état, génération, charges, guidé, hors-ligne
├── icons/                  # logo IronBand + icônes PWA
├── .nojekyll
├── LICENSE
└── README.md
```

---

## 9. Personnalisation

- **Exercices Iron** : `EXERCISES` dans `js/data.js`.
- **Exercices Cali** : `CALI_EXERCISES` dans `js/cali-data.js`.
  - `equipment: 'none'` (sans matériel) ou `'gear'` (avec, `gearLabel` : barre, banc, mur…).
  - `focus` : cible du générateur ; `group` : filtre de la biblio.
- **Plans** : `PLANS` (Iron) et `PLANS_CALI` (`none` / `gear`).
- **Charges/niveaux** : `KB_LOADS`, `BAND_LOADS` (data.js), `CALI_LEVELS` (cali-data.js).
- **Couleurs** : variables `--amber`, `--orange`, `--kb-grad`, `--band-grad` et bloc `html[data-mode="cali"]` dans `css/app.css`.
- **Durées** : `DURATIONS` dans `js/app.js`.

---

## 10. Notes techniques

- Aucune dépendance, aucun cookie, aucun tracker.
- Web Audio + vibration avec garde-fous (iOS).
- Génération déterministe par semaine ISO/mode/jour/durée/variante ; 🎲 régénère.
- Cache GIFs `ironband-gifs-v1` partagé entre page et service worker.
- Les GIFs restent un support pédagogique : charges adaptées, technique d’abord, avis professionnel en cas de douleur.

---

## 11. Licence

- Code et textes : MIT — voir `LICENSE`.
- Médias GIF/miniatures : © Gym visual via `hasaneyldrm/exercises-dataset`.
