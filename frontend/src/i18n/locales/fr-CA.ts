import type en from './en';

const frCa = {
  app: {
    tagline: 'Navigateur et carte des essais cliniques sur le cancer',
    preRelease: 'Version préliminaire',
  },
  header: {
    takeTour: 'Faire la visite guidée',
    switchToLight: 'Passer au thème clair',
    switchToDark: 'Passer au thème sombre',
    savedTrials: 'Essais enregistrés',
    language: 'Langue',
    useEnglish: 'Utiliser l’anglais',
  },
  auth: {
    signIn: 'Se connecter',
    signOut: 'Se déconnecter',
    createAccount: 'Créer un compte',
    account: 'Compte',
    title: 'Se connecter à {{agent}}',
    description:
      'Un compte est facultatif. Vous pouvez continuer à utiliser {{agent}} sans compte.',
    name: 'Nom',
    email: 'Courriel',
    password: 'Mot de passe',
    passwordHint: 'Au moins {{min}} caractères',
    or: 'ou',
    continueWith: 'Continuer avec {{provider}}',
    comingSoon: 'Bientôt disponible',
    continueAnonymously: 'Continuer anonymement',
    prompt: {
      title: 'Voulez-vous vous connecter?',
      description:
        'Un compte est facultatif. Vous pouvez vous connecter maintenant ou continuer à discuter avec {{agent}} de façon anonyme.',
    },
    errors: {
      invalidCredentials: 'Le courriel ou le mot de passe est incorrect.',
      emailTaken: 'Un compte existe déjà avec ce courriel.',
      invalidEmail: 'Entrez une adresse courriel valide.',
      passwordTooShort: 'Le mot de passe est trop court.',
      passwordTooLong: 'Le mot de passe est trop long.',
      tooManyAttempts: 'Trop de tentatives. Veuillez patienter un moment et réessayer.',
      generic: 'Une erreur est survenue. Veuillez réessayer.',
    },
  },
  languageGate: {
    title: 'Choisissez votre langue',
    description:
      'L’application et les détails des essais s’afficheront dans cette langue. Vous pouvez la changer à tout moment depuis l’en-tête.',
  },
  chat: {
    newConversation: 'Nouvelle conversation',
    placeholder: 'Décrivez votre situation ou posez une question sur un essai...',
    sendHint: 'Entrée pour envoyer',
    starter:
      'Bonjour, je suis {{agent}}. J’aide les gens à trouver des essais cliniques en oncologie partout au Canada. Comment puis-je vous aider aujourd’hui?',
    disclaimer:
      '{{agent}} est une IA et peut se tromper. Confirmez toujours les détails avec votre équipe de soins et ne partagez pas de renseignements personnels.',
    askAiHint: 'Comment obtenir l’explication d’un terme',
    askAiHintBody:
      'Vous ne comprenez pas un mot? <mark>Surlignez</mark>-le dans la conversation et cliquez sur le bouton <ask>Demander à l’IA</ask> qui apparaît, et {{agent}} vous l’expliquera.',
    askAi: 'Demander à l’IA',
    removeFromContext: 'Retirer {{trialRef}} du contexte',
    showOnMap: 'Afficher {{title}} sur la carte',
    showTrialsOnMap_one: 'Afficher {{count}} essai sur la carte',
    showTrialsOnMap_other: 'Afficher {{count}} essais sur la carte',
    trialsOnMap: 'Sur la carte',
    findMore: 'Trouver des essais semblables',
    findMorePrompt: 'Trouver d’autres essais semblables à ceux-ci.',
    contextTrials: '{{count}} essais',
    definition: 'Définition : {{definition}}',
    send: 'Envoyer',
  },
  searching: {
    trials: 'Recherche d’essais cliniques en oncologie…',
    criteria: 'Comparaison de vos renseignements aux critères d’admissibilité…',
    sites: 'Analyse des sites de recrutement près de chez vous…',
    phases: 'Examen des phases et des traitements des essais…',
    gathering: 'Regroupement des essais les plus pertinents…',
  },
  feedback: {
    removeNct: 'Retirer {{nct}}',
    failed: 'Votre avis n’a pas pu être envoyé. Veuillez réessayer.',
    helpful: 'Utile',
    notHelpful: 'Pas utile',
    commentPlaceholder: 'Commentaire (facultatif)',
    nctPlaceholder: 'NCT que l’agent aurait dû utiliser',
    nctHint: 'Appuyez sur Entrée pour ajouter chaque numéro NCT.',
    submit: 'Envoyer',
    submitted: 'Merci pour votre commentaire',
  },
  errors: {
    rateLimited:
      'Vous envoyez des messages trop rapidement. Veuillez patienter un instant et réessayer.',
    rateLimitedRetry:
      'Vous envoyez des messages trop rapidement. Veuillez patienter {{seconds}} s et réessayer.',
    unavailable: 'L’assistant est temporairement indisponible. Veuillez réessayer sous peu.',
    serverError: 'Une erreur est survenue de notre côté. Veuillez réessayer dans un moment.',
    network: 'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.',
    usageLimit:
      'Cette conversation a atteint sa limite de traitement. Veuillez commencer un nouveau message.',
    modelError: 'Je n’ai pas pu traiter cette demande. Essayez de la reformuler.',
    turnstileFailed:
      'Nous n’avons pas pu vérifier que vous êtes une personne. Veuillez actualiser la page et réessayer.',
    generic: 'Une erreur est survenue. Veuillez réessayer.',
    messageTooLong: 'Votre message est trop long. Limitez-le à {{limit}} caractères et réessayez.',
  },
  mobile: {
    menu: 'Menu',
    ask: 'Demander',
    backToMap: 'Retour à la carte',
    searchPrompt: 'Parlez-moi de votre situation pour trouver des essais',
    chatPeek: 'Poser une question sur ces essais',
    resizeChat: 'Faites glisser pour redimensionner la discussion',
    save: 'Enregistrer',
    contact: 'Contacter',
    listing: 'Fiche',
    aboutAnswers: 'À propos de ces réponses',
    theme: 'Thème',
    themeLight: 'Clair',
    themeDark: 'Sombre',
  },
  map: {
    trialCount_one: '{{count}} essai',
    trialCount_other: '{{count}} essais',
    history: 'Historique des résultats',
    historyEmpty:
      'Chaque réponse qui trouve des essais apparaît ici, pour remettre ses essais sur la carte.',
    historyAnswer: 'Réponse {{index}}',
    coverageNotice: 'La couverture comprend des sites d’essais cliniques partout au Canada.',
    emptyHint: 'Les essais apparaîtront ici au fil de la conversation.',
  },
  status: {
    recruiting: 'Recrutement en cours',
    openingSoon: 'Ouverture prochaine',
  },
  summary: {
    emptyTitle: 'Aucun essai sélectionné',
    emptyDescription:
      'Sélectionnez un essai sur la carte ou touchez une citation dans la conversation pour voir ses détails.',
    trialDetails: 'Détails de l’essai',
    showFullTitle: 'Afficher le titre complet',
    showLess: 'Afficher moins',
    showMore: 'Afficher {{n}} de plus',
    status: 'Statut',
    cancerType: 'Type de cancer',
    phase: 'Phase',
    treatment: 'Traitement',
    province: 'Province',
    city: 'Ville',
    whoCanJoin: 'Qui peut participer',
    whoCannotJoin: 'Qui ne peut pas participer',
    machineNotice:
      'Traduction automatique non révisée. Consultez l’original anglais pour tout ce qui touche l’admissibilité.',
    unavailableNotice:
      'La traduction est temporairement indisponible. Affichage de l’original anglais.',
    askAbout: 'Poser une question à {{agent}} sur cet essai',
    addedToChat: 'Ajouté à votre conversation',
    addedToChatHint: 'Ajouté, posez n’importe quelle question à {{agent}}',
    viewOn: 'Voir sur {{registry}}',
    age: 'Âge',
    close: 'Fermer',
  },
  contact: {
    cta: 'Contacter l’équipe de recherche',
    title: 'Contacter l’équipe de recherche',
    sitePrompt: 'Quel établissement souhaitez-vous contacter?',
    noContactsAtSite: 'Aucune personne-ressource inscrite',
    contactsAt: 'Personnes-ressources à {{site}}',
    changeSite: 'Choisir un autre établissement',
    adviceTitle: 'Parlez-en d’abord à votre équipe soignante',
    adviceBody:
      'Votre oncologue ou votre infirmière connaît vos antécédents et peut vous dire si un essai vaut la peine d’être envisagé. Les coordonnateurs de recherche répondent aux questions sur l’étude, mais ne peuvent pas vous conseiller sur vos soins.',
    email: 'Envoyer un courriel',
    showPhone: 'Afficher le numéro de téléphone',
    phoneExtension: 'poste {{ext}}',
    unnamed: 'Personne-ressource de l’étude',
    emptyBody:
      'Aucune coordonnée n’est disponible pour cet essai. La page de l’essai dans son registre peut indiquer un autre moyen de communication.',
    loadError: 'Impossible de charger les coordonnées. Veuillez réessayer.',
  },
  bookmarks: {
    title: 'Essais enregistrés',
    description:
      'Les essais que vous avez enregistrés. Ils restent sur cet appareil jusqu’à ce que vous les retiriez.',
    emptyTitle: 'Rien d’enregistré pour l’instant',
    emptyHint: 'Ouvrez un essai et touchez l’icône de signet pour le conserver ici pour plus tard.',
    exportAll: 'Tout exporter en PDF',
    exportOne: 'Exporter cet essai en PDF',
    remove: 'Retirer des essais enregistrés',
    add: 'Enregistrer cet essai',
    added: 'Enregistré',
    unavailable: 'Détails indisponibles pour le moment',
    close: 'Fermer les essais enregistrés',
  },
  history: {
    open: 'Conversations précédentes',
    title: 'Conversations précédentes',
    emptyTitle: 'Aucune conversation pour l’instant',
    emptyHint: 'Les conversations que vous avez en étant connecté apparaissent ici.',
    untitled: 'Conversation sans titre',
    delete: 'Supprimer la conversation',
    confirmDelete: 'Supprimer',
    cancel: 'Annuler',
    failed: 'Une erreur s’est produite. Veuillez réessayer.',
    close: 'Fermer les conversations précédentes',
  },
  export: {
    preparing: 'Création de votre PDF',
    ready: 'Votre PDF est en cours de téléchargement',
    failed: 'Le PDF n’a pas pu être créé',
    failedHint: 'Réessayez, et dites-le-nous si le problème persiste.',
  },
  data: {
    lastUpdated: 'Données mises à jour le {{date}}',
    notYet: 'pas encore',
    shortNotice: 'Les données reflètent le statut au moment de la dernière mise à jour.',
    detailedNotice:
      'Les données des essais ont été mises à jour le {{date}} et peuvent être périmées. Communiquez avec votre équipe de soins pour plus de détails.',
  },
  tour: {
    next: 'Suivant',
    back: 'Précédent',
    done: 'Terminé',
    steps: {
      welcome: {
        title: 'Bienvenue dans {{agent}}',
        description:
          'Cette courte visite vous montre comment trouver des essais cliniques en oncologie en discutant, en explorant la carte et en posant des questions sur ceux qui vous intéressent. Ce sera bref.',
      },
      workspace: {
        title: 'Votre espace de travail',
        description:
          'Trois panneaux travaillent ensemble : la conversation à gauche, la carte en haut à droite et les détails de l’essai en bas à droite. Au fil de la conversation, la carte et les détails restent synchronisés. Voyons chacun d’eux.',
      },
      message: {
        title: 'Commencez par un message',
        description:
          'Décrivez votre situation en mots simples, par exemple votre type de cancer, le stade et votre ville. L’assistant pose des questions complémentaires et trouve les essais correspondants.',
      },
      answer: {
        title: 'Lire la réponse',
        description:
          'Chaque essai mentionné dans une réponse apparaît sous forme de petite étiquette verte portant son nom, comme celle de la réponse mise en évidence. Cliquez sur une étiquette pour repérer cet essai sur la carte, ou survolez-la pour un aperçu. Les termes médicaux soulignés affichent une définition en langage clair au survol.',
      },
      askAi: {
        title: 'Posez n’importe quelle question',
        description:
          'Surlignez n’importe quel texte d’une réponse et un bouton Demander à l’IA apparaît : vous pouvez ainsi demander à l’assistant de l’expliquer ou de le développer.',
      },
      feedback: {
        title: 'Dites-nous ce que vous en pensez',
        description:
          'Évaluez chaque réponse avec un pouce en haut ou en bas. Vous pouvez ajouter un commentaire ou suggérer des essais que l’assistant a manqués, ce qui nous aide à l’améliorer.',
      },
      map: {
        title: 'Voir les essais sur la carte',
        description:
          'Les sites des essais correspondants apparaissent sous forme de repères à mesure que la conversation précise vos besoins. La couverture s’étend aux sites d’essais partout au Canada.',
      },
      details: {
        title: 'Détails de l’essai',
        description:
          'Cliquez sur un repère pour voir l’essai ici : sa phase, l’admissibilité, les lieux et un lien vers la page officielle.',
      },
      officialPage: {
        title: 'Ouvrir la page officielle',
        description:
          'Ceci ouvre l’essai sur le site de Cancer Trials Canada, où vous pouvez lire la fiche complète et savoir comment entrer en contact.',
      },
      addToChat: {
        title: 'Poser une question sur un essai',
        description:
          'Un essai vous intrigue? Ajoutez-le à votre conversation avec ce bouton, puis posez n’importe quelle question à l’assistant.',
      },
      addedTrials: {
        title: 'Vos essais ajoutés',
        description:
          'Les essais que vous ajoutez apparaissent sous forme de petites étiquettes en haut de la zone de message, pour que l’assistant sache de quels essais vous parlez. Retirez-les avec le × quand vous n’en avez plus besoin.',
      },
      mobileSearch: {
        title: 'Votre recherche',
        description:
          'Cette ligne résume ce que vous cherchez. Touchez-la à tout moment pour ouvrir la discussion et préciser votre recherche.',
      },
      mobileAnswer: {
        title: 'Lire la réponse',
        description:
          'Chaque essai mentionné dans une réponse apparaît sous forme de petite étiquette verte portant son nom, comme celle mise en évidence. Touchez une étiquette pour voir cet essai sur la carte, avec sa fiche prête à ouvrir.',
      },
      mobileResize: {
        title: 'Faire de la place',
        description:
          'Faites glisser cette poignée pour agrandir ou réduire la discussion, ou touchez-la pour la ranger et voir toute la carte.',
      },
      mobileCards: {
        title: 'Parcourir les essais',
        description:
          'Les essais correspondants apparaissent sous forme de cartes. Balayez vers la gauche ou la droite pour passer de l’un à l’autre, la carte suit.',
      },
      mobileOpenTrial: {
        title: 'Ouvrir un essai',
        description:
          'Touchez la carte en surbrillance, ou balayez-la vers le haut, pour ouvrir l’essai complet.',
      },
      mobileDetails: {
        title: 'Détails de l’essai',
        description:
          'Tout sur l’essai au même endroit : son statut, qui peut participer et où il a lieu. La barre du bas permet de poser une question, de l’enregistrer ou de contacter l’équipe. Balayez vers le bas pour fermer.',
      },
      mobileFinish: {
        title: 'Vous êtes prêt',
        description:
          'Commencez par décrire votre situation dans la discussion. Vous pouvez relancer cette visite à tout moment depuis le menu.',
      },
      finish: {
        title: 'Tout est prêt',
        description:
          'Voilà pour la visite. Commencez par décrire votre situation dans la conversation, et la carte ainsi que les détails suivront. Vous pouvez relancer cette visite à tout moment avec le bouton d’aide en haut.',
      },
    },
  },
  notFound: {
    eyebrow: 'Vous vous êtes égaré',
    title: 'Vous n’êtes pas au bon endroit',
    action: 'Ramenez-moi',
  },
  footer: {
    terms: 'Conditions d’utilisation',
    oicrTerms: 'Conditions générales de l’OICR',
    oicrPrivacy: 'Déclaration de confidentialité de l’OICR',
  },
} satisfies typeof en;

export default frCa;
