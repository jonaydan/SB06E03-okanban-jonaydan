# SPA & API + Architecture

## SPA (Single Page Application)
Une SPA (Single Page Application) est une application web qui fonctionne entièrement sur une seule page HTML, en chargeant dynamiquement les contenus via JavaScript, sans recharger toute la page à chaque action de l'utilisateur.

Contrairement aux sites web traditionnels, où chaque clic déclenche un chargement complet depuis le serveur, une SPA ne recharge que les données nécessaires, souvent via des appels API. Cela rend l’expérience utilisateur plus fluide et rapide.

Les frameworks et bibliothèques comme React, Vue.js ou Svelte sont utilisés pour développer des SPAs.

**Avantages :**
- Navigation fluide, sans rechargement de page.
- Séparation claire entre frontend et backend.
- Expérience proche des applications mobiles.

**Inconvénients :**

- Temps de chargement initial parfois plus long.
- Référencement naturel (SEO) plus complexe (mais gérable avec des solutions comme le SSR ou le prerendering avec Next, Nuxt, SvelteKit, etc.).

## API
Une API REST (Representational State Transfer) est un style d’architecture qui permet à des applications de communiquer entre elles via le protocole HTTP, souvent utilisé sur le web.

Les APIs REST sont organisées autour de ressources (par exemple : utilisateurs, produits, articles), identifiées par des URLs, et manipulées à l’aide des méthodes HTTP standards :

| Verbe | Action | Exemple d'URL |
|:-:|:-:|:-:|
| GET | Lire des données | ```/users``` ou  ```/users/<id>``` |
| POST | Créer une ressource | ```/message``` |
| PUT | Mettre à jour une ressource (entièrement) | ```/profil/<id>```|
| PATCH | Mettre à jour une ressource (partiellement) | ```/profil/<id>```|
| DELETE | Supprimer une ressource | ```/message``` |

### Code de statut

Les codes de statut HTTP indiquent le résultat de la requête.

| Code | Signification                        | Cas typique                              |
|------|--------------------------------------|------------------------------------------|
| `200`| OK                                   | Requête réussie (GET, PUT, PATCH)        |
| `201`| Created                              | Ressource créée (POST)                   |
| `204`| No Content                           | Suppression réussie (DELETE)             |
| `400`| Bad Request                          | Données manquantes ou invalides          |
| `401`| Unauthorized                         | Authentification requise                 |
| `403`| Forbidden                            | Accès refusé malgré l’authentification   |
| `404`| Not Found                            | Ressource introuvable                    |
| `409`| Conflict                             | Conflit lors de la création/modification |
| `500`| Internal Server Error                | Erreur serveur                           |

**Ressources:**
(Code de réponse HTTP)[https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status]
(Pareil mais en plus fun)[https://http.cat/]

## Architecturer son code

Bien ranger (architecturer) son code est important pour garder un code lisible, modulaire et maintenable. En bonus, il sera plus facilement testable.

Une des plus courantes est l'architecutre en couche (layered architecture) :

```
/src
 ├── /controllers       → logique métier liée aux routes
 ├── /routes            → définition des endpoints
 ├── /services          → logique métier (ex. traitements, appels externes)
 ├── /repositories      → accès aux données (ex. via ORM ou SQL brut)
 ├── /models            → définition des modèles de données (ex. Sequelize, Mongoose)
 ├── /middlewares       → middlewares personnalisés (auth, logs, validation…)
 ├── /utils             → fonctions utilitaires
```

Version simplifiée :
```
/src
  ├── /controllers       → logique métier liée aux routes (coeur de l'application)
  ├── /routes            → définition des endpoints
  ├── /models            → définition des modèles de données (ex. Sequelize, Mongoose)
  ├── /middlewares       → middlewares personnalisés (auth, logs, validation…)
  ├── /utils             → fonctions utilitaires
```

Une requête envoyée à l'application sera traitée de la manière suivante :

- Route : le routeur reçoit la requête et la redirige vers le bon contrôleur.
- Contrôleur : le contrôleur traite la requête, effectue la logique métier et appelle les services nécessaires.
- Service : le service effectue les opérations nécessaires (ex. : appels à la base de données, traitements).
- Repository : le repository interagit avec la base de données pour récupérer ou modifier les données.

De cette façon, on :

- Sépare les préoccupations/responsabilités (concerns) : chaque couche a une responsabilité claire, route ≠ logique métier ≠ accès aux données.
- Peut tester chaque couche indépendamment.
Structure le projet selon la complexité, en dossiers par domaine si besoin.
- Limiter la dépendance de notre code aux détails d'implémentation, ici l'ORM Sequelize n'est référencé que dans la couche repository.