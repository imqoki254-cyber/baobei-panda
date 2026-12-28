// =========================================================================
// BAOBEI PANDA — HSK 1→6 WORD-FAMILY MINDMAP UI ("MỞ RỘNG VỐN TỪ THEO GỐC CHỮ")
// Visual radial card inspired by 《Mở Rộng Vốn Từ》 (root char highlighted in accent color)
// =========================================================================
(function () {
  window.baobeiWordFamilyState = {
    levelFilter: 'all',
    searchQuery: '',
    activeRoot: '打',
    quiz: null
  };

  const THEME_MAP = {
    rose: {
      centerBg: 'from-rose-500 to-pink-500',
      centerRing: 'ring-rose-200',
      rootText: 'text-rose-600',
      cardBorder: 'border-rose-100 hover:border-rose-300',
      chipActive: 'bg-rose-500 text-white',
      pillBg: 'bg-rose-50 text-rose-700 border-rose-200'
    },
    sky: {
      centerBg: 'from-[#3B9EFF] to-[#2482F5]',
      centerRing: 'ring-sky-200',
      rootText: 'text-[#2482F5]',
      cardBorder: 'border-sky-100 hover:border-sky-300',
      chipActive: 'bg-[#2482F5] text-white',
      pillBg: 'bg-sky-50 text-[#1562C7] border-sky-200'
    },
    emerald: {
      centerBg: 'from-emerald-500 to-teal-500',
      centerRing: 'ring-emerald-200',
      rootText: 'text-emerald-600',
      cardBorder: 'border-emerald-100 hover:border-emerald-300',
      chipActive: 'bg-emerald-500 text-white',
      pillBg: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    purple: {
      centerBg: 'from-violet-500 to-indigo-500',
      centerRing: 'ring-purple-200',
      rootText: 'text-violet-600',
      cardBorder: 'border-purple-100 hover:border-purple-300',
      chipActive: 'bg-violet-500 text-white',
      pillBg: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    amber: {
      centerBg: 'from-amber-500 to-orange-500',
      centerRing: 'ring-amber-200',
      rootText: 'text-amber-600',
      cardBorder: 'border-amber-100 hover:border-amber-300',
      chipActive: 'bg-amber-500 text-white',
      pillBg: 'bg-amber-50 text-amber-800 border-amber-200'
    }
  };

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

  function isEn() {
    return typeof uiLang !== 'undefined' && uiLang === 'en';
  }

  function getFamilies() {
    return Array.isArray(window.BAOBEI_WORD_FAMILIES) ? window.BAOBEI_WORD_FAMILIES : [];
  }

  function hskBadgeClass(hsk) {
    if (hsk === 'HSK 6') return 'bg-gradient-to-r from-rose-500 to-pink-600 text-white';
    if (hsk === 'HSK 5') return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
    if (hsk === 'HSK 4') return 'bg-purple-100 text-purple-800 border border-purple-200';
    return 'bg-sky-100 text-[#1562C7] border border-sky-200';
  }

  function highlightRootChar(zh, root, textCls) {
    const safeRoot = esc(root);
    return esc(zh).split(safeRoot).join(`<span class="${textCls} font-black">${safeRoot}</span>`);
  }

  // Match the best root families for a given lesson (by shared characters OR level+lessonHints)
  window.getWordFamiliesForLesson = function (lesson) {
    const all = getFamilies();
    if (!lesson || !all.length) return [];
    const lessonText = [
      lesson.titleZh || '',
      ...(lesson.words || []).map(w => (Array.isArray(w) ? w[0] : w.zh) || ''),
      ...(lesson.levelUpWords || []).map(w => (Array.isArray(w) ? w[0] : w.zh) || '')
    ].join('');

    const scored = all.map(fam => {
      let score = 0;
      if (lessonText.includes(fam.root)) score += 10;
      if (fam.level === lesson.level) score += 3;
      if (fam.level === lesson.level && Array.isArray(fam.lessonHints) && fam.lessonHints.includes(Number(lesson.id))) {
        score += 12;
      }
      // Also check if any branch word appears in lesson vocab
      (fam.branches || []).forEach(b => {
        if (lessonText.includes(b.zh)) score += 5;
      });
      return { fam, score };
    });

    const hits = scored.filter(x => x.score > 0).sort((a, b) => b.score - a.score).map(x => x.fam);
    return hits.length ? hits.slice(0, 4) : all.filter(f => f.level === lesson.level).slice(0, 3);
  };

  function renderRadialCard(fam, compact = false) {
    const th = THEME_MAP[fam.theme] || THEME_MAP.rose;
    const branches = fam.branches || [];
    const leftSide = branches.slice(0, Math.ceil(branches.length / 2));
    const rightSide = branches.slice(Math.ceil(branches.length / 2));

    const branchCard = (b) => {
      const done = typeof state !== 'undefined' && state.mastered && state.mastered[b.zh];
      return `
        <div class="lux-card p-3.5 rounded-2xl bg-white border-2 ${done ? 'border-emerald-300 bg-emerald-50/30' : th.cardBorder} shadow-2xs flex flex-col gap-1.5 text-left">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] font-bold text-slate-400">/${esc(b.py)}/</span>
                <span class="px-2 py-0.5 rounded-full text-[9px] font-black tracking-wide ${hskBadgeClass(b.hsk)}">${esc(b.hsk)}</span>
              </div>
              <div class="font-zh text-2xl sm:text-[26px] font-bold text-[#143052] leading-tight mt-0.5">${highlightRootChar(b.zh, fam.root, th.rootText)}</div>
              <p class="text-[11px] font-bold text-slate-500">(${esc(b.hanViet)})</p>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button onclick="speakChinese('${escJs(b.zh)}', 0.9)" class="btn-press px-2 h-7 rounded-lg bg-sky-50 hover:bg-[#2482F5] hover:text-white text-[#1562C7] text-[10px] font-extrabold transition">${isEn() ? 'Audio' : 'Nghe'}</button>
              <button onclick="toggleWordMasteredInList('${escJs(b.zh)}'); if(typeof renderRootsStudio==='function') renderRootsStudio(); if(typeof renderLessonRootsPanel==='function') renderLessonRootsPanel();" class="btn-press w-7 h-7 rounded-lg ${done ? 'bg-emerald-600 text-white' : 'bg-slate-100 hover:bg-emerald-50 text-slate-600'} text-[11px] font-black transition">${done ? '✓' : '+'}</button>
            </div>
          </div>
          <p class="text-xs sm:text-[13px] font-extrabold text-[#143052]">${esc(isEn() ? b.en : b.vi)}</p>
          ${!compact && b.exZh ? `
            <div class="mt-0.5 p-2 rounded-xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="font-zh text-xs font-bold text-[#143052] leading-snug">${esc(b.exZh)}</p>
                <p class="text-[10px] font-medium text-slate-500 mt-0.5">${esc(b.exVi)}</p>
              </div>
              <button onclick="speakChinese('${escJs(b.exZh)}', 0.92)" class="btn-press shrink-0 px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[9px] font-extrabold text-[#1562C7]">▶</button>
            </div>
          ` : ''}
        </div>
      `;
    };

    const lvlLabel = { hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4A', hsk4b: 'HSK 4B' }[fam.level] || fam.level.toUpperCase();

    return `
      <div class="rounded-[28px] bg-gradient-to-br from-[#FFFDF9] via-white to-[#F5F9FF] border-2 border-white ring-1 ring-sky-100 shadow-[0_14px_38px_-18px_rgba(24,91,157,0.22)] p-4 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black border ${th.pillBg}">GỐC ${lvlLabel} → HSK 5–6</span>
            <span class="text-xs sm:text-sm font-extrabold text-[#143052]">${isEn() ? 'Word Family:' : 'Mở rộng vốn từ gốc'} <span class="font-zh text-base ${th.rootText}">${esc(fam.root)}</span> (${esc(fam.hanViet)})</span>
          </div>
          <button onclick="openRootFamilyQuiz('${escJs(fam.root)}')" class="btn-press px-3.5 py-1.5 rounded-full bg-gradient-to-r ${th.centerBg} text-white text-xs font-extrabold shadow-xs hover:brightness-105 transition">
            ${isEn() ? 'Quick Quiz' : 'Luyện nhanh gốc này'} →
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-[1fr_200px_1fr] gap-3.5 items-center">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            ${leftSide.map(branchCard).join('')}
          </div>

          <button onclick="speakChinese('${escJs(fam.root)}', 0.85)" class="btn-press order-first lg:order-none mx-auto w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br ${th.centerBg} text-white ring-8 ${th.centerRing} shadow-xl flex flex-col items-center justify-center p-4 text-center">
            <span class="text-xs font-extrabold opacity-90">/${esc(fam.py)}/</span>
            <span class="font-zh text-6xl font-bold leading-none my-1 drop-shadow-sm">${esc(fam.root)}</span>
            <span class="text-xs font-black tracking-wide">(${esc(fam.hanViet)})</span>
            <span class="text-[11px] font-semibold leading-tight mt-1.5 opacity-95">${esc(isEn() ? fam.coreMeaningEn : fam.coreMeaning)}</span>
          </button>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            ${rightSide.map(branchCard).join('')}
          </div>
        </div>
      </div>
    `;
  }

  window.setRootsLevelFilter = function (lvl) {
    window.baobeiWordFamilyState.levelFilter = lvl;
    const filtered = getFilteredFamilies();
    if (filtered.length && !filtered.some(f => f.root === window.baobeiWordFamilyState.activeRoot)) {
      window.baobeiWordFamilyState.activeRoot = filtered[0].root;
    }
    if (typeof playSfx === 'function') playSfx('select');
    renderRootsStudio();
  };

  window.setRootsSearch = function (val) {
    window.baobeiWordFamilyState.searchQuery = String(val || '').trim().toLowerCase();
    renderRootsStudio();
  };

  window.selectActiveRoot = function (root) {
    window.baobeiWordFamilyState.activeRoot = root;
    if (typeof playSfx === 'function') playSfx('tap');
    renderRootsStudio();
  };

  function getFilteredFamilies() {
    const { levelFilter, searchQuery } = window.baobeiWordFamilyState;
    return getFamilies().filter(f => {
      if (levelFilter !== 'all' && f.level !== levelFilter) return false;
      if (!searchQuery) return true;
      const inRoot = f.root.includes(searchQuery) || f.py.toLowerCase().includes(searchQuery) || f.hanViet.toLowerCase().includes(searchQuery) || f.coreMeaning.toLowerCase().includes(searchQuery);
      const inBranch = (f.branches || []).some(b =>
        b.zh.includes(searchQuery) ||
        b.py.toLowerCase().includes(searchQuery) ||
        b.hanViet.toLowerCase().includes(searchQuery) ||
        b.vi.toLowerCase().includes(searchQuery) ||
        (b.en && b.en.toLowerCase().includes(searchQuery))
      );
      return inRoot || inBranch;
    });
  }

  // Render full dedicated "Mở Rộng 5-6" Studio Tab
  window.renderRootsStudio = function () {
    const filterBar = document.getElementById('rootsLevelFilterBar');
    const chipBar = document.getElementById('rootsQuickPicker');
    const stage = document.getElementById('rootsMindmapStage');
    const statsEl = document.getElementById('rootsTotalStats');
    if (!stage) return;

    const all = getFamilies();
    const totalBranches = all.reduce((s, f) => s + (f.branches?.length || 0), 0);
    const hsk56Count = all.reduce((s, f) => s + (f.branches || []).filter(b => b.hsk === 'HSK 5' || b.hsk === 'HSK 6').length, 0);
    if (statsEl) statsEl.textContent = `${all.length} gốc chữ · ${totalBranches} từ mở rộng (${hsk56Count} từ HSK 5–6)`;

    if (filterBar) {
      const filters = [
        { k: 'all', label: `Tất cả (${all.length})` },
        { k: 'hsk1', label: 'HSK 1' },
        { k: 'hsk2', label: 'HSK 2' },
        { k: 'hsk3', label: 'HSK 3' },
        { k: 'hsk4', label: 'HSK 4A' },
        { k: 'hsk4b', label: 'HSK 4B' }
      ];
      filterBar.innerHTML = filters.map(fl => {
        const act = window.baobeiWordFamilyState.levelFilter === fl.k;
        return `<button onclick="setRootsLevelFilter('${fl.k}')" class="btn-press px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${act ? 'bg-gradient-to-b from-rose-500 to-pink-600 text-white shadow-xs' : 'bg-white border border-sky-100 text-slate-600 hover:text-rose-600 hover:border-rose-200'}">${fl.label}</button>`;
      }).join('');
    }

    const filtered = getFilteredFamilies();
    if (!filtered.length) {
      if (chipBar) chipBar.innerHTML = '';
      stage.innerHTML = `<div class="p-8 text-center rounded-3xl bg-white border border-slate-100 text-sm font-bold text-inkMuted">${isEn() ? 'No matching root words found.' : 'Không tìm thấy gốc chữ phù hợp.'}</div>`;
      return;
    }

    const activeFam = filtered.find(f => f.root === window.baobeiWordFamilyState.activeRoot) || filtered[0];
    window.baobeiWordFamilyState.activeRoot = activeFam.root;

    if (chipBar) {
      chipBar.innerHTML = filtered.map(f => {
        const act = f.root === activeFam.root;
        const th = THEME_MAP[f.theme] || THEME_MAP.rose;
        return `
          <button onclick="selectActiveRoot('${escJs(f.root)}')" class="btn-press px-3.5 py-2 rounded-2xl border-2 transition flex items-center gap-2 ${act ? `border-transparent shadow-md ${th.chipActive}` : 'border-slate-100 bg-white hover:border-rose-200 text-[#143052]'}">
            <span class="font-zh text-xl font-bold leading-none">${esc(f.root)}</span>
            <span class="text-[11px] font-extrabold opacity-90">${esc(f.hanViet)}</span>
          </button>
        `;
      }).join('');
    }

    stage.innerHTML = renderRadialCard(activeFam, false);
  };

  // Render the lesson-embedded "Từ Gốc · HSK 5–6" panel inside Kho Bài Học
  window.renderLessonRootsPanel = function () {
    const box = document.getElementById('lessonRootsContainer');
    if (!box) return;
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    const fams = window.getWordFamiliesForLesson(lesson);
    if (!fams.length) {
      box.innerHTML = `<div class="p-6 text-center rounded-2xl bg-slate-50 text-xs font-bold text-inkMuted">Chọn bài học để xem sơ đồ mở rộng từ vựng liên quan.</div>`;
      return;
    }
    box.innerHTML = fams.map(f => renderRadialCard(f, true)).join('');
  };

  // Interactive Quick Quiz for a Root Word Family (reuses #lessonReviewModal / #examStudioMount!)
  window.openRootFamilyQuiz = function (rootChar) {
    const fam = getFamilies().find(f => f.root === rootChar);
    if (!fam || !fam.branches?.length) return;
    const allBranches = getFamilies().flatMap(f => f.branches || []);
    const questions = fam.branches.map((b, idx) => {
      const distractors = allBranches
        .filter(x => x.zh !== b.zh)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(x => isEn() ? x.en : x.vi);
      const correct = isEn() ? b.en : b.vi;
      const opts = [correct, ...distractors].sort(() => Math.random() - 0.5);
      return {
        num: idx + 1,
        section: { id: 'roots', label: `Mở rộng gốc ${fam.root} (${fam.hanViet}) → ${b.hsk}`, badgeCls: 'bg-rose-100 text-rose-700 border-rose-200' },
        typeLabel: `${b.hsk} · Âm Hán–Việt: ${b.hanViet}`,
        prompt: `Từ 「${b.zh}」 (gốc ${fam.root}: ${fam.coreMeaning}) mang nghĩa là gì?`,
        audioZh: b.zh,
        sub: `Gợi ý âm Hán–Việt: ${b.hanViet} · /${b.py}/`,
        options: opts,
        answerIndex: opts.indexOf(correct),
        explanation: `「${b.zh}」 (${b.py} · Hán–Việt: ${b.hanViet}): ${b.vi}. Ví dụ: ${b.exZh} (${b.exVi})`
      };
    });

    if (typeof window.openLessonReview === 'function') {
      window.openLessonReview(1, false, 'roots', questions);
    }
  };
})();
