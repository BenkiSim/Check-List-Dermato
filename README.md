# Check-list pré-thérapeutique en dermatologie

Prototype d'outil pour ne rien oublier avant de débuter un traitement systémique.

## Utilisation

Ouvrir `index.html` dans un navigateur (fonctionne hors ligne, sans installation).

1. Cocher le ou les traitements envisagés dans la colonne de gauche.
2. Le socle commun (avant immunosuppresseur ou biothérapie) s'ajoute automatiquement, une seule fois.
3. Cocher les items au fur et à mesure, ou les marquer N/A.
4. « Ordonnance de bilan » : liste dédoublonnée des examens biologiques (les items N/A sont exclus).
5. « Résumé dossier » : texte à coller dans le dossier (fait, non applicable, reste à faire, notes).

Aucune donnée n'est enregistrée : tout est effacé à la fermeture de la page.

## Modifier le contenu

Tout le contenu médical est dans `data.js` (structure décrite en tête du fichier).
Il suffit d'ajouter, de corriger ou de supprimer des items, sans toucher à `index.html`.

## Avertissement

Contenu de travail, à valider contre les RCP et les recommandations en vigueur avant tout usage clinique.
