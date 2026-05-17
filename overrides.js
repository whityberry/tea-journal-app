(function () {
  function formatConfidenceBadge(entry) {
    return `できた度 ${Number(entry.confidence || 0)} / 5`;
  }

  function pickVariant(list, seed) {
    if (!list || !list.length) return "";
    return list[Math.abs(seed) % list.length];
  }

  function hashText(value) {
    const text = String(value || "");
    let hash = 0;
    for (let i = 0; i < text.length; i += 1) {
      hash = (hash * 31 + text.charCodeAt(i)) | 0;
    }
    return hash;
  }

  function detectAdviceTheme(entry) {
    const priorityText = [entry.questions, entry.reflection, entry.notes, entry.success]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const fullText = `${priorityText} ${Object.values(entry.dynamicValues || {}).flat().join(" ")}`.toLowerCase();
    const themeRules = [
      ["fukusa", ["ふくさ", "袱紗", "帛紗"]],
      ["posture", ["畳", "網目", "膝", "姿勢", "居ずまい", "所作"]],
      ["temae", ["点前", "薄茶", "濃茶", "平点前", "棚", "運び", "流れ", "順番"]],
      ["guest", ["拝見", "客作法", "正客", "お詰", "お辞儀", "お客様", "客"]],
      ["utensils", ["茶碗", "茶杓", "棗", "茶筅", "茶入", "道具"]],
      ["mind", ["心", "気持ち", "向き合", "マインド", "集中", "焦", "緊張", "不安", "忘れ"]],
      ["teacher", ["先生", "教わ", "言われ", "指摘", "注意"]],
      ["season", ["炉", "風炉", "季節", "五月", "六月", "初風炉"]],
    ];
    for (const [theme, keywords] of themeRules) {
      if (keywords.some((keyword) => priorityText.includes(String(keyword).toLowerCase()))) return theme;
    }
    for (const [theme, keywords] of themeRules) {
      if (keywords.some((keyword) => fullText.includes(String(keyword).toLowerCase()))) return theme;
    }
    if (entry.type === "selfPractice") return "practice";
    if (entry.type === "study") return "study";
    return "general";
  }

  const adviceVariantBank = {
    fukusa: {
      openings: ["袱紗まわりは、順番を丸ごと覚えるより", "袱紗が気になる日は、まず", "袱紗の迷いは、細かい形そのものより", "袱紗さばきは、止まりやすい場所を見つけるだけでも"],
      actions: ["置く・取る・たたむの三つに分けて確かめてみる", "最初の三動作だけを切り出して見直してみる", "手が止まる場面の前後だけをゆっくりなぞってみる", "どの高さでたたむかを一度決めてみる"],
      effects: ["次の稽古で形が整いやすくなります。", "迷いの場所がかなり見えやすくなります。", "流れ全体を崩さずに直しやすくなります。", "先生に確かめたい点も絞りやすくなります。"],
    },
    posture: {
      openings: ["姿勢や畳まわりの迷いは、動作の途中より", "畳の網目や膝の位置が気になるときは、まず", "所作の見え方を整えたい日は、最初に", "居ずまいは一度に全部直すより"],
      actions: ["座る前の向きと止まる位置だけを確かめてみる", "目線・背中・膝のうち一つだけ意識してみる", "座る瞬間だけを切り出して見直してみる", "手を動かす前の姿勢を一呼吸ぶん保ってみる"],
      effects: ["その後の所作が整いやすくなります。", "全体の印象が落ち着いて見えやすくなります。", "点前の迷いと姿勢の迷いを分けて見やすくなります。", "一つの修正で全体がすっと整いやすくなります。"],
    },
    temae: {
      openings: ["点前の流れをつかみたいときは、まず", "薄茶や濃茶の違いが混ざるときは、", "順番の迷いが出る日は、最初から通すより", "流れとして覚え直したいなら、"],
      actions: ["共通部分と違う部分を二列で書いてみる", "止まりやすい場面の前後三手だけを抜き出してみる", "一種類だけにしぼって通してみる", "切り替わる場面を一つだけ選んで比べてみる"],
      effects: ["覚えるべき違いが見えやすくなります。", "流れの芯がかなりつかみやすくなります。", "次の練習で手応えが残りやすくなります。", "先生に確認したい点も整理しやすくなります。"],
    },
    guest: {
      openings: ["客作法の迷いは、形だけより", "拝見まわりが気になるときは、まず", "受け渡しやお辞儀を整えたい日は、", "客としての所作を見直すなら、"],
      actions: ["誰に向かう動きかを一つずつ言葉にしてみる", "受ける・見る・返すの三つで区切ってみる", "前後のお辞儀を一続きで確かめてみる", "受け渡しの前に一呼吸おく意識を持ってみる"],
      effects: ["動きの意味がつかみやすくなります。", "流れがやわらかく見えやすくなります。", "迷いが手順のどこにあるか分かりやすくなります。", "席での落ち着きが出やすくなります。"],
    },
    utensils: {
      openings: ["道具の扱いが混ざるときは、", "茶碗や茶杓の迷いは、まず", "置き位置を整えたい日は、", "道具まわりを覚え直すなら、"],
      actions: ["置く位置と向きだけを先に書き出してみる", "持ち替える瞬間だけを抜き出してみる", "戻す位置を毎回同じにしてみる", "どの道具にいつ手が触れるかを短く残してみる"],
      effects: ["動き全体が落ち着きやすくなります。", "迷いの原因をかなり見つけやすくなります。", "次の復習がぐっとしやすくなります。", "所作の見え方がそろいやすくなります。"],
    },
    mind: {
      openings: ["気持ちの揺れが残った日は、", "緊張や焦りが強いときは、", "お茶との向き合い方を書けている日は、", "マインド面を整えたいなら、"],
      actions: ["止まった場面を一つだけ言葉にしてみる", "どこまでは落ち着いてできたかを書いてみる", "次の席で大切にしたい感覚を一つ決めてみる", "うまくできたかより、どう向き合いたいかを一言残してみる"],
      effects: ["次の稽古で気持ちを立て直しやすくなります。", "反省が自分を責める形になりにくくなります。", "技術の練習ともつながりやすくなります。", "続けるモチベーションが残りやすくなります。"],
    },
    teacher: {
      openings: ["先生の言葉が多かった日は、", "教わったことを生かしたいなら、", "注意点が重なったときは、", "先生の指摘を残すなら、"],
      actions: ["次回すぐ試したい一文だけ選んでみる", "直す順番を一つだけ先に決めてみる", "その場で全部覚えようとせず、一点だけ残してみる", "次に確かめたい形へ言い換えてみる"],
      effects: ["稽古の中で生かしやすくなります。", "次回の焦点がはっきりしやすくなります。", "学びが受け身のまま残りにくくなります。", "先生の言葉が動きに結びつきやすくなります。"],
    },
    season: {
      openings: ["季節や炉風炉の切り替わりは、", "季節の違いが気になるときは、", "季節の道具組を覚えたいなら、", "炉と風炉が混ざる日は、"],
      actions: ["今の季節側だけを先に固めてみる", "違いを三つだけ書き出してみる", "道具組の理由を一つだけ残してみる", "切り替わる場面だけを比べてみる"],
      effects: ["頭の中が整理しやすくなります。", "混ざりやすい部分を分けて見やすくなります。", "季節感の理解が深まりやすくなります。", "次の席でも思い出しやすくなります。"],
    },
    practice: {
      openings: ["自主練の日は、", "一人で反復するときは、", "手順を体に入れたいなら、", "短い自主練でも、"],
      actions: ["最初から通すより止まりやすい場面だけを繰り返してみる", "回数より一つの形をそろえる意識で続けてみる", "鏡を見る場面を一か所だけ決めてみる", "できた一手を一つだけ残して終えてみる"],
      effects: ["練習の手応えが残りやすくなります。", "次回の稽古につながりやすくなります。", "自分の癖が見えやすくなります。", "短時間でも意味のある復習になりやすいです。"],
    },
    study: {
      openings: ["座学や読書の内容は、", "学んだ言葉を生かしたいなら、", "知識を実践につなげるには、", "読んだことを残す日は、"],
      actions: ["次の席で試したい一語だけ選んでみる", "印象に残った言葉を場面とセットで書いてみる", "知識と動きがつながる場面を一つ探してみる", "今日の学びを自分の言葉で短く言い換えてみる"],
      effects: ["記憶に残りやすくなります。", "実践との結びつきが見えやすくなります。", "次の記録にもつながりやすくなります。", "知識が自分の感覚として育ちやすくなります。"],
    },
    general: {
      openings: ["今回の記録を次につなげるなら、", "短い記録でも、", "迷いがはっきりしない日は、", "次の一歩を決めるなら、"],
      actions: ["印象に残った一場面だけをもう一言足してみる", "次回いちばん確かめたい一点を選んでみる", "できたことと迷ったことを一つずつ並べてみる", "動きが止まった場面だけを書き足してみる"],
      effects: ["振り返りがぐっとしやすくなります。", "次の稽古で手応えを持ちやすくなります。", "先生に確認したい点も見えやすくなります。", "学びの芯がつかみやすくなります。"],
    },
  };

  buildAdvice = function buildAdviceOverride(entry) {
    const seedText = [entry.date, entry.type, entry.questions, entry.reflection, entry.notes, entry.success, JSON.stringify(entry.dynamicValues || {})].join("|");
    const seed = hashText(seedText);
    const theme = detectAdviceTheme(entry);
    const bank = adviceVariantBank[theme] || adviceVariantBank.general;
    const opening = pickVariant(bank.openings, seed);
    const action = pickVariant(bank.actions, seed >> 1);
    const effect = pickVariant(bank.effects, seed >> 2);
    return [`${opening}${action}と、${effect}`];
  };

  renderSelectedDay = function renderSelectedDayOverride() {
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
      node.querySelector(".entry-score").textContent = formatConfidenceBadge(entry);
      node.querySelector(".entry-notes").textContent = entry.notes || "メモはまだありません。";
      node.querySelector(".entry-questions").textContent = entry.questions ? `まだよくわからないこと: ${entry.questions}` : "";
      node.querySelector(".entry-advice").innerHTML = buildAdvice(entry).map((tip) => `<span class="advice-chip">${tip}</span>`).join("");
      const photoBox = node.querySelector(".entry-photos");
      photoBox.classList.toggle("large-grid", Boolean(entry.photos?.length));
      photoBox.innerHTML = (entry.photos || []).map((photo) => `<img src="${photo}" alt="記録写真" data-photo-src="${photo}" />`).join("");
      const meta = node.querySelector(".entry-meta");
      meta.innerHTML = buildMetaItems(entry).map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
      const editButton = node.querySelector(".edit-entry");
      const deleteButton = node.querySelector(".delete-entry");
      editButton.addEventListener("click", () => openModal(entry.date, entry.id));
      deleteButton.addEventListener("click", () => deleteEntry(entry.id));
      bindPhotoClicks(node);
      els.selectedDayEntries.appendChild(node);
    });
  };

  if (typeof renderAll === "function") {
    renderAll();
  }
})();
