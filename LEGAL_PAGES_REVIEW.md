# Pages d’intégration préparées — 6 novembre 2026

Projet modifié : `/Users/rimte.rocher/dev/procol-landing-page-refresh`.
La copie plus ancienne dans Downloads n’a pas été modifiée. Les changements
préexistants du site ont été conservés. Aucune publication n’a été effectuée.

## Identité confirmée

- Exploitant : Procol inc., Québec, Canada.
- Responsable de la protection des renseignements personnels : Rimte Rocher.
- Courriel confidentialité et soutien : info@procol.qc.ca.

## URLs à utiliser après publication et vérification HTTPS

- Politique de confidentialité : https://procoltransport.com/privacy
- Conditions et licence utilisateur (EULA) : https://procoltransport.com/terms
- Alias EULA : https://procoltransport.com/eula
- Soutien : https://procoltransport.com/support

Les textes sont disponibles en français et en anglais avec le sélecteur de langue
existant; le français est la langue par défaut. Les alias /confidentialite et
/conditions restent disponibles. Ces pages ne sont pas des callbacks OAuth.
Les liens de connexion/déconnexion QuickBooks restent dans Studio. Aucune route
HubSpot fictive ni promesse d’intégration déjà active n’a été ajoutée.

## Points à confirmer avant publication et soumission

1. Valider les textes avec les pratiques réelles et les contrats de Procol :
   prestataires utilisés, lieux de traitement hors Québec, durées de conservation,
   traitement des sauvegardes et procédures de suppression. Les durées ci-dessous
   sont approuvées; leur application technique reste à vérifier avant publication.
2. Périmètre HubSpot approuvé : lire, créer, mettre à jour les contacts, entreprises
   et opportunités commerciales; synchroniser les champs nécessaires. Définir
   encore les permissions exactes, le sens des échanges et la gestion des conflits.
   Ne pas présenter le connecteur comme déjà actif sans vérification.
3. Le site charge actuellement Google Analytics et un script Mailchimp dès le
   chargement dans index.html. La nouvelle politique les mentionne, mais elle
   n’ajoute aucun mécanisme de consentement. Examiner le consentement applicable
   et le blocage préalable des traceurs non essentiels avant publication.
4. Réconcilier les messages marketing « données hébergées au Canada » avec les
   traitements des fournisseurs tiers; ne pas étendre cette affirmation à tous
   les traitements sans vérification. Ces messages préexistants n’ont pas été modifiés.
5. Faire valider la version finale des conditions et de la politique, puis mettre
   à jour la date de publication. Les pages indiquent une date de préparation.
6. Vérifier l’hébergement S3/CloudFront : l’accès direct et le rechargement de
   /privacy, /terms, /eula et /support doivent retourner HTTP 200 et afficher la
   bonne page sans authentification. Un simple document d’erreur S3 peut renvoyer
   un 403/404 même si React affiche la page; configurer une réécriture SPA avec
   statut 200 ou générer des documents à ces chemins selon l’hébergement réel.
7. Après publication seulement, saisir ces URLs dans les portails Intuit et
   HubSpot. Ne pas remplacer leurs callbacks OAuth par ces pages légales et ne
   pas modifier les clés de production dans ce projet vitrine.

## Références de préparation

- Intuit : https://help.developer.intuit.com/s/question/0D54R000077YdTBSA0/quickbook-online-production-integration-with-web-application
- CAI : https://www.cai.gouv.qc.ca/uploads/pdfs/CAI_GU_POL_Confidentialite.pdf

## Vérifications locales

Compilation Vite, vérification TypeScript et ESLint ciblé sur les fichiers ajoutés
ou raccordés. Vérification navigateur des routes en français et anglais, ordinateur
et mobile, avec services tiers bloqués pour ne pas envoyer d’événements de test.
Ces contrôles ne confirment pas la publication ni l’approbation des intégrations.

## Règles approuvées le 6 novembre 2026

| Catégorie | Règle retenue |
|---|---|
| Données opérationnelles | Contrat actif, puis 90 jours après fin pour export avant suppression |
| Pièces comptables obligatoires | Généralement 6 ans après fin de la dernière année concernée; exceptions à valider avec le comptable |
| Prospects CRM inactifs | Révision après 24 mois sans interaction pertinente; suppression sans motif de conservation |
| Journaux techniques | Cible 90 jours; prolongation justifiée pour un incident |
| Sauvegardes | Rotation cible 90 jours; configuration à vérifier |

Rimte Rocher reste responsable; les employés autorisés reçoivent et traitent les
demandes. La suppression nécessite sa validation ou celle d’un employé expressément
autorisé, avec contrôle d’identité, d’autorité et des obligations de conservation.

Ces modifications portent sur les textes et le calendrier retenu. Aucun traitement
automatique de suppression, aucune purge ni modification de sauvegarde n’a été
exécuté. Ne publier les délais comme engagements effectifs qu’après vérification
de la procédure opérationnelle, des sauvegardes et des obligations applicables.

Références conservation :
- https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/conservation-destruction-renseignements-personnels
- https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tenue-registres-comptables/conserver-vos-registres-pendant-combien-temps-comment-obtenir-permission-detruire-avant-fin-delai-conservation.html
