const teaRecordTypes = [
  {
    id: "lesson",
    name: "おけいこ",
    color: "#7c8d62",
    summary: "先生や先輩に習った稽古の記録です。",
    uiHint: "先生、稽古内容、扱った点前や作法が自然に残せます。",
    suggestions: ["講師の先生", "稽古の内容", "扱った道具", "服装", "次回の課題"],
    dynamicFields: [
      { key: "teacher", label: "講師の先生", type: "datalist", optionsKey: "teachers", placeholder: "例: ○○先生" },
      {
        key: "temae",
        label: "扱った点前・作法",
        type: "checkboxes",
        options: ["盆略点前", "薄茶平点前", "濃茶点前", "運び点前", "棚点前", "炭手前", "茶箱", "立礼", "客作法", "拝見", "灰形・炭組", "花月"],
      },
      { key: "utensils", label: "使った道具", type: "text", placeholder: "茶碗、棗、茶杓、水指など" },
      { key: "kimono", label: "服装", type: "radio", options: ["着物", "洋服", "稽古着"] },
    ],
  },
  {
    id: "chakai",
    name: "茶会・初釜・茶事",
    color: "#b8995a",
    summary: "正式な席や初釜、茶会、茶事への参加や担当の記録です。",
    uiHint: "席の役割や季節の趣向、印象に残った設えを書きやすくします。",
    suggestions: ["会の種類", "役割", "印象に残った道具組", "季節のしつらえ", "お客様への気づき"],
    dynamicFields: [
      { key: "eventKind", label: "会の種類", type: "radio", options: ["初釜", "茶会", "茶事", "研究会", "特別行事"] },
      { key: "role", label: "自分の役割", type: "radio", options: ["亭主側", "半東", "客", "水屋", "お手伝い"] },
      { key: "theme", label: "趣向・季節感", type: "text", placeholder: "新春、七夕、炉開きなど" },
      { key: "specialUtensils", label: "印象に残った道具", type: "text", placeholder: "茶碗、掛物、花入、菓子器など" },
    ],
  },
  {
    id: "tearoom",
    name: "茶室での実践",
    color: "#8f6b52",
    summary: "実際の茶室で動いた日や、本番に近い実践の記録です。",
    uiHint: "導線や所作の安定感など、場ならではの記録を残せます。",
    suggestions: ["茶室名", "本番に近い動き", "困った場面", "動線の気づき", "設えの調整"],
    dynamicFields: [
      { key: "tearoomName", label: "茶室名", type: "text", placeholder: "例: 松風庵" },
      { key: "practiceFocus", label: "主に確かめたこと", type: "checkboxes", options: ["入退室", "お運び", "点前", "客応対", "水屋動線", "片付け"] },
      { key: "setting", label: "炉・風炉", type: "radio", options: ["炉", "風炉", "両方", "未設定"] },
      { key: "issue", label: "詰まりやすかった点", type: "text", placeholder: "戸の開け閉め、歩幅、道具の置き位置など" },
    ],
  },
  {
    id: "study",
    name: "座学・読書・講義",
    color: "#6f7f93",
    summary: "本や講義で学んだ内容を整理する記録です。",
    uiHint: "習った知識をあとで見返しやすい言葉で残せます。",
    suggestions: ["学んだテーマ", "資料名", "印象に残った言葉", "次に確かめたいこと"],
    dynamicFields: [
      { key: "studyTheme", label: "テーマ", type: "checkboxes", options: ["茶道の歴史", "道具", "懐石", "禅語・掛物", "季節のしつらえ", "作法の意味"] },
      { key: "source", label: "資料・本・講義名", type: "text", placeholder: "本の題名、講座名など" },
      { key: "importantWords", label: "印象に残った言葉", type: "text", placeholder: "短い言葉でメモ" },
    ],
  },
  {
    id: "selfPractice",
    name: "自主練",
    color: "#5f8770",
    summary: "自宅や一人での反復練習を残すための記録です。",
    uiHint: "短時間でも積み重ねが見えるようにしています。",
    suggestions: ["繰り返した所作", "回数", "動画で確認したか", "改善した点"],
    dynamicFields: [
      { key: "drill", label: "練習した内容", type: "checkboxes", options: ["袱紗さばき", "茶筅通し", "茶杓の扱い", "歩き方", "お辞儀", "客作法", "拝見"] },
      { key: "repeatCount", label: "回数", type: "text", placeholder: "例: 5回、20分繰り返し" },
      { key: "usedMirror", label: "確認方法", type: "radio", options: ["鏡で確認", "動画で確認", "感覚で確認", "未確認"] },
    ],
  },
  {
    id: "teaching",
    name: "人に教えた",
    color: "#976d7f",
    summary: "ご自身が教える立場になった日の記録です。",
    uiHint: "伝え方や相手のつまずきを次回につなげられます。",
    suggestions: ["相手", "伝えた内容", "相手が難しかった所", "自分の伝え方の工夫"],
    dynamicFields: [
      { key: "student", label: "相手のお名前", type: "text", placeholder: "生徒さんやお相手" },
      { key: "teachingTopic", label: "教えた内容", type: "checkboxes", options: ["割稽古", "盆略点前", "客作法", "道具の扱い", "茶室での動き", "礼法"] },
      { key: "studentState", label: "相手のご様子", type: "text", placeholder: "不安そう、楽しそう、手順で迷ったなど" },
    ],
  },
  {
    id: "preparation",
    name: "水屋・準備・片付け",
    color: "#8a7e67",
    summary: "道具の準備や水屋の動き、片付けの記録です。",
    uiHint: "見落としや段取りを整理しやすくします。",
    suggestions: ["準備したもの", "足りなかったもの", "動きやすかった流れ", "改善メモ"],
    dynamicFields: [
      { key: "prepTasks", label: "主な作業", type: "checkboxes", options: ["道具準備", "菓子準備", "湯の準備", "掃除", "片付け", "点検"] },
      { key: "missingItems", label: "足りなかったもの", type: "text", placeholder: "なければ空欄で可" },
      { key: "flow", label: "段取りの感想", type: "radio", options: ["とてもスムーズ", "だいたい順調", "少し慌てた", "大きく改善したい"] },
    ],
  },
  {
    id: "seasonTool",
    name: "道具・季節の覚え書き",
    color: "#6b8c8a",
    summary: "気になった道具や取り合わせ、季節のしつらえだけを残したい日に使えます。",
    uiHint: "学びと実践の中間にある、小さな気づきを気軽に残せます。",
    suggestions: ["道具名", "季節", "取り合わせ", "次に使ってみたい場面"],
    dynamicFields: [
      { key: "toolName", label: "道具名", type: "text", placeholder: "茶碗、掛物、花入など" },
      { key: "season", label: "季節", type: "radio", options: ["春", "夏", "秋", "冬", "新春"] },
      { key: "combination", label: "取り合わせ・印象", type: "text", placeholder: "取り合わせの美しさや気づき" },
    ],
  },
  {
    id: "other",
    name: "その他",
    color: "#85736a",
    summary: "どの分類にもきれいに収まらない学びや、ひとまず残しておきたい記録です。",
    uiHint: "迷った時は、まずここに残して大丈夫です。あとで見返して分かるように、内容と場面を短く書いておけます。",
    suggestions: ["何をしたか", "その場面", "印象に残ったこと", "次に確かめたいこと"],
    dynamicFields: [
      { key: "otherKind", label: "どんな記録か", type: "radio", options: ["気づき", "質問メモ", "見学", "道具メモ", "季節メモ", "その他"] },
      { key: "otherFocus", label: "主な内容", type: "text", placeholder: "例: 炉の所作、茶碗の拝見、掛物の取り合わせ" },
      { key: "otherScene", label: "場面", type: "text", placeholder: "例: 稽古後、茶会のあと、読書中、移動中" },
      { key: "otherTags", label: "関連する項目", type: "checkboxes", options: ["点前", "客作法", "道具", "茶室", "季節", "ことば", "所作"] },
    ],
  },
];

const helpKnowledge = [
  {
    keywords: ["袱紗", "ふくさ"],
    title: "袱紗さばき",
    lesson: "一般には、袱紗さばきは『順番を覚える』より『毎回同じ位置で始めて同じ高さで動かす』ほうが安定しやすいと言われます。右手と左手の受け渡し位置を一定にし、最初の三動作を止まりながら行うのが近道です。",
    advice: ["最初の三動作だけを3回続ける", "袱紗をたたむ位置を胸の前で揃える", "速さより順番と高さを優先する"],
    refs: ["裏千家公開ページの道具解説", "初心者向け稽古記事"],
  },
  {
    keywords: ["拝見"],
    title: "拝見",
    lesson: "一般には、拝見では『どこに置くか』『どの向きで返すか』を先に決めておくと迷いが減ると言われます。順番が曖昧なときは、道具を清める場面と拝見に出す場面を分けて覚えると整理しやすいです。",
    advice: ["道具を置く位置を先に決める", "返す向きを一言メモにする", "受け渡しの前に一呼吸おく"],
    refs: ["裏千家『薄茶のいただき方』", "裏千家初心者向け稽古記事"],
  },
  {
    keywords: ["客作法", "お客", "客"],
    title: "客作法",
    lesson: "一般には、客作法は『お辞儀』『茶碗を受ける』『回す』『いただく』の流れを一息でつなげると整いやすいと言われます。細かい順番が不安でも、茶碗を丁寧に扱うことを軸にすると崩れにくいです。",
    advice: ["茶碗を受けてから回すまでを通して練習", "お辞儀の深さを毎回そろえる", "回す回数と向きを短く書いておく"],
    refs: ["裏千家『薄茶のいただき方』"],
  },
  {
    keywords: ["盆略", "薄茶", "濃茶", "点前"],
    title: "点前の整理",
    lesson: "一般には、点前の違いは『共通する流れ』と『その点前だけで変わる所』に分けると覚えやすいと言われます。たとえば盆略点前と薄茶平点前なら、道具の扱いが変わる箇所だけを並べて比べると整理しやすいです。",
    advice: ["共通部分と違う部分を2列で書く", "次回は一種類だけを通して行う", "迷う箇所だけ先生に確認する"],
    refs: ["裏千家初心者向け稽古記事", "裏千家公開ページの修道解説"],
  },
  {
    keywords: ["炉", "風炉"],
    title: "炉と風炉",
    lesson: "一般には、炉と風炉は季節感だけでなく、道具の位置や体の向きの感覚も変わるので、『置き場所』『身体の向き』『拝見の流れ』の三つで比較すると整理しやすいと言われます。",
    advice: ["違いを三つだけ書き出す", "道具の置き場所を図にする", "今の季節側だけを先に固める"],
    refs: ["裏千家『風炉と炉』"],
  },
  {
    keywords: ["お辞儀", "歩き方", "姿勢"],
    title: "姿勢と所作",
    lesson: "一般には、所作は速さより『止まる間』と『上体の静かさ』で印象が整うと言われます。歩き方やお辞儀が不安なときは、手先よりも先に目線と背筋を意識すると落ち着いて見えやすいです。",
    advice: ["一動作ごとに一瞬止まる", "目線を落としすぎない", "肩とひじの力を抜いてから始める"],
    refs: ["裏千家公開ページの修道解説"],
  },
  {
    keywords: ["茶碗", "回す", "いただき方"],
    title: "茶碗の扱い",
    lesson: "一般には、茶碗の扱いは『受ける』『回す』『置く』の三点が乱れやすいです。ここが曖昧なときは、飲む流れ全体より、回す回数と置く位置だけ先に固定すると崩れにくくなります。",
    advice: ["回す回数を一つに決めて繰り返す", "置く位置を畳の縁との関係で覚える", "受ける前後のお辞儀を一続きで行う"],
    refs: ["裏千家『薄茶のいただき方』"],
  },
  {
    keywords: ["棗", "茶杓", "清め", "清める"],
    title: "棗と茶杓の扱い",
    lesson: "一般には、棗や茶杓で迷うときは『持ち替えの順番』より『清め終わりの形』を先に決めると整いやすいです。終わりの形が安定すると、その前の動きも揃いやすくなります。",
    advice: ["清め終わった形を1回静止して覚える", "持ち替えの直前だけを3回繰り返す", "道具を戻す位置を必ず同じにする"],
    refs: ["裏千家初心者向け稽古記事", "裏千家公開ページの道具解説"],
  },
  {
    keywords: ["位置", "置く", "置き", "定座"],
    title: "置き位置",
    lesson: "一般には、置き位置の迷いは『その場で考える』ほど増えやすいです。置きに迷うなら、畳の線や縁を基準にして、自分なりの目印を一つ決めたほうが早く安定します。",
    advice: ["畳の縁との距離を一つ決める", "定座だけを抜き出して練習する", "置いてから手を離すまでをゆっくり行う"],
    refs: ["裏千家公開ページの修道解説"],
  },
];

const storageKey = "tea-journal-records-v2";
const optionPrefix = "tea-journal-options-";
const unlockKey = "tea-journal-unlocked-v1";
const gateKeyword = "0307";
const maxPhotosPerEntry = 1;
const maxPhotoTotalBytes = 12 * 1024 * 1024;

const presetEntries = [
  {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    date: new Date().toISOString().slice(0, 10),
    type: "lesson",
    location: "お稽古場",
    people: "山本先生",
    duration: "1.5",
    confidence: 4,
    success: "帛紗さばきが前回より落ち着いてできました。",
    reflection: "棗を置く位置が少し迷いました。",
    notes: "薄茶平点前で、手の高さを上げすぎないことを教わりました。",
    questions: "拝見の順番がまだ少しあいまいです。",
    photos: [],
    dynamicValues: {
      teacher: "山本先生",
      temae: ["薄茶平点前", "客作法"],
      utensils: "青磁の茶碗、黒棗",
      kimono: "洋服",
    },
  },
  {
    id: crypto.randomUUID(),
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    date: new Date(Date.now() - 86400000 * 2).toISOString().slice(0, 10),
    type: "selfPractice",
    location: "自宅",
    people: "ひとり",
    duration: "0.5",
    confidence: 3,
    success: "お辞儀の角度を意識できました。",
    reflection: "袱紗さばきの順番がまだ不安です。",
    notes: "鏡で見ながら繰り返すと、姿勢のくせがわかりました。",
    questions: "袱紗さばきの最初のたたみ方をもう一度確認したいです。",
    photos: [],
    dynamicValues: {
      drill: ["袱紗さばき", "お辞儀"],
      repeatCount: "各5回ずつ",
      usedMirror: "鏡で確認",
    },
  },
];

const state = {
  currentMonth: new Date(),
  selectedDate: new Date().toISOString().slice(0, 10),
  selectedTypeId: teaRecordTypes[0].id,
  records: loadRecords(),
  editingId: null,
  draftPhotos: [],
  helperEntryId: null,
  mobileSection: null,
  isSaving: false,
  lastSaveFingerprint: null,
  lastSaveAt: 0,
  modalSavedFingerprint: null,
};

