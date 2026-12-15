/* Modifiez UNIQUEMENT cet objet pour changer les liens, la version et les paiements.
   Liens relatifs : site et fichiers hébergés ensemble.
   Ou URLs HTTPS vers les fichiers d’une release GitHub (pas vers la page de la release).
   Paiements : uniquement des liens publics Stripe (carte + prélèvement SEPA) et PayPal.
   Jamais de clé secrète (sk_live, secret PayPal, etc.). Laissez les champs vides tant que
   les comptes ne sont pas ouverts : le site affichera alors le message de contact. */
window.NEXUS_DOWNLOADS = Object.freeze({
  version: '2.15.0',
  // Date de publication et tailles réelles des fichiers de la release (octets).
  // Source : gh release view v2.15.0 --json assets,publishedAt (publiée le 2026-12-15T23:08:47Z, soit le 16/12/2026 heure de Paris).
  // À mettre à jour à chaque nouvelle version, avec les liens ci-dessous.
  publishedAt: '2026-12-16',
  sizes: { windows: 110759535, appimage: 135155494, deb: 100372620 },
  releasesPage: 'https://github.com/Nexus-Realty489/nexus-realty-telechargement/releases',
  windows: 'https://github.com/Nexus-Realty489/nexus-realty-telechargement/releases/download/v2.15.0/NexusRealty-Portable-2.15.0.exe',
  windowsKind: 'portable', // 'setup' lorsque l’installateur NSIS est validé
  // Pas de lien windowsSetup : aucun installateur Setup n'existe, seul le .exe portable est distribué.
  appimage: 'https://github.com/Nexus-Realty489/nexus-realty-telechargement/releases/download/v2.15.0/NexusRealty-2.15.0-x86_64.AppImage',
  deb: 'https://github.com/Nexus-Realty489/nexus-realty-telechargement/releases/download/v2.15.0/nexus-realty-2.15.0-amd64.deb',
  checksums: 'https://github.com/Nexus-Realty489/nexus-realty-telechargement/releases/download/v2.15.0/SHA256SUMS.txt',
  contactEmail: 'Ayoubmeilleur9@gmail.com',
  contactPhone: '+33623782141',
  // Offre de lancement (server/plans.json) : -20 % la première année en annuel, jusqu’au 31/03/2027 inclus.
  // Après cette date, le site masque automatiquement la mention et les prix de lancement.
  offreLancementFin: '2027-03-31',
  paiements: {
    essentiel: {
      mensuel: { stripe: '', paypal: '' },
      annuel: { stripe: '', paypal: '' },
    },
    pro: {
      mensuel: { stripe: '', paypal: '' },
      annuel: { stripe: '', paypal: '' },
    },
    business: {
      mensuel: { stripe: '', paypal: '' },
      annuel: { stripe: '', paypal: '' },
    },
  },
});
