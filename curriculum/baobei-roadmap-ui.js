// =========================================================================
// BAOBEI PANDA — PERSONALIZED STUDY ROADMAP & PROGRESS TRACKER
// Synced per Firebase account via state.studyPlan & real-time state analytics
// =========================================================================
(function () {
  const LEVELS = [
    { key: 'hsk1', label: 'HSK 1', badge: 'bg-emerald-100 text-emerald-800', bar: 'from-emerald-400 to-teal-500' },
    { key: 'hsk2', label: 'HSK 2', badge: 'bg-amber-100 text-amber-900', bar: 'from-amber-400 to-orange-500' },
    { key: 'hsk3', label: 'HSK 3', badge: 'bg-sky-100 text-[#1562C7]', bar: 'from-sky-400 to-blue-600' },
    { key: 'hsk4', label: 'HSK 4A', badge: 'bg-purple-100 text-purple-800', bar: 'from-violet-400 to-purple-600' },
    { key: 'hsk4b', label: 'HSK 4B', badge: 'bg-rose-100 text-rose-800', bar: 'from-rose-400 to-pink-600' }
  ];

  const DEFAULT_PLAN = {
    goalLevel: 'hsk4b',
    dailyMinutes: 30,
    examDate: ''
  };

  window.baobeiRoadmapState = {
    viewLevel: 'hsk3'
  };

  function getPlan() {
    if (typeof state !== 'undefined' && state.studyPlan) {
      return { ...DEFAULT_PLAN, ...state.studyPlan };
    }
    return { ...DEFAULT_PLAN };
  }

  window.updateStudyPlan = function (patch) {
    if (typeof state === 'undefined') return;
    state.studyPlan = { ...getPlan(), ...patch };
    if (typeof saveState === 'function') saveState();
    if (typeof playSfx === 'function') playSfx('select');
    renderRoadmapStudio();
  };

  window.setRoadmapViewLevel = function (lvl) {
    window.baobeiRoadmapState.viewLevel = lvl;
    if (typeof playSfx === 'function') playSfx('tap');
    renderRoadmapStudio();
  };

  window.jumpToLessonStep = function (levelKey, lessonId, targetTab, subTab) {
    if (typeof setStudyLevel === 'function') {
      if (typeof baobeiUser !== 'undefined' && baobeiUser) {
        setActiveLessonIdForLevel(levelKey, Number(lessonId));
        setStudyLevel(levelKey);
      } else {
        activeStudyLevel = levelKey;
        setActiveLessonIdForLevel(levelKey, Number(lessonId));
      }
    }
    if (typeof switchTab === 'function') switchTab(targetTab);
    if (subTab && typeof setLibrarySubTab === 'function') {
      setTimeout(() => setLibrarySubTab(subTab), 40);
    }
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLessonStats(levelKey, lesson) {
    const core = lesson.words || [];
    const lu = lesson.levelUpWords || [];
    const all = [...core, ...lu];
    const masteredMap = (typeof state !== 'undefined' && state.mastered) || {};
    const doneWords = all.filter(w => masteredMap[Array.isArray(w) ? w[0] : w.zh]).length;
    const wordPct = all.length ? Math.round((doneWords / all.length) * 100) : 0;

    const gramAnswers = (typeof state !== 'undefined' && state.grammarAnswers) || {};
    let totalDrills = 0;
    let doneDrills = 0;
    (lesson.grammar || []).forEach((g, gi) => {
      (g.drills || []).forEach((d, di) => {
        totalDrills++;
        if (gramAnswers[`${levelKey}_${lesson.id}_${gi}_${di}`] !== undefined) doneDrills++;
      });
    });

    const examRec = ((typeof state !== 'undefined' && state.reviewProgress) || {})[`${levelKey}_${lesson.id}`];
    const drafts = (typeof state !== 'undefined' && state.writingDrafts) || {};
    const paraDraft = drafts[`${levelKey}_${lesson.id}_para`] || '';
    const hasWriting = paraDraft.trim().length > 0 ||
      Boolean(drafts[`${levelKey}_${lesson.id}_tr_0`]) ||
      Boolean(drafts[`${levelKey}_${lesson.id}_tr_1`]);

    return { doneWords, totalWords: all.length, wordPct, doneDrills, totalDrills, examRec, hasWriting };
  }

  window.renderRoadmapStudio = function () {
    const host = document.getElementById('roadmapStudioMount');
    if (!host) return;
    const plan = getPlan();

    // Compute global metrics across all 68 lessons
    let grandDoneW = 0, grandTotalW = 0;
    let grandDoneDrills = 0, grandTotalDrills = 0;
    let grandExamDone = 0, grandExamSumPct = 0;
    let grandTotalLessons = 0, grandWritingDone = 0;
    let nextLessonPick = null;

    const levelSummaries = LEVELS.map(lv => {
      const meta = typeof getLevelMeta === 'function' ? getLevelMeta(lv.key) : { lessons: [] };
      const lessons = meta.lessons || [];
      let lDoneW = 0, lTotalW = 0, lExams = 0, lDrillsDone = 0, lDrillsTotal = 0, lWrites = 0;
      const rows = lessons.map(lesson => {
        const st = getLessonStats(lv.key, lesson);
        lDoneW += st.doneWords;
        lTotalW += st.totalWords;
        lDrillsDone += st.doneDrills;
        lDrillsTotal += st.totalDrills;
        if (st.examRec) {
          lExams++;
          grandExamSumPct += st.examRec.pct || 0;
        }
        if (st.hasWriting) lWrites++;
        if (!nextLessonPick && (st.wordPct < 100 || !st.examRec)) {
          nextLessonPick = { levelKey: lv.key, label: lv.label, lesson, st };
        }
        return { lesson, st };
      });
      grandDoneW += lDoneW;
      grandTotalW += lTotalW;
      grandDoneDrills += lDrillsDone;
      grandTotalDrills += lDrillsTotal;
      grandExamDone += lExams;
      grandTotalLessons += lessons.length;
      grandWritingDone += lWrites;
      return {
        ...lv,
        lessonCount: lessons.length,
        doneWords: lDoneW,
        totalWords: lTotalW,
        wordPct: lTotalW ? Math.round((lDoneW / lTotalW) * 100) : 0,
        examsDone: lExams,
        drillsDone: lDrillsDone,
        drillsTotal: lDrillsTotal,
        writesDone: lWrites,
        rows
      };
    });

    const grandPct = grandTotalW ? Math.round((grandDoneW / grandTotalW) * 100) : 0;
    const avgExamPct = grandExamDone ? Math.round(grandExamSumPct / grandExamDone) : 0;

    // Pace calculator based on examDate
    let daysLeft = null;
    let wordsPerDay = Math.max(10, Math.round(plan.dailyMinutes / 2));
    if (plan.examDate) {
      const diff = Math.ceil((new Date(plan.examDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      daysLeft = Math.max(1, diff);
      const goalIdx = plan.goalLevel === 'hsk56' ? 4 : LEVELS.findIndex(x => x.key === plan.goalLevel);
      const goalRemaining = levelSummaries
        .slice(0, goalIdx >= 0 ? goalIdx + 1 : 5)
        .reduce((s, lv) => s + Math.max(0, lv.totalWords - lv.doneWords), 0);
      wordsPerDay = Math.max(5, Math.ceil(goalRemaining / daysLeft));
    }

    const activeLvlKey = window.baobeiRoadmapState.viewLevel || (nextLessonPick?.levelKey || 'hsk3');
    const activeSummary = levelSummaries.find(l => l.key === activeLvlKey) || levelSummaries[0];

    const dailySteps = nextLessonPick ? [
      { n: 1, title: 'Học Flashcard (Sách + Level-Up)', sub: `${nextLessonPick.label} · Bài ${nextLessonPick.lesson.id} (${nextLessonPick.st.doneWords}/${nextLessonPick.st.totalWords} từ)`, done: nextLessonPick.st.wordPct >= 80, act: `jumpToLessonStep('${nextLessonPick.levelKey}', ${nextLessonPick.lesson.id}, 'flashcard')` },
      { n: 2, title: 'Ngữ Pháp & Bài Tập Tương Tác', sub: `${nextLessonPick.st.doneDrills}/${nextLessonPick.st.totalDrills} câu đã làm`, done: nextLessonPick.st.totalDrills > 0 && nextLessonPick.st.doneDrills >= nextLessonPick.st.totalDrills, act: `jumpToLessonStep('${nextLessonPick.levelKey}', ${nextLessonPick.lesson.id}, 'vocab', 'grammar')` },
      { n: 3, title: 'Câu Đúc Kết & Mở Rộng HSK 5–6', sub: 'Gắn kết từ vào giao tiếp & gốc chữ Hán', done: false, act: `jumpToLessonStep('${nextLessonPick.levelKey}', ${nextLessonPick.lesson.id}, 'vocab', 'roots')` },
      { n: 4, title: 'Luyện Viết (Dịch Câu + Viết Đoạn)', sub: nextLessonPick.st.hasWriting ? 'Đã có bài viết lưu nháp ✓' : 'Luyện chuẩn HSK 1 → HSK 5 + AI chấm', done: nextLessonPick.st.hasWriting, act: `jumpToLessonStep('${nextLessonPick.levelKey}', ${nextLessonPick.lesson.id}, 'vocab', 'writing')` },
      { n: 5, title: 'Chốt Bài Test 50 Câu', sub: nextLessonPick.st.examRec ? `Điểm cao nhất: ${nextLessonPick.st.examRec.score}/${nextLessonPick.st.examRec.total} (${nextLessonPick.st.examRec.pct}%)` : 'Chưa làm bài test bài này', done: Boolean(nextLessonPick.st.examRec && nextLessonPick.st.examRec.pct >= 70), act: `jumpToLessonStep('${nextLessonPick.levelKey}', ${nextLessonPick.lesson.id}, 'vocab', 'exam')` }
    ] : [];

    host.innerHTML = `
      <!-- HERO PLANNER BANNER -->
      <div class="rounded-[28px] bg-gradient-to-br from-[#103D7E] via-[#1D5BBF] to-[#6366F1] text-white p-6 sm:p-8 shadow-lg">
        <div class="flex flex-wrap items-start justify-between gap-5">
          <div class="max-w-2xl">
            <span class="inline-flex px-3 py-1 rounded-full bg-amber-400 text-[#2D1E00] text-[10px] font-black uppercase tracking-wider">THEO DÕI &amp; LỘ TRÌNH HỌC CÁ NHÂN</span>
            <h2 class="text-2xl sm:text-3xl font-black mt-2.5">Lộ Trình Chinh Phục HSK 1 → HSK 5 &amp; 6</h2>
            <p class="text-xs sm:text-sm text-sky-100 font-semibold mt-1.5 leading-relaxed">Tự động lưu theo tài khoản của bạn. Theo dõi chính xác từng từ vựng, bài tập ngữ pháp, bài viết và điểm Bài Test 50 câu trên cả 68 bài học.</p>
          </div>
          <div class="rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 px-5 py-3.5 text-center">
            <p class="text-[10px] font-extrabold uppercase text-sky-100">TIẾN ĐỘ TỔNG THỂ</p>
            <p class="text-3xl font-black mt-0.5">${grandPct}%</p>
            <p class="text-[11px] font-bold text-amber-300 mt-0.5">${grandDoneW}/${grandTotalW} từ</p>
          </div>
        </div>

        <!-- Goal Controls -->
        <div class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label class="block p-3.5 rounded-2xl bg-white/12 border border-white/20">
            <span class="block text-[10px] font-black uppercase text-sky-200 mb-1">Mục tiêu của bạn</span>
            <select onchange="updateStudyPlan({ goalLevel: this.value })" class="w-full rounded-xl bg-white text-[#143052] px-3 py-2 text-xs font-extrabold focus:outline-none">
              <option value="hsk1" ${plan.goalLevel === 'hsk1' ? 'selected' : ''}>Chinh phục HSK 1</option>
              <option value="hsk2" ${plan.goalLevel === 'hsk2' ? 'selected' : ''}>Chinh phục HSK 2</option>
              <option value="hsk3" ${plan.goalLevel === 'hsk3' ? 'selected' : ''}>Chinh phục HSK 3</option>
              <option value="hsk4" ${plan.goalLevel === 'hsk4' ? 'selected' : ''}>Chinh phục HSK 4A</option>
              <option value="hsk4b" ${plan.goalLevel === 'hsk4b' ? 'selected' : ''}>Xong HSK 4B (đủ nền HSK 5)</option>
              <option value="hsk56" ${plan.goalLevel === 'hsk56' ? 'selected' : ''}>Cầu nối thi HSK 5 &amp; 6</option>
            </select>
          </label>
          <label class="block p-3.5 rounded-2xl bg-white/12 border border-white/20">
            <span class="block text-[10px] font-black uppercase text-sky-200 mb-1">Thời gian học mỗi ngày</span>
            <select onchange="updateStudyPlan({ dailyMinutes: Number(this.value) })" class="w-full rounded-xl bg-white text-[#143052] px-3 py-2 text-xs font-extrabold focus:outline-none">
              <option value="15" ${plan.dailyMinutes === 15 ? 'selected' : ''}>15 phút / ngày (Nhẹ nhàng)</option>
              <option value="30" ${plan.dailyMinutes === 30 ? 'selected' : ''}>30 phút / ngày (Ổn định)</option>
              <option value="60" ${plan.dailyMinutes === 60 ? 'selected' : ''}>60 phút / ngày (Tăng tốc)</option>
              <option value="90" ${plan.dailyMinutes === 90 ? 'selected' : ''}>90 phút / ngày (Cấp tốc thi HSK)</option>
            </select>
          </label>
          <label class="block p-3.5 rounded-2xl bg-white/12 border border-white/20">
            <span class="block text-[10px] font-black uppercase text-sky-200 mb-1">Ngày dự thi (tùy chọn)</span>
            <input type="date" value="${esc(plan.examDate)}" onchange="updateStudyPlan({ examDate: this.value })" class="w-full rounded-xl bg-white text-[#143052] px-3 py-2 text-xs font-extrabold focus:outline-none" />
          </label>
        </div>
        <p class="mt-3 text-xs font-bold text-amber-200">
          ${daysLeft !== null
            ? `Còn ${daysLeft} ngày đến ngày thi · Khuyến nghị học khoảng ${wordsPerDay} từ/ngày để kịp mục tiêu!`
            : `Nhịp học đề xuất: ~${wordsPerDay} từ/ngày (${plan.dailyMinutes} phút) — thêm ngày thi để hệ thống tự tính tốc độ!`}
        </p>
      </div>

      <!-- 4 KPI ANALYTICS CARDS -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div class="surface-card rounded-2xl p-4">
          <p class="text-[11px] font-extrabold text-slate-500 uppercase">Từ Vựng Đã Thuộc</p>
          <p class="text-2xl font-black text-[#1562C7] mt-1">${grandDoneW}<span class="text-sm text-slate-400">/${grandTotalW}</span></p>
          <div class="h-2 rounded-full bg-sky-100 mt-2 overflow-hidden"><div class="h-full bg-[#2482F5] rounded-full" style="width:${grandPct}%"></div></div>
        </div>
        <div class="surface-card rounded-2xl p-4">
          <p class="text-[11px] font-extrabold text-slate-500 uppercase">Bài Tập Ngữ Pháp</p>
          <p class="text-2xl font-black text-purple-700 mt-1">${grandDoneDrills}<span class="text-sm text-slate-400">/${grandTotalDrills}</span></p>
          <div class="h-2 rounded-full bg-purple-100 mt-2 overflow-hidden"><div class="h-full bg-purple-500 rounded-full" style="width:${grandTotalDrills ? Math.round((grandDoneDrills / grandTotalDrills) * 100) : 0}%"></div></div>
        </div>
        <div class="surface-card rounded-2xl p-4">
          <p class="text-[11px] font-extrabold text-slate-500 uppercase">Bài Test 50 Câu</p>
          <p class="text-2xl font-black text-emerald-700 mt-1">${grandExamDone}<span class="text-sm text-slate-400">/${grandTotalLessons}</span></p>
          <p class="text-[11px] font-bold text-emerald-600 mt-1">${grandExamDone ? `Trung bình: ${avgExamPct}%` : 'Chưa làm bài test nào'}</p>
        </div>
        <div class="surface-card rounded-2xl p-4">
          <p class="text-[11px] font-extrabold text-slate-500 uppercase">Bài Viết Đã Lưu</p>
          <p class="text-2xl font-black text-teal-700 mt-1">${grandWritingDone}<span class="text-sm text-slate-400">/${grandTotalLessons}</span></p>
          <p class="text-[11px] font-bold text-slate-500 mt-1">Streak: ${(typeof state !== 'undefined' && state.streak) || 1} ngày · ${(typeof state !== 'undefined' && state.xp) || 0} XP</p>
        </div>
      </div>

      <!-- TODAY'S 5-STEP MISSION PLAN -->
      ${nextLessonPick ? `
        <div class="surface-card rounded-[26px] p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">GỢI Ý HÔM NAY</span>
              <h3 class="text-base sm:text-lg font-extrabold text-[#143052] mt-1">Bài tiếp theo: ${nextLessonPick.label} · Bài ${nextLessonPick.lesson.id} — <span class="font-zh">${esc(nextLessonPick.lesson.titleZh)}</span></h3>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-5 gap-2.5">
            ${dailySteps.map(s => `
              <button onclick="${s.act}" class="lux-card text-left p-3.5 rounded-2xl border-2 transition ${s.done ? 'border-emerald-300 bg-emerald-50/50' : 'border-sky-100 bg-white hover:border-[#2482F5]'}">
                <div class="flex items-center justify-between">
                  <span class="w-6 h-6 rounded-lg ${s.done ? 'bg-emerald-500 text-white' : 'bg-sky-100 text-[#1562C7]'} text-[11px] font-black flex items-center justify-center">${s.done ? '✓' : s.n}</span>
                  <span class="text-[10px] font-extrabold ${s.done ? 'text-emerald-700' : 'text-[#1562C7]'}">${s.done ? 'Xong' : 'Học →'}</span>
                </div>
                <p class="text-xs font-extrabold text-[#143052] mt-2 leading-snug">${esc(s.title)}</p>
                <p class="text-[10px] font-medium text-slate-500 mt-1 leading-snug">${esc(s.sub)}</p>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- 5-LEVEL PROGRESS BARS -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        ${levelSummaries.map(lv => `
          <button onclick="setRoadmapViewLevel('${lv.key}')" class="lux-card text-left p-4 rounded-2xl border-2 transition bg-white ${activeSummary.key === lv.key ? 'border-[#2482F5] ring-2 ring-sky-100' : 'border-slate-100 hover:border-sky-200'}">
            <div class="flex items-center justify-between">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${lv.badge}">${lv.label}</span>
              <span class="text-xs font-black text-[#143052]">${lv.wordPct}%</span>
            </div>
            <p class="text-[11px] font-bold text-slate-600 mt-2">${lv.doneWords}/${lv.totalWords} từ</p>
            <div class="h-2 rounded-full bg-slate-100 mt-1.5 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r ${lv.bar}" style="width:${lv.wordPct}%"></div></div>
            <p class="text-[10px] font-semibold text-slate-400 mt-2">Test: ${lv.examsDone}/${lv.lessonCount} · Viết: ${lv.writesDone}/${lv.lessonCount}</p>
          </button>
        `).join('')}
      </div>

      <!-- PER-LESSON CHECKLIST TABLE -->
      <div class="surface-card rounded-[26px] p-5 sm:p-6 space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-extrabold text-[#143052]">Chi tiết lộ trình · ${activeSummary.label} (${activeSummary.lessonCount} bài)</h3>
          <span class="text-xs font-bold text-slate-500">Bấm vào từng bài để học tiếp</span>
        </div>
        <div class="space-y-2 max-h-[480px] overflow-y-auto pr-1">
          ${activeSummary.rows.map(({ lesson, st }) => `
            <div class="p-3.5 rounded-2xl border ${st.examRec && st.wordPct >= 80 ? 'border-emerald-200 bg-emerald-50/35' : 'border-slate-100 bg-white'} flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded-md bg-sky-50 text-[#1562C7] text-[10px] font-black">BÀI ${lesson.id}</span>
                  <span class="font-zh text-sm sm:text-base font-bold text-[#143052] truncate">${esc(lesson.titleZh)}</span>
                </div>
                <div class="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] font-extrabold">
                  <span class="px-2 py-0.5 rounded-full ${st.wordPct >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}">Từ: ${st.doneWords}/${st.totalWords} (${st.wordPct}%)</span>
                  <span class="px-2 py-0.5 rounded-full ${st.doneDrills > 0 && st.doneDrills >= st.totalDrills ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-600'}">Ngữ pháp: ${st.doneDrills}/${st.totalDrills}</span>
                  <span class="px-2 py-0.5 rounded-full ${st.hasWriting ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-600'}">Viết: ${st.hasWriting ? 'Đã lưu ✓' : 'Chưa'}</span>
                  <span class="px-2 py-0.5 rounded-full ${st.examRec ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-600'}">Test 50: ${st.examRec ? `${st.examRec.pct}%` : 'Chưa'}</span>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button onclick="jumpToLessonStep('${activeSummary.key}', ${lesson.id}, 'vocab', 'vocab')" class="btn-press px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-[#2482F5] hover:text-white text-[#1562C7] text-[11px] font-extrabold transition">Học</button>
                <button onclick="jumpToLessonStep('${activeSummary.key}', ${lesson.id}, 'vocab', 'writing')" class="btn-press px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-800 text-[11px] font-extrabold transition">Viết</button>
                <button onclick="jumpToLessonStep('${activeSummary.key}', ${lesson.id}, 'vocab', 'exam')" class="btn-press px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-500 hover:text-white text-amber-900 text-[11px] font-extrabold transition">Test</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };
})();