const els = {
  body: document.body,
  appShell: document.getElementById("app-shell"),
  accessGate: document.getElementById("access-gate"),
  gateInput: document.getElementById("gate-input"),
  gateSubmit: document.getElementById("gate-submit"),
  gateMessage: document.getElementById("gate-message"),
  mobileShortcuts: document.getElementById("mobile-shortcuts"),
  mobileActionBar: document.getElementById("mobile-action-bar"),
  calendarTitle: document.getElementById("calendar-title"),
  weekdayRow: document.getElementById("weekday-row"),
  calendarGrid: document.getElementById("calendar-grid"),
  selectedDateLabel: document.getElementById("selected-date-label"),
  selectedDayEntries: document.getElementById("selected-day-entries"),
  insightCard: document.getElementById("insight-card"),
  typeChipList: document.getElementById("type-chip-list"),
  typeDetailCard: document.getElementById("type-detail-card"),
  modal: document.getElementById("entry-modal"),
  modalModeLabel: document.getElementById("modal-mode-label"),
  modalTitle: document.getElementById("modal-title"),
  entryDate: document.getElementById("entry-date"),
  entryType: document.getElementById("entry-type"),
  entryLocation: document.getElementById("entry-location"),
  locationSuggestions: document.getElementById("location-suggestions"),
  entryPeople: document.getElementById("entry-people"),
  peopleSuggestions: document.getElementById("people-suggestions"),
  entryDuration: document.getElementById("entry-duration"),
  entryConfidence: document.getElementById("entry-confidence"),
  confidenceLabel: document.getElementById("confidence-label"),
  dynamicDescription: document.getElementById("dynamic-description"),
  dynamicFields: document.getElementById("dynamic-fields"),
  entrySuccess: document.getElementById("entry-success"),
  entryReflection: document.getElementById("entry-reflection"),
  entryNotes: document.getElementById("entry-notes"),
  entryQuestions: document.getElementById("entry-questions"),
  entryPhotos: document.getElementById("entry-photos"),
  photoMessage: document.getElementById("photo-message"),
  photoPreview: document.getElementById("photo-preview"),
  photoLightbox: document.getElementById("photo-lightbox"),
  lightboxImage: document.getElementById("lightbox-image"),
  saveEntry: document.getElementById("save-entry"),
  confidenceChoices: document.getElementById("confidence-choices"),
  entryTemplate: document.getElementById("entry-card-template"),
  searchInput: document.getElementById("search-input"),
  searchTypeFilter: document.getElementById("search-type-filter"),
  searchResults: document.getElementById("search-results"),
  monthReportTitle: document.getElementById("month-report-title"),
  monthReportSummary: document.getElementById("month-report-summary"),
  monthReportList: document.getElementById("month-report-list"),
  searchPanel: document.getElementById("search-panel"),
  monthReportPanel: document.getElementById("month-report-panel"),
  taxonomyPanel: document.getElementById("taxonomy-panel"),
  entryDialog: document.querySelector(".entry-dialog"),
};

function loadRecords() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) {
    localStorage.setItem(storageKey, JSON.stringify(presetEntries));
    seedInitialOptions(presetEntries);
    return presetEntries;
  }
  try {
    const parsed = JSON.parse(raw);
    seedInitialOptions(parsed);
    return parsed;
  } catch {
    localStorage.setItem(storageKey, JSON.stringify(presetEntries));
    seedInitialOptions(presetEntries);
    return presetEntries;
  }
}

function seedInitialOptions(records) {
  const teachers = new Set(getStoredOptions("teachers"));
  const locations = new Set(getStoredOptions("locations"));
  const people = new Set(getStoredOptions("people"));
  records.forEach((record) => {
    if (record.dynamicValues?.teacher) teachers.add(record.dynamicValues.teacher);
    if (record.location) locations.add(record.location);
    if (record.people) people.add(record.people);
  });
  localStorage.setItem(`${optionPrefix}teachers`, JSON.stringify([...teachers]));
  localStorage.setItem(`${optionPrefix}locations`, JSON.stringify([...locations]));
  localStorage.setItem(`${optionPrefix}people`, JSON.stringify([...people]));
}

function saveRecords() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state.records));
  } catch (error) {
    if (error?.name === "QuotaExceededError" || error?.name === "NS_ERROR_DOM_QUOTA_REACHED") {
      throw new Error("保存できる写真の量を超えました。写真を減らしてから、もう一度保存してください。");
    }
    throw error;
  }
}

function init() {
  setupAccessGate();
  renderWeekdays();
  populateTypeSelect();
  populateSearchTypeFilter();
  populateDurationSelect();
  renderTypeChips();
  refreshQuickSuggestions();
  syncConfidenceLabel();
  bindEvents();
  setModalDefaults(state.selectedDate);
  syncMobileSections();
  if (state.records.length) {
    state.helperEntryId = state.records[state.records.length - 1].id;
  }
  renderAll();
  registerServiceWorker();
}

function bindEvents() {
  document.getElementById("prev-month").addEventListener("click", () => changeMonth(-1));
  document.getElementById("next-month").addEventListener("click", () => changeMonth(1));
  document.getElementById("today-month").addEventListener("click", () => {
    state.currentMonth = new Date();
    state.selectedDate = new Date().toISOString().slice(0, 10);
    renderAll();
  });
  document.getElementById("open-entry-modal")?.addEventListener("click", () => openModal(state.selectedDate));
  document.getElementById("open-entry-modal-mobile").addEventListener("click", () => openModal(state.selectedDate));
  document.getElementById("quick-add").addEventListener("click", () => openModal(state.selectedDate));
  document.getElementById("jump-search").addEventListener("click", () => focusSection("search-panel"));
  document.getElementById("open-month-report").addEventListener("click", () => {
    focusSection("month-report-panel");
  });
  document.getElementById("jump-taxonomy").addEventListener("click", () => focusSection("taxonomy-panel"));
  document.getElementById("print-report").addEventListener("click", () => window.print());
  document.getElementById("close-modal").addEventListener("click", (event) => {
    event.preventDefault();
    closeDialog(els.modal);
  });
  document.getElementById("cancel-entry").addEventListener("click", (event) => {
    event.preventDefault();
    closeDialog(els.modal);
  });
  document.getElementById("save-entry").addEventListener("click", handleSaveEntry);
  document.getElementById("close-lightbox").addEventListener("click", () => els.photoLightbox.close());
  els.gateSubmit.addEventListener("click", unlockApp);
  els.gateInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") unlockApp();
  });
  els.entryType.addEventListener("change", () => renderDynamicFields());
  els.confidenceChoices?.addEventListener("click", handleConfidenceChoice);
  els.entryPhotos.addEventListener("change", handlePhotoSelection);
  els.entryLocation.addEventListener("input", refreshQuickSuggestions);
  els.entryPeople.addEventListener("input", refreshQuickSuggestions);
  els.entryDialog?.addEventListener("input", handleModalDraftChange);
  els.entryDialog?.addEventListener("change", handleModalDraftChange);
  els.searchInput.addEventListener("input", renderSearchResults);
  els.searchTypeFilter.addEventListener("change", renderSearchResults);
  window.addEventListener("resize", syncMobileSections);
}

