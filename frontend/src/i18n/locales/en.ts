const en = {
  app: {
    tagline: 'Cancer Clinical Trial Navigator and Map',
    preRelease: 'Pre-Release Version',
  },
  header: {
    takeTour: 'Take a tour',
    switchToLight: 'Switch to Light theme',
    switchToDark: 'Switch to Dark theme',
    savedTrials: 'Saved trials',
    language: 'Language',
    useEnglish: 'Use English',
  },
  auth: {
    signIn: 'Sign in',
    signOut: 'Sign out',
    createAccount: 'Create account',
    account: 'Account',
    title: 'Sign in to {{agent}}',
    description: 'An account is optional. You can keep using {{agent}} without one.',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    passwordHint: 'At least {{min}} characters',
    or: 'or',
    continueWith: 'Continue with {{provider}}',
    comingSoon: 'Coming soon',
    continueAnonymously: 'Continue anonymously',
    prompt: {
      title: 'Would you like to sign in?',
      description:
        'An account is optional. You can sign in now, or keep chatting with {{agent}} anonymously.',
    },
    errors: {
      invalidCredentials: 'The email or password is incorrect.',
      emailTaken: 'An account with this email already exists.',
      invalidEmail: 'Enter a valid email address.',
      passwordTooShort: 'The password is too short.',
      passwordTooLong: 'The password is too long.',
      tooManyAttempts: 'Too many attempts. Please wait a moment and try again.',
      generic: 'Something went wrong. Please try again.',
    },
  },
  languageGate: {
    title: 'Choose your language',
    description:
      'The app and the trial details will be shown in this language. You can change it anytime from the header.',
  },
  chat: {
    newConversation: 'New conversation',
    placeholder: 'Describe your situation or ask about a trial...',
    sendHint: 'Enter to send',
    starter:
      "Hello, I'm {{agent}}. I help people find cancer clinical trials across Canada. How can I help you today?",
    disclaimer:
      "{{agent}} is AI and can make mistakes, always confirm details with your care team, and don't share personal information.",
    askAiHint: 'How to get a term explained',
    askAiHintBody:
      "Don't understand a word? <mark>Highlight</mark> it in the conversation and click the <ask>Ask AI</ask> button that appears, and {{agent}} will explain it.",
    askAi: 'Ask AI',
    removeFromContext: 'Remove {{trialRef}} from context',
    showOnMap: 'Show {{title}} on the map',
    showTrialsOnMap_one: 'Show {{count}} trial on the map',
    showTrialsOnMap_other: 'Show {{count}} trials on the map',
    trialsOnMap: 'On the map',
    findMore: 'Find more like these',
    findMorePrompt: 'Find more trials like these.',
    contextTrials: '{{count}} trials',
    definition: 'Definition: {{definition}}',
    send: 'Send',
  },
  searching: {
    trials: 'Searching cancer clinical trials…',
    criteria: 'Matching your details to eligibility criteria…',
    sites: 'Scanning recruiting sites near you…',
    phases: 'Reviewing trial phases and treatments…',
    gathering: 'Gathering the most relevant trials…',
  },
  feedback: {
    removeNct: 'Remove {{nct}}',
    failed: "Your feedback couldn't be sent. Please try again.",
    helpful: 'Helpful',
    notHelpful: 'Not helpful',
    commentPlaceholder: 'Comment (optional)',
    nctPlaceholder: 'NCT the agent should have used',
    nctHint: 'Press Enter to add each NCT number.',
    submit: 'Submit',
    submitted: 'Thanks for the feedback',
  },
  errors: {
    rateLimited: "You're sending messages too quickly. Please wait a moment and try again.",
    rateLimitedRetry:
      "You're sending messages too quickly. Please wait {{seconds}}s and try again.",
    unavailable: 'The assistant is temporarily unavailable. Please try again shortly.',
    serverError: 'Something went wrong on our end. Please try again in a moment.',
    network: "Couldn't reach the server. Check your connection and try again.",
    usageLimit: 'This conversation reached its processing limit. Please start a new message.',
    modelError: "I couldn't complete that request. Please try rephrasing.",
    turnstileFailed: "We couldn't verify that you're human. Please refresh the page and try again.",
    generic: 'Something went wrong. Please try again.',
    messageTooLong:
      'Your message is too long. Please keep it under {{limit}} characters and try again.',
  },
  mobile: {
    menu: 'Menu',
    ask: 'Ask',
    backToMap: 'Back to the map',
    searchPrompt: 'Tell me about your situation to find trials',
    chatPeek: 'Ask about these trials',
    resizeChat: 'Drag to resize the chat',
    save: 'Save',
    contact: 'Contact',
    listing: 'Listing',
    aboutAnswers: 'About these answers',
    theme: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
  },
  map: {
    trialCount_one: '{{count}} trial',
    trialCount_other: '{{count}} trials',
    history: 'Results history',
    historyEmpty:
      'Each answer that finds trials is listed here, so you can put its trials back on the map.',
    historyAnswer: 'Answer {{index}}',
    coverageNotice: 'Coverage includes cancer trial sites across Canada.',
    emptyHint: 'Trials will appear here as you chat.',
  },
  status: {
    recruiting: 'Recruiting',
    openingSoon: 'Opening soon',
  },
  summary: {
    emptyTitle: 'No trial selected',
    emptyDescription: 'Select a trial on the map or tap a citation in the chat to see its details.',
    trialDetails: 'Trial details',
    showFullTitle: 'Show full title',
    showLess: 'Show less',
    showMore: 'Show {{n}} more',
    status: 'Status',
    cancerType: 'Cancer type',
    phase: 'Phase',
    treatment: 'Treatment',
    province: 'Province',
    city: 'City',
    whoCanJoin: 'Who can join',
    whoCannotJoin: 'Who cannot join',
    machineNotice:
      'Automatically translated and not reviewed. Check the English original for anything affecting eligibility.',
    unavailableNotice: 'Translation is temporarily unavailable. Showing the English original.',
    askAbout: 'Ask {{agent}} about this trial',
    addedToChat: 'Added to your chat',
    addedToChatHint: 'Added, ask {{agent}} anything about it',
    viewOn: 'View on {{registry}}',
    age: 'Age',
    close: 'Close',
  },
  contact: {
    cta: 'Contact research team',
    title: 'Contact the research team',
    sitePrompt: 'Which location would you like to contact?',
    noContactsAtSite: 'No contact listed',
    contactsAt: 'Contacts at {{site}}',
    changeSite: 'Choose a different location',
    adviceTitle: 'Talk to your own care team first',
    adviceBody:
      'Your oncologist or nurse knows your history and can tell you whether a trial is worth pursuing. Research coordinators can answer questions about the study itself, but they cannot advise you on your care.',
    email: 'Send an email',
    showPhone: 'Show phone number',
    phoneExtension: 'ext. {{ext}}',
    unnamed: 'Study contact',
    emptyBody:
      'No contact information is available for this trial. Its registry page may list another way to get in touch.',
    loadError: 'Contact details could not be loaded. Please try again.',
  },
  bookmarks: {
    title: 'Saved trials',
    description: 'Trials you saved. They stay on this device until you remove them.',
    emptyTitle: 'Nothing saved yet',
    emptyHint: 'Open a trial and tap the bookmark icon to keep it here for later.',
    exportAll: 'Export all as PDF',
    exportOne: 'Export this trial as PDF',
    remove: 'Remove from saved trials',
    add: 'Save this trial',
    added: 'Saved',
    unavailable: 'Details unavailable right now',
    close: 'Close saved trials',
  },
  history: {
    open: 'Past conversations',
    title: 'Past conversations',
    emptyTitle: 'No conversations yet',
    emptyHint: 'Conversations you have while signed in appear here.',
    untitled: 'Untitled conversation',
    delete: 'Delete conversation',
    confirmDelete: 'Delete',
    cancel: 'Cancel',
    failed: 'Something went wrong. Please try again.',
    close: 'Close past conversations',
  },
  export: {
    preparing: 'Building your PDF',
    ready: 'Your PDF is downloading',
    failed: 'The PDF could not be built',
    failedHint: 'Try again, and let us know if it keeps failing.',
  },
  data: {
    lastUpdated: 'Data last updated {{date}}',
    notYet: 'not yet',
    shortNotice: 'Trial data reflects the status as of the last update.',
    detailedNotice:
      'Trial data was last updated on {{date}} and may be out of date. Please reach out to your care team for more details.',
  },
  tour: {
    next: 'Next',
    back: 'Back',
    done: 'Done',
    steps: {
      welcome: {
        title: 'Welcome to {{agent}}',
        description:
          'This quick tour shows you how to find cancer clinical trials by chatting, exploring the map, and asking about the ones that interest you. It only takes a moment.',
      },
      workspace: {
        title: 'Your workspace',
        description:
          'Three panels work together: the chat on the left, the map top-right, and trial details bottom-right. As you chat, the map and details stay in sync. Let us walk through each.',
      },
      message: {
        title: 'Start with a message',
        description:
          'Describe your situation in plain language, for example your cancer type, stage, and city. The assistant asks follow-up questions and finds matching trials.',
      },
      answer: {
        title: 'Reading the answer',
        description:
          'Each trial an answer mentions shows up as a small green label with its name, like the one in the highlighted answer. Click a label to find that trial on the map, or hover over it for a preview. Underlined medical terms show a plain-language definition on hover.',
      },
      askAi: {
        title: 'Ask about anything',
        description:
          'Highlight any text in an answer and an Ask AI button appears, so you can ask the assistant to explain or expand on it in a follow-up.',
      },
      feedback: {
        title: 'Tell us how it did',
        description:
          'Rate each answer with a thumbs up or down. You can add a comment or suggest trials the assistant missed, which helps us keep improving it.',
      },
      map: {
        title: 'See trials on the map',
        description:
          'Matching trial sites appear as pins as the conversation narrows things down. Coverage spans trial sites across Canada.',
      },
      details: {
        title: 'Trial details',
        description:
          'Click any pin to see that trial here: its phase, eligibility, locations, and a link to the official page.',
      },
      officialPage: {
        title: 'Open the official page',
        description:
          'This opens the trial on the Cancer Trials Canada website, where you can read the full listing and find out how to get in touch.',
      },
      addToChat: {
        title: 'Ask about a trial',
        description:
          'Curious about a specific trial? Add it to your chat with this button, then ask the assistant anything about it.',
      },
      addedTrials: {
        title: 'Your added trials',
        description:
          'Trials you add show up as small labels at the top of the message box, so the assistant knows which ones you are asking about. Remove any of them with the × when you no longer need it.',
      },
      mobileSearch: {
        title: 'Your search',
        description:
          'This line sums up what you are looking for. Tap it any time to open the chat and refine your search.',
      },
      mobileAnswer: {
        title: 'Reading the answer',
        description:
          'Each trial an answer mentions shows up as a small green label with its name, like the highlighted one. Tap a label to see that trial on the map, with its card ready to open.',
      },
      mobileResize: {
        title: 'Make room',
        description:
          'Drag this handle to make the chat bigger or smaller, or tap it to tuck the chat away and see the whole map.',
      },
      mobileCards: {
        title: 'Swipe through trials',
        description:
          'Matching trials appear as cards. Swipe left or right to move between them and the map follows.',
      },
      mobileOpenTrial: {
        title: 'Open a trial',
        description: 'Tap the highlighted card, or swipe it up, to open the full trial.',
      },
      mobileDetails: {
        title: 'Trial details',
        description:
          'Everything about the trial in one place: its status, who can join and where it runs. The bar at the bottom lets you ask about it, save it or contact the team. Swipe down to close.',
      },
      mobileFinish: {
        title: "You're all set",
        description:
          'Start by describing your situation in the chat. You can reopen this tour anytime from the menu.',
      },
      finish: {
        title: "You're all set",
        description:
          'That is the whole tour. Start by describing your situation in the chat, and the map and trial details will follow along. You can reopen this tour anytime from the help button up top.',
      },
    },
  },
  notFound: {
    eyebrow: "You've wandered off",
    title: "You're not in the right place",
    action: 'Take me back',
  },
  footer: {
    terms: 'Terms of Use',
    oicrTerms: 'OICR Terms and Conditions',
    oicrPrivacy: 'OICR Privacy Statement',
  },
};

export default en;
