/* ═══════════════════════════════════════════════════════════
   TRADUCTIONS (EN / FR) — tous les textes traduits du site
   ═══════════════════════════════════════════════════════════
   Ce fichier doit être chargé AVANT script.js (voir index.html).

   - L'anglais est le texte d'origine écrit dans index.html et
     dans PROJECTS (script.js) : il n'est pas répété ici.
   - TYPED_WORDS          : mots animés du titre (« I'm a ... »)
   - TRANSLATIONS.fr      : textes de la page (clés = attributs data-i18n)
                            + titres des catégories (skills.g.*)
                            + labels des compétences (role.*)
   - PROJECT_TRANSLATIONS : contenu français des fenêtres « Case study »
                            (clés = ids de PROJECTS dans script.js)

   Pour corriger une phrase française, modifiez le texte ci-dessous.
   Pour une nouvelle compétence, ajoutez « 'role.<label anglais>': '<français>' ».
   ═══════════════════════════════════════════════════════════ */
const TYPED_WORDS = {
  en: ['Developer', 'UI/UX Designer', 'Fullstack Dev', 'Freelancer'],
  fr: ['Développeur', 'Designer UI/UX', 'Développeur Fullstack', 'Freelance']
};

const TRANSLATIONS = {
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.skills': 'Compétences',
    'nav.projects': 'Projets',
    'nav.designs': 'Designs',
    'nav.experience': 'Expérience',
    'nav.contact': 'Contact',

    'hero.hi': 'Salut, je suis <span>Youssef</span><br>HMAMA',
    'hero.iam': 'Je suis',
    'hero.desc': "Diplômé d'un DUT en Génie Informatique et d'une Licence en Développement des Médias Numériques, tous deux de l'EST Oujda. Passionné par le développement web et mobile, je souhaite contribuer à des projets innovants et collaborer avec des professionnels talentueux.",
    'hero.hire': 'Me recruter',
    'hero.cv': 'Télécharger mon CV',

    'about.title': 'Qui <span>suis-je</span>',
    'about.lead': "Je m'appelle Youssef HMAMA, diplômé d'un DUT en Génie Informatique et d'une Licence en Développement des Médias Numériques (DMN), tous deux de l'École Supérieure de Technologie d'Oujda.",
    'about.p1': "Passionné par les technologies de l'information, je recherche constamment de nouvelles opportunités pour approfondir mes connaissances et développer mes compétences, notamment en développement Web et Mobile.",
    'about.p2': "Mon objectif est de contribuer à des projets innovants et de collaborer avec des professionnels talentueux.",
    'about.f.location': 'Localisation',
    'about.f.education': 'Formation',
    'about.f.languages': 'Langues',
    'about.f.driving': 'Permis',
    'about.v.location': 'Jerada / Oujda, Maroc',
    'about.v.education': 'DUT + Licence — EST Oujda',
    'about.v.languages': 'FR / EN / AR',
    'about.v.driving': 'Permis B',

    'skills.title': 'Mes <span>compétences</span>',
    'skills.g.frontend': 'Frontend',
    'skills.g.backend': 'Backend',
    'skills.g.databases': 'Bases de données',
    'skills.g.devops': 'DevOps & Outils',
    'skills.g.design': 'Design',

    'role.Structure': 'Structure',
    'role.Styling': 'Style',
    'role.Language': 'Langage',
    'role.Typed JS': 'JS typé',
    'role.Library': 'Bibliothèque',
    'role.Framework': 'Framework',
    'role.UI kit': 'Kit UI',
    'role.Components': 'Composants',
    'role.Animation': 'Animation',
    'role.Services': 'Services',
    'role.Real-time': 'Temps réel',
    'role.Relational': 'Relationnelle',
    'role.Queries': 'Requêtes',
    'role.Package': 'Conteneuriser',
    'role.Orchestrate': 'Orchestrer',
    'role.Proxy': 'Proxy',
    'role.System': 'Système',
    'role.Versioning': 'Versionnement',
    'role.Collaborate': 'Collaboration',
    'role.Build': 'Build',
    'role.API testing': "Tests d'API",
    'role.Planning': 'Planification',
    'role.Scripting': 'Scripting',
    'role.Editor': 'Éditeur',
    'role.IDE': 'IDE',
    'role.Interfaces': 'Interfaces',
    'role.Prototype': 'Prototypage',
    'role.Graphics': 'Graphisme',
    'role.Social media': 'Réseaux sociaux',
    'role.CMS': 'CMS',
    'role.Mobile IDE': 'IDE mobile',
    'role.Layout': 'Mise en page',

    'projects.title': 'Mes <span>projets</span>',
    'projects.case': 'Étude de cas',
    'projects.github': 'Voir sur GitHub →',
    'projects.private': 'Dépôt privé',
    'projects.d.event': "Application fullstack de gestion d'événements avec un frontend Angular et un backend Spring Boot.",
    'projects.d.cv': "Application web React pour créer et modifier des CV de façon interactive et intuitive.",
    'projects.d.calorie': "Application React qui calcule les besoins quotidiens en calories et en protéines selon votre profil et votre objectif.",
    'projects.d.dut': "Plateforme qui aide les étudiants à explorer leurs options après un DUT.",
    'projects.d.docker': "Conteneurisation d'une application avec Docker et Nginx configuré en reverse proxy.",
    'projects.d.toubkal': "Plateforme de gestion du parc informatique développée avec Angular et Spring Boot.",
    'projects.d.support': "Plateforme interne pour soumettre, suivre et traiter des tickets de support.",
    'projects.soon.title': "Bientôt d'autres projets",
    'projects.soon.desc': 'Projets en cours de développement...',

    'designs.title': 'Mes <span>designs</span>',
    'designs.desc': 'Quelques créations réalisées avec Figma, Photoshop et Canva ...',
    'designs.f.all': 'Tous',
    'designs.f.graphics': 'Graphisme',
    'designs.f.social': 'Réseaux sociaux',
    'designs.view': '<i class="fas fa-eye"></i> Voir',

    'exp.title': 'Mon <span>parcours</span>',
    'exp.novelis': 'NOVELIS — Oujda, Maroc',
    'exp.1.date': "Avr. 2025 — Aujourd'hui",
    'exp.1.title': 'Graphiste Freelance',
    'exp.1.company': 'Freelance — Oujda, Maroc',
    'exp.1.li1': 'Création visuelle et communication digitale',
    'exp.1.li2': 'Conception de contenus pour les réseaux sociaux et les supports marketing',
    'exp.2.date': 'Avr. 2025 — Juin 2025',
    'exp.2.title': "Stage de fin d'études — Plateforme de gestion de tickets",
    'exp.2.li1': "Deux semaines d'autoformation sur React.js et Spring Boot",
    'exp.2.li2': "Développement d'une plateforme fullstack pour soumettre, suivre et traiter des tickets de support",
    'exp.2.li3': 'Tableau Trello et une branche Git par ticket, fusionnée via des pull requests',
    'exp.3.date': 'Févr. 2025 — Avr. 2025',
    'exp.3.title': "Projet de fin d'études (PFE) — DUT+",
    'exp.3.company': 'EST Oujda',
    'exp.3.li1': "Développement de DUT+, une plateforme d'orientation post-DUT",
    'exp.3.li2': "Travail d'équipe avec 3 développeurs",
    'exp.3.li3': 'Frontend HTML/CSS/JS + Backend PHP + MySQL, chat en temps réel avec WebSockets',
    'exp.4.date': 'Juil. 2024',
    'exp.4.title': "Stage d'initiation — Déploiement Fullstack",
    'exp.4.li1': "Autoformation sur React.js : création d'un calculateur de calories et de protéines",
    'exp.4.li2': "Déploiement d'une application fullstack depuis GitHub",
    'exp.4.li3': 'Utilisation de Docker et Docker Compose pour gérer les conteneurs',
    'exp.4.li4': 'Configuration de Nginx en reverse proxy et écriture de scripts de déploiement PowerShell',

    'edu.title': 'Ma <span>formation</span>',
    'edu.school.est': 'École Supérieure de Technologie (EST), Oujda',
    'edu.1.degree': 'Licence — Développement des Médias Numériques',
    'edu.2.degree': 'DUT — Génie Informatique (DAI)',
    'edu.3.degree': '1re année — Sciences Économiques',
    'edu.3.school': 'Faculté des Sciences Juridiques, Économiques et Sociales, Oujda',
    'edu.4.degree': 'Baccalauréat — Sciences Physiques',
    'edu.4.school': 'Lycée Jaber Ibn Hayan, Jerada — Mention : Bien',

    'contact.title': 'Me <span>contacter</span>',
    'contact.p': "Un projet en tête, une opportunité professionnelle, ou simplement envie d'échanger ? N'hésitez pas à me contacter — je vous répondrai dès que possible.",
    'contact.l.name': 'Votre nom',
    'contact.l.email': 'E-mail',
    'contact.l.message': 'Message',
    'contact.ph.name': 'ex. Youssef Hmama',
    'contact.ph.email': 'ex. contact@exemple.com',
    'contact.ph.message': 'Décrivez votre projet ou opportunité...',
    'contact.send': 'Envoyer le message →',
    'footer.built': 'Conçu et développé par <span>Youssef HMAMA</span> — 2026',

    'm.overview': 'Présentation',
    'm.challenges': 'Défis et solutions',
    'm.result': 'Résultat',
    'm.stack': 'Stack technique',
    'm.github': 'Voir sur GitHub',
    'm.demo': 'Démo en ligne'
  }
};