function setupAccessGate() {
  const unlocked = sessionStorage.getItem(unlockKey) === "true";
  els.body.classList.toggle("is-locked", !unlocked);
  els.appShell.hidden = !unlocked;
  els.accessGate.hidden = unlocked;
  els.mobileActionBar.hidden = !unlocked;
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function getOptionalPanels() {
  return {
    "search-panel": els.searchPanel,
    "month-report-panel": els.monthReportPanel,
    "taxonomy-panel": els.taxonomyPanel,
  };
}

function syncMobileSections() {
  const panels = getOptionalPanels();
  const isMobile = isMobileViewport();

  Object.entries(panels).forEach(([id, panel]) => {
    if (!panel) return;
    panel.hidden = isMobile ? state.mobileSection !== id : false;
  });
}

function focusSection(sectionId) {
  if (isMobileViewport()) {
    state.mobileSection = sectionId;
    syncMobileSections();
  }
  getOptionalPanels()[sectionId]?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function unlockApp() {
  if (els.gateInput.value.trim() === gateKeyword) {
    sessionStorage.setItem(unlockKey, "true");
    els.body.classList.remove("is-locked");
    els.accessGate.hidden = true;
    els.appShell.hidden = false;
    els.mobileActionBar.hidden = false;
    els.gateMessage.textContent = "";
    return;
  }
  els.gateMessage.textContent = "合言葉が違うようです。";
}

function renderWeekdays() {
  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  els.weekdayRow.innerHTML = weekdays.map((day) => `<div class="weekday">${day}</div>`).join("");
}

function populateTypeSelect() {
  const options = teaRecordTypes.map((type) => `<option value="${type.id}">${type.name}</option>`).join("");
  els.entryType.innerHTML = options;
}

function populateSearchTypeFilter() {
  els.searchTypeFilter.innerHTML += teaRecordTypes
    .map((type) => `<option value="${type.id}">${type.name}</option>`)
    .join("");
}

function populateDurationSelect() {
  const options = ['<option value="">選択してください</option>'];
  for (let hours = 0.5; hours <= 12; hours += 0.5) {
    const value = hours.toFixed(1);
    options.push(`<option value="${value}">${value}時間</option>`);
  }
  els.entryDuration.innerHTML = options.join("");
}

function renderTypeChips() {
  els.typeChipList.innerHTML = "";
  teaRecordTypes.forEach((type) => {
    const count = state.records.filter((entry) => entry.type === type.id).length;
    const button = document.createElement("button");
    button.className = `type-chip${state.selectedTypeId === type.id ? " active" : ""}`;
    button.textContent = `${type.name} ${count ? `(${count})` : ""}`;
    button.addEventListener("click", () => {
      state.selectedTypeId = type.id;
      renderTypeChips();
      renderTypeDetail();
    });
    els.typeChipList.appendChild(button);
  });
  renderTypeDetail();
}

function renderTypeDetail() {
  const type = getType(state.selectedTypeId);
  const typeEntries = state.records
    .filter((entry) => entry.type === type.id)
    .sort((a, b) => (b.date + (b.createdAt || "")).localeCompare(a.date + (a.createdAt || "")));
  const monthTypeEntries = getMonthEntries(state.currentMonth).filter((entry) => entry.type === type.id);
  const avgConfidence = typeEntries.length
    ? (typeEntries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / typeEntries.length).toFixed(1)
    : "0.0";
  const latestEntry = typeEntries[0];
  const knowledgeCards = buildTypeKnowledgeCards(type, typeEntries);
  const photoGallery = typeEntries.flatMap((entry) => (entry.photos || []).map((photo) => ({ photo, date: entry.date }))).slice(0, 6);
  const recentMarkup = typeEntries.length
    ? typeEntries
        .slice(0, 3)
        .map(
          (entry) => `
            <div class="recent-item">
              <strong>${formatLongDate(entry.date)}</strong>
              <p class="detail-subtext">${entry.notes || entry.questions || "この分類の記録があります。"}</p>
            </div>
          `,
        )
        .join("")
    : `<div class="empty-state">この分類の記録が入ると、ここに積み重なりが見えるようになります。</div>`;
  els.typeDetailCard.innerHTML = `
    <p class="section-label">この分類のようす</p>
    <h3>${type.name}</h3>
    <p class="type-support">${type.summary}</p>
    <div class="detail-hero">
      <div class="detail-stat-grid">
        <div class="detail-stat">
          <strong>累計</strong>
          <span>${typeEntries.length}件</span>
        </div>
        <div class="detail-stat">
          <strong>今月</strong>
          <span>${monthTypeEntries.length}件</span>
        </div>
        <div class="detail-stat">
          <strong>平均のできた度</strong>
          <span>${avgConfidence} / 5</span>
        </div>
      </div>
      <p class="detail-subtext">${latestEntry ? `直近の記録は ${formatLongDate(latestEntry.date)} です。` : "まだこの分類の記録はありません。"}</p>
    </div>
    <div class="knowledge-grid">${knowledgeCards}</div>
    ${
      photoGallery.length
        ? `<div class="photo-section"><p class="section-label">この分類の写真</p><div class="photo-gallery-grid">${photoGallery
            .map(({ photo, date }) => `<img src="${photo}" alt="${type.name}の記録写真 ${date}" data-photo-src="${photo}" />`)
            .join("")}</div></div>`
        : ""
    }
    <div class="recent-list">${recentMarkup}</div>
  `;
  bindPhotoClicks(els.typeDetailCard);
}

function describeField(field) {
  if (field.type === "checkboxes") return `複数選択: ${field.options.join(" / ")}`;
  if (field.type === "radio") return `一つ選択: ${field.options.join(" / ")}`;
  if (field.type === "datalist") return "一度入力すると、次から候補として使いやすくできます。";
  return "自由入力";
}

function renderAll() {
  renderCalendar();
  renderSelectedDay();
  renderInsight();
  renderSearchResults();
  renderMonthReport();
}

function renderCalendar() {
  const monthDate = new Date(state.currentMonth.getFullYear(), state.currentMonth.getMonth(), 1);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  els.calendarTitle.textContent = `${year}年 ${month + 1}月`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const calendarCells = [];

  for (let i = firstDay - 1; i >= 0; i -= 1) {
    const day = prevMonthDays - i;
    const date = toDateKey(new Date(year, month - 1, day));
    calendarCells.push({ day, date, otherMonth: true });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = toDateKey(new Date(year, month, day));
    calendarCells.push({ day, date, otherMonth: false });
  }
  while (calendarCells.length % 7 !== 0) {
    const day = calendarCells.length - (firstDay + daysInMonth) + 1;
    const date = toDateKey(new Date(year, month + 1, day));
    calendarCells.push({ day, date, otherMonth: true });
  }

  els.calendarGrid.innerHTML = "";
  calendarCells.forEach((cell) => {
    const entries = getRecordsForDate(cell.date);
    const button = document.createElement("button");
    button.className = `day-cell${cell.otherMonth ? " other-month" : ""}${cell.date === state.selectedDate ? " selected" : ""}`;
    button.innerHTML = `
      <span class="day-number">${cell.day}</span>
      <div class="day-markers">${entries.slice(0, 4).map((entry) => `<span class="marker" style="background:${getType(entry.type).color}"></span>`).join("")}</div>
      ${entries.length ? `<span class="count-pill">${entries.length}件</span>` : ""}
    `;
    button.addEventListener("click", () => {
      state.selectedDate = cell.date;
      if (cell.otherMonth) state.currentMonth = new Date(cell.date);
      renderAll();
    });
    els.calendarGrid.appendChild(button);
  });
}

function renderSelectedDay() {
  els.selectedDateLabel.textContent = formatLongDate(state.selectedDate);
  const entries = getRecordsForDate(state.selectedDate).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  document.getElementById("quick-add").textContent = entries.length ? "新しい記録を追加" : "この日に追加";
  if (!entries.length) {
    els.selectedDayEntries.innerHTML = `<div class="empty-state">まだ記録がありません。<br />「この日に追加」から、その日の学びをひとつだけでも残してみましょう。</div>`;
    return;
  }
  if (!state.helperEntryId || !entries.some((entry) => entry.id === state.helperEntryId)) {
    state.helperEntryId = entries[0].id;
  }
  els.selectedDayEntries.innerHTML = "";
  entries.forEach((entry) => {
    const node = els.entryTemplate.content.firstElementChild.cloneNode(true);
    const type = getType(entry.type);
    node.querySelector(".entry-type-label").textContent = type.name;
    node.querySelector(".entry-title").textContent = buildEntryTitle(entry);
    node.querySelector(".entry-score").textContent = `${entry.confidence} / 5`;
    node.querySelector(".entry-notes").textContent = entry.notes || "メモはまだありません。";
    node.querySelector(".entry-questions").textContent = entry.questions ? `まだよくわからないこと: ${entry.questions}` : "";
    node.querySelector(".entry-advice").innerHTML = buildAdvice(entry)
      .map((tip) => `<span class="advice-chip">${tip}</span>`)
      .join("");
    const photoBox = node.querySelector(".entry-photos");
    photoBox.classList.toggle("large-grid", Boolean(entry.photos?.length));
    photoBox.innerHTML = (entry.photos || []).map((photo) => `<img src="${photo}" alt="記録写真" data-photo-src="${photo}" />`).join("");
    const meta = node.querySelector(".entry-meta");
    meta.innerHTML = buildMetaItems(entry)
      .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
      .join("");
    const editButton = node.querySelector(".edit-entry");
    const deleteButton = node.querySelector(".delete-entry");
    editButton.addEventListener("click", () => openModal(entry.date, entry.id));
    deleteButton.addEventListener("click", () => deleteEntry(entry.id));
    bindPhotoClicks(node);
    els.selectedDayEntries.appendChild(node);
  });
}

function buildAdvice(entry) {
  const support = buildHelperContent(entry);
  if (entry.questions && support?.advice?.length) return [support.advice[0]];
  if (entry.reflection && support?.advice?.[1]) return [support.advice[1]];
  if (entry.type === "selfPractice" && support?.advice?.[2]) return [support.advice[2]];
  if (support?.advice?.length) return [support.advice[0]];
  return ["今日の記録の中で、次にいちばん整えたい一点だけ決めておくと次回が進めやすくなります。"];
}

function buildOutcomeMarkup(entry, tone = "entry") {
  const successClass = tone === "detail" ? "detail-subtext" : "entry-outcome";
  const reflectionClass = tone === "detail" ? "detail-subtext" : "entry-reflection-note";
  return `
    ${entry.success ? `<p class="${successClass}"><strong class="note-label">できたこと</strong>${escapeHtml(entry.success)}</p>` : ""}
    ${entry.reflection ? `<p class="${reflectionClass}"><strong class="note-label">次に気をつけたいこと</strong>${escapeHtml(entry.reflection)}</p>` : ""}
  `;
}

function renderTypeDetail() {
  const type = getType(state.selectedTypeId);
  const typeEntries = state.records
    .filter((entry) => entry.type === type.id)
    .sort((a, b) => (b.date + (b.createdAt || "")).localeCompare(a.date + (a.createdAt || "")));
  const monthTypeEntries = getMonthEntries(state.currentMonth).filter((entry) => entry.type === type.id);
  const avgConfidence = typeEntries.length
    ? (typeEntries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / typeEntries.length).toFixed(1)
    : "0.0";
  const latestEntry = typeEntries[0];
  const knowledgeCards = buildTypeKnowledgeCards(type, typeEntries);
  const photoGallery = typeEntries.flatMap((entry) => (entry.photos || []).map((photo) => ({ photo, date: entry.date }))).slice(0, 6);
  const recentMarkup = typeEntries.length
    ? typeEntries
        .slice(0, 3)
        .map(
          (entry) => `
            <div class="recent-item">
              <strong>${formatLongDate(entry.date)}</strong>
              <p class="detail-subtext">${escapeHtml(entry.notes || entry.questions || "この分類の記録があります。")}</p>
              ${buildOutcomeMarkup(entry, "detail")}
            </div>
          `,
        )
        .join("")
    : `<div class="empty-state">この分類の記録はまだありません。</div>`;

  els.typeDetailCard.innerHTML = `
    <p class="section-label">この分類のようす</p>
    <h3>${type.name}</h3>
    <p class="type-support">${type.summary}</p>
    <div class="detail-hero">
      <div class="detail-stat-grid">
        <div class="detail-stat">
          <strong>累計</strong>
          <span>${typeEntries.length}件</span>
        </div>
        <div class="detail-stat">
          <strong>今月</strong>
          <span>${monthTypeEntries.length}件</span>
        </div>
        <div class="detail-stat">
          <strong>平均のできた度</strong>
          <span>${avgConfidence} / 5</span>
        </div>
      </div>
      <p class="detail-subtext">${latestEntry ? `直近の記録は ${formatLongDate(latestEntry.date)} です。` : "まだこの分類の記録はありません。"}</p>
    </div>
    <div class="knowledge-grid">${knowledgeCards}</div>
    ${
      photoGallery.length
        ? `<div class="photo-section"><p class="section-label">この分類の写真</p><div class="photo-gallery-grid">${photoGallery
            .map(({ photo, date }) => `<img src="${photo}" alt="${type.name}の記録写真 ${date}" data-photo-src="${photo}" />`)
            .join("")}</div></div>`
        : ""
    }
    <div class="recent-list">${recentMarkup}</div>
  `;
  bindPhotoClicks(els.typeDetailCard);
}

function renderMonthReport() {
  const monthEntries = getMonthEntries(state.currentMonth).sort((a, b) => a.date.localeCompare(b.date));
  els.monthReportTitle.textContent = `${state.currentMonth.getFullYear()}年 ${state.currentMonth.getMonth() + 1}月のまとめ`;
  const focusType = mostFrequent(monthEntries.map((entry) => getType(entry.type).name)) || "まだありません";
  const typeBars = teaRecordTypes
    .map((type) => ({ name: type.name, count: monthEntries.filter((entry) => entry.type === type.id).length }))
    .filter((item) => item.count > 0);
  const maxTypeCount = Math.max(...typeBars.map((item) => item.count), 1);
  const monthHours = sumPracticeHours(monthEntries);
  const totalHours = sumPracticeHours(state.records);
  const stats = [
    ["記録件数", `${monthEntries.length}件`],
    ["今月お茶と向き合った時間", formatHours(monthHours)],
    ["これまでの累積時間", formatHours(totalHours)],
    ["平均のできた度", monthEntries.length ? `${(monthEntries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / monthEntries.length).toFixed(1)} / 5` : "0.0 / 5"],
    ["いちばん多い記録", focusType],
    ["先生・場所の蓄積", `${getStoredOptions("teachers").length}名 / ${getStoredOptions("locations").length}か所`],
  ];

  els.monthReportSummary.innerHTML = `
    <div class="month-report-grid">
      ${stats.map(([label, value]) => `<div class="report-stat"><strong>${label}</strong><p>${value}</p></div>`).join("")}
    </div>
    <div class="report-card report-highlight">
      <h3>今月のふりかえり</h3>
      <p class="report-lead">${buildMonthlyActivitySummary(monthEntries)}</p>
      <p>${buildMonthlyLearningSummary(monthEntries)}</p>
      <p>${buildMonthlyNextPractice(monthEntries)}</p>
      <p>${buildMonthlyAppNote(monthEntries)}</p>
    </div>
    <div class="progress-grid">
      <div class="progress-card">
        <strong>分類ごとの記録数</strong>
        <div class="bar-list">
          ${typeBars.length
            ? typeBars
                .map(
                  (item) => `
                    <div class="bar-row">
                      <span>${item.name}</span>
                      <div class="bar-track"><div class="bar-fill" style="width:${(item.count / maxTypeCount) * 100}%"></div></div>
                      <strong>${item.count}</strong>
                    </div>
                  `,
                )
                .join("")
            : `<p class="trend-note">今月はまだ記録がありません。</p>`}
        </div>
      </div>
      <div class="progress-card">
        <strong>今月の進み方</strong>
        <p class="trend-note">${buildProgressSummary(monthEntries)}</p>
      </div>
    </div>
  `;

  if (!monthEntries.length) {
    els.monthReportList.innerHTML = `<div class="empty-state">この月の記録はまだありません。</div>`;
    return;
  }

  els.monthReportList.innerHTML = monthEntries
    .map(
      (entry) => `
        <article class="report-card">
          <p class="section-label">${formatLongDate(entry.date)}</p>
          <h3>${buildEntryTitle(entry)}</h3>
          <p>${escapeHtml(entry.notes || "メモはまだありません。")}</p>
          ${buildOutcomeMarkup(entry, "detail")}
          ${entry.questions ? `<p class="detail-subtext"><strong class="note-label">まだよくわからないこと</strong>${escapeHtml(entry.questions)}</p>` : ""}
        </article>
      `,
    )
    .join("");
}

function renderInsight() {
  const monthEntries = getMonthEntries(state.currentMonth);
  const practiceCount = monthEntries.length;
  const averageConfidence = practiceCount
    ? (monthEntries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / practiceCount).toFixed(1)
    : "0.0";
  const focusType = mostFrequent(monthEntries.map((entry) => getType(entry.type).name));
  els.insightCard.innerHTML = `
    <p>今月の記録は <strong>${practiceCount}件</strong>。${focusType ? `軸になっているのは「${focusType}」です。` : "最初の一件を気楽に残してみましょう。"}</p>
    <p>できた度の平均は <strong>${averageConfidence}</strong>。量だけでなく、何を確かめている月かが少しずつ見えてきます。</p>
    <p>${buildMonthlyInsight(monthEntries)}</p>
  `;
}

function renderSearchResults() {
  const query = els.searchInput.value.trim().toLowerCase();
  const typeFilter = els.searchTypeFilter.value;
  const filtered = state.records
    .filter((entry) => !typeFilter || entry.type === typeFilter)
    .filter((entry) => !query || buildSearchCorpus(entry).includes(query))
    .sort((a, b) => (b.date + (b.createdAt || "")).localeCompare(a.date + (a.createdAt || "")));

  if (!filtered.length) {
    els.searchResults.innerHTML = `<div class="empty-state">検索したい言葉を入れると、先生名、道具、メモ、わからないことまでまとめて探せます。</div>`;
    return;
  }

  els.searchResults.innerHTML = filtered.slice(0, 8).map((entry) => {
    const type = getType(entry.type);
    return `
      <article class="search-card" data-entry-id="${entry.id}">
        <p class="section-label">${formatLongDate(entry.date)}</p>
        <h3>${buildEntryTitle(entry)}</h3>
        <p class="search-hint">${entry.notes || entry.questions || "記録があります。"}</p>
        <span class="search-chip">${type.name}</span>
      </article>
    `;
  }).join("");

  Array.from(els.searchResults.querySelectorAll(".search-card")).forEach((card) => {
    card.addEventListener("click", () => {
      const entry = state.records.find((item) => item.id === card.dataset.entryId);
      if (!entry) return;
      state.selectedDate = entry.date;
      state.currentMonth = new Date(entry.date);
      state.helperEntryId = entry.id;
      renderAll();
      document.querySelector(".summary-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderMonthReport() {
  const monthEntries = getMonthEntries(state.currentMonth).sort((a, b) => a.date.localeCompare(b.date));
  els.monthReportTitle.textContent = `${state.currentMonth.getFullYear()}年 ${state.currentMonth.getMonth() + 1}月のまとめ`;
  const focusType = mostFrequent(monthEntries.map((entry) => getType(entry.type).name)) || "まだありません";
  const typeBars = teaRecordTypes
    .map((type) => ({ name: type.name, count: monthEntries.filter((entry) => entry.type === type.id).length }))
    .filter((item) => item.count > 0);
  const maxTypeCount = Math.max(...typeBars.map((item) => item.count), 1);
  const monthHours = sumPracticeHours(monthEntries);
  const totalHours = sumPracticeHours(state.records);
  const stats = [
    ["記録件数", `${monthEntries.length}件`],
    ["今月お茶と向き合った時間", formatHours(monthHours)],
    ["これまでの累積時間", formatHours(totalHours)],
    ["平均のできた度", monthEntries.length ? `${(monthEntries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / monthEntries.length).toFixed(1)} / 5` : "0.0 / 5"],
    ["いちばん多い記録", focusType],
    ["先生・場所の蓄積", `${getStoredOptions("teachers").length}名 / ${getStoredOptions("locations").length}か所`],
  ];
  els.monthReportSummary.innerHTML = `
    <div class="month-report-grid">
      ${stats.map(([label, value]) => `<div class="report-stat"><strong>${label}</strong><p>${value}</p></div>`).join("")}
    </div>
    <div class="report-card report-highlight">
      <h3>今月のふりかえり</h3>
      <p class="report-lead">${buildMonthlyActivitySummary(monthEntries)}</p>
      <p>${buildMonthlyLearningSummary(monthEntries)}</p>
      <p>${buildMonthlyNextPractice(monthEntries)}</p>
      <p>${buildMonthlyAppNote(monthEntries)}</p>
    </div>
    <div class="progress-grid">
      <div class="progress-card">
        <strong>分類ごとの記録数</strong>
        <div class="bar-list">
          ${typeBars.length
            ? typeBars
                .map(
                  (item) => `
                    <div class="bar-row">
                      <span>${item.name}</span>
                      <div class="bar-track"><div class="bar-fill" style="width:${(item.count / maxTypeCount) * 100}%"></div></div>
                      <strong>${item.count}</strong>
                    </div>
                  `,
                )
                .join("")
            : `<p class="trend-note">記録が増えると、ここに分類ごとの進み方が見えてきます。</p>`}
        </div>
      </div>
      <div class="progress-card">
        <strong>今月の進み方</strong>
        <p class="trend-note">${buildProgressSummary(monthEntries)}</p>
      </div>
    </div>
  `;

  if (!monthEntries.length) {
    els.monthReportList.innerHTML = `<div class="empty-state">この月の記録が増えると、ここに印刷しやすい記録帳が並びます。</div>`;
    return;
  }

  els.monthReportList.innerHTML = monthEntries.map((entry) => `
    <article class="report-card">
      <p class="section-label">${formatLongDate(entry.date)}</p>
      <h3>${buildEntryTitle(entry)}</h3>
      <p>${entry.notes || "メモなし"}</p>
      <p>${entry.questions ? `わからないこと: ${entry.questions}` : "わからないことの記録なし"}</p>
    </article>
  `).join("");
}

function openModal(date, recordId = null) {
  state.editingId = recordId;
  state.draftPhotos = [];
  state.isSaving = false;
  state.modalSavedFingerprint = null;
  els.saveEntry.disabled = false;
  if (recordId) {
    populateModalForEdit(recordId);
  } else {
    setModalDefaults(date);
  }
  refreshQuickSuggestions();
  openDialog(els.modal);
}

function populateModalForEdit(recordId) {
  const record = state.records.find((entry) => entry.id === recordId);
  if (!record) {
    setModalDefaults(state.selectedDate);
    return;
  }
  els.modalModeLabel.textContent = "記録を編集";
  els.modalTitle.textContent = "内容を直して上書き保存";
  els.saveEntry.textContent = "上書き保存する";
  els.entryDate.value = record.date;
  els.entryType.value = record.type;
  els.entryLocation.value = record.location || "";
  els.entryPeople.value = record.people || "";
  els.entryDuration.value = normalizeDurationValue(record.duration);
  els.entryConfidence.value = String(record.confidence || 3);
  els.entrySuccess.value = record.success || "";
  els.entryReflection.value = record.reflection || "";
  els.entryNotes.value = record.notes || "";
  els.entryQuestions.value = record.questions || "";
  state.draftPhotos = [...(record.photos || [])];
  els.entryPhotos.value = "";
  setPhotoMessage(`${state.draftPhotos.length}枚を保存しています。`);
  syncConfidenceLabel();
  renderDynamicFields(record.dynamicValues || {});
  renderPhotoPreview(state.draftPhotos);
  refreshQuickSuggestions();
  state.modalSavedFingerprint = null;
  updateSaveButtonState();
}

function setModalDefaults(date) {
  state.editingId = null;
  state.draftPhotos = [];
  els.modalModeLabel.textContent = "記録を追加";
  els.modalTitle.textContent = "その日の学びを書く";
  els.saveEntry.textContent = "保存する";
  els.entryDate.value = date;
  els.entryType.value = state.selectedTypeId;
  els.entryLocation.value = "";
  els.entryPeople.value = "";
  els.entryDuration.value = "";
  els.entryConfidence.value = "3";
  els.entrySuccess.value = "";
  els.entryReflection.value = "";
  els.entryNotes.value = "";
  els.entryQuestions.value = "";
  els.entryPhotos.value = "";
  setPhotoMessage("");
  syncConfidenceLabel();
  renderDynamicFields();
  renderPhotoPreview([]);
  refreshQuickSuggestions();
  state.modalSavedFingerprint = null;
  updateSaveButtonState();
}

function renderDynamicFields(savedValues = null) {
  const type = getType(els.entryType.value);
  els.dynamicDescription.textContent = type.uiHint;
  els.dynamicFields.innerHTML = "";
  type.dynamicFields.forEach((field) => {
    const wrap = document.createElement("div");
    wrap.className = "dynamic-option-box";
    const title = document.createElement("div");
    title.className = "dynamic-group-title";
    title.textContent = field.label;
    wrap.appendChild(title);
    const value = savedValues ? savedValues[field.key] : null;

    if (field.type === "text") {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = field.placeholder || "";
      input.dataset.fieldKey = field.key;
      input.value = value || "";
      wrap.appendChild(input);
    }

    if (field.type === "datalist") {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = field.placeholder || "";
      input.dataset.fieldKey = field.key;
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.autocorrect = "off";
      input.spellcheck = false;
      input.value = value || "";
      const suggestions = document.createElement("div");
      suggestions.className = "suggestion-row";
      renderSuggestionChips(suggestions, getStoredOptions(field.optionsKey), input);
      input.addEventListener("input", () => renderSuggestionChips(suggestions, getStoredOptions(field.optionsKey), input));
      wrap.appendChild(input);
      wrap.appendChild(suggestions);
    }

    if (field.type === "checkboxes") {
      const box = document.createElement("div");
      box.className = "checkbox-grid";
      field.options.forEach((option, index) => {
        const checked = Array.isArray(value) && value.includes(option) ? "checked" : "";
        const label = document.createElement("label");
        label.innerHTML = `<input type="checkbox" data-field-key="${field.key}" value="${option}" id="${field.key}-${index}" ${checked} /><span>${option}</span>`;
        box.appendChild(label);
      });
      wrap.appendChild(box);
      wrap.appendChild(createOtherInput(field, savedValues));
    }

    if (field.type === "radio") {
      const box = document.createElement("div");
      box.className = "radio-grid";
      field.options.forEach((option, index) => {
        const checked = value ? value === option : index === 0;
        const label = document.createElement("label");
        label.innerHTML = `<input type="radio" name="${field.key}" data-field-key="${field.key}" value="${option}" ${checked ? "checked" : ""} /><span>${option}</span>`;
        box.appendChild(label);
      });
      wrap.appendChild(box);
      wrap.appendChild(createOtherInput(field, savedValues));
    }

    els.dynamicFields.appendChild(wrap);
  });
}

function createOtherInput(field, savedValues) {
  const input = document.createElement("input");
  input.type = "text";
  input.className = "other-input";
  input.placeholder = "その他があれば自由に記入";
  input.dataset.fieldKey = `${field.key}Other`;
  input.value = savedValues?.[`${field.key}Other`] || "";
  return input;
}

async function handlePhotoSelection(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) {
    renderPhotoPreview(state.draftPhotos);
    return;
  }
  const nextCount = state.draftPhotos.length + files.length;
  if (nextCount > maxPhotosPerEntry) {
    setPhotoMessage(`写真は1件につき${maxPhotosPerEntry}枚までです。いまは${state.draftPhotos.length}枚入っています。`, "error");
    els.entryPhotos.value = "";
    return;
  }

  const totalBytes = estimatePhotoBytes(state.draftPhotos) + files.reduce((sum, file) => sum + (file.size || 0), 0);
  if (totalBytes > maxPhotoTotalBytes) {
    setPhotoMessage("写真が多すぎて保存しきれません。枚数を減らすか、軽い写真だけ選んでください。", "error");
    els.entryPhotos.value = "";
    return;
  }

  const newPhotos = await Promise.all(files.map(readFileAsDataUrl));
  state.draftPhotos = [...state.draftPhotos, ...newPhotos];
  renderPhotoPreview(state.draftPhotos);
  setPhotoMessage(`${state.draftPhotos.length}枚を保存予定です。`, "ok");
  handleModalDraftChange();
  els.entryPhotos.value = "";
}

function renderPhotoPreview(photos) {
  els.photoPreview.innerHTML = photos.map((photo) => `<img src="${photo}" alt="添付写真" data-photo-src="${photo}" />`).join("");
  bindPhotoClicks(els.photoPreview);
}

function handleSaveEntry(event) {
  event.preventDefault();
  if (els.saveEntry.textContent.trim() === "閉じる") {
    closeDialog(els.modal);
    return;
  }
  if (state.isSaving) return;
  state.isSaving = true;
  els.saveEntry.disabled = true;
  try {
    const baseEntry = buildDraftEntryData();
    baseEntry.id = state.editingId || crypto.randomUUID();
    baseEntry.createdAt = state.editingId ? state.records.find((item) => item.id === state.editingId)?.createdAt || new Date().toISOString() : new Date().toISOString();
    baseEntry.updatedAt = new Date().toISOString();

    const saveFingerprint = buildSaveFingerprint(baseEntry);
    const isRapidDuplicate =
      state.lastSaveFingerprint === saveFingerprint &&
      Date.now() - state.lastSaveAt < 5000;

    if (isRapidDuplicate) {
      closeDialog(els.modal);
      return;
    }

    if (baseEntry.location) storeOption("locations", baseEntry.location);
    if (baseEntry.people) storeOption("people", baseEntry.people);
    refreshQuickSuggestions();

    if (state.editingId) {
      state.records = state.records.map((entry) => (entry.id === state.editingId ? baseEntry : entry));
    } else {
      state.records.push(baseEntry);
    }

    state.editingId = baseEntry.id;
    state.selectedDate = baseEntry.date;
    state.currentMonth = new Date(baseEntry.date);
    state.selectedTypeId = baseEntry.type;
    state.helperEntryId = baseEntry.id;
    state.lastSaveFingerprint = saveFingerprint;
    state.lastSaveAt = Date.now();
    state.modalSavedFingerprint = buildModalFormFingerprint();
    saveRecords();
    setPhotoMessage(`${state.draftPhotos.length}枚を保存しました。`, "ok");
    renderAll();
    els.modalModeLabel.textContent = "記録を編集";
    els.modalTitle.textContent = "その日の学びを書く";
    updateSaveButtonState();
  } catch (error) {
    setPhotoMessage(error?.message || "保存に失敗しました。", "error");
  } finally {
    window.setTimeout(() => {
      state.isSaving = false;
      els.saveEntry.disabled = false;
    }, 500);
  }
}

function buildDraftEntryData() {
  const type = getType(els.entryType.value);
  const dynamicValues = {};
  type.dynamicFields.forEach((field) => {
    if (field.type === "text" || field.type === "datalist") {
      const input = els.dynamicFields.querySelector(`[data-field-key="${field.key}"]`);
      dynamicValues[field.key] = input?.value.trim() || "";
      if (field.type === "datalist" && dynamicValues[field.key]) storeOption(field.optionsKey, dynamicValues[field.key]);
      return;
    }
    if (field.type === "checkboxes") {
      dynamicValues[field.key] = Array.from(els.dynamicFields.querySelectorAll(`input[data-field-key="${field.key}"]:checked`)).map((input) => input.value);
      dynamicValues[`${field.key}Other`] = els.dynamicFields.querySelector(`[data-field-key="${field.key}Other"]`)?.value.trim() || "";
      return;
    }
    if (field.type === "radio") {
      dynamicValues[field.key] = els.dynamicFields.querySelector(`input[name="${field.key}"]:checked`)?.value || "";
      dynamicValues[`${field.key}Other`] = els.dynamicFields.querySelector(`[data-field-key="${field.key}Other"]`)?.value.trim() || "";
    }
  });

  return {
    date: els.entryDate.value,
    type: els.entryType.value,
    location: els.entryLocation.value.trim(),
    people: els.entryPeople.value.trim(),
    duration: els.entryDuration.value.trim(),
    confidence: Number(els.entryConfidence.value),
    success: els.entrySuccess.value.trim(),
    reflection: els.entryReflection.value.trim(),
    notes: els.entryNotes.value.trim(),
    questions: els.entryQuestions.value.trim(),
    photos: [...state.draftPhotos],
    dynamicValues,
  };
}

function buildModalFormFingerprint() {
  return JSON.stringify(buildDraftEntryData());
}

function handleModalDraftChange() {
  updateSaveButtonState();
}

function updateSaveButtonState() {
  if (!state.modalSavedFingerprint) {
    els.saveEntry.textContent = state.editingId ? "上書き保存する" : "保存する";
    return;
  }
  const isSameAsSaved = state.modalSavedFingerprint === buildModalFormFingerprint();
  els.saveEntry.textContent = isSameAsSaved ? "閉じる" : "上書き保存する";
}

function syncConfidenceLabel() {
  els.confidenceLabel.textContent = `${els.entryConfidence.value} / 5`;
  els.confidenceChoices?.querySelectorAll("[data-confidence]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.confidence === String(els.entryConfidence.value));
    button.setAttribute("aria-checked", button.dataset.confidence === String(els.entryConfidence.value) ? "true" : "false");
  });
}

function handleConfidenceChoice(event) {
  const button = event.target.closest("[data-confidence]");
  if (!button) return;
  els.entryConfidence.value = button.dataset.confidence;
  syncConfidenceLabel();
}

function openDialog(dialog) {
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
    return;
  }
  dialog.setAttribute("open", "");
}

function closeDialog(dialog) {
  if (typeof dialog.close === "function") {
    dialog.close();
    return;
  }
  dialog.removeAttribute("open");
}

function refreshQuickSuggestions() {
  renderSuggestionChips(els.locationSuggestions, getStoredOptions("locations"), els.entryLocation);
  renderSuggestionChips(els.peopleSuggestions, getStoredOptions("people"), els.entryPeople);
}

function renderSuggestionChips(container, options, input) {
  if (!container || !input) return;
  const query = input.value.trim();
  const normalizedQuery = query.toLowerCase();
  const filtered = options
    .filter(Boolean)
    .filter((option, index, array) => array.indexOf(option) === index)
    .filter((option) => !query || option.toLowerCase().includes(normalizedQuery))
    .slice(0, 6);

  if (!filtered.length) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = filtered
    .map((option) => `<button type="button" class="suggestion-chip" data-suggestion-value="${escapeHtml(option)}">${escapeHtml(option)}</button>`)
    .join("");

  Array.from(container.querySelectorAll("[data-suggestion-value]")).forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.suggestionValue || "";
      renderSuggestionChips(container, options, input);
      input.focus();
    });
  });
}

