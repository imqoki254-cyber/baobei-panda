// =========================================================================
// BAOBEI PANDA — HSK 1→6 WRITING LAB (DỊCH CÂU · VIẾT ĐOẠN · CHẤM CHỮA AI)
// Built from official HSK 5 Writing Part 2 (5 words / 80–100 chars) & HSK 6 Summary guides
// =========================================================================
(function () {
  const DRAFT_KEY = 'baobei_writing_drafts_v1';
  const AI_KEY_STORAGE = 'baobei_gemini_api_key';

  const HSK56_WRITING_GUIDE = {
    connectors: [
      { zh: '起初', py: 'qǐchū', vi: 'lúc đầu' },
      { zh: '渐渐', py: 'jiànjiàn', vi: 'dần dần' },
      { zh: '终于', py: 'zhōngyú', vi: 'cuối cùng' },
      { zh: '因此', py: 'yīncǐ', vi: 'vì vậy' },
      { zh: '然而', py: 'rán\'ér', vi: 'tuy nhiên' },
      { zh: '不仅……而且……', py: 'bùjǐn…érqiě…', vi: 'không những… mà còn…' },
      { zh: '与其……不如……', py: 'yǔqí…bùrú…', vi: 'thà… còn hơn…' },
      { zh: '虽然……但是……', py: 'suīrán…dànshì…', vi: 'tuy… nhưng…' }
    ],
    idioms: [
      { zh: '受益匪浅', py: 'shòuyì fěiqiǎn', vi: 'hưởng lợi/học hỏi được rất nhiều', hsk: 'HSK 6' },
      { zh: '坚持不懈', py: 'jiānchí bùxiè', vi: 'kiên trì không ngừng nghỉ', hsk: 'HSK 6' },
      { zh: '全力以赴', py: 'quánlì yǐ fù', vi: 'dốc toàn lực làm hết mình', hsk: 'HSK 6' },
      { zh: '事半功倍', py: 'shì bàn gōng bèi', vi: 'làm ít hiệu quả gấp đôi', hsk: 'HSK 6' },
      { zh: '恍然大悟', py: 'huǎngrán dàwù', vi: 'chợt bừng tỉnh hiểu ra', hsk: 'HSK 6' },
      { zh: '息息相关', py: 'xīxī xiāngguān', vi: 'có liên quan mật thiết', hsk: 'HSK 6' },
      { zh: '持之以恒', py: 'chí zhī yǐ héng', vi: 'bền bỉ lâu dài', hsk: 'HSK 6' },
      { zh: '束手无策', py: 'shùshǒu wúcè', vi: 'bó tay hết cách', hsk: 'HSK 6' }
    ],
    vocabUpgrade: [
      ['尝试', 'chángshì', 'thử nghiệm'],
      ['克服', 'kèfú', 'vượt qua (khó khăn)'],
      ['收获', 'shōuhuò', 'thu hoạch, gặt hái'],
      ['感激', 'gǎnjī', 'cảm kích'],
      ['顺利', 'shùnlì', 'suôn sẻ'],
      ['深刻', 'shēnkè', 'sâu sắc'],
      ['渐渐', 'jiànjiàn', 'dần dần'],
      ['决定', 'juédìng', 'quyết định']
    ],
    templates: {
      hsk5: [
        'Mở bài (1 câu): Giới thiệu bối cảnh / chủ đề — VD: 每个人都有过……的经历。 / 最近……让我印象非常深刻。',
        'Thân bài (2–3 câu): Dùng đủ 5 từ khóa + 1 câu chữ 把/被/虽然…但是… kể sự việc cụ thể.',
        'Kết bài (1 câu): Rút ra bài học/cảm nhận — VD: 通过这件事，我明白了：只要坚持不懈，就一定会有收获。'
      ],
      hsk6: [
        'Nguyên tắc tóm tắt HSK 6 (400 chữ): Đọc 1000 chữ trong 10 phút → rút gọn còn ~400 chữ trong 35 phút.',
        'Giữ khách quan ngôi thứ 3, KHÔNG chèn ý kiến cá nhân, lược bỏ lời thoại rườm rà và chi tiết miêu tả phụ.',
        'Bố cục: Nhân vật + Bối cảnh + Xung đột/Sự kiện chính + Bước ngoặt + Kết quả/Bài học của tác giả.'
      ]
    }
  };

  const TARGET_CHARS = {
    hsk1: 25,
    hsk2: 40,
    hsk3: 60,
    hsk4: 80,
    hsk4b: 90
  };

  const GRAMMAR_MARKERS = ['因为', '所以', '虽然', '但是', '不过', '不仅', '而且', '不但', '如果', '要是', '否则', '只要', '只有', '把', '被', '越来越', '既', '又', '无论', '不管', '即使', '通过', '随着', '坚持', '终于', '因此', '然而', '与其', '不如'];

  window.baobeiWritingState = {
    drafts: loadDrafts(),
    apiKey: loadApiKey(),
    showKeyBox: false,
    lastAiReport: null,
    lastLocalReport: null,
    translationChecks: {}, // `${lessonKey}_${idx}` -> report
    showModelMap: {},
    showGuide: false
  };

  function loadDrafts() {
    try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveDrafts() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(window.baobeiWritingState.drafts)); } catch (e) {}
  }
  function loadApiKey() {
    try { return localStorage.getItem(AI_KEY_STORAGE) || ''; } catch (e) { return ''; }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function escJs(str) {
    return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
  }
  function countHanzi(text) {
    const m = String(text || '').match(/[\u3400-\u9fff]/g);
    return m ? m.length : 0;
  }
  function cleanZhCompare(text) {
    return String(text || '').replace(/[\s，。！？、；：“”‘’（）().,!?;:'"《》]/g, '');
  }
  function isEn() {
    return typeof uiLang !== 'undefined' && uiLang === 'en';
  }

  function getLessonKey(lesson) {
    return `${lesson?.level || activeStudyLevel}_${lesson?.id || 1}`;
  }

  // Generate 3 Translation Prompts + 1 HSK 5–6 Paragraph Prompt tailored to the lesson
  function getWritingTasksForLesson(lesson) {
    if (!lesson) return { translations: [], paragraph: null };
    const tsList = Array.isArray(lesson.takeawaySentences) ? lesson.takeawaySentences : [];
    const exPool = (lesson.words || []).filter(w => w.exZh && w.exVi);
    const translations = [];

    tsList.slice(0, 3).forEach(ts => {
      translations.push({
        promptVi: ts.vi,
        promptEn: ts.en || ts.vi,
        context: ts.contextVi || 'Giao tiếp đời sống',
        answerZh: ts.zh,
        answerPy: ts.py || '',
        hints: (ts.usedWords || []).slice(0, 3),
        grammarTag: ts.grammarTag || ''
      });
    });

    let exIdx = 0;
    while (translations.length < 3 && exIdx < exPool.length) {
      const w = exPool[exIdx++];
      translations.push({
        promptVi: w.exVi,
        promptEn: w.exVi,
        context: 'Câu mẫu giáo trình',
        answerZh: w.exZh,
        answerPy: w.exPy || '',
        hints: [w.zh],
        grammarTag: w.pos || ''
      });
    }

    // Paragraph Writing: HSK 5 Part 2 style — 5 required words (3 core + 2 Level-Up)
    const corePick = (lesson.words || []).filter(w => w.zh && w.zh.length <= 4).slice(0, 3);
    const luPick = (lesson.levelUpWords || []).filter(w => w.zh && w.zh.length <= 4).slice(0, 2);
    const requiredWords = [...corePick, ...luPick].slice(0, 5);
    while (requiredWords.length < 5 && (lesson.words || []).length >= requiredWords.length + 1) {
      const nextW = lesson.words[requiredWords.length];
      if (nextW && !requiredWords.some(r => r.zh === nextW.zh)) requiredWords.push(nextW);
      else break;
    }

    const targetChars = TARGET_CHARS[lesson.level] || 80;
    const topicText = lesson.topic || lesson.titleVi || lesson.titleZh;
    const sampleLines = tsList.slice(0, 3).map(t => t.zh).join('');
    const fallbackSample = `${sampleLines || (lesson.words || []).slice(0, 3).map(w => w.exZh || '').join('')}`;

    return {
      translations,
      paragraph: {
        topic: topicText,
        targetChars,
        requiredWords,
        grammarHint: (lesson.grammar || []).slice(0, 2).map(g => typeof g === 'string' ? g : (g.formula || g.title)).filter(Boolean),
        modelParagraph: fallbackSample || `今天我们学习了「${lesson.titleZh}」这个主题。通过使用新学的词语，我觉得自己的中文表达越来越自然了。`,
        levelLabel: { hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4A', hsk4b: 'HSK 4B' }[lesson.level] || 'HSK 3'
      }
    };
  }

  // Character-overlap F1 similarity for translation grading
  function calcZhSimilarity(userStr, refStr) {
    const u = Array.from(cleanZhCompare(userStr));
    const r = Array.from(cleanZhCompare(refStr));
    if (!u.length || !r.length) return 0;
    const rCount = {};
    r.forEach(c => { rCount[c] = (rCount[c] || 0) + 1; });
    let match = 0;
    u.forEach(c => {
      if (rCount[c] > 0) {
        match++;
        rCount[c]--;
      }
    });
    const prec = match / u.length;
    const rec = match / r.length;
    return prec + rec > 0 ? Math.round((2 * prec * rec / (prec + rec)) * 100) : 0;
  }

  window.onTranslationInput = function (lessonKey, idx, val) {
    const k = `${lessonKey}_tr_${idx}`;
    window.baobeiWritingState.drafts[k] = val;
    saveDrafts();
  };

  window.checkTranslation = function (idx) {
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    if (!lesson) return;
    const tasks = getWritingTasksForLesson(lesson);
    const task = tasks.translations[idx];
    if (!task) return;
    const lessonKey = getLessonKey(lesson);
    const userVal = (document.getElementById(`wrTrInput-${idx}`)?.value || '').trim();
    if (!userVal) {
      showToast('Hãy nhập câu tiếng Trung trước khi chấm nhé!');
      return;
    }
    window.baobeiWritingState.drafts[`${lessonKey}_tr_${idx}`] = userVal;
    saveDrafts();

    const sim = calcZhSimilarity(userVal, task.answerZh);
    const usedHints = (task.hints || []).filter(h => userVal.includes(h));
    const missingHints = (task.hints || []).filter(h => !userVal.includes(h));
    const hasPunct = /[。！？!?]$/.test(userVal);

    let score = Math.round((sim / 100) * 8 + (hasPunct ? 1 : 0) + (missingHints.length === 0 ? 1 : 0));
    if (sim >= 95) score = 10;
    score = Math.min(10, Math.max(1, score));

    window.baobeiWritingState.translationChecks[`${lessonKey}_${idx}`] = {
      score, sim, usedHints, missingHints, hasPunct, userVal
    };

    if (score >= 8) {
      if (typeof playSfx === 'function') playSfx('correct');
      if (typeof addXp === 'function') addXp(10, `Dịch câu đạt ${score}/10!`);
    } else if (typeof playSfx === 'function') {
      playSfx('tap');
    }
    renderWritingLabPanel();
  };

  window.toggleTranslationModel = function (idx) {
    const k = `tr_${idx}`;
    window.baobeiWritingState.showModelMap[k] = !window.baobeiWritingState.showModelMap[k];
    renderWritingLabPanel();
  };

  window.onParagraphInput = function (lessonKey, val) {
    window.baobeiWritingState.drafts[`${lessonKey}_para`] = val;
    saveDrafts();
    // Live update Hanzi count & keyword badges without losing cursor focus
    const countEl = document.getElementById('wrParaCount');
    if (countEl) {
      const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
      const target = lesson ? (TARGET_CHARS[lesson.level] || 80) : 80;
      const n = countHanzi(val);
      countEl.textContent = `${n} / ${target} chữ Hán`;
      countEl.className = `px-3 py-1 rounded-full text-xs font-black ${n >= target ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-sky-50 text-[#1562C7] border border-sky-200'}`;
    }
    document.querySelectorAll('[data-wr-kw]').forEach(chip => {
      const kw = chip.getAttribute('data-wr-kw');
      const used = val.includes(kw);
      chip.className = used
        ? 'px-3 py-1 rounded-full text-xs font-black bg-emerald-500 text-white border border-emerald-600 shadow-2xs transition'
        : 'px-3 py-1 rounded-full text-xs font-extrabold bg-white text-[#143052] border border-sky-200 transition';
    });
  };

  window.insertWritingSnippet = function (snippet) {
    const ta = document.getElementById('wrParaInput');
    if (!ta) return;
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    ta.value = ta.value.slice(0, start) + snippet + ta.value.slice(end);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = start + snippet.length;
    if (lesson) window.onParagraphInput(getLessonKey(lesson), ta.value);
  };

  window.gradeParagraphLocal = function () {
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    if (!lesson) return;
    const { paragraph } = getWritingTasksForLesson(lesson);
    const text = (document.getElementById('wrParaInput')?.value || '').trim();
    if (!text) {
      showToast('Hãy viết đoạn văn tiếng Trung trước khi bấm chấm nhé!');
      return;
    }

    const hanziN = countHanzi(text);
    const target = paragraph.targetChars;
    const usedWords = paragraph.requiredWords.filter(w => text.includes(w.zh));
    const missingWords = paragraph.requiredWords.filter(w => !text.includes(w.zh));
    const usedMarkers = GRAMMAR_MARKERS.filter(m => text.includes(m));
    const usedIdioms = HSK56_WRITING_GUIDE.idioms.filter(i => text.includes(i.zh));
    const hasZhPunct = /[。！？]/.test(text);
    const hasLatinPunct = /[,.!?]/.test(text);

    // Rubric /10
    const wordScore = paragraph.requiredWords.length ? (usedWords.length / paragraph.requiredWords.length) * 4 : 4;
    const lenScore = Math.min(2, (hanziN / target) * 2);
    const structScore = Math.min(2, usedMarkers.length * 0.8 + usedIdioms.length * 1.2);
    const punctScore = hasZhPunct ? (hasLatinPunct ? 1 : 2) : 0.5;
    const totalScore = Math.min(10, Math.round((wordScore + lenScore + structScore + punctScore) * 10) / 10);

    const tips = [];
    if (missingWords.length) tips.push(`Còn thiếu từ khóa bắt buộc: ${missingWords.map(w => `「${w.zh}」`).join(', ')}. Hãy chèn tự nhiên vào đoạn.`);
    if (hanziN < target) tips.push(`Độ dài hiện tại ${hanziN}/${target} chữ Hán — hãy thêm 1 câu kể chi tiết hoặc rút ra bài học để đạt chuẩn HSK 5.`);
    if (!usedMarkers.length) tips.push('Chưa thấy liên từ ăn điểm (VD: 虽然…但是…, 不仅…而且…, 因此, 终于). Thêm 1–2 liên từ sẽ giúp đoạn văn mạch lạc hẳn!');
    if (hasLatinPunct) tips.push('Đang có dấu câu tiếng Anh/Việt (, . ! ?). Hãy đổi sang dấu câu tiếng Trung toàn giác (，。！？).');
    if (!usedIdioms.length && (lesson.level === 'hsk4' || lesson.level === 'hsk4b')) {
      tips.push('Gợi ý nâng band HSK 5–6: Thử thêm 1 thành ngữ như 「坚持不懈」, 「受益匪浅」 hoặc 「事半功倍」 ở câu kết!');
    }
    if (!tips.length) tips.push('Xuất sắc! Đoạn văn đủ từ khóa, độ dài đạt chuẩn, liên kết câu tự nhiên. Bấm thêm "Chấm bằng AI" để sửa từng câu chi tiết hơn nhé!');

    window.baobeiWritingState.lastLocalReport = {
      totalScore, hanziN, target, usedWords, missingWords, usedMarkers, usedIdioms, tips
    };

    if (totalScore >= 7.5 && typeof addXp === 'function') {
      addXp(20, `Hoàn thành bài viết đoạn (${totalScore}/10)`);
    }
    if (typeof playSfx === 'function') playSfx(totalScore >= 7 ? 'correct' : 'tap');
    renderWritingLabPanel();
  };

  function buildAiGradingPrompt(lesson, paragraph, userText) {
    const kws = paragraph.requiredWords.map(w => `${w.zh} (${w.py}: ${w.vi})`).join(', ');
    return `Bạn là giám khảo chấm thi HSK 5 & HSK 6 bản xứ. Hãy chấm chữa bài viết tiếng Trung sau đây bằng TIẾNG VIỆT rõ ràng, dễ hiểu:

- Chủ đề bài học (${paragraph.levelLabel} · Bài ${lesson.id}): ${lesson.titleZh} — ${paragraph.topic}
- Từ khóa bắt buộc (định dạng HSK 5 Part 2): ${kws}
- Độ dài mục tiêu: khoảng ${paragraph.targetChars} chữ Hán
- Bài viết của học viên:
"""
${userText}
"""

Hãy trả lời theo đúng 5 mục ngắn gọn:
1. **Điểm & Band ước tính** (thang 10 + ước lượng trình độ HSK)
2. **Kiểm tra từ khóa & độ dài**
3. **Sửa lỗi từng câu** (chỉ rõ ❌ Câu gốc → ✅ Câu sửa → Giải thích ngắn gọn)
4. **Phiên bản nâng cấp chuẩn HSK 5–6** (viết lại tự nhiên hơn, có Pinyin + dịch tiếng Việt)
5. **1–2 mẹo thực chiến** để lần sau viết hay hơn.`;
  }

  window.copyWritingPromptForAi = function () {
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    if (!lesson) return;
    const { paragraph } = getWritingTasksForLesson(lesson);
    const text = (document.getElementById('wrParaInput')?.value || '').trim();
    if (!text) {
      showToast('Hãy viết bài trước khi sao chép gửi AI chấm nhé!');
      return;
    }
    const prompt = buildAiGradingPrompt(lesson, paragraph, text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(prompt).then(() => {
        showToast('Đã copy bài + prompt chấm chữa! Dán ngay vào ChatGPT / Gemini nhé.');
      }).catch(() => fallbackCopy(prompt));
    } else {
      fallbackCopy(prompt);
    }
  };

  function fallbackCopy(str) {
    const el = document.createElement('textarea');
    el.value = str;
    document.body.appendChild(el);
    el.select();
    try { document.execCommand('copy'); showToast('Đã sao chép prompt chấm chữa AI!'); } catch (e) {}
    el.remove();
  }

  window.toggleGeminiKeyBox = function () {
    window.baobeiWritingState.showKeyBox = !window.baobeiWritingState.showKeyBox;
    renderWritingLabPanel();
  };

  window.saveGeminiApiKey = function () {
    const val = (document.getElementById('wrGeminiKeyInput')?.value || '').trim();
    window.baobeiWritingState.apiKey = val;
    try {
      if (val) localStorage.setItem(AI_KEY_STORAGE, val);
      else localStorage.removeItem(AI_KEY_STORAGE);
    } catch (e) {}
    window.baobeiWritingState.showKeyBox = false;
    showToast(val ? 'Đã lưu Gemini API Key trên trình duyệt của bạn!' : 'Đã xóa API Key.');
    renderWritingLabPanel();
  };

  window.gradeParagraphWithGemini = async function () {
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    if (!lesson) return;
    const key = window.baobeiWritingState.apiKey;
    if (!key) {
      window.baobeiWritingState.showKeyBox = true;
      showToast('Dán Gemini API Key cá nhân (miễn phí) hoặc bấm "Copy gửi ChatGPT/Gemini" nhé!');
      renderWritingLabPanel();
      return;
    }
    const text = (document.getElementById('wrParaInput')?.value || '').trim();
    if (!text) {
      showToast('Hãy viết bài trước khi nhờ AI chấm chữa nhé!');
      return;
    }
    const { paragraph } = getWritingTasksForLesson(lesson);
    const prompt = buildAiGradingPrompt(lesson, paragraph, text);

    const outBox = document.getElementById('wrAiResultBox');
    if (outBox) {
      outBox.classList.remove('hidden');
      outBox.innerHTML = `<div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs font-extrabold text-indigo-800 animate-pulse">AI Giám khảo HSK đang đọc và chấm chữa từng câu cho bạn...</div>`;
    }

    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data?.error?.message || `HTTP ${resp.status}`);
      }
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Không nhận được phản hồi từ AI.';
      window.baobeiWritingState.lastAiReport = reply;
      if (typeof playSfx === 'function') playSfx('complete');
      if (typeof addXp === 'function') addXp(25, 'Nhận phản hồi chấm chữa từ Gemini AI!');
      renderWritingLabPanel();
    } catch (err) {
      if (outBox) {
        outBox.innerHTML = `<div class="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800">Không kết nối được Gemini AI (${esc(err.message)}). Kiểm tra lại API Key hoặc dùng nút <strong>Copy gửi ChatGPT / Gemini</strong> nhé!</div>`;
      }
    }
  };

  window.toggleWritingGuide = function () {
    window.baobeiWritingState.showGuide = !window.baobeiWritingState.showGuide;
    renderWritingLabPanel();
  };

  window.toggleParagraphModel = function () {
    window.baobeiWritingState.showModelMap.para = !window.baobeiWritingState.showModelMap.para;
    renderWritingLabPanel();
  };

  // Main renderer for Kho Bài Học sub-tab #libPanel-writing
  window.renderWritingLabPanel = function () {
    const box = document.getElementById('writingLabContainer');
    if (!box) return;
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    if (!lesson) {
      box.innerHTML = `<div class="p-6 text-center text-xs font-bold text-inkMuted">Chọn một bài học để bắt đầu luyện viết!</div>`;
      return;
    }

    const lessonKey = getLessonKey(lesson);
    const { translations, paragraph } = getWritingTasksForLesson(lesson);
    const paraDraft = window.baobeiWritingState.drafts[`${lessonKey}_para`] || '';
    const paraCount = countHanzi(paraDraft);
    const localRep = window.baobeiWritingState.lastLocalReport;
    const aiRep = window.baobeiWritingState.lastAiReport;

    box.innerHTML = `
      <div class="space-y-6">
        <!-- HEADER & HSK 5-6 WRITING GUIDE TOGGLE -->
        <div class="rounded-[26px] bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#2563EB] text-white p-5 sm:p-6 shadow-md">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="max-w-2xl">
              <span class="inline-flex px-3 py-1 rounded-full bg-white/20 border border-white/30 text-[10px] font-black uppercase tracking-wider">LUYỆN VIẾT THỰC CHIẾN · CHUẨN HSK 5 &amp; HSK 6</span>
              <h3 class="text-xl sm:text-2xl font-black mt-2">${esc(paragraph.levelLabel)} · Bài ${lesson.id}: Dịch Câu &amp; Viết Đoạn</h3>
              <p class="text-xs sm:text-sm text-teal-50 font-semibold mt-1">Tự động kết hợp từ vựng sách, từ Level-Up và cấu trúc viết HSK 5 Part 2 (5 từ khóa / 80–100 chữ) + chiến thuật tóm tắt HSK 6.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="toggleWritingGuide()" class="btn-press px-3.5 py-2 rounded-xl bg-white text-teal-800 text-xs font-extrabold shadow-xs">
                ${window.baobeiWritingState.showGuide ? 'Ẩn cẩm nang HSK 5–6' : 'Cẩm nang viết HSK 5–6'}
              </button>
              <button onclick="toggleGeminiKeyBox()" class="btn-press px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-extrabold">
                ${window.baobeiWritingState.apiKey ? 'AI: Đã kết nối ✓' : 'Cài đặt Gemini AI'}
              </button>
            </div>
          </div>

          ${window.baobeiWritingState.showKeyBox ? `
            <div class="mt-4 p-4 rounded-2xl bg-white/95 text-[#143052] space-y-2">
              <p class="text-xs font-extrabold">Kết nối Gemini API Key cá nhân (chỉ lưu trên trình duyệt máy bạn, hoàn toàn riêng tư):</p>
              <div class="flex flex-wrap gap-2">
                <input id="wrGeminiKeyInput" type="password" value="${esc(window.baobeiWritingState.apiKey)}" placeholder="Dán AIza... từ Google AI Studio"
                  class="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:outline-none focus:border-teal-600" />
                <button onclick="saveGeminiApiKey()" class="btn-press px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-extrabold">Lưu Key</button>
              </div>
              <p class="text-[11px] text-slate-500">Không có API key? Bạn vẫn dùng được <strong>Chấm thông minh tức thì</strong> hoặc bấm <strong>Copy gửi ChatGPT / Gemini</strong> miễn phí 100%.</p>
            </div>
          ` : ''}

          ${window.baobeiWritingState.showGuide ? `
            <div class="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-3 text-[#143052]">
              <div class="p-4 rounded-2xl bg-white/95 space-y-2">
                <h4 class="text-xs font-black uppercase text-teal-700">Bí kíp viết HSK 5 (80–100 chữ / 5 từ)</h4>
                <ul class="space-y-1 text-xs font-semibold text-slate-700 list-disc pl-4">
                  ${HSK56_WRITING_GUIDE.templates.hsk5.map(t => `<li>${esc(t)}</li>`).join('')}
                </ul>
                <p class="text-[11px] font-black text-teal-700 pt-1">Liên từ nâng band (bấm để chèn vào bài viết):</p>
                <div class="flex flex-wrap gap-1.5">
                  ${HSK56_WRITING_GUIDE.connectors.map(c => `<button onclick="insertWritingSnippet('${escJs(c.zh)}')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[11px] font-bold text-teal-900"><span class="font-zh">${esc(c.zh)}</span> (${esc(c.vi)})</button>`).join('')}
                </div>
              </div>
              <div class="p-4 rounded-2xl bg-white/95 space-y-2">
                <h4 class="text-xs font-black uppercase text-rose-700">Bí kíp HSK 6 (Tóm tắt 400 chữ &amp; Thành ngữ)</h4>
                <ul class="space-y-1 text-xs font-semibold text-slate-700 list-disc pl-4">
                  ${HSK56_WRITING_GUIDE.templates.hsk6.map(t => `<li>${esc(t)}</li>`).join('')}
                </ul>
                <p class="text-[11px] font-black text-rose-700 pt-1">Thành ngữ ghi điểm (bấm để chèn):</p>
                <div class="flex flex-wrap gap-1.5">
                  ${HSK56_WRITING_GUIDE.idioms.map(i => `<button onclick="insertWritingSnippet('${escJs(i.zh)}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[11px] font-bold text-rose-900"><span class="font-zh">${esc(i.zh)}</span> (${esc(i.vi)})</button>`).join('')}
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <!-- PART A: TRANSLATION DRILLS (DỊCH CÂU) -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-sm sm:text-base font-extrabold text-[#143052]">Phần 1 · Luyện Dịch Câu Việt → Trung (${translations.length} câu)</h4>
            <span class="text-[11px] font-bold text-slate-500">Gõ tiếng Trung → Bấm Kiểm tra</span>
          </div>
          <div class="grid grid-cols-1 gap-3">
            ${translations.map((tr, idx) => {
              const draft = window.baobeiWritingState.drafts[`${lessonKey}_tr_${idx}`] || '';
              const chk = window.baobeiWritingState.translationChecks[`${lessonKey}_${idx}`];
              const showModel = !!window.baobeiWritingState.showModelMap[`tr_${idx}`];
              return `
                <div class="p-4 rounded-2xl bg-white border-2 border-slate-100 shadow-2xs space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="px-2.5 py-0.5 rounded-full bg-sky-100 text-[#1562C7] text-[10px] font-black">CÂU ${idx + 1}</span>
                      <span class="text-[11px] font-bold text-slate-500">${esc(tr.context)}</span>
                      ${tr.grammarTag ? `<span class="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-extrabold">${esc(tr.grammarTag)}</span>` : ''}
                    </div>
                    ${tr.hints?.length ? `<span class="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">Gợi ý: ${tr.hints.map(esc).join(' · ')}</span>` : ''}
                  </div>
                  <p class="text-sm sm:text-[15px] font-extrabold text-[#143052]">“${esc(isEn() ? tr.promptEn : tr.promptVi)}”</p>
                  <div class="flex flex-col sm:flex-row gap-2">
                    <input id="wrTrInput-${idx}" type="text" value="${esc(draft)}"
                      oninput="onTranslationInput('${escJs(lessonKey)}', ${idx}, this.value)"
                      placeholder="Nhập bản dịch tiếng Trung của bạn..."
                      class="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-zh text-base font-bold text-[#143052] focus:outline-none focus:border-[#2482F5] focus:bg-white" />
                    <button onclick="checkTranslation(${idx})" class="btn-press px-5 py-2.5 rounded-xl bg-[#2482F5] hover:bg-[#1B6FE0] text-white text-xs font-extrabold shrink-0">Chấm câu</button>
                    <button onclick="toggleTranslationModel(${idx})" class="btn-press px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold shrink-0">${showModel ? 'Ẩn mẫu' : 'Xem mẫu'}</button>
                  </div>
                  ${chk ? `
                    <div class="p-3 rounded-xl text-xs font-semibold border ${chk.score >= 8 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-950'}">
                      <strong>Điểm: ${chk.score}/10 (Khớp ${chk.sim}%)</strong> —
                      ${chk.missingHints.length ? `Còn thiếu từ gợi ý: ${chk.missingHints.map(h => `「${h}」`).join(', ')}. ` : 'Đã dùng đủ từ gợi ý! '}
                      ${!chk.hasPunct ? 'Nhớ thêm dấu câu kết thúc (。！？).' : ''}
                    </div>
                  ` : ''}
                  ${showModel ? `
                    <div class="p-3 rounded-xl bg-sky-50/80 border border-sky-200 flex items-start justify-between gap-2">
                      <div>
                        <p class="font-zh text-base font-bold text-[#143052]">${esc(tr.answerZh)}</p>
                        ${tr.answerPy ? `<p class="text-[11px] font-bold text-[#1562C7] mt-0.5">${esc(tr.answerPy)}</p>` : ''}
                      </div>
                      <button onclick="speakChinese('${escJs(tr.answerZh)}', 0.9)" class="btn-press shrink-0 px-3 py-1 rounded-lg bg-white border border-sky-200 text-[11px] font-extrabold text-[#1562C7]">Nghe</button>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- PART B: PARAGRAPH WRITING (HSK 5 PART 2 STYLE) + AI GRADING -->
        <div class="p-5 sm:p-6 rounded-[26px] bg-gradient-to-br from-white via-[#F8FBFF] to-[#EEF6FF] border-2 border-sky-200/80 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span class="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-black uppercase">PHẦN 2 · VIẾT ĐOẠN VĂN CHUẨN HSK 5 PART 2</span>
              <h4 class="text-base sm:text-lg font-extrabold text-[#143052] mt-1.5">Chủ đề: ${esc(paragraph.topic)}</h4>
              <p class="text-xs font-medium text-slate-600 mt-0.5">Viết 1 đoạn văn ngắn sử dụng <strong>đủ 5 từ khóa bên dưới</strong> (gõ đúng từ nào chip tự chuyển sang màu xanh ✓).</p>
            </div>
            <span id="wrParaCount" class="px-3 py-1 rounded-full text-xs font-black ${paraCount >= paragraph.targetChars ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-sky-50 text-[#1562C7] border border-sky-200'}">${paraCount} / ${paragraph.targetChars} chữ Hán</span>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[11px] font-extrabold text-slate-500 uppercase mr-1">5 từ bắt buộc:</span>
            ${paragraph.requiredWords.map(w => {
              const used = paraDraft.includes(w.zh);
              return `<button type="button" data-wr-kw="${esc(w.zh)}" onclick="insertWritingSnippet('${escJs(w.zh)}')" title="${esc(w.py)} — ${esc(w.vi)}"
                class="${used ? 'px-3 py-1 rounded-full text-xs font-black bg-emerald-500 text-white border border-emerald-600 shadow-2xs transition' : 'px-3 py-1 rounded-full text-xs font-extrabold bg-white text-[#143052] border border-sky-200 hover:border-[#2482F5] transition'}">
                <span class="font-zh">${esc(w.zh)}</span> <span class="text-[10px] opacity-80">(${esc(w.vi)})</span>
              </button>`;
            }).join('')}
          </div>

          <textarea id="wrParaInput" rows="5"
            oninput="onParagraphInput('${escJs(lessonKey)}', this.value)"
            placeholder="Bắt đầu viết đoạn văn tiếng Trung của bạn tại đây... (VD: 今天……虽然……但是……)"
            class="w-full p-4 rounded-2xl bg-white border-2 border-sky-200 font-zh text-base sm:text-lg font-medium text-[#143052] leading-relaxed focus:outline-none focus:border-[#2482F5] shadow-inner">${esc(paraDraft)}</textarea>

          <div class="flex flex-wrap items-center gap-2.5">
            <button onclick="gradeParagraphLocal()" class="duo-btn duo-btn-emerald px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black">Chấm thông minh ngay</button>
            <button onclick="gradeParagraphWithGemini()" class="duo-btn duo-btn-sky px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black">Nhờ Gemini AI chấm chữa</button>
            <button onclick="copyWritingPromptForAi()" class="duo-btn duo-btn-white px-4 py-2.5 rounded-2xl text-xs font-extrabold">Copy gửi ChatGPT / Gemini</button>
            <button onclick="toggleParagraphModel()" class="btn-press px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">${window.baobeiWritingState.showModelMap.para ? 'Ẩn đoạn mẫu' : 'Xem đoạn mẫu'}</button>
          </div>

          ${window.baobeiWritingState.showModelMap.para ? `
            <div class="p-4 rounded-2xl bg-sky-50 border border-sky-200 space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-black uppercase text-[#1562C7]">Đoạn văn mẫu tham khảo</span>
                <button onclick="speakChinese('${escJs(paragraph.modelParagraph)}', 0.9)" class="px-2.5 py-0.5 rounded-full bg-white border border-sky-200 text-[10px] font-extrabold text-[#1562C7]">Nghe mẫu</button>
              </div>
              <p class="font-zh text-base font-bold text-[#143052] leading-relaxed">${esc(paragraph.modelParagraph)}</p>
            </div>
          ` : ''}

          ${localRep ? `
            <div class="p-4 rounded-2xl border-2 ${localRep.totalScore >= 8 ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'} space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h5 class="text-sm font-black">Kết quả chấm tức thì: ${localRep.totalScore} / 10 điểm</h5>
                <span class="text-xs font-bold">${localRep.hanziN}/${localRep.target} chữ · ${localRep.usedWords.length}/${paragraph.requiredWords.length} từ khóa · ${localRep.usedMarkers.length} liên từ · ${localRep.usedIdioms.length} thành ngữ</span>
              </div>
              <ul class="list-disc pl-5 text-xs font-semibold space-y-1">
                ${localRep.tips.map(tip => `<li>${esc(tip)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          <div id="wrAiResultBox" class="${aiRep ? '' : 'hidden'}">
            ${aiRep ? `
              <div class="p-5 rounded-2xl bg-indigo-50/80 border-2 border-indigo-200 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-black uppercase text-indigo-800">Nhận xét &amp; Chữa bài từ Gemini AI</span>
                  <button onclick="window.baobeiWritingState.lastAiReport=null; renderWritingLabPanel();" class="text-[11px] font-bold text-indigo-600 hover:underline">Xóa</button>
                </div>
                <div class="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed whitespace-pre-wrap">${esc(aiRep)}</div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  };
})();
