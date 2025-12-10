# Création d’une route POST

L’objectif de cet exercice est de créer une route d’authentification simple, sans connexion à une base de données, en utilisant un middleware de validation et une réponse au format JSON.

## 1.Route POST ```/login```
Créez une route POST avec le chemin :

```
/login
```
Elle devra recevoir en corps de requête un objet JSON contenant un identifiant et un mot de passe :

```json
{
  "Identifiant": "string",
  "Password": "string"
}
```

La route renverra une réponse au format JSON, avec un message correspondant au résultat de la tentative de connexion.

## 2. Middleware de validation

Vous devez créer un middleware chargé de vérifier :
- ✔️ L’identifiant est présent
- ✔️ L’identifiant est bien une chaîne de caractères
- ✔️ Le mot de passe est présent
- ✔️ Le mot de passe est une chaîne de caractères
- ✔️ Le mot de passe contient entre 8 et 30 caractères

En cas d’erreur, le middleware devra renvoyer une réponse adaptée, avec un status code approprié (à gérer via le module http-status-codes).

## 3. Gestion des identifiants
Aucune base de données n’est utilisée pour cet exercice.

Vous définirez dans un fichier ```.env``` un identifiant et un mot de passe valides (par exemple : ```admin``` / ```password123```).

La route ne doit accepter que ces identifiants.
Toute autre combinaison (```superutilisateur```, ```toto123```, etc.) devra renvoyer un message d’erreur, jamais un succès.

## 4. Réponse JSON

Selon le résultat :

- 🔐 Identifiants valides → Message JSON : connexion réussie
- ❌ Identifiant invalide → Message JSON : Utilisateur non existant
- ❌ Mot de passe invalide → Message JSON : Combinaison mot de passe et utilisateur incorrect
- ⚠️ Toutes autres erreurs → Message JSON décrivant l’erreur + status code approprié