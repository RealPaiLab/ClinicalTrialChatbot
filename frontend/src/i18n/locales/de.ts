import type en from './en';

const de = {
  app: {
    tagline: 'Navigator und Karte für klinische Krebsstudien',
    preRelease: 'Vorabversion',
  },
  header: {
    takeTour: 'Rundgang starten',
    switchToLight: 'Zum hellen Design wechseln',
    switchToDark: 'Zum dunklen Design wechseln',
    savedTrials: 'Gespeicherte Studien',
    language: 'Sprache',
    useEnglish: 'Englisch verwenden',
  },
  auth: {
    signIn: 'Anmelden',
    signOut: 'Abmelden',
    createAccount: 'Konto erstellen',
    account: 'Konto',
    title: 'Bei {{agent}} anmelden',
    description: 'Ein Konto ist optional. Sie können {{agent}} auch ohne Konto weiter nutzen.',
    name: 'Name',
    email: 'E-Mail',
    password: 'Passwort',
    passwordHint: 'Mindestens {{min}} Zeichen',
    or: 'oder',
    continueWith: 'Weiter mit {{provider}}',
    comingSoon: 'Demnächst',
    continueAnonymously: 'Anonym fortfahren',
    prompt: {
      title: 'Möchten Sie sich anmelden?',
      description:
        'Ein Konto ist optional. Sie können sich jetzt anmelden oder anonym mit {{agent}} weiterchatten.',
    },
    errors: {
      invalidCredentials: 'E-Mail oder Passwort ist falsch.',
      emailTaken: 'Für diese E-Mail-Adresse gibt es bereits ein Konto.',
      invalidEmail: 'Geben Sie eine gültige E-Mail-Adresse ein.',
      passwordTooShort: 'Das Passwort ist zu kurz.',
      passwordTooLong: 'Das Passwort ist zu lang.',
      tooManyAttempts:
        'Zu viele Versuche. Bitte warten Sie einen Moment und versuchen Sie es erneut.',
      generic: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    },
  },
  languageGate: {
    title: 'Wählen Sie Ihre Sprache',
    description:
      'Die App und die Studiendetails werden in dieser Sprache angezeigt. Sie können sie jederzeit oben im Kopfbereich ändern.',
  },
  chat: {
    newConversation: 'Neue Unterhaltung',
    placeholder: 'Beschreiben Sie Ihre Situation oder fragen Sie nach einer Studie...',
    sendHint: 'Eingabetaste zum Senden',
    starter:
      'Hallo, ich bin {{agent}}. Ich helfe Menschen, klinische Krebsstudien in ganz Kanada zu finden. Wie kann ich Ihnen heute helfen?',
    disclaimer:
      '{{agent}} ist eine KI und kann sich irren. Bestätigen Sie Angaben immer mit Ihrem Behandlungsteam und teilen Sie keine persönlichen Daten.',
    askAiHint: 'So lassen Sie sich einen Begriff erklären',
    askAiHintBody:
      'Ein Wort unklar? <mark>Markieren</mark> Sie es in der Unterhaltung und klicken Sie auf die Schaltfläche <ask>KI fragen</ask>, die erscheint. {{agent}} erklärt es Ihnen.',
    askAi: 'KI fragen',
    removeFromContext: '{{trialRef}} aus dem Kontext entfernen',
    showOnMap: '{{title}} auf der Karte zeigen',
    showTrialsOnMap_one: '{{count}} Studie auf der Karte zeigen',
    showTrialsOnMap_other: '{{count}} Studien auf der Karte zeigen',
    trialsOnMap: 'Auf der Karte',
    findMore: 'Ähnliche finden',
    findMorePrompt: 'Weitere Studien wie diese finden.',
    contextTrials: '{{count}} Studien',
    definition: 'Definition: {{definition}}',
    send: 'Senden',
  },
  searching: {
    trials: 'Klinische Krebsstudien werden gesucht…',
    criteria: 'Ihre Angaben werden mit den Eignungskriterien abgeglichen…',
    sites: 'Rekrutierende Zentren in Ihrer Nähe werden geprüft…',
    phases: 'Studienphasen und Behandlungen werden geprüft…',
    gathering: 'Die relevantesten Studien werden zusammengestellt…',
  },
  feedback: {
    removeNct: '{{nct}} entfernen',
    failed: 'Ihr Feedback konnte nicht gesendet werden. Bitte versuchen Sie es erneut.',
    helpful: 'Hilfreich',
    notHelpful: 'Nicht hilfreich',
    commentPlaceholder: 'Kommentar (optional)',
    nctPlaceholder: 'NCT, die der Agent hätte nutzen sollen',
    nctHint: 'Drücken Sie die Eingabetaste, um jede NCT-Nummer hinzuzufügen.',
    submit: 'Absenden',
    submitted: 'Danke für Ihr Feedback',
  },
  errors: {
    rateLimited:
      'Sie senden Nachrichten zu schnell. Bitte warten Sie einen Moment und versuchen Sie es erneut.',
    rateLimitedRetry:
      'Sie senden Nachrichten zu schnell. Bitte warten Sie {{seconds}} Sekunden und versuchen Sie es erneut.',
    unavailable:
      'Der Assistent ist vorübergehend nicht verfügbar. Bitte versuchen Sie es in Kürze erneut.',
    serverError:
      'Auf unserer Seite ist etwas schiefgelaufen. Bitte versuchen Sie es gleich noch einmal.',
    network:
      'Der Server war nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
    usageLimit:
      'Diese Unterhaltung hat ihr Verarbeitungslimit erreicht. Bitte beginnen Sie eine neue Nachricht.',
    modelError: 'Ich konnte diese Anfrage nicht abschließen. Bitte formulieren Sie sie anders.',
    turnstileFailed:
      'Wir konnten nicht bestätigen, dass Sie ein Mensch sind. Bitte laden Sie die Seite neu und versuchen Sie es erneut.',
    generic: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    messageTooLong:
      'Ihre Nachricht ist zu lang. Bitte halten Sie sie unter {{limit}} Zeichen und versuchen Sie es erneut.',
  },
  mobile: {
    menu: 'Menü',
    ask: 'Fragen',
    backToMap: 'Zurück zur Karte',
    searchPrompt: 'Beschreiben Sie Ihre Situation, um Studien zu finden',
    chatPeek: 'Fragen zu diesen Studien stellen',
    resizeChat: 'Ziehen, um die Chatgröße zu ändern',
    save: 'Merken',
    contact: 'Kontakt',
    listing: 'Eintrag',
    aboutAnswers: 'Über diese Antworten',
    theme: 'Design',
    themeLight: 'Hell',
    themeDark: 'Dunkel',
  },
  map: {
    trialCount_one: '{{count}} Studie',
    trialCount_other: '{{count}} Studien',
    history: 'Ergebnisverlauf',
    historyEmpty:
      'Jede Antwort, die Studien findet, steht hier, damit ihre Studien wieder auf die Karte kommen.',
    historyAnswer: 'Antwort {{index}}',
    coverageNotice: 'Die Abdeckung umfasst Studienzentren in ganz Kanada.',
    emptyHint: 'Studien erscheinen hier im Verlauf des Gesprächs.',
  },
  status: {
    recruiting: 'Rekrutierung läuft',
    openingSoon: 'Öffnet bald',
  },
  summary: {
    emptyTitle: 'Keine Studie ausgewählt',
    emptyDescription:
      'Wählen Sie eine Studie auf der Karte oder tippen Sie im Chat auf eine Quellenangabe, um die Details zu sehen.',
    trialDetails: 'Studiendetails',
    showFullTitle: 'Vollständigen Titel anzeigen',
    showLess: 'Weniger anzeigen',
    showMore: '{{n}} weitere anzeigen',
    status: 'Status',
    cancerType: 'Krebsart',
    phase: 'Phase',
    treatment: 'Behandlung',
    province: 'Provinz',
    city: 'Stadt',
    whoCanJoin: 'Wer teilnehmen kann',
    whoCannotJoin: 'Wer nicht teilnehmen kann',
    machineNotice:
      'Automatisch übersetzt und nicht geprüft. Ziehen Sie für alles, was die Eignung betrifft, das englische Original heran.',
    unavailableNotice:
      'Die Übersetzung ist vorübergehend nicht verfügbar. Es wird das englische Original angezeigt.',
    askAbout: '{{agent}} zu dieser Studie fragen',
    addedToChat: 'Zu Ihrem Chat hinzugefügt',
    addedToChatHint: 'Hinzugefügt, fragen Sie {{agent}} alles dazu',
    viewOn: 'Auf {{registry}} ansehen',
    age: 'Alter',
    close: 'Schließen',
  },
  contact: {
    cta: 'Studienteam kontaktieren',
    title: 'Das Studienteam kontaktieren',
    sitePrompt: 'Welchen Standort möchten Sie kontaktieren?',
    noContactsAtSite: 'Keine Kontaktperson hinterlegt',
    contactsAt: 'Kontakte an {{site}}',
    changeSite: 'Anderen Standort wählen',
    adviceTitle: 'Sprechen Sie zuerst mit Ihrem Behandlungsteam',
    adviceBody:
      'Ihre Onkologin oder Ihr Pflegeteam kennt Ihre Vorgeschichte und kann einschätzen, ob eine Studie für Sie infrage kommt. Studienkoordinatoren beantworten Fragen zur Studie selbst, dürfen Sie aber nicht zu Ihrer Behandlung beraten.',
    email: 'E-Mail schreiben',
    showPhone: 'Telefonnummer anzeigen',
    phoneExtension: 'Durchwahl {{ext}}',
    unnamed: 'Studienkontakt',
    emptyBody:
      'Für diese Studie sind keine Kontaktdaten verfügbar. Auf der Registerseite der Studie finden Sie möglicherweise einen anderen Weg zur Kontaktaufnahme.',
    loadError: 'Die Kontaktdaten konnten nicht geladen werden. Bitte versuchen Sie es erneut.',
  },
  bookmarks: {
    title: 'Gespeicherte Studien',
    description:
      'Von Ihnen gespeicherte Studien. Sie bleiben auf diesem Gerät, bis Sie sie entfernen.',
    emptyTitle: 'Noch nichts gespeichert',
    emptyHint:
      'Öffnen Sie eine Studie und tippen Sie auf das Lesezeichen-Symbol, um sie hier aufzubewahren.',
    exportAll: 'Alle als PDF exportieren',
    exportOne: 'Diese Studie als PDF exportieren',
    remove: 'Aus den gespeicherten Studien entfernen',
    add: 'Diese Studie speichern',
    added: 'Gespeichert',
    unavailable: 'Details derzeit nicht verfügbar',
    close: 'Gespeicherte Studien schließen',
  },
  history: {
    open: 'Frühere Gespräche',
    title: 'Frühere Gespräche',
    emptyTitle: 'Noch keine Gespräche',
    emptyHint: 'Gespräche, die Sie angemeldet führen, erscheinen hier.',
    untitled: 'Gespräch ohne Titel',
    delete: 'Gespräch löschen',
    confirmDelete: 'Löschen',
    cancel: 'Abbrechen',
    failed: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    close: 'Frühere Gespräche schließen',
  },
  export: {
    preparing: 'Ihr PDF wird erstellt',
    ready: 'Ihr PDF wird heruntergeladen',
    failed: 'Das PDF konnte nicht erstellt werden',
    failedHint: 'Versuchen Sie es erneut und sagen Sie uns Bescheid, wenn es weiter fehlschlägt.',
  },
  data: {
    lastUpdated: 'Daten zuletzt aktualisiert am {{date}}',
    notYet: 'noch nicht',
    shortNotice: 'Die Daten geben den Stand der letzten Aktualisierung wieder.',
    detailedNotice:
      'Die Studiendaten wurden zuletzt am {{date}} aktualisiert und können veraltet sein. Wenden Sie sich für weitere Einzelheiten an Ihr Behandlungsteam.',
  },
  tour: {
    next: 'Weiter',
    back: 'Zurück',
    done: 'Fertig',
    steps: {
      welcome: {
        title: 'Willkommen bei {{agent}}',
        description:
          'Dieser kurze Rundgang zeigt Ihnen, wie Sie klinische Krebsstudien im Gespräch finden, die Karte erkunden und zu den Studien nachfragen, die Sie interessieren. Es dauert nur einen Moment.',
      },
      workspace: {
        title: 'Ihr Arbeitsbereich',
        description:
          'Drei Bereiche arbeiten zusammen: der Chat links, die Karte oben rechts und die Studiendetails unten rechts. Während Sie schreiben, bleiben Karte und Details synchron. Sehen wir uns alle drei an.',
      },
      message: {
        title: 'Beginnen Sie mit einer Nachricht',
        description:
          'Beschreiben Sie Ihre Situation in einfachen Worten, zum Beispiel Ihre Krebsart, das Stadium und Ihre Stadt. Der Assistent stellt Rückfragen und findet passende Studien.',
      },
      answer: {
        title: 'Die Antwort lesen',
        description:
          'Jede Studie, die eine Antwort erwähnt, erscheint als kleines grünes Etikett mit ihrem Namen, wie in der hervorgehobenen Antwort. Klicken Sie auf ein Etikett, um die Studie auf der Karte zu finden, oder fahren Sie mit der Maus darüber für eine Vorschau. Unterstrichene Fachbegriffe zeigen beim Überfahren eine verständliche Erklärung.',
      },
      askAi: {
        title: 'Fragen Sie alles',
        description:
          'Markieren Sie einen beliebigen Text in einer Antwort, dann erscheint eine Schaltfläche KI fragen, mit der Sie den Assistenten um eine Erklärung oder Vertiefung bitten können.',
      },
      feedback: {
        title: 'Sagen Sie uns, wie es war',
        description:
          'Bewerten Sie jede Antwort mit Daumen hoch oder runter. Sie können einen Kommentar hinzufügen oder Studien vorschlagen, die der Assistent übersehen hat. Das hilft uns, ihn zu verbessern.',
      },
      map: {
        title: 'Studien auf der Karte ansehen',
        description:
          'Passende Studienzentren erscheinen als Markierungen, sobald das Gespräch die Auswahl eingrenzt. Die Abdeckung erstreckt sich auf Studienzentren in ganz Kanada.',
      },
      details: {
        title: 'Studiendetails',
        description:
          'Klicken Sie auf eine Markierung, um die Studie hier zu sehen: Phase, Eignung, Standorte und ein Link zur offiziellen Seite.',
      },
      officialPage: {
        title: 'Offizielle Seite öffnen',
        description:
          'Damit öffnen Sie die Studie auf der Website von Cancer Trials Canada, wo Sie den vollständigen Eintrag lesen und erfahren, wie Sie Kontakt aufnehmen können.',
      },
      addToChat: {
        title: 'Zu einer Studie fragen',
        description:
          'Neugierig auf eine bestimmte Studie? Fügen Sie sie mit dieser Schaltfläche Ihrem Chat hinzu und fragen Sie den Assistenten alles dazu.',
      },
      addedTrials: {
        title: 'Ihre hinzugefügten Studien',
        description:
          'Studien, die Sie hinzufügen, erscheinen als kleine Etiketten oben im Nachrichtenfeld, damit der Assistent weiß, nach welchen Sie fragen. Entfernen Sie sie mit dem ×, sobald Sie sie nicht mehr brauchen.',
      },
      mobileSearch: {
        title: 'Ihre Suche',
        description:
          'Diese Zeile fasst zusammen, wonach Sie suchen. Tippen Sie jederzeit darauf, um den Chat zu öffnen und Ihre Suche zu verfeinern.',
      },
      mobileAnswer: {
        title: 'Die Antwort lesen',
        description:
          'Jede Studie, die eine Antwort erwähnt, erscheint als kleines grünes Etikett mit ihrem Namen, wie das hervorgehobene. Tippen Sie auf ein Etikett, um die Studie auf der Karte zu sehen; ihre Kachel ist dann bereit zum Öffnen.',
      },
      mobileResize: {
        title: 'Platz schaffen',
        description:
          'Ziehen Sie diesen Griff, um den Chat größer oder kleiner zu machen, oder tippen Sie darauf, um den Chat einzuklappen und die ganze Karte zu sehen.',
      },
      mobileCards: {
        title: 'Durch Studien wischen',
        description:
          'Passende Studien erscheinen als Karten. Wischen Sie nach links oder rechts, um zwischen ihnen zu wechseln, die Karte folgt.',
      },
      mobileOpenTrial: {
        title: 'Eine Studie öffnen',
        description:
          'Tippen Sie auf die hervorgehobene Karte oder wischen Sie sie nach oben, um die ganze Studie zu öffnen.',
      },
      mobileDetails: {
        title: 'Studiendetails',
        description:
          'Alles zur Studie an einem Ort: Status, wer teilnehmen kann und wo sie stattfindet. Über die Leiste unten können Sie nachfragen, die Studie merken oder das Team kontaktieren. Zum Schließen nach unten wischen.',
      },
      mobileFinish: {
        title: 'Alles bereit',
        description:
          'Beschreiben Sie zuerst Ihre Situation im Chat. Sie können diese Tour jederzeit über das Menü erneut öffnen.',
      },
      finish: {
        title: 'Alles bereit',
        description:
          'Das war der ganze Rundgang. Beschreiben Sie zunächst Ihre Situation im Chat, Karte und Studiendetails folgen dann von selbst. Sie können diesen Rundgang jederzeit über die Hilfe-Schaltfläche oben erneut starten.',
      },
    },
  },
  notFound: {
    eyebrow: 'Sie haben sich verlaufen',
    title: 'Sie sind hier nicht richtig',
    action: 'Zurück zur Startseite',
  },
  footer: {
    terms: 'Nutzungsbedingungen',
    oicrTerms: 'OICR-Geschäftsbedingungen',
    oicrPrivacy: 'OICR-Datenschutzerklärung',
  },
} satisfies typeof en;

export default de;
