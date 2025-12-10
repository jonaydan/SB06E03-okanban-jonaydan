# Conception Okanban

## Objectifs de la saison

Démarrer un projet dans les règles avec une analyse du besoin, une planification et une schématisation des données nécessaires à l'application.

## Présentation de la saison

Nous allons créer notre propre API REST pour manipuler un kanban. Donc un gestionnaire de projet.

- Il sera accompagné d'un front-end lors de la saison suivante (07), 
- Le tout sera mis en production lors de la saison encore suivante (08).

## Mini cahier des charges

**Objectif : créer un Kanban de gestion de projet** (type `Trello`, `Github Projet`…)

- on souhaite créer une application présentant un « board de gestion de projet », où il est possible de créer des **cartes** à l'intérieur de **listes** ;
- l'utilisateur (unique, pas besoin de le stocker en BDD) peut créer autant de listes qu'il/elle désire et ajouter autant de cartes à l'intérieur de ces listes ;
- chaque liste dispose d'un `titre` et d'une `position` au sein du board ;
- chaque carte dispose d'un `contenu`, d'une `position` au sein de la liste, d'une `couleur` (optionnelle) et d'un ou plusieurs **label(s)** (optionnel(s)) ;
- un label a un `nom` (ex : Urgent) et peut avoir une `couleur` (optionnelle).

On se base sur ce besoin client, et on souhaite faire l'analyse de ce besoin en vue de produire le `MCD` de l'application. **N'hésitez pas à créer une issue si vous souhaitez clarifier un point auprès du client**

## User Stories

### Définition

Une user story est une phrase servant à expliquer une fonctionnalité, rédigée du point de vue d'un utilisateur final.

### Format
- En tant que [RÔLE], je souhaite pouvoir [ACTION], afin de [BUT] (facultatif)

*Exemple*: 
- En tant que visiteur, je souhaite pouvoir me connecter, afin d'accéder à mon espace personnel.
- En tant qu'administrateur, je souhaite pouvoir ajouter des produits afin d'élargir la gamme de produit
- En tant que utilisateur, je souhate rechercher un produit par mot-cle afin de trouver plus rapidement ce que je cherche
- En tant que visiteur je souhaite voir la page d'accueil afin de comprendre le site
- En tant qu'admininitrateur,  je souhaite pouvoir modifier mes produits

### User Stories pour Okanban

| En tant que... | Je souhaite pouvoir... | Dans le BUT de... |
|--------|--------|--------|
| Utilisateur | Afficher le kanban | suivre l'avancement des tâches |
| Utilisateur | Créer une nouvelle carte | Découper et orgniser mon travail |
| Utilisateur | Modifier une carte | Mettre à jour son contenu et ses couleurs |
| Utilisateur | Supprimer une carte | ne plus la voir |
| Utilisateur | Déplacer une carte | Réorganiser la liste ou la changer de liste |
| Utilisateur | Créer une nouvelle liste | Placer mes cartes |
| Utilisateur | Modifier une liste | Changer son titre |
| Utilisateur | Supprimer une liste | Ne plus la voir et supprimer ses cartes |
| Utilisateur | Déplacer une liste | Modifier sa position dans le board |
| Utilisateur | Créer un label | l'assigner à une carte |
| Utilisateur | Modifier un label | Changer ton nom et sa couleur |
| Utilisateur | Supprimer un label | plus le voir |
| Utilisateur | Associer un label à une carte | qualifier la carte |
| Utilisateur | Dissocier un label à une carte | retirer la qualification de la carte |

### Définition des rôles
- Visisteur: Personne non connectée
- Utilisateur: Personne connectée

## Zoning & Wireframe

### Zoning
Un zoning est un schéma représentant la structure d'une page web. Il permet de définir les différentes zones de contenu et leur agencement.

***Exemple:***
![zooning](./images/zoning.drawio.png)

### Wireframe
Un wireframe est une maquette basse fidélité d'une page web. Il permet de définir la structure, la hiérarchie et l'agencement des éléments d'une page.

