# SAFAR ÉLECTROMÉNAGER

Boutique web en français pour la vente de téléphones et de produits électroménagers, avec achat comptant et demande d'achat par facilité.

## Prérequis
- Node.js 18 ou plus récent
- npm

## Installation locale
1. Ouvrir ce dossier dans VS Code.
2. Installer les dépendances : `npm install`
3. Copier `.env.example` vers `.env` puis modifier `SESSION_SECRET` et `ADMIN_PASSWORD`.
4. Démarrer : `npm start`
5. Ouvrir `http://localhost:3000`.

Le fichier `data/store.json` est créé automatiquement au premier démarrage. Il contient les produits, demandes et messages. Faites-en des sauvegardes régulières.

## Administration
- Adresse : `http://localhost:3000/admin/login`
- Identifiants configurables dans `.env` (`ADMIN_USER`, `ADMIN_PASSWORD`).
- En développement uniquement, si `.env` n'est pas configuré : `admin@safar.dz` / `Safar@2026!`.

## Fonctions
- Deux univers : téléphones et électroménager.
- Catalogue, fiches produits et formulaire de contact.
- Demande d'achat par facilité avec durée, avance et estimation indicative du montant mensuel restant.
- Tableau d'administration : produits, demandes et messages.
- Le statut d'une demande est une décision du magasin. Le site ne constitue pas une approbation automatique de crédit ni un système de paiement en ligne.

## Structure
- `app.js` : serveur Express, routes et accès aux données.
- `public/js/app.js` : interactions du navigateur (ne pas fusionner avec le serveur).
- `public/css/` : styles.
- `views/` : pages EJS.
- `data/store.json` : données locales créées automatiquement.

Ne publiez jamais votre fichier `.env` ni les données clients dans un dépôt public. Pour une mise en production, utilisez HTTPS, une base de données adaptée, des sauvegardes et une gestion sécurisée des sessions.
