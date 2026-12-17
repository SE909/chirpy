# TP 4 — Pages et authentification Chirpy

## Lancer Chirpy

Prérequis frontend : Node 22.22 ou plus.

Utiliser le dépôt officiel https://github.com/REACT2627/backend, à partir du commit e88ec5b. Il inclut déjà les routes de suppression, d’édition et de favoris. Dans le dossier du backend, lancer npm ci puis npm run dev ; le serveur écoute sur le port 3001. Pour observer les états de chargement sous PowerShell, définir $env:DELAY_MS = '400' avant de lancer le serveur.

Dans le dossier chirpy, lancer npm ci puis npm run dev -- --strictPort. Ouvrir http://localhost:5173. Un fichier .env.local avec VITE_API_URL est facultatif pour un backend sur http://localhost:3001.

## Vérifier le TP

- Ouvrir /feed hors session et se connecter avec le compte de démonstration alice / alice123.
- Recharger /feed pour vérifier la session, puis se déconnecter.
- Ouvrir /profile/bob hors session et vérifier le retour au profil après la connexion.
- Créer un compte via /register, publier un message puis retrouver la publication sur son profil.
- Tester npm run build et npm run lint.

Les données du backend de cours vivent en mémoire. Un redémarrage recrée les données et invalide les anciennes sessions. La connexion génère un nouveau token.