***Exemple:***
![wireframe](./images/wireframe.drawio.png)

## Planification

[Lien vers le kanban du projet](https://github.com/orgs/O-clock-Falun/projects/24/views/2?system_template=kanban)

<u>Détails des colonnes :</u>
- **Backlog**: Toutes les user stories listée au départ
- **To Do**: Les user stories à faire pour le sprint
- **In Progress**: Les user stories en cours de réalisation (Une tâche par dev à la fois)
- **In Review**: Les user stories en cours de validation (Normalement, vérifié par quelqu'un d'autre)
- **Done**: Les user stories terminées

## MERISE
Merise est une méthode d'analyse et de conception des systèmes d'information développée en France dans les années 1970. Particulièrement utilisée pour modéliser des bases de données et structurer des projets de dev de manière rigoureuse.

### MCD (Modèle Conceptuel de Données)

*Mots clés à retenir :*
- Entités
- Attributs (propriétés des entités)
- Discriminant (valeur unique comme un code ou un identifiant)
- Associations (Liens entre plusieurs)
- Cardinalités

*Exemple de MCD sur MOCODO :*
```
USER: client_number, name, password
BUY, 11 ORDER, 0N USER
ORDER: order_number, price
```

**MCD DE OKANBAN** (via MOCODO)

```
LIST: code list, title, position
HAVE, 0N LIST, 11 CARD
CARD: code card, content, position, color
OWN, 0N CARD, 0N TAG
TAG: code tag, name, color
```

**MLD (Modèle Logique de Données)**
```
list (
    id,         -- identifiant entier généré automatiquement
    title,      -- Chaîne de caractère
    position    -- Entier positif
)

card (
    id,         -- identifiant entier généré automatiquement
    content     -- Chaîne de caractère
    color       -- Chaîne de caractère (7 caractères) au format hexadécimal (#ffffff)
    list_id #FK->list.id    -- entier clé étrangère
)

tag (
    id,         -- identifiant entier généré automatiquement
    name        -- Chaîne de caractère
    color       -- Chaîne de caractère (7 caractères) au format hexadécimal (#ffffff)
)

card_has_tag (
    id,                         -- identifiant entier généré automatiquement
    tag_id      #FK->tag.id     -- entier clé étrangère
    card_id     #FK->card.id    -- entier clé étrangère
)
```

![mld](./images/mld.drawio.png)

### MPD (Modèle Physique de Données)
```sql

CREATE TABLE list (
    id          SERIAL PRIMARY KEY NOT NULL,
    title       VARCHAR(255) NOT NULL,
    position    INT NOT NULL
)


CREATE TABLE card (
    id        SERIAL PRIMARY KEY NOT NULL,
    content   TEXT NOT NULL,
    color     VARCHAR(7),
    position  INT NOT NULL,
    list_id   INT NOT NULL,
    FOREIGN KEY (list_id) REFERENCES list(id) ON DELETE CASCADE
)

CREATE TABLE tag (
    id        SERIAL PRIMARY KEY NOT NULL,
    name      VARCHAR(255) NOT NULL,
    color     VARCHAR(7)
)

CREATE TABLE card_has_tag (
    card_id     INT NOT NULL,
    tag_id     INT NOT NULL,
    PRIMARY KEY (card_id, tag_id)
    FOREIGN KEY (card_id) REFERENCES card(id)
    FOREIGN KEY (tag_id) REFERENCES tag(id)
)
```

### F.A.Q

**Que fait ```PRIMARY KEY(card_id, tag_id)``` en BDD ?**

Cette ligne de code définit simplement une règle (et pas un stockage) qui oblige la BDD à considérer la combinaison des deux IDs comme l’identifiant unique de chaque ligne.

**Est-ce que ```card_id INT NOT NULL REFERENCES card(id)``` est valide pour déclarer une clé étrangère ?**

Oui, vous pouvez soit écrire :
```sql
card_id INT NOT NULL,
FOREIGN KEY (card_id) REFERENCES card(id)
```

Soit :

```sql
card_id INT NOT NULL REFERENCES card(id)
```