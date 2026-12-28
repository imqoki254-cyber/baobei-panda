// =========================================================================
// BAOBEI PANDA — STUDIO UI CONTROLLER
// Powers:
//   1. Full Textbook + Level-Up Vocabulary Library & Flashcard Tier Filter
//   2. Deep Grammar Notes + Interactive In-Card Grammar Drills
//   3. Real-Life Synthesis Sentences ("Câu Đúc Kết Đời Sống") + Speaking & Builder links
//   4. 50-Question Lesson Mastery Exam Modal (4 Sections, Question Map, Mistake Retry)
// =========================================================================
(function () {
  window.baobeiStudioState = {
    libSubTab: 'vocab',       // 'vocab' | 'grammar' | 'takeaway' | 'exam'
    vocabTier: 'all',         // 'all' | 'core' | 'levelup' | 'unmastered'
    fcTier: 'all',            // 'all' | 'core' | 'levelup'
    showTakeawayPy: true,
    grammarAnswers: {},       // key: `${level}_${lessonId}_${gIdx}_${dIdx}` -> chosenIdx
    examSession: null,
    showExamGrid: false
  };

  function eng() {
    return window.BaobeiCurriculumEngine;
  }

  function isEnMode() {
    return typeof uiLang !== 'undefined' && uiLang === 'en';
  }

  // Install / merge enriched curriculum lessons by id onto global arrays (preserving all 68 lessons)
  function mergeLessonsById(targetArr, enrichedArr) {
    if (!Array.isArray(targetArr) || !Array.isArray(enrichedArr) || !enrichedArr.length) return;
    const byId = new Map(enrichedArr.map(l => [Number(l.id), l]));
    for (let i = 0; i < targetArr.length; i++) {
      const id = Number(targetArr[i]?.id);
      if (byId.has(id)) {
        targetArr[i] = byId.get(id);
        byId.delete(id);
      }
    }
    if (byId.size > 0) {
      targetArr.push(...byId.values());
      targetArr.sort((a, b) => Number(a.id) - Number(b.id));
    }
  }

  window.activateBaobeiFullCurriculum = function () {
    if (!eng()) return;
    const data = eng().hydrateAllCurricula();
    if (data.hsk1 && data.hsk1.length && typeof HSK1_LESSONS !== 'undefined') {
      mergeLessonsById(HSK1_LESSONS, data.hsk1);
      window.HSK1_LESSONS_FULL = HSK1_LESSONS;
    }
    if (data.hsk2 && data.hsk2.length && typeof HSK2_LESSONS !== 'undefined') {
      mergeLessonsById(HSK2_LESSONS, data.hsk2);
      window.HSK2_LESSONS_FULL = HSK2_LESSONS;
    }
    if (data.hsk3 && data.hsk3.length && typeof LESSONS !== 'undefined') {
      mergeLessonsById(LESSONS, data.hsk3);
      window.HSK3_LESSONS_FULL = LESSONS;
    }
    if (data.hsk4 && data.hsk4.length && typeof HSK4A_LESSONS !== 'undefined') {
      mergeLessonsById(HSK4A_LESSONS, data.hsk4);
      window.HSK4A_LESSONS_FULL = HSK4A_LESSONS;
    }
    if (data.hsk4b && data.hsk4b.length && typeof HSK4B_LESSONS !== 'undefined') {
      mergeLessonsById(HSK4B_LESSONS, data.hsk4b);
      window.HSK4B_LESSONS_FULL = HSK4B_LESSONS;
    }
  };

  function getLessonRich(level, lessonId) {
    const meta = getLevelMeta(level);
    if (!meta || !meta.lessons.length) return null;
    if (lessonId === 'all') {
      // Aggregate all lessons in level
      const allCore = meta.lessons.flatMap(l => (l.words || []).map(w => normalizeHSK4Word(w, l.id, meta.key)));
      const allLu = meta.lessons.flatMap(l => (l.levelUpWords || []).map(w => normalizeHSK4Word(w, l.id, meta.key)));
      return {
        id: 'all',
        level: meta.key,
        titleZh: meta.book,
        titleVi: isEnMode() ? `All ${meta.lessons.length} lessons` : `Trọn bộ ${meta.lessons.length} bài ${meta.label}`,
        words: allCore,
        levelUpWords: allLu,
        allWords: [...allCore, ...allLu],
        grammar: meta.lessons.flatMap(l => l.grammar || []),
        takeawaySentences: meta.lessons.flatMap(l => l.takeawaySentences || []),
        dialogue: meta.lessons[0]?.dialogue || null,
        extraQuestions: meta.lessons.flatMap(l => l.extraQuestions || [])
      };
    }
    const raw = meta.lessons.find(x => x.id === Number(lessonId)) || meta.lessons[0];
    if (!raw) return null;
    const core = (raw.words || []).map(w => normalizeHSK4Word(w, raw.id, meta.key));
    const lu = (raw.levelUpWords || []).map(w => normalizeHSK4Word(w, raw.id, meta.key));
    return {
      ...raw,
      titleVi: getLessonTitle(meta.key, raw),
      words: core,
      levelUpWords: lu,
      allWords: [...core, ...lu],
      grammar: raw.grammar || [],
      takeawaySentences: raw.takeawaySentences || [],
      extraQuestions: raw.extraQuestions || []
    };
  }

  window.getActiveLessonRich = function () {
    const activeId = getActiveLessonIdForLevel(activeStudyLevel);
    return getLessonRich(activeStudyLevel, activeId);
  };

  // =========================================================================
  // 1. KHO BÀI HỌC 4-IN-1 (TỪ VỰNG FULL & LEVEL-UP / NGỮ PHÁP & BÀI TẬP / CÂU ĐÚC KẾT / TEST 50 CÂU)
  // =========================================================================
  window.setLibrarySubTab = function (subTab) {
    window.baobeiStudioState.libSubTab = subTab;
    if (typeof playSfx === 'function') playSfx('tap');
    renderLibraryHub();
  };

  window.setVocabTierFilter = function (tier) {
    window.baobeiStudioState.vocabTier = tier;
    if (typeof playSfx === 'function') playSfx('select');
    renderVocabList();
  };

  window.setFlashcardTierFilter = function (tier) {
    window.baobeiStudioState.fcTier = tier;
    if (typeof playSfx === 'function') playSfx('select');
    updateFlashcardTierPillsUI();
    rebuildFlashcardDeck();
  };

  window.updateFlashcardTierPillsUI = function () {
    const lesson = window.getActiveLessonRich();
    if (!lesson) return;
    const cur = window.baobeiStudioState.fcTier;
    const counts = {
      all: lesson.allWords.length,
      core: lesson.words.length,
      levelup: lesson.levelUpWords.length
    };
    ['all', 'core', 'levelup'].forEach(k => {
      const btn = document.getElementById(`fcTier-${k}`);
      if (!btn) return;
      const active = cur === k;
      btn.className = active
        ? 'btn-press px-3 py-1.5 rounded-full text-xs font-extrabold bg-[#2482F5] text-white shadow-2xs transition'
        : 'btn-press px-3 py-1.5 rounded-full text-xs font-bold bg-white border border-gray-200 text-inkMuted hover:text-[#1562C7] transition';
      const labels = isEnMode()
        ? { all: `All (${counts.all})`, core: `Textbook (${counts.core})`, levelup: `Level-Up (${counts.levelup})` }
        : { all: `Tất cả (${counts.all})`, core: `Sách (${counts.core})`, levelup: `Level-Up (${counts.levelup})` };
      btn.textContent = labels[k];
    });
  };

  window.toggleWordMasteredInList = function (zh) {
    if (!zh) return;
    if (state.mastered[zh]) {
      delete state.mastered[zh];
      if (typeof playSfx === 'function') playSfx('tap');
    } else {
      state.mastered[zh] = true;
      if (typeof playSfx === 'function') playSfx('correct');
      if (typeof addXp === 'function') addXp(5, isEnMode() ? `Mastered "${zh}"` : `Đã thuộc "${zh}"`);
    }
    saveState();
    updateHeaderStats();
    renderLessonControls();
    renderHomeDashboard();
    renderVocabList();
  };

  window.renderLibraryHub = function () {
    const lesson = window.getActiveLessonRich();
    if (!lesson) return;
    const sub = window.baobeiStudioState.libSubTab;
    const totalDrills = (lesson.grammar || []).reduce((n, g) => n + ((g.drills || []).length), 0);

    // Update 4 sub-tab buttons & badges
    const tabDefs = [
      {
        id: 'vocab',
        label: isEnMode() ? 'Full & Level-Up Vocab' : 'Từ Vựng Sách & Level-Up',
        badge: `${lesson.words.length} + ${lesson.levelUpWords.length}`
      },
      {
        id: 'grammar',
        label: isEnMode() ? 'Grammar & Drills' : 'Ngữ Pháp & Bài Tập',
        badge: `${(lesson.grammar || []).length} · ${totalDrills} câu`
      },
      {
        id: 'takeaway',
        label: isEnMode() ? 'Real-Life Sentences' : 'Câu Đúc Kết Đời Sống',
        badge: `${(lesson.takeawaySentences || []).length} câu`
      },
      {
        id: 'exam',
        label: isEnMode() ? '50-Question Exam' : 'Bài Test 50 Câu',
        badge: '50 Qs'
      },
      {
        id: 'roots',
        label: isEnMode() ? 'Roots · HSK 5–6' : 'Từ Gốc · HSK 5–6',
        badge: `${(typeof getWordFamiliesForLesson === 'function' ? getWordFamiliesForLesson(lesson).length : 0)} gốc`
      },
      {
        id: 'writing',
        label: isEnMode() ? 'Write · AI Grade' : 'Viết · AI Chấm',
        badge: 'HSK 5–6'
      }
    ];

    tabDefs.forEach(td => {
      const btn = document.getElementById(`libSubBtn-${td.id}`);
      const panel = document.getElementById(`libPanel-${td.id}`);
      if (panel) panel.classList.toggle('hidden', td.id !== sub);
      if (btn) {
        const active = td.id === sub;
        btn.className = active
          ? 'btn-press flex items-center justify-between gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-b from-[#3B9EFF] to-[#2482F5] text-white border-b-[3px] border-[#1562C7] shadow-md transition-all'
          : 'btn-press flex items-center justify-between gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-extrabold bg-white border-2 border-sky-100 hover:border-sky-300 text-[#143052] transition-all';
        btn.innerHTML = `<span>${td.label}</span><span class="px-2 py-0.5 rounded-full text-[10px] font-black ${active ? 'bg-white/25 text-white' : 'bg-sky-50 text-[#1562C7]'}">${td.badge}</span>`;
      }
    });

    if (sub === 'vocab') renderVocabList();
    if (sub === 'grammar') renderGrammarList();
    if (sub === 'takeaway') renderTakeawayList();
    if (sub === 'exam') renderExamBlueprintPanel();
    if (sub === 'roots' && typeof renderLessonRootsPanel === 'function') renderLessonRootsPanel();
    if (sub === 'writing' && typeof renderWritingLabPanel === 'function') renderWritingLabPanel();
  };

  // Rich Vocab List (Full Textbook Words + Level-Up Advanced Words)
  window.renderVocabListEnhanced = function () {
    const container = document.getElementById('vocabTableBody');
    if (!container || !eng()) return;
    const lesson = window.getActiveLessonRich();
    if (!lesson) return;
    const { escapeHtml, escapeJsSingle } = eng();

    const tier = window.baobeiStudioState.vocabTier;
    const counts = {
      all: lesson.allWords.length,
      core: lesson.words.length,
      levelup: lesson.levelUpWords.length,
      unmastered: lesson.allWords.filter(w => !state.mastered[w.zh]).length
    };

    const filterBar = document.getElementById('vocabTierFilterBar');
    if (filterBar) {
      const pills = [
        { k: 'all', label: isEnMode() ? `All Words (${counts.all})` : `Tất cả (${counts.all})` },
        { k: 'core', label: isEnMode() ? `Textbook 生词 (${counts.core})` : `Từ Sách Giáo Trình (${counts.core})` },
        { k: 'levelup', label: isEnMode() ? `Level-Up Advanced (${counts.levelup})` : `Level-Up Nâng Cao (${counts.levelup})` },
        { k: 'unmastered', label: isEnMode() ? `Unmastered (${counts.unmastered})` : `Chưa thuộc (${counts.unmastered})` }
      ];
      filterBar.innerHTML = pills.map(p => {
        const act = tier === p.k;
        const cls = act
          ? (p.k === 'levelup'
            ? 'px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs'
            : 'px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-[#2482F5] text-white shadow-xs')
          : 'px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-sky-50 text-slate-700 transition';
        return `<button onclick="setVocabTierFilter('${p.k}')" class="btn-press ${cls}">${p.label}</button>`;
      }).join('');
    }

    const query = (document.getElementById('vocabSearchInput')?.value || '').trim().toLowerCase();
    let words = tier === 'core'
      ? lesson.words
      : tier === 'levelup'
      ? lesson.levelUpWords
      : tier === 'unmastered'
      ? lesson.allWords.filter(w => !state.mastered[w.zh])
      : lesson.allWords;

    if (query) {
      words = words.filter(w =>
        w.zh.toLowerCase().includes(query) ||
        w.py.toLowerCase().includes(query) ||
        w.vi.toLowerCase().includes(query) ||
        (w.en && w.en.toLowerCase().includes(query))
      );
    }

    if (!words.length) {
      container.innerHTML = `<div class="sm:col-span-2 p-8 text-center rounded-2xl bg-slate-50 border border-slate-100 text-xs font-bold text-inkMuted">${isEnMode() ? 'No matching vocabulary words.' : 'Không tìm thấy từ vựng phù hợp bộ lọc.'}</div>`;
      return;
    }

    container.innerHTML = words.map((w, idx) => {
      const isDone = !!state.mastered[w.zh];
      const isLu = w.tier === 'levelup';
      const tierBadge = isLu
        ? `<span class="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300 text-amber-900 text-[10px] font-black tracking-wide">LEVEL-UP</span>`
        : `<span class="px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-[#1562C7] text-[10px] font-extrabold">${isEnMode() ? 'TEXTBOOK' : 'SÁCH'}</span>`;

      return `
        <div class="p-4 rounded-2xl border-2 ${isDone ? 'border-emerald-200 bg-emerald-50/35' : isLu ? 'border-amber-100 bg-gradient-to-br from-white to-amber-50/30 hover:border-amber-300' : 'border-slate-100 bg-white hover:border-sky-200'} flex flex-col justify-between gap-2.5 transition-all duration-200">
          <div>
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-baseline gap-2 flex-wrap">
                <span class="text-[11px] font-black text-slate-400">#${idx + 1}</span>
                <span class="font-zh text-2xl sm:text-[26px] font-bold text-[#143052]">${escapeHtml(w.zh)}</span>
                <span class="text-xs sm:text-sm font-extrabold text-[#1562C7]">${escapeHtml(w.py)}</span>
                ${w.pos ? `<span class="text-[11px] font-bold text-slate-500">(${escapeHtml(w.pos)})</span>` : ''}
                ${tierBadge}
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button onclick="speakChinese('${escapeJsSingle(w.zh)}')" class="btn-press px-2.5 h-8 rounded-xl bg-sky-50 hover:bg-[#2482F5] hover:text-white text-[#1562C7] text-[11px] font-extrabold transition">${t('vocabListen')}</button>
                <button onclick="openWriterForWord('${escapeJsSingle(w.zh)}')" class="btn-press px-2.5 h-8 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold transition">${t('vocabWrite')}</button>
                <button onclick="toggleWordMasteredInList('${escapeJsSingle(w.zh)}')" class="btn-press px-2.5 h-8 rounded-xl ${isDone ? 'bg-emerald-600 text-white' : 'bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700'} text-[11px] font-extrabold transition">${isDone ? '✓' : '+'}</button>
              </div>
            </div>
            <p class="text-sm font-extrabold text-ink mt-1">${escapeHtml(w.vi)}</p>
            ${!isEnMode() && w.en ? `<p class="text-[11px] font-semibold text-slate-400">EN: ${escapeHtml(w.en)}</p>` : ''}
          </div>
          ${w.exZh ? `
            <div class="p-2.5 rounded-xl bg-slate-50/90 border border-slate-100 flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="font-zh text-sm sm:text-base font-bold text-[#143052] leading-snug">${escapeHtml(w.exZh)}</p>
                ${w.exPy ? `<p class="text-[11px] font-semibold text-panda-purple mt-0.5">${escapeHtml(w.exPy)}</p>` : ''}
                ${w.exVi ? `<p class="text-[11px] font-medium text-slate-600 mt-0.5">${escapeHtml(w.exVi)}</p>` : ''}
              </div>
              <button onclick="speakChinese('${escapeJsSingle(w.exZh)}', 0.92)" class="btn-press shrink-0 px-2.5 py-1 rounded-lg bg-white border border-sky-200 text-[10px] font-extrabold text-[#1562C7] hover:bg-sky-50">${isEnMode() ? 'Play' : 'Nghe câu'}</button>
            </div>
          ` : ''}
          ${w.noteVi ? `
            <div class="px-3 py-2 rounded-xl bg-amber-50/90 border border-amber-200/80 text-[11px] font-semibold text-amber-950 leading-relaxed">
              <strong class="font-extrabold text-amber-800">Mẹo Level-Up:</strong> ${escapeHtml(w.noteVi)}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  };

  // =========================================================================
  // 2. DEEP GRAMMAR & INTERACTIVE IN-CARD GRAMMAR DRILLS
  // =========================================================================
  window.answerGrammarDrill = function (gIdx, dIdx, optIdx) {
    const lesson = window.getActiveLessonRich();
    if (!lesson) return;
    const key = `${lesson.level}_${lesson.id}_${gIdx}_${dIdx}`;
    if (window.baobeiStudioState.grammarAnswers[key] !== undefined) return;
    window.baobeiStudioState.grammarAnswers[key] = optIdx;
    if (typeof state !== 'undefined') {
      state.grammarAnswers = { ...(state.grammarAnswers || {}), [key]: optIdx };
      if (typeof saveState === 'function') saveState();
    }

    const drill = lesson.grammar?.[gIdx]?.drills?.[dIdx];
    if (drill) {
      if (optIdx === drill.ans) {
        if (typeof playSfx === 'function') playSfx('correct');
        if (typeof addXp === 'function') addXp(5, isEnMode() ? 'Grammar exercise correct!' : 'Làm đúng bài tập ngữ pháp!');
      } else {
        if (typeof playSfx === 'function') playSfx('retry');
      }
    }
    renderGrammarListEnhanced();
  };

  window.resetLessonGrammarDrills = function () {
    const lesson = window.getActiveLessonRich();
    if (!lesson) return;
    const prefix = `${lesson.level}_${lesson.id}_`;
    Object.keys(window.baobeiStudioState.grammarAnswers).forEach(k => {
      if (k.startsWith(prefix)) delete window.baobeiStudioState.grammarAnswers[k];
    });
    if (typeof state !== 'undefined' && state.grammarAnswers) {
      Object.keys(state.grammarAnswers).forEach(k => {
        if (k.startsWith(prefix)) delete state.grammarAnswers[k];
      });
      if (typeof saveState === 'function') saveState();
    }
    if (typeof playSfx === 'function') playSfx('tap');
    renderGrammarListEnhanced();
  };

  window.renderGrammarListEnhanced = function () {
    const container = document.getElementById('grammarListContainer');
    if (!container || !eng()) return;
    const { escapeHtml, escapeJsSingle } = eng();
    const meta = getLevelMeta(activeStudyLevel);
    const sub = document.getElementById('grammarBookSubtitle');
    if (sub) sub.textContent = `${t('grammarSubPrefix')} ${meta.book}`;

    const lesson = window.getActiveLessonRich();
    const grammars = lesson?.grammar || [];
    let totalDrills = 0;
    let answeredDrills = 0;
    let correctDrills = 0;
    grammars.forEach((g, gi) => {
      (g.drills || []).forEach((d, di) => {
        totalDrills++;
        const ans = window.baobeiStudioState.grammarAnswers[`${lesson.level}_${lesson.id}_${gi}_${di}`];
        if (ans !== undefined) {
          answeredDrills++;
          if (ans === d.ans) correctDrills++;
        }
      });
    });

    const summaryBar = document.getElementById('grammarDrillSummaryBar');
    if (summaryBar) {
      summaryBar.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-[#EEF6FF] to-[#F4F1FF] border border-sky-200/80">
          <div>
            <p class="text-xs sm:text-sm font-extrabold text-[#143052]">
              ${isEnMode()
                ? `Interactive Grammar Practice: ${correctDrills}/${totalDrills} correct (${answeredDrills} attempted)`
                : `Thực hành Ngữ pháp tương tác: Đúng ${correctDrills}/${totalDrills} câu (Đã làm ${answeredDrills}/${totalDrills})`}
            </p>
            <p class="text-[11px] font-medium text-slate-600 mt-0.5">
              ${isEnMode()
                ? 'Study the formula, mistake warnings, and examples, then test yourself right below each grammar point!'
                : 'Nắm vững công thức, lưu ý tránh nhầm lẫn, nghe câu mẫu rồi làm ngay bài tập vận dụng bên dưới từng mục!'}
            </p>
          </div>
          ${answeredDrills > 0 ? `<button onclick="resetLessonGrammarDrills()" class="btn-press px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-xs font-extrabold text-[#1562C7] hover:bg-sky-50">${isEnMode() ? 'Reset Drills' : 'Làm lại bài tập'}</button>` : ''}
        </div>
      `;
    }

    container.innerHTML = grammars.map((g, gIdx) => {
      const title = isEnMode() && g.titleEn ? g.titleEn : g.title;
      const desc = isEnMode() && g.descEn ? g.descEn : g.desc;
      const examplesHtml = (g.examples || []).map(ex => {
        const zh = Array.isArray(ex) ? ex[0] : ex.zh;
        const py = Array.isArray(ex) ? ex[1] : ex.py;
        const vi = Array.isArray(ex) ? ex[2] : ex.vi;
        return `
          <div class="p-3 rounded-xl bg-white border border-purple-100 flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-zh text-base sm:text-lg font-bold text-[#143052]">${escapeHtml(zh)}</p>
              ${py ? `<p class="text-xs font-bold text-panda-purple mt-0.5">${escapeHtml(py)}</p>` : ''}
              ${vi ? `<p class="text-xs font-medium text-slate-600 mt-0.5">${escapeHtml(vi)}</p>` : ''}
            </div>
            <button onclick="speakChinese('${escapeJsSingle(zh.split('(')[0].trim())}', 0.92)" class="btn-press shrink-0 px-3 py-1.5 rounded-full bg-panda-soft text-panda-purple text-xs font-extrabold hover:bg-panda-purple hover:text-white transition">${t('vocabListen')}</button>
          </div>
        `;
      }).join('');

      const drillsHtml = (g.drills || []).map((d, dIdx) => {
        const key = `${lesson.level}_${lesson.id}_${gIdx}_${dIdx}`;
        const chosen = window.baobeiStudioState.grammarAnswers[key];
        const isAnswered = chosen !== undefined;
        const letters = ['A', 'B', 'C', 'D'];
        return `
          <div class="p-3.5 sm:p-4 rounded-2xl bg-white border-2 ${!isAnswered ? 'border-slate-100' : chosen === d.ans ? 'border-emerald-300 bg-emerald-50/30' : 'border-rose-300 bg-rose-50/25'}">
            <p class="text-xs sm:text-sm font-extrabold text-[#143052] leading-relaxed whitespace-pre-line">
              <span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-panda-soft text-panda-purple text-[10px] font-black mr-1.5">BÀI TẬP ${dIdx + 1}</span>${escapeHtml(d.q)}
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
              ${(d.opts || []).map((opt, oIdx) => {
                let btnCls = 'border-slate-200 bg-slate-50/70 hover:border-panda-purple hover:bg-panda-soft/40 text-ink';
                if (isAnswered) {
                  if (oIdx === d.ans) btnCls = 'border-emerald-500 bg-emerald-100/80 text-emerald-900 font-black';
                  else if (oIdx === chosen) btnCls = 'border-rose-400 bg-rose-100/80 text-rose-900';
                  else btnCls = 'border-slate-100 bg-white/60 text-slate-400';
                }
                return `
                  <button onclick="answerGrammarDrill(${gIdx}, ${dIdx}, ${oIdx})" ${isAnswered ? 'disabled' : ''}
                    class="btn-press text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-[13px] font-bold transition ${btnCls}">
                    <span class="font-black mr-1.5">${letters[oIdx]}.</span><span class="font-zh">${escapeHtml(opt)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${isAnswered ? `
              <div class="mt-3 p-3 rounded-xl text-xs font-semibold leading-relaxed ${chosen === d.ans ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}">
                <strong>${chosen === d.ans ? 'Chính xác!' : `Chưa đúng — Đáp án đúng là ${letters[d.ans]}.`}</strong> ${escapeHtml(d.exp)}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      return `
        <div class="p-5 sm:p-6 rounded-[26px] bg-gradient-to-br from-white via-[#FCFBFF] to-[#F4F1FF] border-2 border-purple-100 shadow-xs space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-2.5">
            <h4 class="text-sm sm:text-base font-extrabold text-[#143052]">${escapeHtml(title)}</h4>
            ${g.formula ? `<span class="px-3 py-1 rounded-xl bg-panda-purple text-white text-xs font-extrabold shadow-2xs">Công thức: ${escapeHtml(g.formula)}</span>` : ''}
          </div>
          <p class="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">${escapeHtml(desc)}</p>
          ${g.tip ? `
            <div class="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs font-semibold text-amber-950 leading-relaxed">
              <strong class="font-extrabold text-amber-800">Lưu ý & Mẹo tránh bẫy:</strong> ${escapeHtml(g.tip)}
            </div>
          ` : ''}
          ${examplesHtml ? `<div class="space-y-2"><p class="text-[11px] font-extrabold uppercase tracking-wider text-panda-purple">${isEnMode() ? 'Real-Life Examples' : 'Ví dụ ngữ cảnh đời sống'}</p>${examplesHtml}</div>` : ''}
          ${drillsHtml ? `<div class="pt-2 border-t border-purple-100 space-y-2.5"><p class="text-[11px] font-extrabold uppercase tracking-wider text-[#1562C7]">${isEnMode() ? 'Apply Immediately' : 'Bài tập vận dụng trực tiếp'}</p>${drillsHtml}</div>` : ''}
        </div>
      `;
    }).join('');
  };

  // =========================================================================
  // 3. REAL-LIFE SYNTHESIS SENTENCES ("CÂU ĐÚC KẾT ĐỜI SỐNG")
  // =========================================================================
  window.toggleTakeawayPinyin = function () {
    window.baobeiStudioState.showTakeawayPy = !window.baobeiStudioState.showTakeawayPy;
    renderTakeawayList();
  };

  window.playAllTakeawaySentences = function () {
    const lesson = window.getActiveLessonRich();
    const list = lesson?.takeawaySentences || [];
    if (!list.length) return;
    let idx = 0;
    function step() {
      if (idx >= list.length || currentTab !== 'vocab' || window.baobeiStudioState.libSubTab !== 'takeaway') return;
      speakChinese(list[idx].zh, 0.92);
      idx++;
      setTimeout(step, 3800);
    }
    step();
  };

  window.practiceTakeawayInSpeaking = function (idx) {
    const lesson = window.getActiveLessonRich();
    const ts = lesson?.takeawaySentences?.[idx];
    if (!ts) return;
    switchTab('dialogue');
    setDialogueSubMode('takeaway');
    selectSpeakLine({
      spk: '★',
      name: ts.contextVi || 'Đời sống',
      zh: ts.zh,
      py: ts.py,
      vi: isEnMode() && ts.en ? ts.en : ts.vi
    });
    speakChinese(ts.zh, 0.92);
  };

  window.practiceTakeawayInBuilder = function (idx) {
    const lesson = window.getActiveLessonRich();
    const list = lesson?.takeawaySentences || [];
    if (!list.length) return;
    switchTab('games');
    selectGameMode('build');
    const ordered = [list[idx], ...list.filter((_, i) => i !== idx)].filter(Boolean);
    buildSentences = ordered.map(ts => ({
      zh: ts.usedWords?.[0] || ts.zh,
      py: ts.py,
      vi: isEnMode() && ts.en ? ts.en : ts.vi,
      exZh: ts.zh,
      exVi: `[${ts.contextVi}] ${isEnMode() && ts.en ? ts.en : ts.vi}`
    }));
    buildIdx = 0;
    renderBuildQuestion();
  };

  function highlightTakeawayWords(zhText, allLessonWords) {
    const { escapeHtml, escapeJsSingle } = eng();
    let safe = escapeHtml(zhText);
    const sorted = [...(allLessonWords || [])].sort((a, b) => b.zh.length - a.zh.length);
    const replacedTokens = [];
    sorted.forEach((w, idx) => {
      if (!w.zh || w.zh.length < 1) return;
      const escW = escapeHtml(w.zh);
      if (safe.includes(escW)) {
        const placeholder = `__TOK_${idx}__`;
        replacedTokens.push({
          placeholder,
          html: `<span onclick="event.stopPropagation(); speakChinese('${escapeJsSingle(w.zh)}'); showToast('${escapeJsSingle(w.zh)} (${escapeJsSingle(w.py)}): ${escapeJsSingle(w.vi)}')" class=" px-1 rounded-md bg-sky-100/80 text-[#124882] underline decoration-[#2482F5] decoration-2 underline-offset-4 cursor-pointer hover:bg-sky-200 transition" title="${escapeHtml(w.py)} — ${escapeHtml(w.vi)}">${escW}</span>`
        });
        safe = safe.split(escW).join(placeholder);
      }
    });
    replacedTokens.forEach(t => {
      safe = safe.split(t.placeholder).join(t.html);
    });
    return safe;
  }

  window.renderTakeawayList = function () {
    const container = document.getElementById('takeawayListContainer');
    if (!container || !eng()) return;
    const { escapeHtml, escapeJsSingle } = eng();
    const lesson = window.getActiveLessonRich();
    const list = lesson?.takeawaySentences || [];
    const showPy = window.baobeiStudioState.showTakeawayPy;

    const pyBtn = document.getElementById('takeawayPyToggleBtn');
    if (pyBtn) pyBtn.textContent = showPy ? t('fcHidePinyin') : t('fcShowPinyin');

    if (!list.length) {
      container.innerHTML = `<div class="p-8 text-center rounded-2xl bg-slate-50 text-xs font-bold text-inkMuted">Chưa có câu đúc kết cho chế độ này.</div>`;
      return;
    }

    container.innerHTML = list.map((ts, idx) => {
      const highlighted = highlightTakeawayWords(ts.zh, lesson.allWords);
      const meaning = isEnMode() && ts.en ? ts.en : ts.vi;
      return `
        <div class="lux-card p-5 rounded-[24px] bg-white border-2 border-sky-100 hover:border-sky-300 shadow-xs flex flex-col justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2.5 py-0.5 rounded-full bg-[#2482F5] text-white text-[10px] font-black">CÂU ${idx + 1}</span>
                <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold">${escapeHtml(ts.contextVi)}</span>
                ${ts.grammarTag ? `<span class="px-2.5 py-0.5 rounded-full bg-panda-soft text-panda-purple text-[10px] font-extrabold">${escapeHtml(ts.grammarTag)}</span>` : ''}
              </div>
            </div>
            <p class="font-zh text-xl sm:text-2xl font-bold text-[#143052] leading-relaxed mt-1">${highlighted}</p>
            ${showPy ? `<p class="text-xs sm:text-sm font-bold text-panda-purple mt-1.5">${escapeHtml(ts.py)}</p>` : ''}
            <p class="text-xs sm:text-sm font-extrabold text-slate-700 mt-1.5">${escapeHtml(meaning)}</p>
          </div>
          <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1">
              <span class="text-[10px] font-extrabold uppercase text-slate-400 mr-1">${isEnMode() ? 'Combined:' : 'Từ ghép:'}</span>
              ${(ts.usedWords || []).map(uw => `<button onclick="speakChinese('${escapeJsSingle(uw)}')" class="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-sky-100 text-[11px] font-zh font-bold text-[#143052] transition">${escapeHtml(uw)}</button>`).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button onclick="speakChinese('${escapeJsSingle(ts.zh)}', 0.94)" class="btn-press px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-[#2482F5] hover:text-white text-[#1562C7] text-xs font-extrabold transition">${isEnMode() ? 'Audio' : 'Nghe'}</button>
              <button onclick="speakChinese('${escapeJsSingle(ts.zh)}', 0.65)" class="btn-press px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">${isEnMode() ? 'Slow' : 'Chậm'}</button>
              <button onclick="practiceTakeawayInSpeaking(${idx})" class="btn-press px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-extrabold transition">${isEnMode() ? 'Speak MIC' : 'Luyện nói'}</button>
              <button onclick="practiceTakeawayInBuilder(${idx})" class="btn-press px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold transition">${isEnMode() ? 'Build' : 'Xếp câu'}</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  };

  // =========================================================================
  // 4. EXAM BLUEPRINT PANEL & 50-QUESTION MASTERY EXAM MODAL
  // =========================================================================
  window.renderExamBlueprintPanel = function () {
    const box = document.getElementById('examBlueprintContainer');
    if (!box || !eng()) return;
    const meta = getLevelMeta(activeStudyLevel);
    const activeId = getActiveLessonIdForLevel(activeStudyLevel);
    const lessonNo = activeId === 'all' ? (meta.lessons[0]?.id || 1) : activeId;
    const lesson = getLessonRich(activeStudyLevel, lessonNo);
    const key = `${meta.key}_${lessonNo}`;
    const rec = (state.reviewProgress || {})[key];

    const gradeOf = (pct) => pct >= 90 ? 'S+ · Đại Sư Panda' : pct >= 80 ? 'A · Xuất Sắc' : pct >= 65 ? 'B · Khá Giỏi' : 'C · Cần Ôn Thêm';

    box.innerHTML = `
      <div class="p-6 sm:p-8 rounded-[28px] bg-gradient-to-br from-[#123E7C] via-[#1B5BB5] to-[#4F46E5] text-white shadow-lg">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div class="max-w-2xl">
            <span class="inline-flex px-3 py-1 rounded-full bg-amber-400 text-[#2D1E00] text-[10px] font-black tracking-wider uppercase">BÀI TEST TỔNG HỢP CUỐI BÀI · 50 CÂU</span>
            <h3 class="font-zh text-2xl sm:text-3xl font-black mt-2.5">${meta.label} · Bài ${lesson.id}: ${eng().escapeHtml(lesson.titleZh)}</h3>
            <p class="text-xs sm:text-sm text-sky-100 font-semibold mt-1">${eng().escapeHtml(lesson.titleVi)} — Kết hợp chuẩn giáo trình 《新HSK教程》 &amp; Tiếng Trung thực chiến bên ngoài</p>
          </div>
          <div class="rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 px-5 py-3.5 text-center">
            <p class="text-[10px] font-extrabold uppercase tracking-wider text-sky-100">${isEnMode() ? 'BEST SCORE' : 'ĐIỂM CAO NHẤT'}</p>
            <p class="text-2xl sm:text-3xl font-black mt-0.5">${rec ? `${rec.score}/${rec.total}` : '— / 50'}</p>
            <p class="text-[11px] font-extrabold text-amber-300 mt-0.5">${rec ? `${rec.pct}% · ${gradeOf(rec.pct)}` : (isEnMode() ? 'Not taken yet' : 'Chưa chinh phục')}</p>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          <div class="p-4 rounded-2xl bg-white/12 border border-white/20">
            <span class="text-[10px] font-black uppercase text-sky-200">PHẦN 1 · CÂU 1–15</span>
            <h4 class="text-sm font-extrabold mt-1">15 Câu Từ Vựng Sách</h4>
            <p class="text-[11px] text-sky-100/90 mt-1">Toàn bộ từ mới trong sách: nghĩa, chữ Hán, chuẩn dấu Pinyin &amp; điền câu.</p>
          </div>
          <div class="p-4 rounded-2xl bg-white/12 border border-white/20">
            <span class="text-[10px] font-black uppercase text-amber-200">PHẦN 2 · CÂU 16–25</span>
            <h4 class="text-sm font-extrabold mt-1">10 Câu Level-Up Ngoài Sách</h4>
            <p class="text-[11px] text-sky-100/90 mt-1">Từ vựng nâng cao, cụm khẩu ngữ bản xứ dùng hàng ngày ngoài đời thực.</p>
          </div>
          <div class="p-4 rounded-2xl bg-white/12 border border-white/20">
            <span class="text-[10px] font-black uppercase text-purple-200">PHẦN 3 · CÂU 26–38</span>
            <h4 class="text-sm font-extrabold mt-1">13 Câu Ngữ Pháp &amp; Bẫy Câu</h4>
            <p class="text-[11px] text-sky-100/90 mt-1">Cấu trúc trọng tâm, trật tự từ, phân biệt từ gần nghĩa &amp; bắt lỗi sai.</p>
          </div>
          <div class="p-4 rounded-2xl bg-white/12 border border-white/20">
            <span class="text-[10px] font-black uppercase text-emerald-200">PHẦN 4 · CÂU 39–50</span>
            <h4 class="text-sm font-extrabold mt-1">12 Câu Đời Sống &amp; Đọc Hiểu</h4>
            <p class="text-[11px] text-sky-100/90 mt-1">Phản xạ hội thoại thực tế, câu đúc kết đời sống &amp; đọc hiểu tình huống ngắn.</p>
          </div>
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-3">
          <button onclick="openLessonReview(${lesson.id}, false, 'full50')" class="duo-btn duo-btn-emerald px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black tracking-wide">
            ${isEnMode() ? 'Start Full 50-Question Exam →' : 'Bắt Đầu Bài Test 50 Câu (Chuẩn) →'}
          </button>
          <button onclick="openLessonReview(${lesson.id}, false, 'quick20')" class="duo-btn duo-btn-white px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-extrabold">
            ${isEnMode() ? 'Quick 20-Question Warmup' : 'Làm Nhanh 20 Câu'}
          </button>
        </div>
      </div>
    `;
  };

  // Override openLessonReview globally with the 50-Question Mastery Exam Engine!
  window.openLessonReview = function (lessonNo, fromAdventure = false, mode = 'full50', customQuestions = null) {
    if (!baobeiUser) {
      return requireLearnerLogin(
        () => window.openLessonReview(lessonNo, fromAdventure, mode, customQuestions),
        'Đăng nhập để làm Bài Test 50 Câu cuối bài và lưu bảng điểm của bạn.'
      );
    }
    let level = activeStudyLevel;
    let no = Number(lessonNo);
    if (fromAdventure) {
      const adv = getAdventureLesson(no);
      level = adv.level;
      no = adv.lessonNo;
    } else if (!no) {
      const curId = getActiveLessonIdForLevel(level);
      no = curId === 'all' ? (getLevelMeta(level).lessons[0]?.id || 1) : (Number(curId) || 1);
    }

    const lesson = getLessonRich(level, no);
    if (!lesson) return;
    const pool = getAllWords(level);
    const questions = customQuestions || eng().buildLessonMasteryExam(lesson, pool, isEnMode() ? 'en' : 'vi', mode);
    if (!questions.length) {
      showToast('Chưa đủ dữ liệu câu hỏi cho bài này.');
      return;
    }

    window.baobeiStudioState.examSession = {
      level,
      lessonNo: no,
      titleZh: lesson.titleZh,
      titleVi: lesson.titleVi,
      mode,
      fromAdventure,
      questions,
      answers: {}, // index -> chosenOptionIdx
      index: 0,
      finished: false
    };
    window.baobeiStudioState.showExamGrid = false;

    const modal = document.getElementById('lessonReviewModal');
    if (modal) modal.classList.remove('hidden');
    renderExamModalView();
  };

  window.toggleExamQuestionGrid = function () {
    window.baobeiStudioState.showExamGrid = !window.baobeiStudioState.showExamGrid;
    renderExamModalView();
  };

  window.jumpToExamQuestion = function (qIdx) {
    const s = window.baobeiStudioState.examSession;
    if (!s || s.finished) return;
    if (qIdx >= 0 && qIdx < s.questions.length) {
      s.index = qIdx;
      window.baobeiStudioState.showExamGrid = false;
      if (typeof playSfx === 'function') playSfx('tap');
      renderExamModalView();
    }
  };

  window.answerExamQuestion = function (optIdx) {
    const s = window.baobeiStudioState.examSession;
    if (!s || s.finished) return;
    if (s.answers[s.index] !== undefined) return;
    s.answers[s.index] = optIdx;
    const q = s.questions[s.index];
    if (optIdx === q.answerIndex) {
      if (typeof playSfx === 'function') playSfx('correct');
    } else {
      if (typeof playSfx === 'function') playSfx('retry');
    }
    renderExamModalView();
  };

  window.prevExamQuestion = function () {
    const s = window.baobeiStudioState.examSession;
    if (!s || s.finished || s.index <= 0) return;
    s.index--;
    if (typeof playSfx === 'function') playSfx('tap');
    renderExamModalView();
  };

  window.nextExamQuestion = function () {
    const s = window.baobeiStudioState.examSession;
    if (!s || s.finished) return;
    if (s.index < s.questions.length - 1) {
      s.index++;
      if (typeof playSfx === 'function') playSfx('next');
      renderExamModalView();
    } else {
      finishMasteryExam();
    }
  };

  window.finishMasteryExam = function () {
    const s = window.baobeiStudioState.examSession;
    if (!s) return;
    s.finished = true;
    if (typeof playSfx === 'function') playSfx('complete');

    const total = s.questions.length;
    let score = 0;
    const secStats = {};
    const mistakes = [];

    s.questions.forEach((q, idx) => {
      const sid = q.section.id;
      if (!secStats[sid]) secStats[sid] = { label: q.section.label, correct: 0, total: 0 };
      secStats[sid].total++;
      const chosen = s.answers[idx];
      if (chosen === q.answerIndex) {
        score++;
        secStats[sid].correct++;
      } else {
        mistakes.push({ q, chosen, idx });
      }
    });

    const pct = Math.round((score / total) * 100);
    const key = `${s.level}_${s.lessonNo}`;
    state.reviewProgress = state.reviewProgress || {};
    const prev = state.reviewProgress[key];

    if (!prev || total >= (prev.total || 0) && pct >= (prev.pct || 0)) {
      state.reviewProgress[key] = {
        score,
        total,
        pct,
        completedAt: new Date().toISOString()
      };
    }
    const xpEarned = Math.max(15, Math.round(score * 2.5));
    if (typeof addXp === 'function') {
      addXp(xpEarned, `${getLevelMeta(s.level).label} · Bài ${s.lessonNo} (${score}/${total})`);
    }
    saveState();
    s.summary = { total, score, pct, secStats, mistakes, xpEarned };

    if (s.fromAdventure && typeof renderAdventureDetail === 'function') {
      const advList = typeof getAdventureLessonList === 'function' ? getAdventureLessonList() : [];
      const foundAdv = advList.find(x => x.level === s.level && x.lessonNo === s.lessonNo);
      if (foundAdv) renderAdventureDetail(foundAdv.adventureId);
    }
    if (currentTab === 'vocab' && window.baobeiStudioState.libSubTab === 'exam') {
      renderExamBlueprintPanel();
    }
    renderExamModalView();
  };

  window.retryExamMistakes = function () {
    const s = window.baobeiStudioState.examSession;
    if (!s || !s.summary || !s.summary.mistakes.length) return;
    const retryQs = s.summary.mistakes.map((m, i) => ({ ...m.q, num: i + 1 }));
    window.openLessonReview(s.lessonNo, s.fromAdventure, 'retry', retryQs);
  };

  window.closeLessonReview = function () {
    document.getElementById('lessonReviewModal')?.classList.add('hidden');
    window.baobeiStudioState.examSession = null;
  };

  window.renderExamModalView = function () {
    const host = document.getElementById('examStudioMount');
    const s = window.baobeiStudioState.examSession;
    if (!host || !s || !eng()) return;
    const { escapeHtml, escapeJsSingle } = eng();
    const lvlLabel = getLevelMeta(s.level).label;

    if (s.finished && s.summary) {
      const { total, score, pct, secStats, mistakes, xpEarned } = s.summary;
      const rankBadge = pct >= 90
        ? { grade: 'HẠNG S+ · ĐẠI SƯ PANDA', cls: 'bg-amber-400 text-[#2D1E00]' }
        : pct >= 80
        ? { grade: 'HẠNG A · XUẤT SẮC', cls: 'bg-emerald-500 text-white' }
        : pct >= 65
        ? { grade: 'HẠNG B · KHÁ GIỎI', cls: 'bg-sky-500 text-white' }
        : { grade: 'HẠNG C · CẦN ÔN THÊM', cls: 'bg-rose-500 text-white' };

      const letters = ['A', 'B', 'C', 'D'];
      host.innerHTML = `
        <div class="flex flex-col h-full max-h-[90vh]">
          <div class="px-5 sm:px-7 py-4 border-b border-sky-100 bg-gradient-to-r from-[#EEF6FF] to-[#F5F2FF] flex items-center justify-between gap-3 shrink-0">
            <div>
              <span class="text-[11px] font-black text-[#1562C7] uppercase tracking-wider">${lvlLabel} · BÀI ${s.lessonNo} — KẾT QUẢ BÀI TEST</span>
              <h3 class="font-zh text-lg sm:text-xl font-black text-[#143052]">${escapeHtml(s.titleZh)} · ${escapeHtml(s.titleVi)}</h3>
            </div>
            <button onclick="closeLessonReview()" class="btn-press rounded-full bg-white border border-slate-200 px-4 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-50">${t('closeBtn')}</button>
          </div>

          <div class="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            <div class="p-6 rounded-[26px] bg-gradient-to-br from-[#123E7C] via-[#1D63C2] to-[#4F46E5] text-white flex flex-col sm:flex-row items-center justify-between gap-5">
              <div class="flex items-center gap-4">
                <img src="assets/panda-celebrate.png" onerror="this.src='assets/baobei-mascot-orig.jpg'" alt="Panda" class="w-20 h-20 rounded-2xl bg-white p-1.5 object-contain shrink-0 shadow-md" />
                <div>
                  <span class="inline-flex px-3 py-1 rounded-full text-[10px] font-black ${rankBadge.cls}">${rankBadge.grade}</span>
                  <h4 class="text-3xl sm:text-4xl font-black mt-2">${score} / ${total} <span class="text-lg font-extrabold text-sky-200">(${pct}%)</span></h4>
                  <p class="text-xs sm:text-sm text-sky-100 font-semibold mt-1">+${xpEarned} XP đã được cộng vào hồ sơ học tập của bạn!</p>
                </div>
              </div>
              <div class="flex flex-wrap gap-2.5 shrink-0">
                ${mistakes.length > 0 ? `<button onclick="retryExamMistakes()" class="duo-btn duo-btn-emerald px-4 py-2.5 rounded-2xl text-xs font-black">Làm lại ${mistakes.length} câu sai</button>` : ''}
                <button onclick="openLessonReview(${s.lessonNo}, ${s.fromAdventure}, 'full50')" class="duo-btn duo-btn-white px-4 py-2.5 rounded-2xl text-xs font-extrabold">Thi lại đề 50 câu mới</button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              ${Object.values(secStats).map(st => {
                const sp = st.total ? Math.round((st.correct / st.total) * 100) : 0;
                return `
                  <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <p class="text-[11px] font-extrabold text-slate-600 line-clamp-1">${escapeHtml(st.label)}</p>
                    <div class="flex items-baseline justify-between mt-1.5">
                      <span class="text-xl font-black text-[#143052]">${st.correct}/${st.total}</span>
                      <span class="text-xs font-extrabold ${sp >= 80 ? 'text-emerald-600' : sp >= 60 ? 'text-amber-600' : 'text-rose-600'}">${sp}%</span>
                    </div>
                    <div class="h-2 rounded-full bg-slate-200 overflow-hidden mt-2">
                      <div class="h-full rounded-full ${sp >= 80 ? 'bg-emerald-500' : sp >= 60 ? 'bg-amber-500' : 'bg-rose-500'}" style="width:${sp}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            ${mistakes.length > 0 ? `
              <div class="space-y-3">
                <h4 class="text-sm sm:text-base font-extrabold text-rose-700">Chi tiết các câu cần xem lại (${mistakes.length} câu):</h4>
                ${mistakes.map(({ q, chosen }) => `
                  <div class="p-4 rounded-2xl bg-rose-50/55 border border-rose-200 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[11px] font-black text-rose-700">CÂU ${q.num} · ${escapeHtml(q.typeLabel)}</span>
                      ${q.audioZh ? `<button onclick="speakChinese('${escapeJsSingle(q.audioZh)}')" class="px-2.5 py-0.5 rounded-full bg-white border border-rose-200 text-[10px] font-extrabold text-rose-700">Nghe</button>` : ''}
                    </div>
                    <p class="text-xs sm:text-sm font-extrabold text-[#143052] whitespace-pre-line">${escapeHtml(q.prompt)}</p>
                    <p class="text-xs font-bold text-rose-700">Bạn chọn: ${chosen !== undefined ? `${letters[chosen]}. ${escapeHtml(q.options[chosen])}` : '(Bỏ trống)'}</p>
                    <p class="text-xs font-extrabold text-emerald-700">Đáp án đúng: ${letters[q.answerIndex]}. ${escapeHtml(q.options[q.answerIndex])}</p>
                    <p class="text-xs font-medium text-slate-700 bg-white/85 p-2.5 rounded-xl border border-rose-100 mt-1">${escapeHtml(q.explanation)}</p>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <p class="text-base font-black text-emerald-800">Tuyệt đỉnh! Bạn trả lời đúng tuyệt đối 100% không sai câu nào!</p>
              </div>
            `}
          </div>

          <div class="px-5 sm:px-7 py-4 border-t border-slate-100 bg-white flex justify-end gap-3 shrink-0">
            <button onclick="closeLessonReview()" class="duo-btn duo-btn-sky px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold">${t('reviewDoneBtn')}</button>
          </div>
        </div>
      `;
      return;
    }

    // Active Question View
    const q = s.questions[s.index];
    const total = s.questions.length;
    const answeredCount = Object.keys(s.answers).length;
    const correctSoFar = Object.entries(s.answers).filter(([k, v]) => s.questions[Number(k)]?.answerIndex === v).length;
    const chosen = s.answers[s.index];
    const isAnswered = chosen !== undefined;
    const letters = ['A', 'B', 'C', 'D'];
    const pctDone = Math.round(((s.index + 1) / total) * 100);

    host.innerHTML = `
      <div class="flex flex-col h-full max-h-[90vh]">
        <!-- Exam Top Header -->
        <div class="px-4 sm:px-6 py-3.5 border-b border-sky-100 bg-gradient-to-r from-[#EEF6FF] via-white to-[#F5F2FF] shrink-0">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2 min-w-0">
              <span class="px-2.5 py-1 rounded-full bg-[#2482F5] text-white text-[10px] font-black">${lvlLabel} · BÀI ${s.lessonNo}</span>
              <span class="px-2.5 py-1 rounded-full border text-[10px] font-extrabold ${q.section.badgeCls}">${escapeHtml(q.section.label)}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">${t('quizCorrectLabel')} ${correctSoFar}/${answeredCount}</span>
              <button onclick="toggleExamQuestionGrid()" class="btn-press px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-extrabold text-[#1562C7] hover:bg-sky-50">
                Bảng ${total} câu (${s.index + 1}/${total})
              </button>
              <button onclick="finishMasteryExam()" class="btn-press px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-extrabold text-amber-900">
                ${isEnMode() ? 'Submit' : 'Nộp bài'}
              </button>
              <button onclick="closeLessonReview()" class="btn-press w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black flex items-center justify-center">✕</button>
            </div>
          </div>
          <div class="mt-2.5 h-2 rounded-full bg-sky-100 overflow-hidden">
            <div class="h-full rounded-full bg-gradient-to-r from-[#2482F5] via-[#6366F1] to-[#22C55E] transition-all duration-300" style="width:${pctDone}%"></div>
          </div>
          ${window.baobeiStudioState.showExamGrid ? `
            <div class="mt-3 p-3 rounded-2xl bg-white border border-sky-200 shadow-inner max-h-44 overflow-y-auto">
              <div class="grid grid-cols-10 gap-1.5">
                ${s.questions.map((item, idx) => {
                  const ans = s.answers[idx];
                  const cls = idx === s.index
                    ? 'bg-[#2482F5] text-white ring-2 ring-sky-300'
                    : ans === undefined
                    ? 'bg-slate-100 text-slate-600 hover:bg-sky-50'
                    : ans === item.answerIndex
                    ? 'bg-emerald-500 text-white'
                    : 'bg-rose-500 text-white';
                  return `<button onclick="jumpToExamQuestion(${idx})" class="h-8 rounded-lg text-[11px] font-black transition ${cls}">${idx + 1}</button>`;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Exam Scrollable Question Body -->
        <div class="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5">
          <div class="p-5 sm:p-6 rounded-[24px] bg-gradient-to-br from-[#F8FBFF] to-[#F4F1FF] border-2 border-sky-100/90">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-[11px] font-black uppercase tracking-wider text-panda-purple">CÂU ${q.num} / ${total} · ${escapeHtml(q.typeLabel)}</span>
              ${q.audioZh ? `
                <button onclick="speakChinese('${escapeJsSingle(q.audioZh)}', 0.92)" class="btn-press px-3 py-1 rounded-full bg-white border border-sky-200 text-xs font-extrabold text-[#1562C7] shadow-2xs">
                  Nghe âm thanh
                </button>
              ` : ''}
            </div>
            <h4 class="font-zh text-lg sm:text-2xl font-extrabold text-[#143052] leading-relaxed whitespace-pre-line">${escapeHtml(q.prompt)}</h4>
            ${q.sub ? `<p class="text-xs sm:text-sm font-semibold text-slate-600 mt-2">${escapeHtml(q.sub)}</p>` : ''}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${q.options.map((opt, oIdx) => {
              let cls = 'border-slate-200 bg-white hover:border-[#2482F5] hover:bg-sky-50/40 text-[#143052]';
              if (isAnswered) {
                if (oIdx === q.answerIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-200';
                else if (oIdx === chosen) cls = 'border-rose-500 bg-rose-50 text-rose-950';
                else cls = 'border-slate-100 bg-slate-50/60 text-slate-400';
              }
              return `
                <button onclick="answerExamQuestion(${oIdx})" ${isAnswered ? 'disabled' : ''}
                  class="btn-press text-left p-4 rounded-2xl border-2 transition flex items-start gap-3 ${cls}">
                  <span class="w-7 h-7 rounded-xl ${isAnswered && oIdx === q.answerIndex ? 'bg-emerald-600 text-white' : isAnswered && oIdx === chosen ? 'bg-rose-500 text-white' : 'bg-sky-50 text-[#1562C7]'} text-xs font-black flex items-center justify-center shrink-0 mt-0.5">${letters[oIdx]}</span>
                  <span class="font-zh text-sm sm:text-base font-bold leading-snug">${escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${isAnswered ? `
            <div class="p-4 sm:p-5 rounded-2xl border-2 animate-pop ${chosen === q.answerIndex ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950' : 'bg-rose-50/90 border-rose-200 text-rose-950'}">
              <p class="text-xs sm:text-sm font-black">
                ${chosen === q.answerIndex
                  ? (isEnMode() ? 'Correct! Great job!' : 'Chính xác! Tuyệt vời!')
                  : `${isEnMode() ? 'Not quite — Correct answer:' : 'Chưa đúng rồi — Đáp án đúng là'} ${letters[q.answerIndex]}. ${escapeHtml(q.options[q.answerIndex])}`}
              </p>
              <p class="text-xs sm:text-[13px] font-semibold leading-relaxed mt-1.5 opacity-95">${escapeHtml(q.explanation)}</p>
            </div>
          ` : ''}
        </div>

        <!-- Exam Bottom Controls -->
        <div class="px-5 sm:px-7 py-3.5 border-t border-slate-100 bg-white flex items-center justify-between gap-3 shrink-0">
          <button onclick="prevExamQuestion()" ${s.index === 0 ? 'disabled' : ''}
            class="btn-press px-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-extrabold ${s.index === 0 ? 'text-slate-300 cursor-default' : 'text-slate-700 hover:bg-slate-50'}">
            ← ${isEnMode() ? 'Prev' : 'Câu trước'}
          </button>
          <span class="text-[11px] font-bold text-slate-400 hidden sm:inline">Phím tắt: 1–4 chọn đáp án · Enter qua câu tiếp</span>
          <button onclick="nextExamQuestion()"
            class="duo-btn ${s.index === total - 1 ? 'duo-btn-emerald' : 'duo-btn-sky'} px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold">
            ${s.index === total - 1
              ? (isEnMode() ? 'Finish & View Score →' : 'Hoàn thành & Xem điểm →')
              : (isEnMode() ? 'Next Question →' : 'Câu tiếp theo →')}
          </button>
        </div>
      </div>
    `;
  };

  // Keyboard shortcuts inside 50-Question Exam Modal
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('lessonReviewModal');
    if (!modal || modal.classList.contains('hidden')) return;
    const s = window.baobeiStudioState.examSession;
    if (!s || s.finished) return;
    if (['1', '2', '3', '4'].includes(e.key)) {
      window.answerExamQuestion(Number(e.key) - 1);
    } else if (['a', 'b', 'c', 'd'].includes(e.key.toLowerCase()) && !e.ctrlKey && !e.metaKey) {
      window.answerExamQuestion(e.key.toLowerCase().charCodeAt(0) - 97);
    } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
      if (s.answers[s.index] !== undefined) {
        e.preventDefault();
        window.nextExamQuestion();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      window.prevExamQuestion();
    }
  });
})();