function getStoredOptions(key) {
  const raw = localStorage.getItem(`${optionPrefix}${key}`);
  if (!raw) {
    return key === "teachers" ? ["山本先生", "佐々木先生"] : key === "locations" ? ["お稽古場", "自宅"] : [];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function storeOption(key, value) {
  const items = new Set(getStoredOptions(key));
  items.add(value);
  localStorage.setItem(`${optionPrefix}${key}`, JSON.stringify([...items]));
}

function getType(id) {
  return teaRecordTypes.find((type) => type.id === id) || teaRecordTypes[0];
}

function getRecordsForDate(date) {
  return state.records.filter((record) => record.date === date);
}

function getMonthEntries(monthDate) {
  return state.records.filter((record) => {
    const date = new Date(record.date);
    return date.getFullYear() === monthDate.getFullYear() && date.getMonth() === monthDate.getMonth();
  });
}

function buildEntryTitle(entry) {
  const type = getType(entry.type);
  const anchor = entry.dynamicValues.teacher || entry.dynamicValues.student || entry.dynamicValues.eventKind || entry.dynamicValues.toolName;
  return anchor ? `${type.name} - ${anchor}` : `${type.name}の記録`;
}

function buildMetaItems(entry) {
  const items = [
    ["場所", entry.location || "未入力"],
    ["相手", entry.people || "未入力"],
    ["時間", formatDurationLabel(entry.duration)],
  ];
  const type = getType(entry.type);
  type.dynamicFields.slice(0, 3).forEach((field) => {
    const value = entry.dynamicValues[field.key];
    const otherValue = entry.dynamicValues[`${field.key}Other`];
    if ((!value || (Array.isArray(value) && !value.length)) && !otherValue) return;
    const baseText = Array.isArray(value) ? value.join("、") : value;
    const combined = [baseText, otherValue ? `その他: ${otherValue}` : ""].filter(Boolean).join(" / ");
    items.push([field.label, combined]);
  });
  return items;
}

function buildAdvice(entry) {
  const support = buildHelperContent(entry);
  const advice = [];
  if (support?.advice?.length) advice.push(support.advice[0]);
  if (entry.questions) advice.push("次回はこの疑問を一つだけ先生に確かめる");
  if (entry.reflection) advice.push("反省点は全部直さず、最初の一か所だけ整える");
  if (entry.type === "selfPractice") advice.push("短くても同じ所作を続けると感覚が固まりやすい");
  if (entry.type === "lesson") advice.push("先生の言葉を一文で残すと次回の軸になる");
  if (entry.type === "teaching") advice.push("相手が止まった所を次回の説明順の先頭に置く");
  return [...new Set(advice)].slice(0, 3);
}

function buildMonthlyInsight(entries) {
  if (!entries.length) return "月に一度でも残せると、季節ごとの学び方の違いがあとで見返しやすくなります。";
  const lowConfidence = entries.filter((entry) => Number(entry.confidence) <= 2).length;
  if (lowConfidence >= 2) return "今月は不安の残る場面が見えてきています。これは後退ではなく、見るべき点が具体化してきたということです。次は一つに絞って整えると、手応えが出やすくなります。";
  const selfPracticeCount = entries.filter((entry) => entry.type === "selfPractice").length;
  if (selfPracticeCount === 0) return "今月は教わった内容をきちんと受け取れている月です。ここに短い自主練が一つ入ると、教わったことが自分の感覚に変わりやすくなります。";
  return "今月は、教わったことを受け取るだけでなく、自分で確かめる流れまでできています。学びが『聞いたこと』から『使えること』へ移り始めています。";
}

function buildMonthlyAdvice(entries) {
  const questions = entries.filter((entry) => entry.questions).length;
  const photoCount = entries.reduce((sum, entry) => sum + (entry.photos?.length || 0), 0);
  if (questions >= 3) return "今月は疑問がしっかり残せています。次回のおけいこ前に、質問を一つだけ選んで見返すと学びがつながります。";
  if (photoCount > 0) return "写真の記録があるので、姿勢や道具の置き方の見返しに役立ちます。月末に1枚だけ見返す習慣もおすすめです。";
  return "この月の記録は十分よい土台です。次は写真か『わからないこと』のどちらかを一つ足すと、見返したときの価値がさらに上がります。";
}

function buildProgressSummary(entries) {
  if (!entries.length) return "今月の記録が増えるほど、どの学び方が多かったかや、落ち着いてできた回が見えてきます。";
  const avg = entries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / entries.length;
  const highConfidence = entries.filter((entry) => Number(entry.confidence) >= 4).length;
  const photoCount = entries.reduce((sum, entry) => sum + (entry.photos?.length || 0), 0);
  return `落ち着いてできた記録は ${highConfidence}件、できた度の平均は ${avg.toFixed(1)} です。${photoCount ? `写真も ${photoCount}枚残っていて、見返しの材料がしっかり増えています。` : "写真を一枚添えると、所作や道具の見返しがさらにしやすくなります。"}`;
}

function buildMonthlyActivitySummary(entries) {
  if (!entries.length) return "今月の記録はまだありません。おけいこや自主練を一つ残すだけでも、月の流れが見えやすくなります。";
  const total = entries.length;
  const lessons = entries.filter((entry) => entry.type === "lesson").length;
  const selfPractice = entries.filter((entry) => entry.type === "selfPractice").length;
  const events = entries.filter((entry) => ["chakai", "tearoom", "preparation"].includes(entry.type)).length;
  const monthHours = sumPracticeHours(entries);
  return `今月は ${total}件の活動で、合計 ${formatHours(monthHours)} お茶と向き合えています。とくに ${lessons}件のおけいこ${selfPractice ? `と ${selfPractice}件の自主練` : ""}${events ? `、${events}件の実践や準備` : ""}があり、無理なく動きながら学びをきちんと深められています。`;
}

function buildMonthlyLearningSummary(entries) {
  if (!entries.length) return "記録が増えるほど、今月よく学んだ内容や向き合い方が見えてきます。";
  const typeNames = teaRecordTypes
    .map((type) => ({ name: type.name, count: entries.filter((entry) => entry.type === type.id).length }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 2)
    .map((item) => item.name);
  const topThemes = topLabels(
    entries.flatMap((entry) => Object.values(entry.dynamicValues || {}).flatMap((value) => (Array.isArray(value) ? value : [value]))),
    3,
  )
    .map((label) => label.replace(/\s\(\d+\)$/, ""))
    .slice(0, 3);
  const avg = entries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / entries.length;
  return `${typeNames.length ? `今月は主に「${typeNames.join("」と「")}」を通して学びが深まっています。` : ""}${topThemes.length ? `とくに ${topThemes.join("、")} に意識が向いていて、` : ""}点で覚える段階から、流れとして捉える段階へ少しずつ進めています。できた度の平均も ${avg.toFixed(1)} / 5 まで積み上がっています。`;
}

function buildMonthlyNextPractice(entries) {
  if (!entries.length) return "次は短い記録を一つ残してみると、次月の見返しがしやすくなります。";
  const lowConfidenceEntries = entries.filter((entry) => Number(entry.confidence) <= 2);
  const latestQuestions = entries.filter((entry) => entry.questions).slice(-1)[0]?.questions;
  const hasSelfPractice = entries.some((entry) => entry.type === "selfPractice");
  if (latestQuestions) {
    return `次の練習では、まず「${latestQuestions}」に近い場面を一つだけ取り上げるのがおすすめです。曖昧さを一つ解くたびに、他の所作も連動して整いやすくなります。`;
  }
  if (lowConfidenceEntries.length >= 2) {
    return "次は、不安の残った所作を一つだけ選んで、最初の3動作だけを繰り返す練習がおすすめです。茶道は一か所の整いが全体の印象を変えるので、一点集中が効きます。";
  }
  if (!hasSelfPractice) {
    return "次は、おけいこで扱った内容を5分だけ自主練してみるのがおすすめです。短くても自分の手でなぞると、教わったことが記憶より感覚に残りやすくなります。";
  }
  return "次は、今月よく扱った点前や作法のうち一つを選び、道具の置き位置と手順だけを静かに確認してみるのがおすすめです。細部が揃うほど、全体の落ち着きも一段上がります。";
}

function buildMonthlyAppNote(entries) {
  if (!entries.length) return "";
  return `こうして記録が残っていること自体も、今月の学びを落ち着いて見返す大きな力になっています。`;
}

function buildTypeKnowledgeCards(type, entries) {
  if (!entries.length) {
    return `
      <div class="knowledge-card">
        <h4>この分類の見どころ</h4>
        <p>記録が増えると、先生、お道具、点前、写真などがここにまとまって見えるようになります。</p>
      </div>
    `;
  }

  const cards = [];
  const byField = Object.fromEntries(
    type.dynamicFields.map((field) => [field.key, collectFieldValues(entries, field.key)]),
  );

  const teacherField = type.dynamicFields.find((field) => field.key === "teacher");
  if (teacherField) {
    cards.push(renderKnowledgeCard("先生", topLabels(byField.teacher, 3), "よく記録している先生"));
  }

  const temaeField = type.dynamicFields.find((field) => field.key === "temae");
  if (temaeField) {
    cards.push(renderKnowledgeCard("点前・作法", topLabels(byField.temae, 4), "よく取り組んでいる内容"));
  }

  const utensilsField = type.dynamicFields.find((field) => field.key === "utensils" || field.key === "specialUtensils" || field.key === "toolName");
  if (utensilsField) {
    cards.push(renderKnowledgeCard("道具", topLabels(byField[utensilsField.key], 3), "印象に残りやすい道具"));
  }

  const locationLabels = topLabels(collectPlainValues(entries.map((entry) => entry.location)), 3);
  cards.push(renderKnowledgeCard("場所", locationLabels, "この分類でよく記録している場所"));

  const questionLabels = entries.filter((entry) => entry.questions).slice(0, 2).map((entry) => entry.questions);
  if (questionLabels.length) {
    cards.push(renderKnowledgeCard("最近の疑問", questionLabels, "次につながるメモ"));
  }

  return cards.filter(Boolean).join("");
}

function renderKnowledgeCard(title, items, subtitle) {
  if (!items.length) {
    return `
      <div class="knowledge-card">
        <h4>${title}</h4>
        <p>${subtitle}</p>
      </div>
    `;
  }
  return `
    <div class="knowledge-card">
      <h4>${title}</h4>
      <p class="detail-subtext">${subtitle}</p>
      <div class="helper-links">${items.map((item) => `<span class="mini-chip">${item}</span>`).join("")}</div>
    </div>
  `;
}

function collectFieldValues(entries, key) {
  return entries.flatMap((entry) => {
    const value = entry.dynamicValues?.[key];
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  });
}

function collectPlainValues(values) {
  return values.filter(Boolean);
}

function topLabels(values, limit) {
  if (!values.length) return [];
  const counts = values.reduce((map, item) => {
    map[item] = (map[item] || 0) + 1;
    return map;
  }, {});
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, count]) => `${label}${count > 1 ? ` (${count})` : ""}`);
}

