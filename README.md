# EventHub

**EventHub** est une application web de gestion et de découverte d'événements développée avec Angular.

Ce projet a été réalisé dans le cadre d'un mini-projet visant à mettre en pratique le développement frontend ainsi que la mise en place d'un pipeline CI/CD automatisé avec GitHub Actions et Azure Static Web Apps.

L'objectif est de disposer d'une application web fonctionnelle tout en appliquant les bonnes pratiques de développement, de test, de gestion de versions et de déploiement continu.

## Fonctionnalités

- Affichage des événements disponibles.
- Présentation des informations de chaque événement.
- Organisation des événements par catégories.
- Affichage de la date et du lieu de chaque événement.
- Interface responsive adaptée aux différents écrans.
- Architecture Angular basée sur des composants réutilisables.
- Gestion des événements à travers un service Angular.

## Technologies utilisées

### Frontend

- Angular
- TypeScript
- HTML5
- CSS3

### Tests

- Angular Testing
- Vitest

### CI/CD et déploiement

- Git
- GitHub
- GitHub Actions
- Azure Static Web Apps

## Architecture du projet

```text
EventHub/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── src/
│   └── app/
│       ├── components/
│       │   ├── navbar/
│       │   └── event-card/
│       │
│       ├── pages/
│       │   └── home/
│       │
│       ├── models/
│       │   └── event.model.ts
│       │
│       ├── services/
│       │   └── event.ts
│       │
│       ├── app.ts
│       ├── app.html
│       └── app.css
│
├── public/
├── angular.json
├── package.json
├── package-lock.json
└── README.md
```

### Organisation

- **components/** : contient les composants réutilisables de l'application.
- **pages/** : contient les pages principales, notamment la page d'accueil.
- **models/** : définit les interfaces TypeScript utilisées pour structurer les données.
- **services/** : contient la logique de récupération et de gestion des événements.
- **.github/workflows/** : contient les workflows GitHub Actions utilisés pour l'automatisation CI/CD.

## Installation et lancement local

### Prérequis

- Node.js
- npm
- Git

### 1. Cloner le dépôt

```bash
git clone https://github.com/kamalnj/EventHub.git
```

### 2. Accéder au projet

```bash
cd EventHub
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer l'application

```bash
npm start
```

L'application sera accessible à l'adresse :

```text
http://localhost:4200
```

## Tests unitaires

Le projet utilise les tests unitaires Angular pour vérifier le bon fonctionnement des composants et des services.

Pour exécuter les tests :

```bash
npx ng test --watch=false
```

Les tests permettent notamment de vérifier :

- La création des composants.
- Le fonctionnement du service des événements.
- La récupération de la liste des événements.
- La recherche d'un événement par son identifiant.

## Pipeline CI/CD

Le projet utilise **GitHub Actions** pour automatiser les tests, la compilation et le déploiement.

Le workflow est défini dans :

```text
.github/workflows/ci.yml
```

### Continuous Integration (CI)

À chaque Pull Request vers la branche `main`, GitHub Actions exécute automatiquement les étapes suivantes :

1. Récupération du code source.
2. Installation de Node.js.
3. Installation des dépendances avec `npm ci`.
4. Exécution des tests unitaires.
5. Compilation de l'application Angular.
6. Génération et sauvegarde de l'artefact de build.

Si une étape échoue, le pipeline est considéré comme échoué.

### Continuous Deployment (CD)

Après validation des tests et du build, le pipeline permet le déploiement de l'application sur Azure Static Web Apps.

Le déploiement est organisé en deux environnements :

| Environnement | Déclenchement |
|---|---|
| Preview | Pull Request vers `main` |
| Production | Push ou merge sur `main` |

Le déploiement dépend du succès du job `Tests and Build`.

## Protection de la branche main

La branche `main` est protégée par des règles GitHub.

Les règles configurées comprennent :

- Obligation de créer une Pull Request avant le merge.
- Vérification obligatoire du statut `Tests and Build`.
- Blocage du merge lorsque les vérifications échouent.

Cette configuration permet de garantir que les modifications sont validées avant d'être intégrées à la branche principale.

## Workflow de développement

Le workflow de développement utilisé dans ce projet est le suivant :

```text
Création d'une branche
        │
        ▼
Développement et modifications
        │
        ▼
Commit et Push
        │
        ▼
Création d'une Pull Request
        │
        ▼
GitHub Actions
        │
        ├── Tests unitaires
        ├── Build Angular
        └── Preview Deployment
        │
        ▼
Validation de la Pull Request
        │
        ▼
Merge vers main
        │
        ▼
Déploiement Production
```

## Configuration Azure

Le déploiement est réalisé avec Azure Static Web Apps.

Le workflow utilise un secret GitHub pour autoriser le déploiement.

Nom du secret utilisé :

```text
AZURE_STATIC_WEB_APPS_API_TOKEN
```

Ce secret doit être configuré dans :

```text
GitHub Repository
    → Settings
    → Secrets and variables
    → Actions
```

Le token ne doit jamais être ajouté directement dans le code source ou dans le fichier de workflow.

## Objectifs pédagogiques

Ce projet permet de mettre en pratique plusieurs concepts :

- Développement d'une application Angular.
- Organisation d'une application frontend en composants et services.
- Écriture et exécution de tests unitaires.
- Gestion de versions avec Git et GitHub.
- Utilisation des branches et des Pull Requests.
- Mise en place d'un pipeline CI/CD.
- Automatisation du build et du déploiement.
- Protection d'une branche principale.
- Déploiement cloud avec Azure Static Web Apps.

## Auteur

**Kamal Ennaji**

Projet réalisé dans le cadre de l'apprentissage du développement web et des pratiques DevOps.
