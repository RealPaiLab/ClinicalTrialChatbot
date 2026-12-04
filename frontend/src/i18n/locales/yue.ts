import type en from './en';

const yue = {
  app: {
    tagline: '癌症臨床試驗導航同地圖',
    preRelease: '預發佈版本',
  },
  header: {
    takeTour: '睇下導覽',
    switchToLight: '轉做淺色主題',
    switchToDark: '轉做深色主題',
    savedTrials: '儲低咗嘅試驗',
    language: '語言',
    useEnglish: '用英文',
  },
  auth: {
    signIn: '登入',
    signOut: '登出',
    createAccount: '建立帳戶',
    account: '帳戶',
    title: '登入 {{agent}}',
    description: '帳戶係可選嘅。唔登入都可以繼續用 {{agent}}。',
    name: '名稱',
    email: '電郵',
    password: '密碼',
    passwordHint: '最少 {{min}} 個字元',
    or: '或',
    continueWith: '用 {{provider}} 繼續',
    comingSoon: '即將推出',
    continueAnonymously: '匿名繼續',
    prompt: {
      title: '想唔想登入？',
      description: '帳戶係可選嘅。你可以而家登入，或者繼續匿名同 {{agent}} 傾偈。',
    },
    errors: {
      invalidCredentials: '電郵或者密碼唔啱。',
      emailTaken: '呢個電郵已經有帳戶。',
      invalidEmail: '請輸入有效嘅電郵地址。',
      passwordTooShort: '密碼太短。',
      passwordTooLong: '密碼太長。',
      tooManyAttempts: '試得太多次，請等一陣再試。',
      generic: '出咗問題，請再試一次。',
    },
  },
  languageGate: {
    title: '揀你嘅語言',
    description: '應用程式同試驗詳情會用呢個語言顯示。你隨時可以喺上面嘅標題列改。',
  },
  chat: {
    newConversation: '新對話',
    placeholder: '講下你嘅情況，或者問下某個試驗……',
    sendHint: '撳 Enter 就send',
    starter: '你好，我係 {{agent}}。我幫人搵加拿大各地嘅癌症臨床試驗。今日有咩可以幫到你？',
    disclaimer:
      '{{agent}} 係人工智能，可能會出錯。任何細節都請同你嘅醫療團隊確認，亦唔好分享個人資料。',
    askAiHint: '點樣攞一個詞語嘅解釋',
    askAiHintBody:
      '有字唔明？喺對話入面<mark>螢光標示</mark>佢，然後撳出現嘅<ask>問下 AI</ask>掣，{{agent}} 就會解釋畀你聽。',
    askAi: '問下 AI',
    removeFromContext: '將 {{trialRef}} 由上下文移走',
    showOnMap: '喺地圖顯示 {{title}}',
    showTrialsOnMap_one: '喺地圖顯示 {{count}} 個試驗',
    showTrialsOnMap_other: '喺地圖顯示 {{count}} 個試驗',
    trialsOnMap: '已經喺地圖上',
    findMore: '搵類似嘅試驗',
    findMorePrompt: '搵多啲類似嘅試驗。',
    contextTrials: '{{count}} 個試驗',
    definition: '定義：{{definition}}',
    send: 'send出',
  },
  searching: {
    trials: '搵緊癌症臨床試驗……',
    criteria: '拎緊你嘅資料同參加條件對比……',
    sites: '睇緊你附近仲招緊人嘅中心……',
    phases: '睇緊試驗嘅階段同治療方式……',
    gathering: '執緊最啱你嘅試驗……',
  },
  feedback: {
    removeNct: '移除 {{nct}}',
    failed: '你嘅意見傳送唔到，請再試一次。',
    helpful: '有幫助',
    notHelpful: '冇幫助',
    commentPlaceholder: '意見（可以唔填）',
    nctPlaceholder: '助手本應用嘅 NCT 編號',
    nctHint: '撳 Enter 逐個加 NCT 編號。',
    submit: '交出',
    submitted: '多謝你嘅意見',
  },
  errors: {
    rateLimited: '你send得太密喇。等陣先再試。',
    rateLimitedRetry: '你send得太密喇。等 {{seconds}} 秒先再試。',
    unavailable: '助手暫時用唔到，遲啲再試。',
    serverError: '我哋呢邊出咗啲問題，遲啲再試。',
    network: '連唔到伺服器。檢查下你嘅網絡再試。',
    usageLimit: '呢個對話已經到咗處理上限，請開一條新訊息。',
    modelError: '我做唔到呢個要求，試下換個講法。',
    turnstileFailed: '我哋確認唔到你係真人。請重新整理個頁面再試。',
    generic: '出咗啲問題，再試多次。',
    messageTooLong: '你嘅訊息太長喇。請控制喺 {{limit}} 個字以內再試。',
  },
  mobile: {
    menu: '選單',
    ask: '問',
    backToMap: '返回地圖',
    searchPrompt: '話我知你嘅情況，幫你搵臨床試驗',
    chatPeek: '問下呢啲試驗',
    resizeChat: '拖動嚟調整傾偈視窗大細',
    save: '收藏',
    contact: '聯絡',
    listing: '詳情頁',
    aboutAnswers: '關於呢啲回答',
    theme: '主題',
    themeLight: '淺色',
    themeDark: '深色',
  },
  map: {
    trialCount_one: '{{count}} 個臨床試驗',
    trialCount_other: '{{count}} 個臨床試驗',
    history: '結果紀錄',
    historyEmpty: '每個搵到試驗嘅回覆都會列喺呢度，方便你將佢嘅試驗再放返上地圖。',
    historyAnswer: '回覆 {{index}}',
    coverageNotice: '覆蓋範圍包括加拿大各地嘅試驗中心。',
    emptyHint: '傾落去，試驗就會喺呢度出現。',
  },
  status: {
    recruiting: '招募緊',
    openingSoon: '就快開放',
  },
  summary: {
    emptyTitle: '未揀試驗',
    emptyDescription: '喺地圖揀個試驗，或者撳對話入面嘅引用，就可以睇詳情。',
    trialDetails: '試驗詳情',
    showFullTitle: '睇晒成個標題',
    showLess: '收埋',
    showMore: '再睇多 {{n}} 項',
    status: '狀態',
    cancerType: '癌症類型',
    phase: '階段',
    treatment: '治療',
    province: '省份',
    city: '城市',
    whoCanJoin: '邊個可以參加',
    whoCannotJoin: '邊個唔可以參加',
    machineNotice: '呢啲內容係自動翻譯，未經審核。凡係影響參加資格嘅內容，請以英文原文為準。',
    unavailableNotice: '翻譯暫時用唔到，而家顯示緊英文原文。',
    askAbout: '問下 {{agent}} 關於呢個試驗',
    addedToChat: '已經加咗入你嘅對話',
    addedToChatHint: '加咗喇，可以問 {{agent}} 任何嘢',
    viewOn: '喺 {{registry}} 上面睇',
    age: '年齡',
    close: '閂咗佢',
  },
  contact: {
    cta: '聯絡研究團隊',
    title: '聯絡研究團隊',
    sitePrompt: '你想聯絡邊個研究中心？',
    noContactsAtSite: '冇提供聯絡人',
    contactsAt: '{{site}} 嘅聯絡人',
    changeSite: '揀第個研究中心',
    adviceTitle: '請先同你自己嘅醫療團隊傾',
    adviceBody:
      '你嘅腫瘤科醫生或者護士清楚你嘅病歷，可以話你知一個臨床試驗值唔值得考慮。研究協調員可以解答關於研究本身嘅問題，但係唔可以就你嘅治療畀意見。',
    email: '發電郵',
    showPhone: '顯示電話號碼',
    phoneExtension: '分機 {{ext}}',
    unnamed: '研究聯絡人',
    emptyBody: '呢個臨床試驗暫時冇聯絡資料。試驗喺登記網站上面嘅頁面可能有其他聯絡方法。',
    loadError: '載入唔到聯絡資料，請再試一次。',
  },
  bookmarks: {
    title: '儲低咗嘅試驗',
    description: '你儲低嘅試驗。除非你自己刪走，唔然會一直留喺呢部機。',
    emptyTitle: '未儲低任何嘢',
    emptyHint: '打開一個試驗，撳書籤圖示就可以儲喺呢度。',
    exportAll: '全部匯出做 PDF',
    exportOne: '將呢個試驗匯出做 PDF',
    remove: '由儲低咗嘅試驗度移走',
    add: '儲低呢個試驗',
    added: '已儲低',
    unavailable: '而家攞唔到詳情',
    close: '閂咗儲低嘅試驗',
  },
  history: {
    open: '以往對話',
    title: '以往對話',
    emptyTitle: '暫時未有對話',
    emptyHint: '登入期間嘅對話會喺呢度顯示。',
    untitled: '未命名對話',
    delete: '刪除對話',
    confirmDelete: '刪除',
    cancel: '取消',
    failed: '出咗啲問題，請再試一次。',
    close: '關閉以往對話',
  },
  export: {
    preparing: '整緊你嘅 PDF',
    ready: '你嘅 PDF 下載緊',
    failed: '整唔到個 PDF',
    failedHint: '再試多次；如果一直唔得，話我哋知。',
  },
  data: {
    lastUpdated: '資料最後更新於 {{date}}',
    notYet: '未有',
    shortNotice: '資料反映最後一次更新嗰陣嘅狀態。',
    detailedNotice: '試驗資料最後更新於 {{date}}，可能已經過時。詳情請問下你嘅醫療團隊。',
  },
  tour: {
    next: '下一步',
    back: '上一步',
    done: '搞掂',
    steps: {
      welcome: {
        title: '歡迎使用 {{agent}}',
        description:
          '呢個簡短導覽會話畀你知點樣傾偈搵癌症臨床試驗、睇地圖，同埋問你有興趣嘅試驗。好快就睇完。',
      },
      workspace: {
        title: '你嘅工作區',
        description:
          '三個版面一齊運作：左邊係對話，右上係地圖，右下係試驗詳情。你傾落去，地圖同詳情會跟住更新。我哋逐個講。',
      },
      message: {
        title: '由一條訊息開始',
        description:
          '用平時講嘢嘅方式講你嘅情況，例如癌症類型、期數同你住嘅城市。助手會追問，再搵啱你嘅試驗。',
      },
      answer: {
        title: '睇個答案',
        description:
          '答案提到嘅每個試驗都會顯示成一個寫住試驗名嘅綠色小標籤，好似標示咗嘅答案入面咁。撳標籤就會喺地圖搵到嗰個試驗，游標放上去就有預覽。有底線嘅醫學名詞，游標放上去會顯示簡單解釋。',
      },
      askAi: {
        title: '想問乜都得',
        description:
          '喺答案入面螢光標示任何文字，就會出現「問下 AI」掣，你可以叫助手再解釋或者講深入啲。',
      },
      feedback: {
        title: '講下做得點',
        description:
          '用讚好或者踩落嚟評價每個答案。你仲可以寫意見，或者補充助手漏咗嘅試驗，幫我哋做得更好。',
      },
      map: {
        title: '喺地圖睇試驗',
        description:
          '傾落去範圍收窄，啱你嘅試驗中心就會以圖釘形式出現。覆蓋範圍遍及加拿大各地嘅試驗中心。',
      },
      details: {
        title: '試驗詳情',
        description: '撳任何一個圖釘，就可以喺呢度睇嗰個試驗：階段、參加條件、地點同官方頁面連結。',
      },
      officialPage: {
        title: '打開官方頁面',
        description:
          '呢度會喺 Cancer Trials Canada 網站打開個試驗，你可以睇晒成份資料，亦知道點樣聯絡。',
      },
      addToChat: {
        title: '問下某個試驗',
        description: '對某個試驗有興趣？撳呢個掣加入對話，然後問助手任何關於佢嘅嘢。',
      },
      addedTrials: {
        title: '你加咗嘅試驗',
        description:
          '你加咗嘅試驗會以小標籤顯示喺訊息框頂部，等助手知道你問緊邊啲試驗。唔使嘅時候撳 × 就移走。',
      },
      mobileSearch: {
        title: '你嘅搜尋',
        description: '呢一行總結咗你想搵乜。隨時㩒一下就可以打開傾偈，再調整搜尋。',
      },
      mobileAnswer: {
        title: '睇回答',
        description:
          '答案提到嘅每個試驗都會顯示成一個寫住試驗名嘅綠色小標籤，好似標示咗嗰個咁。撳標籤就可以喺地圖上睇到嗰個試驗，佢張卡片亦會準備好俾你打開。',
      },
      mobileResize: {
        title: '騰出空間',
        description: '拖動呢個把手可以放大或縮細傾偈視窗，㩒一下就可以收埋傾偈，睇晒成張地圖。',
      },
      mobileCards: {
        title: '碌下試驗',
        description: '啱你嘅試驗會以卡片顯示。向左或向右掃就可以轉試驗，地圖會跟住郁。',
      },
      mobileOpenTrial: {
        title: '打開試驗',
        description: '㩒一下亮咗嘅卡片，或者向上掃，就可以打開完整試驗資料。',
      },
      mobileDetails: {
        title: '試驗詳情',
        description:
          '試驗嘅所有資料都喺度：狀態、邊個可以參加同喺邊度進行。底部嘅欄可以用嚟發問、收藏或者聯絡研究團隊。向下掃就可以閂返。',
      },
      mobileFinish: {
        title: '準備好喇',
        description: '先喺傾偈度講下你嘅情況。你隨時都可以喺選單重新打開呢個導覽。',
      },
      finish: {
        title: '一切準備好',
        description:
          '導覽到呢度完。先喺對話講下你嘅情況，地圖同試驗詳情就會跟住嚟。你隨時可以撳上面嘅幫助掣再睇一次。',
      },
    },
  },
  notFound: {
    eyebrow: '你行錯咗路',
    title: '你唔係喺啱嘅地方',
    action: '帶我返去',
  },
  footer: {
    terms: '使用條款',
    oicrTerms: 'OICR 條款及細則',
    oicrPrivacy: 'OICR 私隱聲明',
  },
} satisfies typeof en;

export default yue;
