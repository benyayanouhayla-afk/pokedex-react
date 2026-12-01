# Pokédex

Application web développée avec **ReactJS** qui permet de consulter les Pokémon, de rechercher un Pokémon par son nom et de filtrer par type, en utilisant l'API publique **PokéAPI**.

## API utilisée

[PokéAPI](https://pokeapi.co/) : API publique et gratuite, sans clé d'accès.

## Technologies

- React (Vite)
- React Router
- Axios
- Bootstrap

## Fonctionnalités

- **Accueil** : liste des Pokémon sous forme de cartes (image, numéro, nom, types, taille, poids, capacités, statistiques)
- **Détails** : page dynamique `/pokemon/:name` avec image et statistiques sous forme de barres de progression
- **Recherche** : recherche d'un Pokémon par son nom (formulaire contrôlé)
- **Filtre par type** : liste des types chargée dynamiquement depuis l'API, affichage des Pokémon du type choisi
- Gestion du chargement (spinner) et des erreurs

## Concepts React mis en œuvre

- Composants et props
- State et hooks (`useState`, `useEffect`)
- Gestion des formulaires
- Routage avec React Router (routes dynamiques, `useParams`, `NavLink`)
- Appels API avec Axios (`Promise.all`)
- Gestion des événements
- Rendu conditionnel
- Rendu de listes (`map`)
- Styling avec Bootstrap

## Routes

| Route | Page |
|---|---|
| `/` | Accueil (liste des Pokémon) |
| `/pokemon/:name` | Détails d'un Pokémon |
| `/search` | Recherche par nom |
| `/types` | Filtre par type |
| `*` | Page 404 |

## Structure du projet

```
src/
 ├─ pages/
 │   ├─ Home.jsx
 │   ├─ PokemonDetails.jsx
 │   └─ NotFound.jsx
 ├─ App.jsx
 ├─ Nav.jsx
 ├─ PokemonCard.jsx
 ├─ SearchBar.jsx
 ├─ StatBar.jsx
 ├─ TypeFilter.jsx
 └─ main.jsx
```

## Installation

```bash
git clone <lien-du-dépôt>
cd Preact
npm install
npm run dev
```

L'application est ensuite accessible sur `http://localhost:5173`.

## Auteur

[Ton nom] : [Ta filière], CMC