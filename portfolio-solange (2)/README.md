# Portfolio — Solange Bredou

Site statique (HTML, CSS, JavaScript) animé avec GSAP, sans dépendance externe : polices (Bricolage Grotesque, Instrument Serif, Inter, JetBrains Mono — licence OFL) et bibliothèques sont hébergées dans `public/assets`.

## Structure
- `public/` : le site (index.html, assets/css, assets/js, assets/img, assets/fonts)
- `public/_headers` : en-têtes de sécurité Netlify (CSP stricte, anti-iframe, nosniff, HSTS…)
- `public/.well-known/security.txt` : contact de sécurité
- `netlify/functions/assistant.mjs` : assistant IA (facultatif)
- `netlify.toml` : configuration Netlify

## Déployer
1. **Site seul** : sur Netlify, glisse-dépose le dossier `public`. L'assistant IA reste alors masqué automatiquement.
2. **Avec l'assistant IA (facultatif)** : mets tout le dossier dans un dépôt GitHub (à la racine : `netlify.toml`, `public/`, `netlify/`), puis « Import from Git » sur Netlify. Ajoute dans *Site configuration → Environment variables* :
   - **Option gratuite (Google)** : `GEMINI_API_KEY` = clé créée dans Google AI Studio (aistudio.google.com). L'offre gratuite a des limites d'usage affichées dans AI Studio ; vérifie les conditions de Google (les échanges de l'offre gratuite peuvent servir à améliorer leurs produits : ne mets donc aucune donnée privée dans l'assistant).
   - **Option payante (Anthropic)** : `ANTHROPIC_API_KEY` (et `ASSISTANT_PROVIDER` = `anthropic` si tu définis aussi la clé Google).
   - `ALLOWED_ORIGIN` : l'adresse exacte du site, par ex. `https://ton-site.netlify.app`
   - `ASSISTANT_MODEL` : l'identifiant exact du modèle, à copier depuis AI Studio (ils changent souvent). Une valeur par défaut est prévue, mais vérifie-la.
   Sans aucune clé, l'assistant reste masqué : le site fonctionne très bien sans lui. La fonction limite déjà à 8 requêtes par minute et par visiteur, et à des réponses courtes.

## Sécurité
- Active l'authentification à deux facteurs sur GitHub et Netlify.
- Après déploiement, teste l'adresse sur https://securityheaders.com et https://observatory.mozilla.org.
- Le numéro WhatsApp n'est pas écrit en clair dans la page : le lien est assemblé par JavaScript, comme les adresses e-mail (anti-robots de spam). Il reste visible pour la personne qui clique.
- Le contenu dynamique est inséré avec `textContent`, jamais avec du HTML brut.

## À compléter plus tard
- Logo JavaScript : l'image fournie a un « J » qui semble inversé ; remplace `public/assets/img/ico-javascript.webp` si besoin.
- Certificats : pour en ajouter, dépose l'image dans `public/assets/img/`, puis ajoute son nom dans `GALLERY` et dans le `data-gallery` du bouton (index.html).
- Nom de domaine personnalisé : mets ensuite l'adresse complète dans `og:image` (index.html) pour l'aperçu sur les réseaux.

## Personnalisation rapide
- Couleurs : variables `--accent`, `--accent2`, `--accent-soft` en haut de `assets/css/style.css` (thème terracotta, fond sombre inchangé).
- Vitrine 3D du haut de page : tableau `DECK` dans `assets/js/main.js` (titre, catégorie, image, lien).
- Logo : bloc `.brand` dans `index.html` (icône de code + BRED’K + cadenas animé).
