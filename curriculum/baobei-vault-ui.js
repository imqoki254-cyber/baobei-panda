// =========================================================================
// BAOBEI PANDA — 4,000+ WORD HSK 5–6 VOCABULARY VAULT UI
// Interactive topic filter, HSK level filter, search, pagination, audio, & quick quiz
// =========================================================================
(function () {
  window.baobeiVaultState = {
    mode: 'roots', // 'roots' | 'vault'
    topicFilter: 'all',
    hskFilter: 'all',
    query: '',
    page: 1,
    pageSize: 48
  };

  const HSK_CLS = {
    'HSK 4': 'bg-purple-100 text-purple-800 border-purple-200',
    'HSK 5': 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent',
    'HSK 6': 'bg-gradient-to-r from-rose-500 to-pink-600 text-white border-transparent'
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
    return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  function getVaultPacks() {
    const obj = window.BAOBEI_VOCAB_VAULT || {};
    return Object.entries(obj).map(([key, pack]) => ({ key, ...pack }));
  }

  function getAllVaultWords() {
    return getVaultPacks().flatMap(p =>
      (p.words || []).map(w => ({
        zh: w[0], py: w[1], hv: w[2], vi: w[3], hsk: w[4],
        topicKey: p.key, topicTitle: p.title
      }))
    );
  }

  window.getTotalUniqueWebVocabCount = function () {
    const set = new Set();
    ['HSK1_LESSONS', 'HSK2_LESSONS', 'LESSONS', 'HSK4A_LESSONS', 'HSK4B_LESSONS'].forEach(name => {
      const arr = window[name];
      if (!Array.isArray(arr)) return;
      arr.forEach(l => {
        (l.words || []).forEach(w => set.add(Array.isArray(w) ? w[0] : w.zh));
        (l.levelUpWords || []).forEach(w => set.add(Array.isArray(w) ? w[0] : w.zh));
      });
    });
    (window.BAOBEI_WORD_FAMILIES || []).forEach(f => (f.branches || []).forEach(b => set.add(b.zh)));
    getAllVaultWords().forEach(w => set.add(w.zh));
    return set.size;
  };

  // Topic affinity map: matches each HSK 5-6 Vault pack into the most relevant lessons across HSK 1 -> HSK 4B
  const VAULT_LESSON_KEYWORDS = {
    daily: /chào|tên|gia đình|bạn|nhớ|quên|cảm xúc|tính cách|sinh nhật|ngày|nghỉ|thói quen|hạnh phúc|hàng xóm|tình cảm|người thân|cuộc sống/i,
    work: /làm việc|công ty|nghề|mua|bán|giá|tiền|thuê|ứng tuyển|phỏng vấn|kế hoạch|hợp|ngân hàng|thẻ|kinh doanh|thời gian|lịch/i,
    tech: /học|trường|đại học|thi|đọc|sách|điện thoại|máy|công nghệ|quét mã|internet|thư viện|chuyên ngành|ngôn ngữ|kiến thức|bài|nghiên cứu/i,
    society: /thành phố|giao thông|sân bay|tàu|thời tiết|mùa|môi trường|khu dân cư|quốc tịch|luật|tin tức|xã hội|gấu trúc|miền bắc|miền nam|xe/i,
    culture: /ăn|uống|trà|phim|âm nhạc|du lịch|khách sạn|tham quan|tết|quà|bệnh|sức khỏe|thể thao|vận động|ảnh|lịch sử|văn hóa|trang phục|mặc|đồ uống/i,
    idioms: /suốt đời|thành công|thay đổi|giải quyết|truyền cảm hứng|khen|cảm ơn|tiếp tục|kiên trì|đời|mới|thích|giới thiệu|trải nghiệm|học hỏi|đọc/i
  };

  window.distributeVaultIntoLessons = function () {
    const packs = getVaultPacks();
    if (!packs.length) return;
    const allLevels = [
      { key: 'hsk1', arr: typeof HSK1_LESSONS !== 'undefined' ? HSK1_LESSONS : [] },
      { key: 'hsk2', arr: typeof HSK2_LESSONS !== 'undefined' ? HSK2_LESSONS : [] },
      { key: 'hsk3', arr: typeof LESSONS !== 'undefined' ? LESSONS : [] },
      { key: 'hsk4', arr: typeof HSK4A_LESSONS !== 'undefined' ? HSK4A_LESSONS : [] },
      { key: 'hsk4b', arr: typeof HSK4B_LESSONS !== 'undefined' ? HSK4B_LESSONS : [] }
    ];
    const allLessons = allLevels.flatMap(g => g.arr.map(l => ({ level: g.key, lesson: l })));
    if (!allLessons.length) return;

    // Avoid running twice on the same lesson objects
    if (allLessons[0].lesson._vaultDistributed) return;
    allLessons.forEach(x => { x.lesson._vaultDistributed = true; });

    // Pre-build a set of existing words per lesson to prevent duplicates inside a lesson
    const seenPerLesson = new Map();
    allLessons.forEach(({ lesson }) => {
      const s = new Set();
      (lesson.words || []).forEach(w => s.add(Array.isArray(w) ? w[0] : w.zh));
      (lesson.levelUpWords || []).forEach(w => s.add(Array.isArray(w) ? w[0] : w.zh));
      seenPerLesson.set(lesson, s);
    });

    packs.forEach(pack => {
      const re = VAULT_LESSON_KEYWORDS[pack.key];
      let targets = allLessons.filter(({ lesson }) => {
        const hay = `${lesson.titleVi || ''} ${lesson.topic || ''}`;
        return re ? re.test(hay) : true;
      });
      // Spread idioms/academic words mostly to HSK 3, 4A, 4B for natural difficulty ramp
      if (pack.key === 'idioms') {
        const upper = targets.filter(x => x.level === 'hsk3' || x.level === 'hsk4' || x.level === 'hsk4b');
        if (upper.length >= 10) targets = upper;
      }
      if (!targets.length) targets = allLessons;

      pack.words.forEach((w, idx) => {
        const [zh, py, hv, vi, hsk] = w;
        const pick = targets[idx % targets.length].lesson;
        const seen = seenPerLesson.get(pick);
        if (!seen || seen.has(zh)) return;
        seen.add(zh);
        if (!Array.isArray(pick.levelUpWords)) pick.levelUpWords = [];
        const richObj = {
          zh,
          py,
          pos: hsk,
          viOrig: vi,
          vi,
          en: `${vi} (${hv})`,
          exZh: '',
          exPy: '',
          exVi: '',
          noteVi: `Mở rộng ${hsk} · ${pack.title} · Hán–Việt: ${hv}`,
          tier: 'levelup',
          hskTag: hsk,
          hanViet: hv,
          fromVault: true,
          lessonId: pick.id,
          level: pick.level
        };
        pick.levelUpWords.push(richObj);
        if (Array.isArray(pick.allWords)) pick.allWords.push(richObj);
      });
    });
  };

  window.setRootsOrVaultMode = function (mode) {
    window.baobeiVaultState.mode = mode === 'vault' ? 'vault' : 'roots';
    const rootsBox = document.getElementById('rootsMindmapWrap');
    const vaultBox = document.getElementById('vocabVaultWrap');
    const bRoots = document.getElementById('rvModeBtn-roots');
    const bVault = document.getElementById('rvModeBtn-vault');
    const isVault = window.baobeiVaultState.mode === 'vault';
    if (rootsBox) rootsBox.classList.toggle('hidden', isVault);
    if (vaultBox) vaultBox.classList.toggle('hidden', !isVault);
    if (bRoots) bRoots.className = !isVault
      ? 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-b from-rose-500 to-pink-600 text-white shadow-sm'
      : 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold bg-white/90 text-[#143052] hover:bg-white';
    if (bVault) bVault.className = isVault
      ? 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm'
      : 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold bg-white/90 text-[#143052] hover:bg-white';
    if (typeof playSfx === 'function') playSfx('tap');
    if (isVault) renderVocabVault();
    else if (typeof renderRootsStudio === 'function') renderRootsStudio();
  };

  window.setVaultTopic = function (key) {
    window.baobeiVaultState.topicFilter = key;
    window.baobeiVaultState.page = 1;
    if (typeof playSfx === 'function') playSfx('select');
    renderVocabVault();
  };
  window.setVaultHsk = function (lvl) {
    window.baobeiVaultState.hskFilter = lvl;
    window.baobeiVaultState.page = 1;
    if (typeof playSfx === 'function') playSfx('select');
    renderVocabVault();
  };
  window.setVaultQuery = function (q) {
    window.baobeiVaultState.query = String(q || '').trim().toLowerCase();
    window.baobeiVaultState.page = 1;
    renderVocabVault();
  };
  window.setVaultPage = function (p) {
    window.baobeiVaultState.page = Math.max(1, Number(p) || 1);
    renderVocabVault();
    document.getElementById('vocabVaultWrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.toggleVaultWordMastered = function (zh) {
    if (typeof state === 'undefined') return;
    state.mastered = state.mastered || {};
    if (state.mastered[zh]) {
      delete state.mastered[zh];
      if (typeof playSfx === 'function') playSfx('tap');
    } else {
      state.mastered[zh] = true;
      if (typeof playSfx === 'function') playSfx('correct');
      if (typeof addXp === 'function') addXp(3, `Thuộc từ nâng cao "${zh}"`);
    }
    if (typeof saveState === 'function') saveState();
    renderVocabVault();
  };

  function getFilteredVaultWords() {
    const { topicFilter, hskFilter, query } = window.baobeiVaultState;
    return getAllVaultWords().filter(w => {
      if (topicFilter !== 'all' && w.topicKey !== topicFilter) return false;
      if (hskFilter !== 'all' && w.hsk !== hskFilter) return false;
      if (!query) return true;
      return w.zh.includes(query) || w.py.toLowerCase().includes(query) || w.hv.toLowerCase().includes(query) || w.vi.toLowerCase().includes(query);
    });
  }

  window.openVaultQuickQuiz = function () {
    const pool = getFilteredVaultWords();
    if (pool.length < 4) {
      if (typeof showToast === 'function') showToast('Cần ít nhất 4 từ để tạo bài luyện nhanh.');
      return;
    }
    const sample = [...pool].sort(() => Math.random() - 0.5).slice(0, 20);
    const allMeanings = pool.map(x => x.vi);
    const questions = sample.map((w, idx) => {
      const dist = allMeanings.filter(m => m !== w.vi).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [w.vi, ...dist].sort(() => Math.random() - 0.5);
      return {
        num: idx + 1,
        section: { id: 'vault', label: `Kho HSK 5–6 · ${w.topicTitle}`, badgeCls: 'bg-amber-100 text-amber-900 border-amber-200' },
        typeLabel: `${w.hsk} · Hán–Việt: ${w.hv}`,
        prompt: `Từ 「${w.zh}」 (${w.py}) mang nghĩa là gì?`,
        audioZh: w.zh,
        sub: `Gợi ý âm Hán–Việt: ${w.hv}`,
        options: opts,
        answerIndex: opts.indexOf(w.vi),
        explanation: `「${w.zh}」 (${w.py} · Hán–Việt: ${w.hv}): ${w.vi} [${w.hsk} · ${w.topicTitle}]`
      };
    });
    if (typeof window.openLessonReview === 'function') {
      window.openLessonReview(1, false, 'vault', questions);
    }
  };

  window.renderVocabVault = function () {
    const host = document.getElementById('vocabVaultWrap');
    if (!host) return;
    const packs = getVaultPacks();
    const allWords = getAllVaultWords();
    const filtered = getFilteredVaultWords();
    const masteredMap = (typeof state !== 'undefined' && state.mastered) || {};
    const masteredInVault = allWords.filter(w => masteredMap[w.zh]).length;
    const uniqueWebTotal = window.getTotalUniqueWebVocabCount();

    const { topicFilter, hskFilter, query, page, pageSize } = window.baobeiVaultState;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const safePage = Math.min(page, totalPages);
    window.baobeiVaultState.page = safePage;
    const slice = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

    host.innerHTML = `
      <div class="space-y-4">
        <!-- STATS & CONTROLS -->
        <div class="surface-card rounded-[26px] p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-base sm:text-lg font-black text-[#143052]">Kho Từ Vựng Mở Rộng HSK 5 &amp; HSK 6 (${allWords.length.toLocaleString()} từ mới)</h3>
              <p class="text-xs font-semibold text-slate-600 mt-0.5">Toàn web hiện có <strong class="text-rose-600">${uniqueWebTotal.toLocaleString()} từ chữ Hán duy nhất</strong> · Đã thuộc trong kho này: <strong class="text-emerald-700">${masteredInVault}/${allWords.length}</strong></p>
            </div>
            <button onclick="openVaultQuickQuiz()" class="duo-btn duo-btn-emerald px-4 py-2.5 rounded-2xl text-xs font-black">Luyện nhanh 20 câu (${filtered.length} từ)</button>
          </div>

          <!-- Topic Pills -->
          <div class="flex flex-wrap gap-1.5">
            <button onclick="setVaultTopic('all')" class="btn-press px-3 py-1.5 rounded-full text-xs font-extrabold transition ${topicFilter === 'all' ? 'bg-[#2482F5] text-white' : 'bg-slate-100 text-slate-700 hover:bg-sky-50'}">Tất cả (${allWords.length})</button>
            ${packs.map(p => `
              <button onclick="setVaultTopic('${escJs(p.key)}')" class="btn-press px-3 py-1.5 rounded-full text-xs font-extrabold transition ${topicFilter === p.key ? 'bg-[#2482F5] text-white' : 'bg-slate-100 text-slate-700 hover:bg-sky-50'}">${esc(p.title)} (${p.words.length})</button>
            `).join('')}
          </div>

          <!-- HSK Filter + Search -->
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap gap-1.5">
              ${['all', 'HSK 4', 'HSK 5', 'HSK 6'].map(lvl => `
                <button onclick="setVaultHsk('${lvl}')" class="btn-press px-3 py-1 rounded-full text-[11px] font-black transition ${hskFilter === lvl ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'}">${lvl === 'all' ? 'Mọi cấp' : lvl}</button>
              `).join('')}
            </div>
            <input type="text" value="${esc(query)}" oninput="setVaultQuery(this.value)" placeholder="Tìm chữ Hán, Pinyin, Hán–Việt, nghĩa..."
              class="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#2482F5] w-full sm:w-72" />
          </div>
        </div>

        <!-- WORD CARDS GRID -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${slice.length ? slice.map(w => {
            const done = !!masteredMap[w.zh];
            return `
              <div class="p-3.5 rounded-2xl border-2 ${done ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-100 bg-white hover:border-amber-300'} transition flex items-start justify-between gap-2.5">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="font-zh text-2xl font-bold text-[#143052] leading-tight">${esc(w.zh)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-black border ${HSK_CLS[w.hsk] || 'bg-slate-100 text-slate-700'}">${esc(w.hsk)}</span>
                  </div>
                  <p class="text-[11px] font-bold text-[#1562C7] mt-0.5">${esc(w.py)} <span class="text-slate-400">· (${esc(w.hv)})</span></p>
                  <p class="text-xs sm:text-[13px] font-extrabold text-[#143052] mt-1">${esc(w.vi)}</p>
                </div>
                <div class="flex flex-col gap-1 shrink-0">
                  <button onclick="speakChinese('${escJs(w.zh)}', 0.9)" class="btn-press px-2.5 h-7 rounded-lg bg-sky-50 hover:bg-[#2482F5] hover:text-white text-[#1562C7] text-[10px] font-extrabold transition">Nghe</button>
                  <button onclick="toggleVaultWordMastered('${escJs(w.zh)}')" class="btn-press px-2.5 h-7 rounded-lg ${done ? 'bg-emerald-600 text-white' : 'bg-slate-100 hover:bg-emerald-50 text-slate-600'} text-[10px] font-black transition">${done ? '✓' : '+'}</button>
                </div>
              </div>
            `;
          }).join('') : `<div class="sm:col-span-2 lg:col-span-3 p-8 text-center rounded-2xl bg-white border border-slate-100 text-xs font-bold text-inkMuted">Không tìm thấy từ vựng phù hợp.</div>`}
        </div>

        <!-- PAGINATION -->
        ${totalPages > 1 ? `
          <div class="flex items-center justify-center gap-2 pt-2">
            <button onclick="setVaultPage(${safePage - 1})" ${safePage <= 1 ? 'disabled' : ''} class="btn-press px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-extrabold ${safePage <= 1 ? 'text-slate-300' : 'text-[#143052] hover:bg-sky-50'}">← Trước</button>
            <span class="px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 text-xs font-black text-[#1562C7]">Trang ${safePage} / ${totalPages}</span>
            <button onclick="setVaultPage(${safePage + 1})" ${safePage >= totalPages ? 'disabled' : ''} class="btn-press px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-extrabold ${safePage >= totalPages ? 'text-slate-300' : 'text-[#143052] hover:bg-sky-50'}">Sau →</button>
          </div>
        ` : ''}
      </div>
    `;
  };
})();