/* Contenu français des fenêtres « Case study » (clés = ids de PROJECTS) */
const PROJECT_TRANSLATIONS = {
  fr: {
    'event-app': {
      type: 'Application web fullstack',
      summary: "Une application fullstack de gestion d'événements. Le frontend Angular communique avec un backend Spring Boot et une base de données SQL."
    },

    'cv-editor': {
      type: 'Application web frontend',
      summary: 'Une application web React pour créer et modifier des CV de manière interactive et intuitive.'
    },

    'calorie-tracker': {
      type: 'Application web · React',
      period: 'Juil. 2024',
      summary: "Une application web React qui calcule les besoins quotidiens en calories et en protéines d'un utilisateur à partir de son âge, son poids, sa taille, son niveau d'activité et son objectif (maintien, perte de poids ou prise de masse). Elle fonctionne entièrement dans le navigateur, sans base de données, et est déployée en ligne. Développée en apprenant React pendant mon stage d'initiation chez NOVELIS.",
      challenges: [
        "Estimer les besoins sans backend → l'équation de Harris–Benedict calcule le métabolisme de base (BMR) dans le navigateur, puis le résultat est ajusté au niveau d'activité et à l'objectif choisis.",
        "Rendre le résultat immédiatement lisible → un formulaire simple et une fenêtre pop-up qui affiche les estimations quotidiennes de calories et de protéines après chaque calcul."
      ],
      result: "Déployée en ligne. Exemple : un utilisateur de 20 ans (65 kg, 175 cm, modérément actif, objectif prise de masse) obtient une estimation de 3 056 kcal et 130 g de protéines par jour."
    },

    'dut-plus': {
      type: "Projet de fin d'études (PFE) · Équipe de 3",
      period: 'Févr. 2025 — Avr. 2025',
      summary: "Une plateforme web qui aide les étudiants de l'EST Oujda à explorer leurs options après le DUT : écoles d'ingénieurs, licences, études à l'étranger et concours, organisés par département. Elle propose trois espaces : visiteur, étudiant et administrateur.",
      challenges: [
        "Échange en temps réel entre étudiants → un chat en direct basé sur les WebSockets avec PHP (Ratchet).",
        "Niveaux d'accès différents → les visiteurs sont invités à créer un compte lorsqu'ils ouvrent une page restreinte ; après connexion, chaque utilisateur est redirigé vers l'espace étudiant ou administrateur, et les comptes signalés ne peuvent pas se connecter.",
        "Des demandes de contact à ne pas perdre → chaque message est enregistré en base de données et aussi envoyé par e-mail aux administrateurs via l'API Brevo.",
        "Éviter les commandes en double pour les services d'orientation → le système vérifie la base de données avant d'enregistrer une commande et alerte l'utilisateur si le service a déjà été commandé."
      ],
      result: "Présenté et soutenu à l'EST Oujda en avril 2025. Fonctionnalités : favoris, gestion du profil (photo, parcours académique, mot de passe), panier de services d'orientation avec historique des commandes, et panneau d'administration pour gérer les administrateurs, les utilisateurs et les commandes."
    },

    'docker-project': {
      type: "Déploiement / DevOps · Stage d'initiation",
      period: 'Juil. 2024',
      summary: "Déploiement d'une application fullstack existante clonée depuis GitHub (frontend React, backend Spring Boot, base de données MySQL). Chaque partie est conteneurisée avec Docker, orchestrée avec Docker Compose et exposée via un reverse proxy Nginx.",
      challenges: [
        "Une image par service → un Dockerfile pour le frontend React et un Dockerfile multi-étapes pour le backend Spring Boot (une étape de build Maven, puis une image d'exécution OpenJDK légère).",
        "Faire tourner frontend, backend et base de données ensemble → un fichier docker-compose qui définit les services, un réseau partagé, les dépendances de démarrage et un volume nommé qui conserve les données MySQL.",
        "Un point d'entrée unique pour l'application → Nginx en reverse proxy : les requêtes vers / vont au frontend et celles vers /api/ vont au backend.",
        "Des déploiements reproductibles → deux scripts PowerShell : l'un clone le dépôt puis construit et démarre tout, l'autre met à jour les images et redémarre les services."
      ],
      result: "L'ensemble (frontend, backend, MySQL et Nginx) démarre avec une seule commande docker-compose et est servi sur http://localhost, où l'on peut ajouter, modifier et supprimer des utilisateurs."
    },

    'toubkal': {
      type: "Application web fullstack · Projet de stage en équipe",
      summary: "Une plateforme de gestion du parc informatique construite avec Angular et Spring Boot, sur une base PostgreSQL. Elle centralise les informations sur les équipements informatiques d'une entreprise : conformité Sophos, utilisateurs et ordinateurs Active Directory, système Windows et état du chiffrement.",
      challenges: [
        "Afficher clairement de grandes listes d'équipements → des composants réutilisables data-table et page-header, avec filtres et pagination sur la page de conformité Sophos.",
        "Travailler avec des données d'infrastructure en direct → des tableaux de bord utilisateurs et ordinateurs Active Directory connectés à l'API réelle.",
        "Une interface multilingue → internationalisation avec ngx-translate.",
        "Garder un code fiable en équipe → chaque modification du frontend passait par une revue de code, et les problèmes de typage TypeScript ont été corrigés au fil du développement."
      ]
    },

    'support-requests': {
      type: "Stage de fin d'études · NOVELIS",
      period: 'Avr. 2025 — Juin 2025',
      summary: "Une plateforme web interne de gestion des tickets de support. Les employés soumettent des demandes (prédéfinies ou personnalisées, avec un type et une priorité) et suivent leur statut, tandis que les agents de support traitent les demandes qui leur sont assignées. Réalisée pendant un stage de 8 semaines, après deux semaines d'autoformation sur React et Spring Boot, avec un tableau Trello et une branche Git par ticket fusionnée via des pull requests.",
      challenges: [
        "Interfaces selon les rôles → les employés ne consultent que leurs propres demandes (lecture seule), tandis que les agents de support ne voient que les demandes qui leur sont assignées et ne peuvent modifier que le statut.",
        "Retrouver rapidement une demande → une recherche par titre et des filtres par priorité, type et statut, affichés sous forme de tags amovibles avec un bouton de réinitialisation.",
        "Suivre l'avancement → cinq statuts (ouverte, en attente, en cours, résolue, fermée) modifiés depuis un panneau latéral, avec une table d'historique des statuts dans le modèle de données.",
        "Créer un ticket plus vite → des demandes prédéfinies regroupées par type, avec une fenêtre de confirmation avant la création du ticket."
      ],
      result: "Livrée et présentée en juin 2025. Les notifications et les commentaires ont été planifiés dans des tickets de suivi distincts.",
      note: 'Le code source est dans un dépôt privé (projet de stage).'
    }
  }
};