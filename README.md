# Prise de masse en V

Carnet d'entraînement (4 séances/semaine) : séries à cocher, minuteur de repos, poids cibles qui progressent, courbes de progression. Fonctionne hors ligne une fois installé.

## Mettre en ligne (GitHub Pages)
1. Crée un dépôt GitHub public (ex. `muscu-v`).
2. **Add file > Upload files** : envoie `index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `README.md`, puis **Commit**.
3. **Settings > Pages** : Source = *Deploy from a branch*, branche `main`, dossier `/ (root)`, **Save**.
4. Après 1 à 2 minutes, le site est sur `https://TON-PSEUDO.github.io/muscu-v/`.

## Utiliser sans réseau à la salle
1. Ouvre le lien **une fois avec du réseau** (chez toi).
2. Ajoute à l'écran d'accueil (Safari : Partager > *Sur l'écran d'accueil* ; Chrome : menu > *Installer l'application*).
3. Ouvre-la une fois depuis l'icône : elle est ensuite disponible sans réseau.

## Travailler à deux
- Ajoute ton ami : **Settings > Collaborators**, ou il fait un *fork*.
- Modifie les fichiers directement sur GitHub (icône crayon) ou avec `git`.
- **À chaque modification, change le numéro dans `CACHE = "muscu-v3"` (v4, v5…) dans `sw.js`.** Dès qu'un téléphone capte, il détecte la nouvelle version, l'installe et recharge l'appli tout seul (jamais pendant un repos ou une saisie).
- Au premier lancement, l'appli demande ton **prénom** : chaque prénom a son profil et ses courbes (bouton 👤 en haut pour changer).
- Les données sont enregistrées sur le téléphone. Sur un même téléphone, les courbes des profils se superposent dans l'onglet Progrès ; sur deux téléphones, chacun ne voit que la sienne.

## Programme
Il est dans la constante `P` au début du script de `index.html` : exercices, séries, répétitions, repos, poids de départ.
