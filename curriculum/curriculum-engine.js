// =========================================================================
// BAOBEI PANDA — UNIFIED CURRICULUM, GRAMMAR LAB, LIFE SENTENCES & 50-Q EXAM ENGINE
// Covers all 68 lessons across HSK 1, HSK 2, HSK 3, HSK 4A, and HSK 4B (《新HSK教程》 3.0)
// =========================================================================
(function () {
  const TONE_GROUPS = [
    ['ā', 'á', 'ǎ', 'à'],
    ['ē', 'é', 'ě', 'è'],
    ['ī', 'í', 'ǐ', 'ì'],
    ['ō', 'ó', 'ǒ', 'ò'],
    ['ū', 'ú', 'ǔ', 'ù'],
    ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
    ['Ā', 'Á', 'Ǎ', 'À'],
    ['Ē', 'É', 'Ě', 'È'],
    ['Ī', 'Í', 'Ǐ', 'Ì'],
    ['Ō', 'Ó', 'Ǒ', 'Ò'],
    ['Ū', 'Ú', 'Ǔ', 'Ù']
  ];

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeJsSingle(str) {
    return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
  }

  // Generate 3 realistic Pinyin distractors (tone shifts + common initial/final confusions)
  function generatePinyinDistractors(correctPy, poolPinyins = []) {
    const distractors = new Set();
    const base = String(correctPy || '').trim();
    if (!base) return ['nǐ hǎo', 'xièxie', 'zàijiàn'];

    // 1. Tone mutations on each accented vowel
    const chars = Array.from(base);
    for (let idx = 0; idx < chars.length; idx++) {
      const ch = chars[idx];
      for (const grp of TONE_GROUPS) {
        const pos = grp.indexOf(ch);
        if (pos !== -1) {
          for (let tIdx = 0; tIdx < grp.length; tIdx++) {
            if (tIdx !== pos) {
              const copy = [...chars];
              copy[idx] = grp[tIdx];
              const candidate = copy.join('');
              if (candidate !== base) distractors.add(candidate);
            }
          }
        }
      }
    }

    // 2. Common Chinese learner phonetic confusions (zh/z, ch/c, sh/s, q/j/x, b/p, d/t, g/k, n/ng)
    const swaps = [
      [/\bzh/g, 'z'], [/\bz(?=[aāáǎàoōóǒòeēéěèuūúǔù])/g, 'zh'],
      [/\bch/g, 'c'], [/\bc(?=[aāáǎàoōóǒòeēéěèuūúǔù])/g, 'ch'],
      [/\bsh/g, 's'], [/\bs(?=[aāáǎàoōóǒòeēéěèuūúǔù])/g, 'sh'],
      [/\bq/g, 'j'], [/\bj/g, 'q'], [/\bx/g, 'sh'],
      [/\bp/g, 'b'], [/\bt/g, 'd'], [/\bk/g, 'g'],
      [/ng\b/g, 'n'], [/([aāáǎàeēéěèiīíǐìoōóǒò])n\b/g, '$1ng']
    ];
    for (const [re, rep] of swaps) {
      const mutated = base.replace(re, rep);
      if (mutated && mutated !== base) distractors.add(mutated);
    }

    const list = shuffleArr([...distractors]);
    // Fallback from poolPinyins if needed (e.g. neutral-tone single particle)
    if (list.length < 3) {
      for (const p of shuffleArr(poolPinyins)) {
        if (p && p !== base && !list.includes(p)) {
          list.push(p);
          if (list.length >= 3) break;
        }
      }
    }
    while (list.length < 3) {
      const fallback = ['shénme', 'zěnme', 'duōshao', 'yǐjīng', 'suīrán'][list.length];
      if (fallback !== base && !list.includes(fallback)) list.push(fallback);
      else list.push(base + 'r');
    }
    return list.slice(0, 3);
  }

  function normalizeWordTuple(tuple, lessonId, level, tier) {
    if (!Array.isArray(tuple)) {
      return {
        zh: tuple.zh || '',
        py: tuple.py || '',
        pos: tuple.pos || '',
        viOrig: tuple.viOrig || tuple.vi || '',
        vi: tuple.vi || '',
        en: tuple.en || '',
        exZh: tuple.exZh || '',
        exPy: tuple.exPy || '',
        exVi: tuple.exVi || '',
        noteVi: tuple.noteVi || '',
        tier: tuple.tier || tier,
        lessonId,
        level
      };
    }
    const [zh, py, pos, vi, en, exZh, exPy, exVi, noteVi] = tuple;
    if (zh && en && typeof HSK_EN_WORDS !== 'undefined' && !HSK_EN_WORDS[zh]) {
      HSK_EN_WORDS[zh] = en;
    }
    return {
      zh: zh || '',
      py: py || '',
      pos: pos || '',
      viOrig: vi || '',
      vi: vi || '',
      en: en || '',
      exZh: exZh || '',
      exPy: exPy || '',
      exVi: exVi || '',
      noteVi: noteVi || '',
      tier,
      lessonId,
      level
    };
  }

  function normalizeTakeawayTuple(ts) {
    if (!Array.isArray(ts)) return ts;
    const [zh, py, vi, en, contextVi, usedWords, grammarTag] = ts;
    return {
      zh: zh || '',
      py: py || '',
      vi: vi || '',
      en: en || '',
      contextVi: contextVi || 'Giao tiếp đời sống',
      usedWords: Array.isArray(usedWords) ? usedWords : [],
      grammarTag: grammarTag || ''
    };
  }

  function normalizeGrammarObj(g, idx) {
    if (typeof g === 'string') {
      return {
        title: `${idx + 1}. ${g}`,
        titleEn: `${idx + 1}. ${g}`,
        formula: g,
        desc: g,
        descEn: g,
        tip: '',
        examples: [],
        drills: []
      };
    }
    const examples = (g.examples || []).map(ex =>
      Array.isArray(ex) ? { zh: ex[0], py: ex[1], vi: ex[2] } : ex
    );
    if (!examples.length && g.ex) {
      examples.push({ zh: g.ex, py: '', vi: '' });
    }
    return {
      title: g.title || `${idx + 1}. Ngữ pháp`,
      titleEn: g.titleEn || g.title || `${idx + 1}. Grammar`,
      formula: g.formula || '',
      desc: g.desc || '',
      descEn: g.descEn || g.desc || '',
      tip: g.tip || '',
      examples,
      drills: Array.isArray(g.drills) ? g.drills : []
    };
  }

  function normalizeLessonRecord(raw) {
    const level = raw.level || 'hsk3';
    if (raw.titleEn && typeof HSK_EN_TITLES !== 'undefined') {
      HSK_EN_TITLES[`${level}_${raw.id}`] = raw.titleEn;
    }
    const coreWords = (raw.words || []).map(w => normalizeWordTuple(w, raw.id, level, 'core'));
    const levelUpWords = (raw.levelUpWords || []).map(w => normalizeWordTuple(w, raw.id, level, 'levelup'));
    return {
      id: raw.id,
      level,
      titleZh: raw.titleZh,
      titleVi: raw.titleVi,
      titleViOrig: raw.titleVi,
      titleEn: raw.titleEn || raw.titleVi,
      pages: raw.pages || '',
      topic: raw.topic || '',
      objectives: raw.objectives || [],
      words: coreWords,
      levelUpWords,
      allWords: [...coreWords, ...levelUpWords],
      grammar: (raw.grammar || []).map(normalizeGrammarObj),
      takeawaySentences: (raw.takeawaySentences || []).map(normalizeTakeawayTuple),
      dialogue: raw.dialogue || null,
      extraQuestions: Array.isArray(raw.extraQuestions) ? raw.extraQuestions : []
    };
  }

  // Hydrate all 5 HSK level arrays from window.BAOBEI_SHARDS
  function hydrateAllCurricula() {
    const shards = window.BAOBEI_SHARDS || {};
    const mergeGroup = (keys) =>
      keys
        .flatMap(k => (Array.isArray(shards[k]) ? shards[k] : []))
        .sort((a, b) => a.id - b.id)
        .map(normalizeLessonRecord);

    const h1 = mergeGroup(['hsk1_p1', 'hsk1_p2']);
    const h2 = mergeGroup(['hsk2_p1', 'hsk2_p2']);
    const h3 = mergeGroup(['hsk3_p1', 'hsk3_p2', 'hsk3_p3']);
    const h4a = mergeGroup(['hsk4a_p1', 'hsk4a_p2']);
    const h4b = mergeGroup(['hsk4b_p1', 'hsk4b_p2']);

    window.BAOBEI_FULL_CURRICULUM = {
      hsk1: h1,
      hsk2: h2,
      hsk3: h3,
      hsk4: h4a,
      hsk4b: h4b
    };
    return window.BAOBEI_FULL_CURRICULUM;
  }

  // Make shuffled 4-option array and track exact answerIndex
  function packMcqOptions(correctText, distractorPool) {
    const cleanCorrect = String(correctText || '').trim();
    const chosen = [cleanCorrect];
    for (const item of shuffleArr(distractorPool)) {
      const s = String(item || '').trim();
      if (s && !chosen.includes(s)) {
        chosen.push(s);
        if (chosen.length === 4) break;
      }
    }
    const fallbacks = ['Không có đáp án phù hợp', 'Cách dùng khác ngữ cảnh', 'Cấu trúc chưa chuẩn', 'Từ vựng khác chủ đề'];
    let fIdx = 0;
    while (chosen.length < 4) {
      const fb = fallbacks[fIdx++] || `Phương án ${chosen.length + 1}`;
      if (!chosen.includes(fb)) chosen.push(fb);
    }
    const shuffled = shuffleArr(chosen.slice(0, 4));
    return {
      options: shuffled,
      answerIndex: shuffled.indexOf(cleanCorrect)
    };
  }

  function packFixedMcq(opts, ansIndex) {
    const correctText = opts[ansIndex];
    // Keep A/B/C/D order if options refer to "Cả A và B" etc., otherwise shuffle cleanly
    const hasMetaRef = opts.some(o => /\b(cả\s*[ab]|đáp án|tất cả)\b/i.test(String(o)));
    if (hasMetaRef) {
      return { options: [...opts], answerIndex: ansIndex, answerText: correctText };
    }
    const shuffled = shuffleArr([...opts]);
    return {
      options: shuffled,
      answerIndex: shuffled.indexOf(correctText),
      answerText: correctText
    };
  }

  // =========================================================================
  // 50-QUESTION LESSON MASTERY EXAM GENERATOR
  // Blueprint:
  //   Part 1 (15 Qs, #1–15):  Từ vựng Sách Giáo Trình (《新HSK教程》)
  //   Part 2 (10 Qs, #16–25): Từ vựng Level-Up & Cụm từ Thực tế ngoài sách
  //   Part 3 (13 Qs, #26–38): Ngữ pháp Chuyên sâu & Bẫy cấu trúc câu
  //   Part 4 (12 Qs, #39–50): Giao tiếp Đời sống, Câu Đúc kết & Đọc hiểu
  // =========================================================================
  function buildLessonMasteryExam(lesson, levelWordsPool, lang = 'vi', mode = 'full50') {
    const isEn = lang === 'en';
    const meaningOf = (w) => (isEn && w.en ? w.en : (w.viOrig || w.vi));

    const coreWords = lesson.words || [];
    const luWords = lesson.levelUpWords || [];
    const allLevelCore = (levelWordsPool && levelWordsPool.length >= 10) ? levelWordsPool : [...coreWords, ...luWords];
    const allPinyins = allLevelCore.map(w => w.py).filter(Boolean);

    const part1 = [];
    const part2 = [];
    const part3 = [];
    const part4 = [];

    const secMeta = {
      p1: {
        id: 'p1',
        label: isEn ? 'Part 1 · Textbook Vocabulary' : 'Phần 1 · Từ Vựng Sách Giáo Trình',
        badgeCls: 'bg-sky-100 text-[#1562C7] border-sky-200'
      },
      p2: {
        id: 'p2',
        label: isEn ? 'Part 2 · Level-Up & Beyond Book' : 'Phần 2 · Từ Vựng Level-Up Ngoài Sách',
        badgeCls: 'bg-amber-100 text-amber-800 border-amber-200'
      },
      p3: {
        id: 'p3',
        label: isEn ? 'Part 3 · Grammar & Sentence Traps' : 'Phần 3 · Ngữ Pháp & Cấu Trúc Câu',
        badgeCls: 'bg-purple-100 text-purple-800 border-purple-200'
      },
      p4: {
        id: 'p4',
        label: isEn ? 'Part 4 · Real-Life & Reading' : 'Phần 4 · Thực Chiến Đời Sống & Đọc Hiểu',
        badgeCls: 'bg-emerald-100 text-emerald-800 border-emerald-200'
      }
    };

    // ---------------- PART 1: 15 TEXTBOOK VOCAB QUESTIONS ----------------
    const shuffledCore = shuffleArr(coreWords);
    const clozeCandidates = shuffledCore.filter(w => w.exZh && w.exZh.includes(w.zh));
    const usedCoreForCloze = clozeCandidates.slice(0, 4);
    const remainingCore = shuffledCore.filter(w => !usedCoreForCloze.includes(w));

    // 1A. 4 Qs: Hanzi -> Meaning
    remainingCore.slice(0, 4).forEach(w => {
      const samePosPool = allLevelCore.filter(x => x.zh !== w.zh && (!w.pos || x.pos === w.pos)).map(meaningOf);
      const generalPool = allLevelCore.filter(x => x.zh !== w.zh).map(meaningOf);
      const { options, answerIndex } = packMcqOptions(meaningOf(w), [...samePosPool, ...generalPool]);
      part1.push({
        section: secMeta.p1,
        typeLabel: isEn ? 'Textbook Word → Meaning' : 'Từ vựng sách · Nhận diện nghĩa',
        prompt: isEn ? `What is the meaning of "${w.zh}"?` : `Từ vựng 「${w.zh}」 trong bài mang nghĩa là gì?`,
        audioZh: w.zh,
        sub: w.pos ? `Từ loại: ${w.pos}` : '',
        options,
        answerIndex,
        explanation: `「${w.zh}」 (${w.py}${w.pos ? ' · ' + w.pos : ''}): ${meaningOf(w)}.${w.exZh ? ` Ví dụ: ${w.exZh} (${w.exVi})` : ''}`
      });
    });

    // 1B. 4 Qs: Meaning -> Hanzi
    remainingCore.slice(4, 8).forEach(w => {
      const sameLenPool = coreWords.filter(x => x.zh !== w.zh && Math.abs(x.zh.length - w.zh.length) <= 1).map(x => x.zh);
      const generalZhPool = allLevelCore.filter(x => x.zh !== w.zh).map(x => x.zh);
      const { options, answerIndex } = packMcqOptions(w.zh, [...sameLenPool, ...generalZhPool]);
      part1.push({
        section: secMeta.p1,
        typeLabel: isEn ? 'Meaning → Chinese Word' : 'Từ vựng sách · Chọn chữ Hán',
        prompt: isEn ? `Which Chinese word means "${meaningOf(w)}"?` : `Từ tiếng Trung nào mang nghĩa là: “${meaningOf(w)}”${w.pos ? ` (${w.pos})` : ''}?`,
        audioZh: '',
        sub: isEn ? 'Pick the exact Hanzi from the textbook' : 'Chọn đúng chữ Hán chuẩn giáo trình',
        options,
        answerIndex,
        explanation: `Đáp án đúng là 「${w.zh}」 (${w.py}) — nghĩa là “${meaningOf(w)}”.${w.exZh ? ` Ví dụ: ${w.exZh}` : ''}`
      });
    });

    // 1C. 3 Qs: Pinyin & Tone Accuracy
    remainingCore.slice(8, 11).forEach(w => {
      const pyDistractors = generatePinyinDistractors(w.py, allPinyins);
      const { options, answerIndex } = packMcqOptions(w.py, pyDistractors);
      part1.push({
        section: secMeta.p1,
        typeLabel: isEn ? 'Pinyin & Tone Precision' : 'Từ vựng sách · Chuẩn Pinyin & Thanh điệu',
        prompt: isEn ? `Choose the accurate Pinyin and tone marks for "${w.zh}" (${meaningOf(w)}):` : `Phiên âm Pinyin và thanh điệu chính xác của từ 「${w.zh}」 (${meaningOf(w)}) là:`,
        audioZh: w.zh,
        sub: isEn ? 'Pay attention to initials and tones' : 'Chú ý thanh mẫu và dấu thanh điệu',
        options,
        answerIndex,
        explanation: `Từ 「${w.zh}」 đọc chuẩn là “${w.py}” (${meaningOf(w)}).`
      });
    });

    // 1D. 4 Qs: Textbook Sentence Cloze
    usedCoreForCloze.forEach(w => {
      const blanked = w.exZh.replace(w.zh, '________');
      const distractors = coreWords
        .filter(x => x.zh !== w.zh)
        .sort((a, b) => Math.abs(a.zh.length - w.zh.length) - Math.abs(b.zh.length - w.zh.length))
        .map(x => x.zh);
      const { options, answerIndex } = packMcqOptions(w.zh, [...distractors, ...allLevelCore.map(x => x.zh)]);
      part1.push({
        section: secMeta.p1,
        typeLabel: isEn ? 'Sentence Cloze (Textbook)' : 'Từ vựng sách · Điền từ vào câu',
        prompt: `${isEn ? 'Fill in the blank:' : 'Điền từ thích hợp vào chỗ trống:'}\n${blanked}`,
        audioZh: w.exZh,
        sub: w.exVi ? `Nghĩa câu: “${w.exVi}”` : '',
        options,
        answerIndex,
        explanation: `Câu hoàn chỉnh: 「${w.exZh}」 (${w.exPy ? w.exPy + ' — ' : ''}${w.exVi}). Điền 「${w.zh}」 (${w.py}: ${meaningOf(w)}).`
      });
    });

    // Top up Part 1 to 15 if lesson had < 15 core words
    let extraCoreIdx = 11;
    while (part1.length < 15 && coreWords.length > 0) {
      const w = shuffledCore[extraCoreIdx % shuffledCore.length];
      extraCoreIdx++;
      const { options, answerIndex } = packMcqOptions(`${w.zh} (${w.py})`, allLevelCore.filter(x => x.zh !== w.zh).map(x => `${x.zh} (${x.py})`));
      part1.push({
        section: secMeta.p1,
        typeLabel: isEn ? 'Audio / Meaning Match' : 'Từ vựng sách · Phản xạ từ & phiên âm',
        prompt: isEn ? `Select the word & Pinyin for "${meaningOf(w)}":` : `Chọn cặp Chữ Hán & Pinyin đúng cho nghĩa “${meaningOf(w)}”:`,
        audioZh: w.zh,
        sub: '',
        options,
        answerIndex,
        explanation: `「${w.zh}」 đọc là “${w.py}”, nghĩa là “${meaningOf(w)}”.`
      });
    }

    // ---------------- PART 2: 10 LEVEL-UP & BEYOND-BOOK VOCAB QUESTIONS ----------------
    const extraLuHandcrafted = (lesson.extraQuestions || []).filter(q => q.cat === 'levelup');
    extraLuHandcrafted.slice(0, 3).forEach(q => {
      const packed = packFixedMcq(q.opts, q.ans);
      part2.push({
        section: secMeta.p2,
        typeLabel: isEn ? 'Level-Up Native Expression' : 'Level-Up · Giao tiếp bản xứ ngoài sách',
        prompt: q.q,
        audioZh: '',
        sub: '',
        options: packed.options,
        answerIndex: packed.answerIndex,
        explanation: q.exp
      });
    });

    const shuffledLu = shuffleArr(luWords);
    const luCloze = shuffledLu.filter(w => w.exZh && w.exZh.includes(w.zh)).slice(0, 3);
    const luRest = shuffledLu.filter(w => !luCloze.includes(w));
    const luPoolMeanings = [...luWords, ...coreWords].map(meaningOf);
    const luPoolZh = [...luWords, ...coreWords].map(x => x.zh);

    luCloze.forEach(w => {
      if (part2.length >= 10) return;
      const blanked = w.exZh.replace(w.zh, '________');
      const { options, answerIndex } = packMcqOptions(w.zh, luWords.filter(x => x.zh !== w.zh).map(x => x.zh).concat(luPoolZh));
      part2.push({
        section: secMeta.p2,
        typeLabel: isEn ? 'Level-Up Context Cloze' : 'Level-Up · Điền cụm từ nâng cao vào câu',
        prompt: `${isEn ? 'Choose the natural Level-Up expression:' : 'Chọn từ/cụm từ Level-Up tự nhiên nhất điền vào câu:'}\n${blanked}`,
        audioZh: w.exZh,
        sub: w.exVi ? `Ngữ cảnh: “${w.exVi}”` : '',
        options,
        answerIndex,
        explanation: `「${w.zh}」 (${w.py}: ${meaningOf(w)}). Câu đầy đủ: ${w.exZh}${w.noteVi ? ` · Mẹo thực tế: ${w.noteVi}` : ''}`
      });
    });

    luRest.forEach((w, idx) => {
      if (part2.length >= 10) return;
      if (idx % 2 === 0) {
        const { options, answerIndex } = packMcqOptions(meaningOf(w), luPoolMeanings.filter(m => m !== meaningOf(w)));
        part2.push({
          section: secMeta.p2,
          typeLabel: isEn ? 'Level-Up Vocabulary' : 'Level-Up · Nghĩa cụm từ mở rộng',
          prompt: isEn ? `In daily Chinese, what does the Level-Up expression "${w.zh}" (${w.py}) mean?` : `Trong giao tiếp thực tế, từ/cụm nâng cao 「${w.zh}」 (${w.py}) có nghĩa là gì?`,
          audioZh: w.zh,
          sub: isEn ? 'Real-world Mandarin expansion' : 'Từ vựng mở rộng thực chiến ngoài sách',
          options,
          answerIndex,
          explanation: `「${w.zh}」 (${w.py}): ${meaningOf(w)}.${w.noteVi ? ` ${w.noteVi}` : ''} Ví dụ: ${w.exZh}`
        });
      } else {
        const { options, answerIndex } = packMcqOptions(w.zh, luWords.filter(x => x.zh !== w.zh).map(x => x.zh).concat(luPoolZh));
        part2.push({
          section: secMeta.p2,
          typeLabel: isEn ? 'Native Expression Choice' : 'Level-Up · Diễn đạt chuẩn bản xứ',
          prompt: isEn ? `Which Level-Up Chinese expression best conveys "${meaningOf(w)}"?` : `Để diễn đạt tự nhiên ý “${meaningOf(w)}” như người bản xứ, bạn nên dùng từ/cụm Level-Up nào?`,
          audioZh: '',
          sub: w.noteVi || '',
          options,
          answerIndex,
          explanation: `Đáp án: 「${w.zh}」 (${w.py}) — ${meaningOf(w)}. Ví dụ: ${w.exZh} (${w.exVi})`
        });
      }
    });

    let luFillIdx = 0;
    while (part2.length < 10 && shuffledLu.length > 0) {
      const w = shuffledLu[luFillIdx++ % shuffledLu.length];
      const pyDist = generatePinyinDistractors(w.py, allPinyins);
      const { options, answerIndex } = packMcqOptions(w.py, pyDist);
      part2.push({
        section: secMeta.p2,
        typeLabel: 'Level-Up · Chuẩn phát âm Pinyin',
        prompt: `Chọn Pinyin đúng cho cụm từ nâng cao 「${w.zh}」 (${meaningOf(w)}):`,
        audioZh: w.zh,
        sub: '',
        options,
        answerIndex,
        explanation: `「${w.zh}」 phát âm là “${w.py}” — ${meaningOf(w)}. ${w.noteVi || ''}`
      });
    }

    // ---------------- PART 3: 13 GRAMMAR & SENTENCE STRUCTURE QUESTIONS ----------------
    const allGrammarDrills = [];
    (lesson.grammar || []).forEach(g => {
      (g.drills || []).forEach(d => {
        allGrammarDrills.push({ drill: d, gTitle: isEn ? g.titleEn : g.title, formula: g.formula });
      });
    });

    const grammarExtra = (lesson.extraQuestions || []).filter(q => q.cat === 'grammar' || q.cat === 'vocab_trap');

    shuffleArr(allGrammarDrills).forEach(({ drill, gTitle, formula }) => {
      if (part3.length >= 13) return;
      const packed = packFixedMcq(drill.opts, drill.ans);
      part3.push({
        section: secMeta.p3,
        typeLabel: gTitle,
        prompt: drill.q,
        audioZh: '',
        sub: formula ? `Cấu trúc: ${formula}` : '',
        options: packed.options,
        answerIndex: packed.answerIndex,
        explanation: `${drill.exp}${formula ? ` (Công thức: ${formula})` : ''}`
      });
    });

    grammarExtra.forEach(q => {
      if (part3.length >= 13) return;
      const packed = packFixedMcq(q.opts, q.ans);
      part3.push({
        section: secMeta.p3,
        typeLabel: q.cat === 'vocab_trap' ? 'Phân biệt từ & Ngữ pháp dễ nhầm' : 'Ngữ pháp tổng hợp',
        prompt: q.q,
        audioZh: '',
        sub: '',
        options: packed.options,
        answerIndex: packed.answerIndex,
        explanation: q.exp
      });
    });

    // Supplement Part 3 from grammar examples if < 13
    const gramExamples = (lesson.grammar || []).flatMap(g =>
      (g.examples || []).map(ex => ({ ...ex, gTitle: g.title, formula: g.formula }))
    );
    let geIdx = 0;
    while (part3.length < 13 && gramExamples.length > 0) {
      const ex = gramExamples[geIdx++ % gramExamples.length];
      const matchWord = [...coreWords, ...luWords].find(w => ex.zh.includes(w.zh));
      if (matchWord) {
        const blanked = ex.zh.replace(matchWord.zh, '________');
        const { options, answerIndex } = packMcqOptions(matchWord.zh, luPoolZh.filter(z => z !== matchWord.zh));
        part3.push({
          section: secMeta.p3,
          typeLabel: ex.gTitle,
          prompt: `Hoàn thành câu áp dụng cấu trúc ngữ pháp:\n${blanked}`,
          audioZh: ex.zh,
          sub: ex.vi ? `Nghĩa: “${ex.vi}”` : '',
          options,
          answerIndex,
          explanation: `Câu chuẩn: 「${ex.zh}」 (${ex.py}) — ${ex.vi}. Áp dụng: ${ex.gTitle}.`
        });
      } else {
        const { options, answerIndex } = packMcqOptions(ex.vi, gramExamples.filter(x => x.vi !== ex.vi).map(x => x.vi).concat((lesson.takeawaySentences || []).map(t => t.vi)));
        part3.push({
          section: secMeta.p3,
          typeLabel: ex.gTitle,
          prompt: `Câu mẫu ngữ pháp 「${ex.zh}」 có nghĩa chính xác là gì?`,
          audioZh: ex.zh,
          sub: ex.py || '',
          options,
          answerIndex,
          explanation: `「${ex.zh}」 (${ex.py}) nghĩa là: “${ex.vi}”. (${ex.gTitle})`
        });
      }
    }

    // ---------------- PART 4: 12 REAL-LIFE DIALOGUE, READING & TAKEAWAY QUESTIONS ----------------
    const usedExtraSet = new Set([
      ...extraLuHandcrafted.slice(0, 3),
      ...grammarExtra
    ]);
    const remainingExtras = (lesson.extraQuestions || []).filter(q => !usedExtraSet.has(q));

    remainingExtras.forEach(q => {
      if (part4.length >= 9) return; // Leave at least 3 slots for Takeaway Life Sentences!
      const packed = packFixedMcq(q.opts, q.ans);
      const catNames = {
        dialogue: isEn ? 'Real-Life Dialogue Reflex' : 'Phản xạ Hội thoại Đời sống',
        reading: isEn ? 'Mini Reading Comprehension' : 'Đọc hiểu Tình huống Thực tế',
        vocab_trap: isEn ? 'Usage Nuance & Collocation' : 'Bẫy Dùng từ & Ngữ cảnh',
        levelup: isEn ? 'Modern Spoken Mandarin' : 'Tiếng Trung Thực chiến Ngoài sách',
        grammar: isEn ? 'Applied Sentence Structure' : 'Ứng dụng Câu Thực tế'
      };
      part4.push({
        section: secMeta.p4,
        typeLabel: catNames[q.cat] || catNames.dialogue,
        prompt: q.q,
        audioZh: '',
        sub: '',
        options: packed.options,
        answerIndex: packed.answerIndex,
        explanation: q.exp
      });
    });

    // Add Takeaway Life Sentence questions ("Câu Đúc Kết Đời Sống") to reach 12 questions in Part 4
    const takeaways = shuffleArr(lesson.takeawaySentences || []);
    let tsIdx = 0;
    while (part4.length < 12 && takeaways.length > 0) {
      const ts = takeaways[tsIdx % takeaways.length];
      tsIdx++;
      const targetWord = (ts.usedWords || []).find(uw => ts.zh.includes(uw)) ||
        [...coreWords, ...luWords].map(w => w.zh).find(z => ts.zh.includes(z));

      if (targetWord && tsIdx % 2 === 1) {
        const blanked = ts.zh.replace(targetWord, '________');
        const { options, answerIndex } = packMcqOptions(targetWord, luPoolZh.filter(z => z !== targetWord));
        part4.push({
          section: secMeta.p4,
          typeLabel: isEn ? 'Life Takeaway Sentence' : `Câu đúc kết đời sống · ${ts.contextVi}`,
          prompt: `Tình huống [${ts.contextVi}] — Điền từ còn thiếu vào câu giao tiếp:\n${blanked}`,
          audioZh: ts.zh,
          sub: `Ý muốn nói: “${isEn && ts.en ? ts.en : ts.vi}”`,
          options,
          answerIndex,
          explanation: `Câu đúc kết hoàn chỉnh: 「${ts.zh}」 (${ts.py}) — “${ts.vi}”. Kết hợp ngữ pháp: ${ts.grammarTag}.`
        });
      } else {
        const otherSentences = takeaways.filter(x => x.zh !== ts.zh).map(x => x.zh)
          .concat((lesson.dialogue?.lines || []).map(l => l.zh));
        const { options, answerIndex } = packMcqOptions(ts.zh, otherSentences);
        part4.push({
          section: secMeta.p4,
          typeLabel: isEn ? 'Real-Life Situational Expression' : `Tình huống đời sống · ${ts.contextVi}`,
          prompt: isEn
            ? `In the situation "${ts.contextVi}", how would you naturally say: "${ts.en || ts.vi}"?`
            : `Trong tình huống [${ts.contextVi}], để nói tự nhiên câu:\n“${ts.vi}”\nbạn sẽ dùng câu tiếng Trung nào?`,
          audioZh: '',
          sub: ts.grammarTag ? `Vận dụng: ${ts.grammarTag}` : '',
          options,
          answerIndex,
          explanation: `Câu nói tự nhiên nhất: 「${ts.zh}」 (${ts.py}). Từ khóa vận dụng: ${(ts.usedWords || []).join('、')}.`
        });
      }
    }

    // If mode === 'quick20', take proportional slice 6 + 4 + 5 + 5 = 20; else full 15 + 10 + 13 + 12 = 50
    let combined;
    if (mode === 'quick20') {
      combined = [
        ...part1.slice(0, 6),
        ...part2.slice(0, 4),
        ...part3.slice(0, 5),
        ...part4.slice(0, 5)
      ];
    } else {
      combined = [
        ...part1.slice(0, 15),
        ...part2.slice(0, 10),
        ...part3.slice(0, 13),
        ...part4.slice(0, 12)
      ];
    }

    return combined.map((q, i) => ({
      ...q,
      num: i + 1
    }));
  }

  window.BaobeiCurriculumEngine = {
    hydrateAllCurricula,
    buildLessonMasteryExam,
    generatePinyinDistractors,
    escapeHtml,
    escapeJsSingle,
    shuffleArr
  };
})();