function bindPhotoClicks(root) {
  Array.from(root.querySelectorAll("[data-photo-src]")).forEach((img) => {
    img.addEventListener("click", (event) => {
      event.stopPropagation();
      openPhotoLightbox(img.dataset.photoSrc);
    });
  });
}

function openPhotoLightbox(src) {
  els.lightboxImage.src = src;
  els.photoLightbox.showModal();
}

function buildHelperContent(entry) {
  const text = `${entry.questions || ""} ${entry.notes || ""} ${Object.values(entry.dynamicValues || {}).flat().join(" ")}`;
  const matches = helpKnowledge
    .map((item) => ({
      ...item,
      score: item.keywords.reduce((sum, keyword) => sum + (text.includes(keyword) ? 1 : 0), 0),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  if (!matches.length) {
    const focus = inferQuestionFocus(entry);
    return {
      title: "いま整理したいところ",
      lesson: entry.questions
        ? `いまの記録では「${focus}」が論点です。一般には、ここが曖昧なときは全部を通すより、迷った一点を切り出したほうが早く整います。次は止まった場面の前後3動作だけを取り出して、同じ速さで2回続けるのが近道です。`
        : "いまの記録では、広く復習するより一点を切り出したほうが効果的です。次は迷った場面を一つだけ決め、その前後だけを静かに確認してみてください。",
      advice: ["止まった前後3動作だけを2回続ける", "違いが曖昧なら二つを並べて比べる", "次回は先生に質問を一つだけ持っていく"],
      refs: ["裏千家公開ページの修道解説", "初心者向け稽古記事"],
    };
  }

  const primary = matches[0];
  const secondary = matches[1];
  const lessonParts = [
    `いちばんの論点は「${primary.title}」です。${primary.lesson}`,
  ];

  if (secondary) {
    lessonParts.push(`あわせて「${secondary.title}」も崩れやすいので、今回は広げすぎず ${primary.advice[0]} を優先し、そのあと ${secondary.advice[0]} に進むと整理しやすいです。`);
  } else if (entry.reflection) {
    lessonParts.push("反省点に書かれた迷いは、いまは一度に全部直そうとせず、最初の一か所だけ整えるのがいちばん効率的です。");
  }

  const advice = [...primary.advice, ...(secondary ? [secondary.advice[0]] : [])].slice(0, 4);
  const refs = [...new Set(matches.flatMap((item) => item.refs || []))];

  return {
    title: primary.title,
    lesson: lessonParts.join(" "),
    advice,
    refs,
  };
}

function inferQuestionFocus(entry) {
  const source = `${entry.questions || ""} ${entry.notes || ""}`;
  if (source.includes("順番")) return "順番";
  if (source.includes("違い")) return "違い";
  if (source.includes("位置")) return "置き位置";
  if (source.includes("姿勢")) return "姿勢";
  if (source.includes("拝見")) return "拝見";
  return "その所作";
}

function sumPracticeHours(entries) {
  return entries.reduce((sum, entry) => sum + parseDurationToHours(entry.duration), 0);
}

function parseDurationToHours(value) {
  if (!value) return 0;
  const text = String(value).trim();
  if (/^\d+(\.\d+)?$/.test(text)) return Number(text);
  const hourMatch = text.match(/(\d+(?:\.\d+)?)\s*時間/);
  if (hourMatch) return Number(hourMatch[1]);
  const minuteMatch = text.match(/(\d+)\s*分/);
  if (minuteMatch) return Math.round((Number(minuteMatch[1]) / 60) * 2) / 2;
  if (text.includes("半日")) return 4;
  return 0;
}

function formatHours(value) {
  if (!value) return "0時間";
  const rounded = Math.round(value * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)}時間`;
}

function normalizeDurationValue(value) {
  const hours = parseDurationToHours(value);
  if (!hours) return "";
  return (Math.round(hours * 2) / 2).toFixed(1);
}

function formatDurationLabel(value) {
  const normalized = normalizeDurationValue(value);
  return normalized ? `${normalized}時間` : "未入力";
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
    .then(() => (window.caches ? caches.keys() : []))
    .then((keys) => Promise.all((keys || []).filter((key) => key.startsWith("tea-journal-cache")).map((key) => caches.delete(key))))
    .catch(() => {});
}

function buildSearchCorpus(entry) {
  const values = [
    entry.date,
    getType(entry.type).name,
    entry.location,
    entry.people,
    entry.duration,
    entry.success,
    entry.reflection,
    entry.notes,
    entry.questions,
    ...Object.values(entry.dynamicValues || {}).flatMap((value) => (Array.isArray(value) ? value : [value])),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return values;
}

function mostFrequent(items) {
  if (!items.length) return "";
  const counts = items.reduce((map, item) => {
    map[item] = (map[item] || 0) + 1;
    return map;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("画像の読み込みに失敗しました。"));
    reader.readAsDataURL(file);
  });
}

function estimatePhotoBytes(photos) {
  return photos.reduce((sum, photo) => {
    const base64 = String(photo).split(",")[1] || "";
    return sum + Math.floor((base64.length * 3) / 4);
  }, 0);
}

function setPhotoMessage(message, tone = "") {
  if (!els.photoMessage) return;
  els.photoMessage.textContent = message;
  els.photoMessage.classList.remove("is-error", "is-ok");
  if (tone === "error") els.photoMessage.classList.add("is-error");
  if (tone === "ok") els.photoMessage.classList.add("is-ok");
}

function toDateKey(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function formatLongDate(dateString) {
  const date = new Date(dateString);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function changeMonth(delta) {
  state.currentMonth = new Date(state.currentMonth.getFullYear(), state.currentMonth.getMonth() + delta, 1);
  renderAll();
}

function deleteEntry(entryId) {
  const entry = state.records.find((item) => item.id === entryId);
  if (!entry) return;
  if (!window.confirm(`「${buildEntryTitle(entry)}」を削除しますか？`)) return;
  state.records = state.records.filter((item) => item.id !== entryId);
  if (state.helperEntryId === entryId) {
    const remainingForDate = getRecordsForDate(state.selectedDate).filter((item) => item.id !== entryId);
    state.helperEntryId = remainingForDate[0]?.id || state.records[0]?.id || null;
  }
  renderTypeChips();
  saveRecords();
  renderAll();
}

function scrollToSelectedDay() {
  document.querySelector(".summary-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCalendar() {
  const monthDate = new Date(state.currentMonth.getFullYear(), state.currentMonth.getMonth(), 1);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  els.calendarTitle.textContent = `${year}年 ${month + 1}月`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const calendarCells = [];

  for (let i = firstDay - 1; i >= 0; i -= 1) {
    const day = prevMonthDays - i;
    const date = toDateKey(new Date(year, month - 1, day));
    calendarCells.push({ day, date, otherMonth: true });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = toDateKey(new Date(year, month, day));
    calendarCells.push({ day, date, otherMonth: false });
  }

  while (calendarCells.length % 7 !== 0) {
    const day = calendarCells.length - (firstDay + daysInMonth) + 1;
    const date = toDateKey(new Date(year, month + 1, day));
    calendarCells.push({ day, date, otherMonth: true });
  }

  els.calendarGrid.innerHTML = "";
  calendarCells.forEach((cell) => {
    const entries = getRecordsForDate(cell.date);
    const isToday = cell.date === toDateKey(new Date());
    const button = document.createElement("button");
    button.className = `day-cell${cell.otherMonth ? " other-month" : ""}${cell.date === state.selectedDate ? " selected" : ""}`;
    button.setAttribute("aria-label", `${formatLongDate(cell.date)} ${entries.length ? `${entries.length}件の記録あり` : "記録なし"}`);
    button.innerHTML = `
      <span class="day-number">${cell.day}${isToday ? "<small>今日</small>" : ""}</span>
      <div class="day-markers">${entries.slice(0, 4).map((entry) => `<span class="marker" style="background:${getType(entry.type).color}"></span>`).join("")}</div>
      ${entries.length ? `<span class="count-pill">${entries.length}件</span>` : ""}
    `;
    button.addEventListener("click", () => {
      state.selectedDate = cell.date;
      if (cell.otherMonth) state.currentMonth = new Date(cell.date);

      if (entries.length) {
        state.helperEntryId = entries[0].id;
        renderAll();
        scrollToSelectedDay();
        return;
      }

      renderAll();
      openModal(cell.date);
    });
    els.calendarGrid.appendChild(button);
  });
}

function renderSearchResults() {
  const query = els.searchInput.value.trim().toLowerCase();
  const typeFilter = els.searchTypeFilter.value;
  const hasSearchIntent = Boolean(query || typeFilter);

  if (!hasSearchIntent) {
    els.searchResults.innerHTML = "";
    return;
  }

  const filtered = state.records
    .filter((entry) => !typeFilter || entry.type === typeFilter)
    .filter((entry) => !query || buildSearchCorpus(entry).includes(query))
    .sort((a, b) => (b.date + (b.createdAt || "")).localeCompare(a.date + (a.createdAt || "")));

  if (!filtered.length) {
    els.searchResults.innerHTML = `<div class="empty-state">見つかった記録はありません。言い回しを少し変えるか、種類だけで絞ってみてください。</div>`;
    return;
  }

  els.searchResults.innerHTML = filtered.slice(0, 8).map((entry) => {
    const type = getType(entry.type);
    return `
      <article class="search-card" data-entry-id="${entry.id}">
        <p class="section-label">${formatLongDate(entry.date)}</p>
        <h3>${buildEntryTitle(entry)}</h3>
        <p class="search-hint">${entry.notes || entry.questions || "記録があります。"}</p>
        <span class="search-chip">${type.name}</span>
      </article>
    `;
  }).join("");

  Array.from(els.searchResults.querySelectorAll(".search-card")).forEach((card) => {
    card.addEventListener("click", () => {
      const entry = state.records.find((item) => item.id === card.dataset.entryId);
      if (!entry) return;
      state.selectedDate = entry.date;
      state.currentMonth = new Date(entry.date);
      state.helperEntryId = entry.id;
      renderAll();
      scrollToSelectedDay();
    });
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildSaveFingerprint(entry) {
  return JSON.stringify({
    editingId: state.editingId || null,
    date: entry.date,
    type: entry.type,
    location: entry.location,
    people: entry.people,
    duration: entry.duration,
    confidence: entry.confidence,
    success: entry.success,
    reflection: entry.reflection,
    notes: entry.notes,
    questions: entry.questions,
    photos: entry.photos,
    dynamicValues: entry.dynamicValues,
  });
}

function getStoredOptions(key) {
  const raw = localStorage.getItem(`${optionPrefix}${key}`);
  if (!raw) {
    if (key === "teachers") return ["山本先生", "田中先生"];
    if (key === "locations") return ["稽古場", "自宅"];
    if (key === "people") return ["山本先生", "お弟子さん"];
    return [];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function storeOption(key, value) {
  if (!value?.trim()) return;
  const items = new Set(getStoredOptions(key));
  items.add(value.trim());
  localStorage.setItem(`${optionPrefix}${key}`, JSON.stringify([...items].sort((a, b) => a.localeCompare(b, "ja"))));
}

function refreshLocationOptions() {
  refreshQuickSuggestions();
}

function renderPhotoPreview(photos) {
  els.photoPreview.innerHTML = photos
    .map(
      (photo, index) => `
        <div class="photo-thumb">
          <img src="${photo}" alt="添付写真" data-photo-src="${photo}" />
          <button type="button" data-remove-draft-photo="${index}" aria-label="写真を削除">×</button>
        </div>
      `,
    )
    .join("");

  Array.from(els.photoPreview.querySelectorAll("[data-remove-draft-photo]")).forEach((button) => {
    button.addEventListener("click", () => {
      state.draftPhotos.splice(Number(button.dataset.removeDraftPhoto), 1);
      renderPhotoPreview(state.draftPhotos);
      setPhotoMessage(state.draftPhotos.length ? `${state.draftPhotos.length}枚を保存予定です。` : "");
    });
  });

  bindPhotoClicks(els.photoPreview);
}

function deletePhotoFromEntry(entryId, photoIndex) {
  const entry = state.records.find((item) => item.id === entryId);
  if (!entry || !Array.isArray(entry.photos)) return;
  entry.photos = entry.photos.filter((_, index) => index !== photoIndex);
  entry.updatedAt = new Date().toISOString();
  saveRecords();
  renderAll();
}

function renderSelectedDay() {
  els.selectedDateLabel.textContent = formatLongDate(state.selectedDate);
  const entries = getRecordsForDate(state.selectedDate).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  document.getElementById("quick-add").textContent = entries.length ? "新しい記録を追加" : "この日に追加";

  if (!entries.length) {
    els.selectedDayEntries.innerHTML = `<div class="empty-state">まだ記録がありません。<br />「この日に追加」から、その日の学びをすぐ残せます。</div>`;
    return;
  }

  if (!state.helperEntryId || !entries.some((entry) => entry.id === state.helperEntryId)) {
    state.helperEntryId = entries[0].id;
  }

  els.selectedDayEntries.innerHTML = "";
  entries.forEach((entry) => {
    const node = els.entryTemplate.content.firstElementChild.cloneNode(true);
    const type = getType(entry.type);
    node.querySelector(".entry-type-label").textContent = type.name;
    node.querySelector(".entry-title").textContent = buildEntryTitle(entry);
    node.querySelector(".entry-score").textContent = `${entry.confidence} / 5`;
    node.querySelector(".entry-notes").textContent = entry.notes || "メモはまだありません。";
    node.querySelector(".entry-questions").textContent = entry.questions ? `まだよくわからないこと: ${entry.questions}` : "";
    node.querySelector(".entry-advice").innerHTML = buildAdvice(entry)
      .map((tip) => `<span class="advice-chip">${escapeHtml(tip)}</span>`)
      .join("");

    const photoBox = node.querySelector(".entry-photos");
    photoBox.classList.toggle("large-grid", Boolean(entry.photos?.length));
    photoBox.innerHTML = (entry.photos || [])
      .map(
        (photo, index) => `
          <div class="photo-thumb">
            <img src="${photo}" alt="記録写真" data-photo-src="${photo}" />
            <button type="button" data-remove-entry-photo="${entry.id}:${index}" aria-label="写真を削除">×</button>
          </div>
        `,
      )
      .join("");

    const meta = node.querySelector(".entry-meta");
    meta.innerHTML = buildMetaItems(entry)
      .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
      .join("");

    node.querySelector(".edit-entry").addEventListener("click", () => openModal(entry.date, entry.id));
    node.querySelector(".delete-entry").addEventListener("click", () => deleteEntry(entry.id));

    Array.from(node.querySelectorAll("[data-remove-entry-photo]")).forEach((button) => {
      button.addEventListener("click", () => {
        const [, photoIndex] = (button.dataset.removeEntryPhoto || "").split(":");
        deletePhotoFromEntry(entry.id, Number(photoIndex));
      });
    });

    bindPhotoClicks(node);
    els.selectedDayEntries.appendChild(node);
  });
}

function buildAdvice(entry) {
  const support = buildHelperContent(entry);
  if (entry.questions && support?.advice?.length) return [support.advice[0]];
  if (entry.reflection && support?.advice?.[1]) return [support.advice[1]];
  if (entry.type === "selfPractice" && support?.advice?.[2]) return [support.advice[2]];
  if (support?.advice?.length) return [support.advice[0]];
  return ["今日の記録の中で、次にいちばん整えたい一点だけ決めておくと次回が進めやすくなります。"];
}

function renderSelectedDay() {
  els.selectedDateLabel.textContent = formatLongDate(state.selectedDate);
  const entries = getRecordsForDate(state.selectedDate).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  document.getElementById("quick-add").textContent = entries.length ? "新しい記録を追加" : "この日に追加";

  if (!entries.length) {
    els.selectedDayEntries.innerHTML = `<div class="empty-state">まだ記録がありません。<br />「この日に追加」から、その日の学びを残せます。</div>`;
    return;
  }

  if (!state.helperEntryId || !entries.some((entry) => entry.id === state.helperEntryId)) {
    state.helperEntryId = entries[0].id;
  }

  els.selectedDayEntries.innerHTML = "";
  entries.forEach((entry) => {
    const node = els.entryTemplate.content.firstElementChild.cloneNode(true);
    const type = getType(entry.type);
    node.querySelector(".entry-type-label").textContent = type.name;
    node.querySelector(".entry-title").textContent = buildEntryTitle(entry);
    node.querySelector(".entry-score").textContent = `${entry.confidence} / 5`;
    node.querySelector(".entry-notes").textContent = entry.notes || "メモはまだありません。";
    node.querySelector(".entry-questions").textContent = entry.questions ? `まだよくわからないこと: ${entry.questions}` : "";
    node.querySelector(".entry-notes").insertAdjacentHTML("afterend", buildOutcomeMarkup(entry, "entry"));
    node.querySelector(".entry-advice").innerHTML = buildAdvice(entry)
      .map((tip) => `<span class="advice-chip">${escapeHtml(tip)}</span>`)
      .join("");

    const photoBox = node.querySelector(".entry-photos");
    photoBox.classList.toggle("large-grid", Boolean(entry.photos?.length));
    photoBox.innerHTML = (entry.photos || [])
      .map(
        (photo, index) => `
          <div class="photo-thumb">
            <img src="${photo}" alt="記録写真" data-photo-src="${photo}" />
            <button type="button" data-remove-entry-photo="${entry.id}:${index}" aria-label="写真を削除">×</button>
          </div>
        `,
      )
      .join("");

    const meta = node.querySelector(".entry-meta");
    meta.innerHTML = buildMetaItems(entry)
      .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
      .join("");

    node.querySelector(".edit-entry").addEventListener("click", () => openModal(entry.date, entry.id));
    node.querySelector(".delete-entry").addEventListener("click", () => deleteEntry(entry.id));
    Array.from(node.querySelectorAll("[data-remove-entry-photo]")).forEach((button) => {
      button.addEventListener("click", () => {
        const [, photoIndex] = (button.dataset.removeEntryPhoto || "").split(":");
        deletePhotoFromEntry(entry.id, Number(photoIndex));
      });
    });
    bindPhotoClicks(node);
    els.selectedDayEntries.appendChild(node);
  });
}

function renderTypeDetail() {
  const type = getType(state.selectedTypeId);
  const typeEntries = state.records
    .filter((entry) => entry.type === type.id)
    .sort((a, b) => (b.date + (b.createdAt || "")).localeCompare(a.date + (a.createdAt || "")));
  const monthTypeEntries = getMonthEntries(state.currentMonth).filter((entry) => entry.type === type.id);
  const avgConfidence = typeEntries.length
    ? (typeEntries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / typeEntries.length).toFixed(1)
    : "0.0";
  const latestEntry = typeEntries[0];
  const knowledgeCards = buildTypeKnowledgeCards(type, typeEntries);
  const photoGallery = typeEntries.flatMap((entry) => (entry.photos || []).map((photo) => ({ photo, date: entry.date }))).slice(0, 6);
  const recentMarkup = typeEntries.length
    ? typeEntries
        .slice(0, 3)
        .map(
          (entry) => `
            <div class="recent-item">
              <strong>${formatLongDate(entry.date)}</strong>
              <p class="detail-subtext">${escapeHtml(entry.notes || entry.questions || "この分類の記録があります。")}</p>
              ${buildOutcomeMarkup(entry, "detail")}
            </div>
          `,
        )
        .join("")
    : `<div class="empty-state">この分類の記録はまだありません。</div>`;

  els.typeDetailCard.innerHTML = `
    <p class="section-label">この分類のようす</p>
    <h3>${type.name}</h3>
    <p class="type-support">${type.summary}</p>
    <div class="detail-hero">
      <div class="detail-stat-grid">
        <div class="detail-stat"><strong>累計</strong><span>${typeEntries.length}件</span></div>
        <div class="detail-stat"><strong>今月</strong><span>${monthTypeEntries.length}件</span></div>
        <div class="detail-stat"><strong>平均のできた度</strong><span>${avgConfidence} / 5</span></div>
      </div>
      <p class="detail-subtext">${latestEntry ? `直近の記録は ${formatLongDate(latestEntry.date)} です。` : "まだこの分類の記録はありません。"}</p>
    </div>
    <div class="knowledge-grid">${knowledgeCards}</div>
    ${
      photoGallery.length
        ? `<div class="photo-section"><p class="section-label">この分類の写真</p><div class="photo-gallery-grid">${photoGallery
            .map(({ photo, date }) => `<img src="${photo}" alt="${type.name}の記録写真 ${date}" data-photo-src="${photo}" />`)
            .join("")}</div></div>`
        : ""
    }
    <div class="recent-list">${recentMarkup}</div>
  `;
  bindPhotoClicks(els.typeDetailCard);
}

function renderMonthReport() {
  const monthEntries = getMonthEntries(state.currentMonth).sort((a, b) => a.date.localeCompare(b.date));
  els.monthReportTitle.textContent = `${state.currentMonth.getFullYear()}年 ${state.currentMonth.getMonth() + 1}月のまとめ`;
  const focusType = mostFrequent(monthEntries.map((entry) => getType(entry.type).name)) || "まだありません";
  const typeBars = teaRecordTypes
    .map((type) => ({ name: type.name, count: monthEntries.filter((entry) => entry.type === type.id).length }))
    .filter((item) => item.count > 0);
  const maxTypeCount = Math.max(...typeBars.map((item) => item.count), 1);
  const monthHours = sumPracticeHours(monthEntries);
  const totalHours = sumPracticeHours(state.records);
  const stats = [
    ["記録件数", `${monthEntries.length}件`],
    ["今月お茶と向き合った時間", formatHours(monthHours)],
    ["これまでの累積時間", formatHours(totalHours)],
    ["平均のできた度", monthEntries.length ? `${(monthEntries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / monthEntries.length).toFixed(1)} / 5` : "0.0 / 5"],
    ["いちばん多い記録", focusType],
    ["先生・場所の蓄積", `${getStoredOptions("teachers").length}名 / ${getStoredOptions("locations").length}か所`],
  ];

  els.monthReportSummary.innerHTML = `
    <div class="month-report-grid">
      ${stats.map(([label, value]) => `<div class="report-stat"><strong>${label}</strong><p>${value}</p></div>`).join("")}
    </div>
    <div class="report-card report-highlight">
      <h3>今月のふりかえり</h3>
      <p class="report-lead">${buildMonthlyActivitySummary(monthEntries)}</p>
      <p>${buildMonthlyLearningSummary(monthEntries)}</p>
      <p>${buildMonthlyNextPractice(monthEntries)}</p>
      <p>${buildMonthlyAppNote(monthEntries)}</p>
    </div>
    <div class="progress-grid">
      <div class="progress-card">
        <strong>分類ごとの記録数</strong>
        <div class="bar-list">
          ${typeBars.length
            ? typeBars
                .map(
                  (item) => `
                    <div class="bar-row">
                      <span>${item.name}</span>
                      <div class="bar-track"><div class="bar-fill" style="width:${(item.count / maxTypeCount) * 100}%"></div></div>
                      <strong>${item.count}</strong>
                    </div>
                  `,
                )
                .join("")
            : `<p class="trend-note">今月はまだ記録がありません。</p>`}
        </div>
      </div>
      <div class="progress-card">
        <strong>今月の進み方</strong>
        <p class="trend-note">${buildProgressSummary(monthEntries)}</p>
      </div>
    </div>
  `;

  if (!monthEntries.length) {
    els.monthReportList.innerHTML = `<div class="empty-state">この月の記録はまだありません。</div>`;
    return;
  }

  els.monthReportList.innerHTML = monthEntries
    .map(
      (entry) => `
        <article class="report-card">
          <p class="section-label">${formatLongDate(entry.date)}</p>
          <h3>${buildEntryTitle(entry)}</h3>
          <p>${escapeHtml(entry.notes || "メモはまだありません。")}</p>
          ${buildOutcomeMarkup(entry, "detail")}
          ${entry.questions ? `<p class="detail-subtext"><strong class="note-label">まだよくわからないこと</strong>${escapeHtml(entry.questions)}</p>` : ""}
        </article>
      `,
    )
    .join("");
}

function buildMonthlyActivitySummary(entries) {
  if (!entries.length) return "今月の記録はまだありません。まず一度残してみるだけでも、来月の見返しがぐっとしやすくなります。";

  const total = entries.length;
  const hours = formatHours(sumPracticeHours(entries));
  const lessons = entries.filter((entry) => entry.type === "lesson").length;
  const selfPractice = entries.filter((entry) => entry.type === "selfPractice").length;
  const eventCount = entries.filter((entry) => ["chakai", "tearoom", "preparation"].includes(entry.type)).length;
  const variants = [
    `今月は ${total}件、${hours} お茶と向き合えました。${lessons ? `おけいこを軸に` : ""}${selfPractice ? `自主練も重ねながら` : ""}${eventCount ? `実地の場面にも触れつつ` : ""}、学びを切らさず続けられています。`,
    `${hours} の積み重ねの中に、${total}件の記録が残っています。${lessons ? `教わったことを受け取る時間` : ""}${selfPractice ? `自分で確かめる時間` : ""}の両方があり、学び方に厚みが出てきています。`,
    `今月は ${total}件の記録があり、向き合った時間は ${hours} でした。回数だけでなく、教わる日と自分で整理する日が混ざっているのが良い流れです。`,
  ];
  return variants[(total + lessons + selfPractice + eventCount) % variants.length];
}

function buildMonthlyLearningSummary(entries) {
  if (!entries.length) return "今月はまだ学びの焦点が見えていません。次の一回で『何を覚えたか』を一つ書くだけでも軸ができます。";

  const topics = extractMonthlyTopics(entries);
  const topTopics = topics.slice(0, 3);
  const avg = entries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / entries.length;
  const questionCount = entries.filter((entry) => entry.questions).length;
  const confidenceTrend = avg >= 3.8 ? "動きに少しずつ自信が乗ってきています。" : avg >= 3 ? "覚えたことを流れとしてつなげる段階に入っています。" : "一つずつ確かめながら土台を作っている時期です。";

  if (!topTopics.length) {
    return `今月は場面ごとの気づきがしっかり残っています。${confidenceTrend}`;
  }

  const variants = [
    `今月は特に ${topTopics.join("、")} に意識が向いていました。${confidenceTrend}`,
    `${topTopics.join("、")} を繰り返し見ているので、点で覚える段階から、前後の流れごと捉える段階へ進み始めています。`,
    `${topTopics.join("、")} が今月の学びの芯でした。${questionCount ? "疑問も残せているので、理解が浅いところと深まったところの差が見えやすくなっています。" : confidenceTrend}`,
    `今月は ${topTopics.join("、")} に繰り返し触れています。同じ題材に戻れているので、たまたま分かったではなく、身につき方の輪郭が少しずつ出ています。`,
  ];
  return variants[(topTopics.join("").length + questionCount) % variants.length];
}

function buildMonthlyNextPractice(entries) {
  if (!entries.length) return "次は短い記録を一件だけでも残して、学びの土台を作るところから始めるのがおすすめです。";

  const latestQuestion = entries.filter((entry) => entry.questions).slice(-1)[0];
  const lowConfidenceEntries = entries.filter((entry) => Number(entry.confidence) <= 2);
  const topics = extractMonthlyTopics(entries);
  const practiceFocus = topics[0];

  if (latestQuestion?.questions) {
    return `次の練習では、まず「${summarizeQuestionTheme(latestQuestion.questions)}」に近い場面を一つだけ取り上げるのがおすすめです。疑問を一度に片づけず、一つに絞ると手応えが出やすくなります。`;
  }

  if (lowConfidenceEntries.length >= 2 && practiceFocus) {
    return `次は「${practiceFocus}」を短く反復して、最初の一か所だけ整える練習が向いています。全部を直すより、ひとつ整った感覚を作るほうが次に効きます。`;
  }

  if (practiceFocus) {
    return `次の練習では「${practiceFocus}」をもう一度だけ丁寧に見返してみるのがおすすめです。同じ題材に戻ることで、前回の理解が本当に身についているか確かめやすくなります。`;
  }

  return "次は、今月いちばん印象に残った場面を一つだけ選んで、動きの順番と気持ちの向け先をゆっくり確かめる練習がおすすめです。";
}

function buildProgressSummary(entries) {
  if (!entries.length) return "今月の進み方はまだこれからです。最初の一件が入ると、自分の癖や得意な場面が見え始めます。";

  const avg = entries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / entries.length;
  const highConfidence = entries.filter((entry) => Number(entry.confidence) >= 4).length;
  const selfPractice = entries.filter((entry) => entry.type === "selfPractice").length;
  const questionCount = entries.filter((entry) => entry.questions).length;

  const variants = [
    `できた度の平均は ${avg.toFixed(1)} / 5 で、手応えのある記録は ${highConfidence}件でした。${selfPractice ? "自主練も入っているので、教わったことを自分の動きに移す流れができています。" : "次に自主練が一回入ると、理解がさらに定着しやすくなります。"}`,
    `${highConfidence}件で「できた」がはっきり残っています。${questionCount ? "疑問も同時に残せているので、順調に分かることと分からないことの仕分けが進んでいます。" : "迷いをそのままにせず記録にできているのが、次の伸びにつながります。"}`,
    `平均 ${avg.toFixed(1)} / 5 まで積み上がっていて、少しずつ基準が育っています。高くできた日があるのは、再現できる感覚がもう生まれ始めているサインです。`,
  ];
  return variants[(highConfidence + selfPractice + questionCount) % variants.length];
}

function extractMonthlyTopics(entries) {
  const buckets = [];
  entries.forEach((entry) => {
    const values = entry.dynamicValues || {};
    const candidateKeys = ["temae", "practiceFocus", "studyTheme", "drill", "teachingTopic", "prepTasks", "toolName", "otherFocus"];
    candidateKeys.forEach((key) => {
      const value = values[key];
      if (!value) return;
      const list = Array.isArray(value) ? value : [value];
      list.forEach((item) => {
        const normalized = String(item).trim();
        if (!normalized || normalized.includes("先生")) return;
        buckets.push(normalized);
      });
    });
  });
  return topLabels(buckets, 3).map((label) => label.replace(/\s\(\d+\)$/, ""));
}

function summarizeQuestionTheme(text) {
  const source = String(text || "").trim();
  if (!source) return "いちばん気になっているところ";
  const separators = ["。", "、", "?", "？", " ", "　"];
  let result = source;
  separators.forEach((sep) => {
    if (result.includes(sep)) result = result.split(sep)[0];
  });
  return result.slice(0, 18) || "いちばん気になっているところ";
}

const nuancedHelpKnowledge = [
  {
    keywords: ["ふくさ", "袱紗", "帛紗", "ふくささばき", "ふくさのおりかた", "袱紗さばき"],
    lesson: "袱紗は形だけで覚えるより、置く・取る・たたむの順を小さく分けて確かめると安定しやすくなります。",
    advice: [
      "袱紗は最初から通さず、置く・取る・たたむの三つに分けて書き出してみると、迷う場所が見えやすくなります。",
      "袱紗が気になるときは、一連の流れよりも止まりやすい一動作だけをゆっくり繰り返してみると整いやすくなります。",
      "袱紗は手順を覚えるだけでなく、どこで間を取るかも一緒に意識すると落ち着いて見えやすくなります。",
    ],
  },
  {
    keywords: ["畳", "網目", "座る", "膝", "姿勢", "所作", "居ずまい"],
    lesson: "姿勢や座る位置の迷いは、手順そのものより前の土台に関わることが多いです。",
    advice: [
      "畳の網目や膝の位置が気になるときは、座る前の向きと止まる位置を先に確かめてみると、その後の所作が整いやすくなります。",
      "姿勢の迷いは動作の途中で直すより、座る瞬間だけを切り出して見直すと違いが分かりやすくなります。",
      "居ずまいは一度に全部整えず、目線・背中・膝のうち一つだけ意識してみると続けやすくなります。",
    ],
  },
  {
    keywords: ["薄茶", "濃茶", "平点前", "点前", "運び", "棚", "流れ", "順番", "手順"],
    lesson: "点前は一つひとつの形を覚える段階から、前後のつながりを見る段階へ進むと理解が深まりやすくなります。",
    advice: [
      "流れが混ざるときは、共通部分と違う部分を二列に書いてみると、覚えるべき違いが見えやすくなります。",
      "点前の順番に迷うときは、最初から最後まで通すより、止まりやすい場面の前後三手だけを書き出してみるのがおすすめです。",
      "薄茶と濃茶の違いが気になるときは、道具の扱いより先に流れの切り替わる場面を一つ選ぶと整理しやすくなります。",
    ],
  },
  {
    keywords: ["拝見", "客作法", "お客様", "正客", "お詰", "お辞儀", "客"],
    lesson: "客作法は正解を丸ごと覚えるより、誰に向かう所作かを意識すると理解しやすくなります。",
    advice: [
      "客作法が気になるときは、誰に向かう動きなのかを一つずつ言葉にしてみると、所作の意味がつかみやすくなります。",
      "拝見の流れは、受け取る・見る・返すの区切りで整理してみると、動きが落ち着きやすくなります。",
      "お辞儀や受け答えが不安なときは、手順より先に間の取り方を一つ確かめてみると全体がやわらかく見えます。",
    ],
  },
  {
    keywords: ["茶碗", "棗", "茶杓", "茶筅", "道具", "茶入", "扱い"],
    lesson: "道具の扱いは、手順だけでなく、どの道具をどう見せたい動きかまで意識すると覚えやすくなります。",
    advice: [
      "道具の扱いが混ざるときは、置く位置と向きだけを先にメモしておくと、動作全体が落ち着きやすくなります。",
      "茶碗や茶杓の扱いは、持ち替える瞬間を書き出してみると、迷いの原因を見つけやすくなります。",
      "道具まわりは名称だけでなく、いつ手が触れるかまで一緒に残すと次の復習に効きやすくなります。",
    ],
  },
  {
    keywords: ["緊張", "あせる", "焦る", "慌て", "忘れ", "頭が真っ白", "不安"],
    lesson: "緊張や焦りが強い日は、できなかったことより、止まった場面を言葉にできるだけでも大きな前進です。",
    advice: [
      "焦りが出たときは、全部を直そうとせず、止まった場面を一つだけ言葉にしておくと次の稽古で確かめやすくなります。",
      "緊張が強い日は、うまくいかなかった理由より、どこまでは落ち着いてできたかを書いてみると自信が残りやすくなります。",
      "忘れてしまった場面は曖昧なままにせず、『ここで止まった』と短く残しておくだけでも次の学びにつながります。",
    ],
  },
  {
    keywords: ["先生", "教わ", "言われ", "指摘", "注意", "なおす"],
    lesson: "先生の言葉は、その場で全部覚えるより、次に試す一つへ絞ると稽古に生かしやすくなります。",
    advice: [
      "先生の言葉は、その場で全部覚えようとするより、次回すぐ試したい一文だけ残してみると動きに結びつきやすくなります。",
      "注意された点が多い日は、直す順番を一つ決めておくと稽古の終わり方が前向きになります。",
      "教わったことは『できなかったこと』だけでなく、『次に何を確かめるか』まで書くと復習しやすくなります。",
    ],
  },
  {
    keywords: ["心", "気持ち", "向き合", "マインド", "姿勢", "あり方", "集中"],
    lesson: "お茶と向き合う姿勢について書けている日は、技術だけでなく学び方そのものが深まっています。",
    advice: [
      "気持ちの揺れが残った日は、手順の反省だけでなく『どういう気持ちで向き合いたいか』を一言添えると次の稽古が変わりやすくなります。",
      "お茶との向き合い方が気になるときは、うまくできたかより『どんな姿勢で席に入りたいか』を書いてみるのもおすすめです。",
      "学びのマインドは正解を探すより、今月大切にしたい感覚を一つ決めると積み重ねやすくなります。",
    ],
  },
];

helpKnowledge.push(...nuancedHelpKnowledge);

function buildHelperContent(entry) {
  const dynamicValuesText = Object.values(entry.dynamicValues || {})
    .flat()
    .join(" ");
  const priorityText = [entry.questions, entry.reflection, entry.notes, entry.success]
    .filter(Boolean)
    .join(" ");
  const fullText = `${priorityText} ${dynamicValuesText}`.trim();
  const textForMatch = priorityText || fullText;
  const lowerText = textForMatch.toLowerCase();
  const lowerFullText = fullText.toLowerCase();

  const matches = helpKnowledge
    .map((item) => {
      const score = item.keywords.reduce((sum, keyword) => {
        const lowerKeyword = keyword.toLowerCase();
        if (lowerText.includes(lowerKeyword)) return sum + 3;
        if (lowerFullText.includes(lowerKeyword)) return sum + 1;
        return sum;
      }, 0);
      return { item, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score);

  if (matches.length) {
    return {
      lesson: matches[0].item.lesson,
      advice: matches[0].item.advice.slice(0, 1),
      sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
    };
  }

  if (entry.questions) {
    return {
      lesson: "疑問を言葉にできている記録は、次の稽古で確かめる視点が育っている状態です。",
      advice: ["疑問は一度に解こうとせず、次回いちばん確かめたい一点だけ先に決めてみると整理しやすくなります。"],
      sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
    };
  }

  if (entry.reflection) {
    return {
      lesson: "反省点を残せているのは、できなかったことを次の学びへつなげる力が育っている証拠です。",
      advice: ["反省点が複数あるときは、次回は最初に整えたい一か所だけ選んでおくと取り組みやすくなります。"],
      sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
    };
  }

  return {
    lesson: "短い記録でも、その日の感覚を残しておくことが次の学びの土台になります。",
    advice: ["次は、印象に残った一場面だけでも言葉にしておくと、あとから振り返りやすくなります。"],
    sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
  };
}

function buildAdvice(entry) {
  const support = buildHelperContent(entry);
  return (support.advice || []).slice(0, 1);
}

function buildProgressSummary(entries) {
  if (!entries.length) {
    return "今月の記録はまだこれからです。最初の一回が入るだけでも、その月の学び方がぐっと見えやすくなります。";
  }

  const avg = entries.reduce((sum, entry) => sum + Number(entry.confidence || 0), 0) / entries.length;
  const highConfidence = entries.filter((entry) => Number(entry.confidence) >= 4).length;
  const questionCount = entries.filter((entry) => entry.questions).length;
  const reflectionCount = entries.filter((entry) => entry.reflection).length;

  const variants = [
    `できた度の平均は ${avg.toFixed(1)} / 5 で、少しずつ手応えが積み上がっています。${highConfidence ? `「できた」と感じられた記録も ${highConfidence}件 あり、良い感覚が育ってきています。` : "まだ手応えが揺れる時期でも、続けて残していること自体が大きな前進です。"}`,
    `${questionCount ? `疑問を ${questionCount}件 残せているので、分からないところを見過ごさずに学べています。` : "記録が続いていることで、その月の学びの輪郭が見えやすくなっています。"}${reflectionCount ? ` 振り返りも ${reflectionCount}件 残っていて、次につなげる視点が育っています。` : " 次は気をつけたいことを一言残すと、さらに進み方が見えやすくなります。"}`,
    `今月は、うまくいった感覚と迷った感覚の両方を拾えているのが良い流れです。平均 ${avg.toFixed(1)} / 5 という数字以上に、どこを確かめたいかが少しずつはっきりしてきています。`,
  ];
  return variants[(highConfidence + questionCount + reflectionCount) % variants.length];
}

function softenAdvicePhrase(text) {
  const phrase = String(text || "").trim();
  const replacements = new Map([
    ["最初の三動作だけを3回続ける", "最初の三動作だけを三回続けてみると、形が整いやすくなります。"],
    ["袱紗をたたむ位置を胸の前で揃える", "袱紗をたたむ位置を胸の前でそろえてみると、所作が落ち着いて見えやすくなります。"],
    ["速さより順番と高さを優先する", "速さよりも順番と手の高さをそろえることを意識すると、安定しやすくなります。"],
    ["道具を置く位置を先に決める", "道具を置く位置を先に決めておくと、その後の流れが落ち着きやすくなります。"],
    ["返す向きを一言メモにする", "返す向きを一言メモにしておくと、次に迷いにくくなります。"],
    ["受け渡しの前に一呼吸おく", "受け渡しの前に一呼吸おいてみると、動きがやわらかく整いやすくなります。"],
    ["茶碗を受けてから回すまでを通して練習", "茶碗を受けてから回すまでをひと続きで確かめてみると、客作法の流れがつかみやすくなります。"],
    ["お辞儀の深さを毎回そろえる", "お辞儀の深さを毎回そろえてみると、所作全体が落ち着いて見えやすくなります。"],
    ["回す回数と向きを短く書いておく", "回す回数と向きを短く書いておくと、次の確認がしやすくなります。"],
    ["共通部分と違う部分を2列で書く", "共通部分と違う部分を二列で書いてみると、覚えるべき違いが見えやすくなります。"],
    ["次回は一種類だけを通して行う", "次回は一種類だけにしぼって通してみると、流れをつかみやすくなります。"],
    ["迷う箇所だけ先生に確認する", "迷う箇所だけを一つ選んで先生に確かめてみると、学びが整理しやすくなります。"],
    ["違いを三つだけ書き出す", "違いを三つだけ書き出してみると、頭の中が整理しやすくなります。"],
    ["道具の置き場所を図にする", "道具の置き場所を小さく図にしてみると、位置関係が思い出しやすくなります。"],
    ["今の季節側だけを先に固める", "今の季節の側だけを先に固めてみると、混ざりにくくなります。"],
    ["一動作ごとに一瞬止まる", "一動作ごとにほんの少し間を取ってみると、姿勢や所作の乱れに気づきやすくなります。"],
    ["目線を落としすぎない", "目線を落としすぎないようにすると、全体の姿勢が整って見えやすくなります。"],
    ["肩とひじの力を抜いてから始める", "始める前に肩とひじの力を抜いてみると、動きがやわらかくなりやすいです。"],
    ["回す回数を一つに決めて繰り返す", "回す回数を一つに決めて繰り返してみると、手順が安定しやすくなります。"],
    ["置く位置を畳の縁との関係で覚える", "置く位置を畳の縁との関係で見てみると、位置がつかみやすくなります。"],
    ["受ける前後のお辞儀を一続きで行う", "受ける前後のお辞儀を一続きで意識してみると、客作法の流れがまとまりやすくなります。"],
    ["清め終わった形を1回静止して覚える", "清め終わった形を一度静止して確かめてみると、基準がつかみやすくなります。"],
    ["持ち替えの直前だけを3回繰り返す", "持ち替えの直前だけを三回繰り返してみると、迷いの場所が見えやすくなります。"],
    ["道具を戻す位置を必ず同じにする", "道具を戻す位置を毎回同じにすると、流れが安定しやすくなります。"],
    ["畳の縁との距離を一つ決める", "畳の縁との距離を一つ決めてみると、位置取りが安定しやすくなります。"],
    ["定座だけを抜き出して練習する", "定座だけを抜き出して確かめてみると、動作全体が整いやすくなります。"],
    ["置いてから手を離すまでをゆっくり行う", "置いてから手を離すまでをゆっくり行ってみると、所作が落ち着いて見えやすくなります。"],
    ["止まった前後3動作だけを2回続ける", "止まった前後三動作だけを続けてみると、つまずいた場所が整理しやすくなります。"],
    ["違いが曖昧なら二つを並べて比べる", "違いが曖昧なときは、二つを並べて比べてみると整理しやすくなります。"],
    ["次回は先生に質問を一つだけ持っていく", "次回は先生に確かめたいことを一つだけ持っていくと、学びが深まりやすくなります。"],
  ]);
  return replacements.get(phrase) || (phrase.endsWith("。") ? phrase : `${phrase}と、次に生かしやすくなります。`);
}

function saveRecords() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state.records));
  } catch (error) {
    if (error?.name === "QuotaExceededError" || error?.name === "NS_ERROR_DOM_QUOTA_REACHED") {
      throw new Error("容量いっぱいで写真を保存できません。他の日の写真を消すか、写真なしで保存してみてください。");
    }
    throw error;
  }
}

async function handlePhotoSelection(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) {
    renderPhotoPreview(state.draftPhotos);
    return;
  }
  if (files.length > 1) {
    setPhotoMessage("写真は1件につき1枚までです。1枚だけ選んでください。", "error");
    els.entryPhotos.value = "";
    return;
  }

  const totalBytes = files.reduce((sum, file) => sum + (file.size || 0), 0);
  if (totalBytes > maxPhotoTotalBytes) {
    setPhotoMessage("この写真は大きすぎて保存できません。少し軽い写真にすると保存しやすくなります。", "error");
    els.entryPhotos.value = "";
    return;
  }

  const newPhotos = await Promise.all(files.map(readFileAsDataUrl));
  state.draftPhotos = newPhotos.slice(0, 1);
  renderPhotoPreview(state.draftPhotos);
  setPhotoMessage(state.draftPhotos.length ? "写真を1枚えらびました。" : "", "ok");
  handleModalDraftChange();
  els.entryPhotos.value = "";
}

function buildHelperContent(entry) {
  const dynamicValuesText = Object.values(entry.dynamicValues || {})
    .flat()
    .join(" ");
  const priorityText = [entry.questions, entry.reflection, entry.notes, entry.success]
    .filter(Boolean)
    .join(" ");
  const fullText = `${priorityText} ${dynamicValuesText}`.trim();
  const textForMatch = priorityText || fullText;
  const lowerText = textForMatch.toLowerCase();
  const lowerFullText = fullText.toLowerCase();
  const knowledgeBase = [...nuancedHelpKnowledge, ...helpKnowledge];

  const matches = knowledgeBase
    .map((item, index) => {
      const score = item.keywords.reduce((sum, keyword) => {
        const lowerKeyword = keyword.toLowerCase();
        if (lowerText.includes(lowerKeyword)) return sum + 3;
        if (lowerFullText.includes(lowerKeyword)) return sum + 1;
        return sum;
      }, 0);
      return { item, score, index };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => (b.score - a.score) || (a.index - b.index));

  if (matches.length) {
    return {
      lesson: matches[0].item.lesson,
      advice: [softenAdvicePhrase((matches[0].item.advice || [])[0] || "")].filter(Boolean),
      sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
    };
  }

  if (entry.questions) {
    return {
      lesson: "疑問を言葉にできている記録は、次の稽古で確かめる視点が育っている状態です。",
      advice: ["疑問は一度に解こうとせず、次回いちばん確かめたい一点だけ先に決めてみると整理しやすくなります。"],
      sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
    };
  }

  if (entry.reflection) {
    return {
      lesson: "反省点を残せているのは、できなかったことを次の学びへつなげる力が育っている証拠です。",
      advice: ["反省点が複数あるときは、次回は最初に整えたい一か所だけ選んでおくと取り組みやすくなります。"],
      sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
    };
  }

  return {
    lesson: "短い記録でも、その日の感覚を残しておくことが次の学びの土台になります。",
    advice: ["次は、印象に残った一場面だけでも言葉にしておくと、あとから振り返りやすくなります。"],
    sourceNote: "記録内容と、アプリ内の学びの整理をもとに短く補っています。",
  };
}

init();

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const original = typeof reader.result === "string" ? reader.result : "";
      if (!String(file?.type || "").startsWith("image/") || !original) {
        resolve(original);
        return;
      }

      const image = new Image();
      image.onload = () => {
        const maxSide = 1600;
        const scale = Math.min(1, maxSide / Math.max(image.width || 1, image.height || 1));
        const width = Math.max(1, Math.round((image.width || 1) * scale));
        const height = Math.max(1, Math.round((image.height || 1) * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) {
          resolve(original);
          return;
        }
        context.drawImage(image, 0, 0, width, height);

        let quality = 0.82;
        let compressed = canvas.toDataURL("image/jpeg", quality);
        while (compressed.length > 900000 && quality > 0.46) {
          quality -= 0.08;
          compressed = canvas.toDataURL("image/jpeg", quality);
        }
        resolve(compressed);
      };
      image.onerror = () => resolve(original);
      image.src = original;
    };
    reader.onerror = () => reject(new Error("写真の読み込みに失敗しました。"));
    reader.readAsDataURL(file);
  });
}

function saveRecords() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state.records));
  } catch (error) {
    if (error?.name === "QuotaExceededError" || error?.name === "NS_ERROR_DOM_QUOTA_REACHED") {
      throw new Error("容量いっぱいで写真を保存できません。他の日の写真を消すか、写真なしで保存してみてください。");
    }
    throw error;
  }
}

async function handlePhotoSelection(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) {
    renderPhotoPreview(state.draftPhotos);
    return;
  }
  if (files.length > 1) {
    setPhotoMessage("写真は1件につき1枚までです。1枚だけ選んでください。", "error");
    els.entryPhotos.value = "";
    return;
  }

  const totalBytes = files.reduce((sum, file) => sum + (file.size || 0), 0);
  if (totalBytes > maxPhotoTotalBytes) {
    setPhotoMessage("この写真は大きすぎて保存できません。少し軽い写真にすると保存しやすくなります。", "error");
    els.entryPhotos.value = "";
    return;
  }

  const newPhotos = await Promise.all(files.map(readFileAsDataUrl));
  state.draftPhotos = newPhotos.slice(0, 1);
  renderPhotoPreview(state.draftPhotos);
  setPhotoMessage(state.draftPhotos.length ? "写真を1枚えらびました。保存前に軽くして保持します。" : "", "ok");
  handleModalDraftChange();
  els.entryPhotos.value = "";
}
