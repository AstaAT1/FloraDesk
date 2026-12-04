# 🌱 FloraDesk — Gestion de pépinière

FloraDesk est une application web de gestion de pépinière qui permet de gérer un inventaire de plantes, de suivre les stocks et de consulter la météo pour adapter l'entretien des plantes.

Ce projet a été réalisé individuellement dans le cadre de la formation en développement web à YouCode Safi.

## Fonctionnalités

### Tableau de bord
- Nombre total de références.
- Quantité totale de plantes en stock.
- Valeur financière de l'inventaire en dirhams (DH).
- Mise à jour dynamique des indicateurs après chaque opération CRUD.

### Gestion des plantes (CRUD)
- Chargement initial des plantes depuis un fichier JSON local.
- Ajout de nouvelles plantes avec validation des données par Regex.
- Affichage dynamique des plantes sous forme de cartes.
- Modification des plantes avec un formulaire prérempli.
- Suppression avec une fenêtre de confirmation.
- Alerte « Stock critique » lorsque la quantité est inférieure ou égale à 5.

### Recherche, filtrage et tri
- Recherche dynamique par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix et quantité, dans les deux sens.
- Message lorsqu'aucune plante ne correspond à la recherche.

### Météo
- Recherche de la météo par ville, avec Safi comme ville par défaut.
- Utilisation de l'API Geocoding d'Open-Meteo pour récupérer les coordonnées géographiques.
- Utilisation de l'API Forecast pour récupérer la température actuelle, la vitesse du vent et le cumul des précipitations prévu pour la journée.
- Conseils d'entretien selon les conditions météorologiques.
- Indicateur de chargement et gestion des erreurs réseau ou de ville introuvable.
- Aucune clé API nécessaire pour cet usage éducatif.

### Persistance des données (Bonus)
Les modifications de l'inventaire sont sauvegardées dans le `localStorage` du navigateur afin de conserver les données après le rechargement de la page.

## Technologies utilisées

- HTML5
- CSS3 et Tailwind CSS
- JavaScript Vanilla (ES Modules)
- Vite
- JSON et LocalStorage
- Fetch API et Open-Meteo
- Font Awesome
- Git, GitHub et Jira

## Structure principale du projet

```text
FloraDesk/
├── assets/
│   └── images/
├── css/
│   └── style.css
├── data/
│   └── plants.json
├── js/
│   ├── api.js
│   ├── crud.js
│   ├── dashboard.js
│   ├── filters.js
│   ├── main.js
│   ├── storage.js
│   ├── ui.js
│   ├── validation.js
│   └── weather.js
├── index.html
├── package.json
└── README.md
```

## Installation et lancement

### Prérequis
- Node.js et npm
- Git (pour cloner le dépôt)

Clonez le dépôt depuis GitHub, puis ouvrez un terminal dans le dossier du projet.

Installez les dépendances :

```bash
npm install
```

Lancez le serveur de développement :

```bash
npm run dev
```

Ouvrez l'adresse locale affichée dans le terminal (généralement `http://localhost:5173`).

Pour générer la version de production :

```bash
npm run build
```

## Captures d'écran

<!-- Ajouter ici les captures réelles du tableau de bord, du formulaire CRUD et du widget météo. Exemple : ![Tableau de bord](assets/images/screenshot-dashboard.png) -->

## API utilisée

- [Open-Meteo](https://open-meteo.com/)
- [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Forecast API](https://open-meteo.com/en/docs)

## Objectifs pédagogiques

- Manipuler le DOM et gérer les événements.
- Utiliser les méthodes de tableaux JavaScript : `map`, `filter`, `reduce`, `sort`, `find` et `findIndex`.
- Valider les formulaires avec des expressions régulières.
- Consommer une API REST avec `fetch` et `async/await`.
- Gérer les erreurs avec `try/catch/finally`.
- Organiser le code en modules et utiliser Git pour le versioning.

## Auteur

**Mohammed Mobariki** — Apprenant à YouCode Safi, promotion 2026–2027.
