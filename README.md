# IronBand

**Kettlebell & bandes · 70 / 30 — et mode Calisthénie avec / sans matériel**

Application web installable (PWA) pour la prise de masse et le renforcement au poids du corps. 100 % statique : HTML, CSS, JavaScript, sans build ni dépendance. Prête pour GitHub Pages et l’installation depuis Google Chrome sur Android.

**En ligne :** https://mycslelaphein.github.io/ironband/  
**Code :** https://github.com/MycsLeLapHein/ironband  
**Version :** 1.3.0 — mode Calisthénie

---

## Sommaire

1. [Nouveautés 1.3.0](#nouveautés-130)
2. [Deux modes, une seule app](#1-deux-modes-une-seule-app)
3. [Carnet de charges / niveaux](#2-carnet-de-charges--niveaux)
4. [Hors-ligne et GIFs](#3-hors-ligne-et-gifs)
5. [Déploiement sur GitHub Pages](#4-déploiement-sur-github-pages)
6. [Installation et mise à jour](#5-installation-smartphone)
7. [Données locales](#6-données-locales)
8. [Bibliothèque et crédits](#7-bibliothèque-et-crédits)
9. [Structure](#8-structure)
10. [Personnalisation](#9-personnalisation)
11. [Notes techniques](#10-notes-techniques)
12. [Dépannage](#11-dépannage)
13. [Changelog](#12-changelog)
14. [Licence](#13-licence)

---

## Nouveautés 1.3.0

- **Mode Calisthénie** : un bouton sous l’en-tête bascule entre `Kettlebell · Bandes` et `Calisthénie`.
- **45 exercices au poids du corps** avec de vrais GIFs : **31 sans matériel**, **14 avec matériel** (barre fixe, banc, mur).
- **Thème visuel dédié** : vert émeraude + cyan pour la calisthénie, orange + bleu/violet pour le kettlebell/bandes. Le mode actif, les blocs, les badges, les boutons et le minuteur changent de couleur.
- **Carnet de niveaux** adapté : poids du corps, assisté élastique, lesté +5 kg, lesté +10 kg.
- **Plans et volumes Cali** : 2+1, 3+2, 4+2 et 5+3 (sans matériel + avec matériel), avec les mêmes durées de 15/30/45/60 min.
- **Progression séparée** : les séances, séries et validations Iron et Cali sont indépendantes.
- **Hors-ligne étendu** : 93 GIFs au total, dont les 45 nouveaux.

### Démarrage rapide

1. Ouvre https://mycslelaphein.github.io/ironband/.
2. Choisis le mode (`Kettlebell · Bandes` ou `Calisthénie`).
3. Choisis une durée (15/30/45/60 min), puis une séance.
4. Appuie sur **« Mode séance guidée »** pour être guidé série par série, ou coche les séries manuellement.
5. Sur Android, installe l’app via le bouton **« Installer l’app »**.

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
4. Ouvre `https://<pseudo>.github.io/ironband/` en **HTTPS**.

### Mise à jour

Incrémente la version du cache en haut de `sw.js` :

```js
const CACHE_VERSION = 'ironband-v1.3.1';
```

---

## 5. Installation smartphone

- **Chrome Android** : menu **⋮ → Installer l’application**, ou le bouton « Installer l’app ».
- **iPhone/iPad** : Safari → Partager → « Sur l’écran d’accueil ».

### Mise à jour de l’app installée

L’application se met à jour via son service worker (`ironband-v1.3.0`) :

1. Garde l’app ouverte quelques secondes avec une connexion réseau.
2. Ferme-la puis rouvre-la (ou recharge deux fois la page dans le navigateur).
3. Le mode Calisthénie, le thème vert/cyan et les 45 nouveaux exercices apparaissent.

Le cache des GIFs est conservé entre les versions. **Ne supprime pas les données du site** si tu veux garder tes séries et tes charges : cela efface aussi la progression locale. En cas de blocage, utilise « Réinitialiser mes données locales » depuis l’onglet Programme, en connaissance de cause.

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

## 11. Dépannage

| Problème | Solution |
|---|---|
| **Le mode Calisthénie n’apparaît pas** | Recharge la page (deux fois si nécessaire). L’ancienne version 1.2.x est peut-être encore servie par le service worker. |
| **Les couleurs sont encore orange** | Vérifie que le bouton `Calisthénie` est actif et que le sous-titre affiche « Calisthénie · 70 % sans matériel / 30 % avec matériel ». |
| **Un GIF ne s’affiche pas** | Ouvre la feuille « GIFs hors-ligne » (bouton nuage) et télécharge les 93 GIFs. En attendant, un encart de secours affiche la position de départ. |
| **Mes séries ont disparu** | Les séances sont séparées par mode et par variante A/B/C. Vérifie le mode, la durée et la variante. Les données restent dans le même navigateur/profil. |
| **« Installer l’app » absent** | Le bouton n’apparaît qu’en HTTPS, sur Chrome/Edge, et si l’app n’est pas déjà installée. |
| **Page GitHub Pages introuvable** | Utilise l’URL exacte `https://mycslelaphein.github.io/ironband/` (minuscules). |
| **L’app ne démarre pas hors-ligne** | Ouvre-la une première fois en ligne après la mise à jour, puis télécharge les GIFs. |

---

## 12. Changelog

### 1.3.0 — décembre 2026

- Ajout du **mode Calisthénie** (45 exercices, 31 sans matériel / 14 avec).
- Sélecteur de mode, thème vert/cyan, plans et volumes Cali.
- Carnet de **niveaux** (PDC, assisté, +5 kg, +10 kg).
- Progression séparée par mode, bibliothèque et filtres adaptés.
- Cache hors-ligne porté à **93 GIFs**.
- README, manifest et service worker mis à jour.

### 1.2.1

- Zoom plein écran des GIFs depuis la séance, la bibliothèque et le mode guidé.
- Lightbox avec bouton « Voir la technique » et fermeture par `Échap`.

### 1.2.0

- Carnet de charges kettlebell/bandes avec notes et rappel de la dernière fois.
- Cache dédié des GIFs et pré-téléchargement en un clic.

### 1.1.0

- Mode séance guidée plein écran (repos automatique, Wake Lock, vibration).
- Logo IronBand et identité visuelle.

### 1.0.0

- Programme 7 jours, 50 exercices, 4 durées, 3 variantes, PWA installable.

---

## 13. Licence

- Code et textes : MIT — voir `LICENSE`.
- Médias GIF/miniatures : © Gym visual via `hasaneyldrm/exercises-dataset`.
