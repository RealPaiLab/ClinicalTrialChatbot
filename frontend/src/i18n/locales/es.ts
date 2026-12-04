import type en from './en';

const es = {
  app: {
    tagline: 'Navegador y mapa de ensayos clínicos sobre el cáncer',
    preRelease: 'Versión preliminar',
  },
  header: {
    takeTour: 'Hacer el recorrido',
    switchToLight: 'Cambiar al tema claro',
    switchToDark: 'Cambiar al tema oscuro',
    savedTrials: 'Ensayos guardados',
    language: 'Idioma',
    useEnglish: 'Usar inglés',
  },
  auth: {
    signIn: 'Iniciar sesión',
    signOut: 'Cerrar sesión',
    createAccount: 'Crear cuenta',
    account: 'Cuenta',
    title: 'Inicia sesión en {{agent}}',
    description: 'La cuenta es opcional. Puedes seguir usando {{agent}} sin una.',
    name: 'Nombre',
    email: 'Correo electrónico',
    password: 'Contraseña',
    passwordHint: 'Al menos {{min}} caracteres',
    or: 'o',
    continueWith: 'Continuar con {{provider}}',
    comingSoon: 'Próximamente',
    continueAnonymously: 'Continuar de forma anónima',
    prompt: {
      title: '¿Quieres iniciar sesión?',
      description:
        'La cuenta es opcional. Puedes iniciar sesión ahora o seguir conversando con {{agent}} de forma anónima.',
    },
    errors: {
      invalidCredentials: 'El correo electrónico o la contraseña son incorrectos.',
      emailTaken: 'Ya existe una cuenta con este correo electrónico.',
      invalidEmail: 'Introduce un correo electrónico válido.',
      passwordTooShort: 'La contraseña es demasiado corta.',
      passwordTooLong: 'La contraseña es demasiado larga.',
      tooManyAttempts: 'Demasiados intentos. Espera un momento y vuelve a intentarlo.',
      generic: 'Algo salió mal. Inténtalo de nuevo.',
    },
  },
  languageGate: {
    title: 'Elija su idioma',
    description:
      'La aplicación y los detalles de los ensayos se mostrarán en este idioma. Puede cambiarlo cuando quiera desde la cabecera.',
  },
  chat: {
    newConversation: 'Nueva conversación',
    placeholder: 'Describa su situación o pregunte por un ensayo...',
    sendHint: 'Entrar para enviar',
    starter:
      'Hola, soy {{agent}}. Ayudo a las personas a encontrar ensayos clínicos oncológicos en todo Canadá. ¿En qué puedo ayudarle hoy?',
    disclaimer:
      '{{agent}} es una IA y puede equivocarse. Confirme siempre los detalles con su equipo médico y no comparta información personal.',
    askAiHint: 'Cómo obtener la explicación de un término',
    askAiHintBody:
      '¿No entiende una palabra? <mark>Resáltela</mark> en la conversación y haga clic en el botón <ask>Preguntar a la IA</ask> que aparece; {{agent}} se la explicará.',
    askAi: 'Preguntar a la IA',
    removeFromContext: 'Quitar {{trialRef}} del contexto',
    showOnMap: 'Mostrar {{title}} en el mapa',
    showTrialsOnMap_one: 'Mostrar {{count}} ensayo en el mapa',
    showTrialsOnMap_other: 'Mostrar {{count}} ensayos en el mapa',
    trialsOnMap: 'En el mapa',
    findMore: 'Buscar similares',
    findMorePrompt: 'Buscar más ensayos como estos.',
    contextTrials: '{{count}} ensayos',
    definition: 'Definición: {{definition}}',
    send: 'Enviar',
  },
  searching: {
    trials: 'Buscando ensayos clínicos oncológicos…',
    criteria: 'Comparando sus datos con los criterios de elegibilidad…',
    sites: 'Revisando centros que reclutan cerca de usted…',
    phases: 'Revisando las fases y los tratamientos de los ensayos…',
    gathering: 'Reuniendo los ensayos más relevantes…',
  },
  feedback: {
    removeNct: 'Quitar {{nct}}',
    failed: 'No se pudo enviar su opinión. Inténtelo de nuevo.',
    helpful: 'Útil',
    notHelpful: 'No útil',
    commentPlaceholder: 'Comentario (opcional)',
    nctPlaceholder: 'NCT que el agente debería haber usado',
    nctHint: 'Pulse Entrar para añadir cada número NCT.',
    submit: 'Enviar',
    submitted: 'Gracias por su comentario',
  },
  errors: {
    rateLimited: 'Está enviando mensajes demasiado rápido. Espere un momento e inténtelo de nuevo.',
    rateLimitedRetry:
      'Está enviando mensajes demasiado rápido. Espere {{seconds}} s e inténtelo de nuevo.',
    unavailable: 'El asistente no está disponible temporalmente. Inténtelo de nuevo en breve.',
    serverError: 'Algo salió mal de nuestro lado. Inténtelo de nuevo en un momento.',
    network: 'No se pudo conectar con el servidor. Revise su conexión e inténtelo de nuevo.',
    usageLimit:
      'Esta conversación alcanzó su límite de procesamiento. Comience un mensaje nuevo, por favor.',
    modelError: 'No pude completar esa solicitud. Intente reformularla.',
    turnstileFailed:
      'No pudimos verificar que sea una persona. Actualice la página e inténtelo de nuevo.',
    generic: 'Algo salió mal. Inténtelo de nuevo.',
    messageTooLong:
      'Su mensaje es demasiado largo. Manténgalo por debajo de {{limit}} caracteres e inténtelo de nuevo.',
  },
  mobile: {
    menu: 'Menú',
    ask: 'Preguntar',
    backToMap: 'Volver al mapa',
    searchPrompt: 'Cuénteme su situación para encontrar ensayos',
    chatPeek: 'Pregunte sobre estos ensayos',
    resizeChat: 'Arrastre para cambiar el tamaño del chat',
    save: 'Guardar',
    contact: 'Contactar',
    listing: 'Ficha',
    aboutAnswers: 'Sobre estas respuestas',
    theme: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
  },
  map: {
    trialCount_one: '{{count}} ensayo',
    trialCount_other: '{{count}} ensayos',
    history: 'Historial de resultados',
    historyEmpty:
      'Cada respuesta que encuentra ensayos aparece aquí, para volver a mostrar sus ensayos en el mapa.',
    historyAnswer: 'Respuesta {{index}}',
    coverageNotice: 'La cobertura incluye centros de ensayos clínicos en todo Canadá.',
    emptyHint: 'Los ensayos aparecerán aquí a medida que converse.',
  },
  status: {
    recruiting: 'Reclutando',
    openingSoon: 'Próxima apertura',
  },
  summary: {
    emptyTitle: 'Ningún ensayo seleccionado',
    emptyDescription:
      'Seleccione un ensayo en el mapa o toque una cita en la conversación para ver sus detalles.',
    trialDetails: 'Detalles del ensayo',
    showFullTitle: 'Mostrar el título completo',
    showLess: 'Mostrar menos',
    showMore: 'Mostrar {{n}} más',
    status: 'Estado',
    cancerType: 'Tipo de cáncer',
    phase: 'Fase',
    treatment: 'Tratamiento',
    province: 'Provincia',
    city: 'Ciudad',
    whoCanJoin: 'Quién puede participar',
    whoCannotJoin: 'Quién no puede participar',
    machineNotice:
      'Traducción automática sin revisar. Consulte el original en inglés para todo lo relacionado con la elegibilidad.',
    unavailableNotice:
      'La traducción no está disponible temporalmente. Se muestra el original en inglés.',
    askAbout: 'Preguntar a {{agent}} sobre este ensayo',
    addedToChat: 'Añadido a su conversación',
    addedToChatHint: 'Añadido, pregunte a {{agent}} lo que quiera',
    viewOn: 'Ver en {{registry}}',
    age: 'Edad',
    close: 'Cerrar',
  },
  contact: {
    cta: 'Contactar al equipo de investigación',
    title: 'Contactar al equipo de investigación',
    sitePrompt: '¿A qué centro desea contactar?',
    noContactsAtSite: 'Sin contacto registrado',
    contactsAt: 'Contactos en {{site}}',
    changeSite: 'Elegir otro centro',
    adviceTitle: 'Hable primero con su propio equipo médico',
    adviceBody:
      'Su oncólogo o su enfermera conoce su historial y puede decirle si vale la pena considerar un ensayo. Los coordinadores de investigación responden preguntas sobre el estudio, pero no pueden asesorarle sobre su atención médica.',
    email: 'Enviar un correo electrónico',
    showPhone: 'Mostrar el número de teléfono',
    phoneExtension: 'ext. {{ext}}',
    unnamed: 'Contacto del estudio',
    emptyBody:
      'No hay datos de contacto disponibles para este ensayo. La página del ensayo en su registro puede indicar otra forma de comunicarse.',
    loadError: 'No se pudieron cargar los datos de contacto. Inténtelo de nuevo.',
  },
  bookmarks: {
    title: 'Ensayos guardados',
    description: 'Los ensayos que guardó. Permanecen en este dispositivo hasta que los quite.',
    emptyTitle: 'Nada guardado todavía',
    emptyHint: 'Abra un ensayo y toque el icono de marcador para conservarlo aquí para después.',
    exportAll: 'Exportar todo en PDF',
    exportOne: 'Exportar este ensayo en PDF',
    remove: 'Quitar de los ensayos guardados',
    add: 'Guardar este ensayo',
    added: 'Guardado',
    unavailable: 'Detalles no disponibles en este momento',
    close: 'Cerrar los ensayos guardados',
  },
  history: {
    open: 'Conversaciones anteriores',
    title: 'Conversaciones anteriores',
    emptyTitle: 'Aún no hay conversaciones',
    emptyHint: 'Aquí aparecen las conversaciones que tengas con la sesión iniciada.',
    untitled: 'Conversación sin título',
    delete: 'Eliminar conversación',
    confirmDelete: 'Eliminar',
    cancel: 'Cancelar',
    failed: 'Algo salió mal. Inténtalo de nuevo.',
    close: 'Cerrar conversaciones anteriores',
  },
  export: {
    preparing: 'Creando su PDF',
    ready: 'Su PDF se está descargando',
    failed: 'No se pudo crear el PDF',
    failedHint: 'Inténtelo de nuevo y avísenos si sigue fallando.',
  },
  data: {
    lastUpdated: 'Datos actualizados el {{date}}',
    notYet: 'todavía no',
    shortNotice: 'Los datos reflejan el estado en la última actualización.',
    detailedNotice:
      'Los datos de los ensayos se actualizaron por última vez el {{date}} y pueden estar desactualizados. Consulte a su equipo médico para más detalles.',
  },
  tour: {
    next: 'Siguiente',
    back: 'Atrás',
    done: 'Listo',
    steps: {
      welcome: {
        title: 'Le damos la bienvenida a {{agent}}',
        description:
          'Este breve recorrido le muestra cómo encontrar ensayos clínicos oncológicos conversando, explorando el mapa y preguntando por los que le interesen. Solo toma un momento.',
      },
      workspace: {
        title: 'Su espacio de trabajo',
        description:
          'Tres paneles trabajan juntos: la conversación a la izquierda, el mapa arriba a la derecha y los detalles del ensayo abajo a la derecha. Mientras conversa, el mapa y los detalles se mantienen sincronizados. Veamos cada uno.',
      },
      message: {
        title: 'Empiece con un mensaje',
        description:
          'Describa su situación con palabras sencillas, por ejemplo su tipo de cáncer, la etapa y su ciudad. El asistente hace preguntas de seguimiento y encuentra los ensayos que coinciden.',
      },
      answer: {
        title: 'Leer la respuesta',
        description:
          'Cada ensayo que menciona una respuesta aparece como una pequeña etiqueta verde con su nombre, como la de la respuesta resaltada. Haga clic en una etiqueta para ubicar ese ensayo en el mapa, o pase el cursor sobre ella para ver un resumen. Los términos médicos subrayados muestran una definición sencilla al pasar el cursor.',
      },
      askAi: {
        title: 'Pregunte lo que quiera',
        description:
          'Resalte cualquier texto de una respuesta y aparecerá un botón Preguntar a la IA, para que pida al asistente que lo explique o lo amplíe.',
      },
      feedback: {
        title: 'Cuéntenos qué tal estuvo',
        description:
          'Valore cada respuesta con un pulgar arriba o abajo. Puede añadir un comentario o sugerir ensayos que el asistente pasó por alto, lo que nos ayuda a mejorarlo.',
      },
      map: {
        title: 'Ver los ensayos en el mapa',
        description:
          'Los centros de los ensayos que coinciden aparecen como marcadores a medida que la conversación afina la búsqueda. La cobertura abarca centros de ensayos en todo Canadá.',
      },
      details: {
        title: 'Detalles del ensayo',
        description:
          'Haga clic en cualquier marcador para ver ese ensayo aquí: su fase, la elegibilidad, las ubicaciones y un enlace a la página oficial.',
      },
      officialPage: {
        title: 'Abrir la página oficial',
        description:
          'Esto abre el ensayo en el sitio de Cancer Trials Canada, donde puede leer la ficha completa y saber cómo ponerse en contacto.',
      },
      addToChat: {
        title: 'Preguntar por un ensayo',
        description:
          '¿Le interesa un ensayo concreto? Añádalo a su conversación con este botón y pregunte al asistente lo que quiera sobre él.',
      },
      addedTrials: {
        title: 'Sus ensayos añadidos',
        description:
          'Los ensayos que añade aparecen como pequeñas etiquetas en la parte superior del cuadro de mensaje, para que el asistente sepa por cuáles pregunta. Quite cualquiera de ellos con la × cuando ya no lo necesite.',
      },
      mobileSearch: {
        title: 'Su búsqueda',
        description:
          'Esta línea resume lo que busca. Tóquela en cualquier momento para abrir el chat y afinar su búsqueda.',
      },
      mobileAnswer: {
        title: 'Leer la respuesta',
        description:
          'Cada ensayo que menciona una respuesta aparece como una pequeña etiqueta verde con su nombre, como la resaltada. Toque una etiqueta para ver ese ensayo en el mapa, con su tarjeta lista para abrir.',
      },
      mobileResize: {
        title: 'Hacer espacio',
        description:
          'Arrastre este control para agrandar o reducir el chat, o tóquelo para ocultar el chat y ver todo el mapa.',
      },
      mobileCards: {
        title: 'Deslice entre ensayos',
        description:
          'Los ensayos que coinciden aparecen como tarjetas. Deslice a la izquierda o a la derecha para pasar de uno a otro y el mapa lo sigue.',
      },
      mobileOpenTrial: {
        title: 'Abrir un ensayo',
        description:
          'Toque la tarjeta resaltada, o deslícela hacia arriba, para abrir el ensayo completo.',
      },
      mobileDetails: {
        title: 'Detalles del ensayo',
        description:
          'Todo sobre el ensayo en un solo lugar: su estado, quién puede participar y dónde se realiza. La barra inferior le permite preguntar sobre él, guardarlo o contactar al equipo. Deslice hacia abajo para cerrar.',
      },
      mobileFinish: {
        title: 'Todo listo',
        description:
          'Empiece describiendo su situación en el chat. Puede volver a abrir esta guía en cualquier momento desde el menú.',
      },
      finish: {
        title: 'Todo listo',
        description:
          'Ese es todo el recorrido. Empiece describiendo su situación en la conversación, y el mapa y los detalles del ensayo le seguirán. Puede volver a abrir este recorrido cuando quiera desde el botón de ayuda de arriba.',
      },
    },
  },
  notFound: {
    eyebrow: 'Se ha desviado',
    title: 'No está en el lugar correcto',
    action: 'Llévame de vuelta',
  },
  footer: {
    terms: 'Condiciones de uso',
    oicrTerms: 'Términos y condiciones del OICR',
    oicrPrivacy: 'Declaración de privacidad del OICR',
  },
} satisfies typeof en;

export default es;
