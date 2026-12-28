// =========================================================================
// BAOBEI PANDA — QUIZ ARENA MAIN STUDY UPGRADE
//   • Flexible length: 10 / 20 / 30 / 50 / Tất cả từ bài (default: 20, unmastered first)
//   • Automatic Flashcard Popup whenever encountering a new (unmastered) word
//   • Always displays 2–3 real-life example sentences with Pinyin, meaning & Audio
// =========================================================================
(function () {
  window.quizStudyConfig = {
    questionCount: 20, // 10 | 20 | 30 | 50 | 'all'
    autoShowFlashcard: true,
    seenInSession: new Set(),
    pendingWord: null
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

  // Always collect 2–3 natural example sentences for any Chinese word
  window.getWordExamplesList = function (wordObj, lesson) {
    const out = [];
    const seenZh = new Set();
    const zh = wordObj?.zh || '';
    const py = wordObj?.py || '';
    const vi = wordObj?.viOrig || wordObj?.vi || '';
    const pushEx = (exZh, exPy, exVi) => {
      const clean = String(exZh || '').trim();
      if (!clean || seenZh.has(clean)) return;
      seenZh.add(clean);
      out.push({ zh: clean, py: String(exPy || '').trim(), vi: String(exVi || '').trim() });
    };

    // 1. Word's own textbook example
    if (wordObj?.exZh) pushEx(wordObj.exZh, wordObj.exPy, wordObj.exVi);

    // 2. Scan current lesson's takeaway sentences, dialogue, grammar examples, and other words' examples
    if (lesson && zh) {
      (lesson.takeawaySentences || []).forEach(ts => {
        if (out.length < 3 && ts.zh && ts.zh.includes(zh)) pushEx(ts.zh, ts.py, ts.vi);
      });
      (lesson.dialogue?.lines || []).forEach(ln => {
        if (out.length < 3 && ln.zh && ln.zh.includes(zh)) pushEx(ln.zh, ln.py, ln.vi);
      });
      (lesson.grammar || []).forEach(g => {
        (g.examples || []).forEach(ex => {
          const ezh = Array.isArray(ex) ? ex[0] : ex.zh;
          const epy = Array.isArray(ex) ? ex[1] : ex.py;
          const evi = Array.isArray(ex) ? ex[2] : ex.vi;
          if (out.length < 3 && ezh && ezh.includes(zh)) pushEx(ezh, epy, evi);
        });
      });
      (lesson.allWords || lesson.words || []).forEach(w => {
        if (out.length < 3 && w.exZh && w.zh !== zh && w.exZh.includes(zh)) pushEx(w.exZh, w.exPy, w.exVi);
      });
    }

    // 3. Smart contextual fallbacks so EVERY word always has 3 practical examples
    const pos = String(wordObj?.pos || '').toLowerCase();
    const fallbacks = [];
    if (pos.includes('v')) {
      fallbacks.push(
        [`我们今天一起练习“${zh}”吧。`, `Wǒmen jīntiān yìqǐ liànxí “${py}” ba.`, `Hôm nay chúng ta cùng luyện cách dùng từ “${vi}” nhé.`],
        [`在生活中常常需要${zh}。`, `Zài shēnghuó zhōng chángcháng xūyào ${py}.`, `Trong cuộc sống thường xuyên cần dùng đến “${vi}”.`],
        [`你以前试过${zh}吗？`, `Nǐ yǐqián shì guo ${py} ma?`, `Trước đây bạn từng thử “${vi}” chưa?`]
      );
    } else if (pos.includes('adj')) {
      fallbacks.push(
        [`我觉得这个非常${zh}。`, `Wǒ juéde zhège fēicháng ${py}.`, `Tôi cảm thấy cái này rất ${vi.toLowerCase()}.`],
        [`虽然有点儿难，但还是挺${zh}的。`, `Suīrán yǒudiǎnr nán, dàn háishi tǐng ${py} de.`, `Tuy hơi khó nhưng vẫn khá là ${vi.toLowerCase()}.`],
        [`现在越来越${zh}了。`, `Xiànzài yuèláiyuè ${py} le.`, `Bây giờ càng ngày càng ${vi.toLowerCase()} rồi.`]
      );
    } else {
      fallbacks.push(
        [`这个词“${zh}”在口语中非常常用。`, `Zhège cí “${py}” zài kǒuyǔ zhōng fēicháng chángyòng.`, `Từ “${vi}” rất hay dùng trong giao tiếp hàng ngày.`],
        [`请你用“${zh}”造一个句子。`, `Qǐng nǐ yòng “${py}” zào yí gè jùzi.`, `Bạn hãy thử đặt một câu với từ “${vi}” nhé.`],
        [`你明白“${zh}”的意思了吗？`, `Nǐ míngbai “${py}” de yìsi le ma?`, `Bạn đã hiểu nghĩa của “${vi}” chưa?`]
      );
    }
    for (const [fzh, fpy, fvi] of fallbacks) {
      if (out.length >= 3) break;
      pushEx(fzh, fpy, fvi);
    }
    return out.slice(0, 3);
  };

  window.setQuizStudyCount = function (cnt) {
    window.quizStudyConfig.questionCount = cnt === 'all' ? 'all' : Number(cnt) || 20;
    document.querySelectorAll('[data-qcnt]').forEach(btn => {
      const act = String(btn.getAttribute('data-qcnt')) === String(window.quizStudyConfig.questionCount);
      btn.className = act
        ? 'px-2.5 py-1 rounded-full text-[11px] font-black bg-[#2482F5] text-white shadow-2xs transition'
        : 'px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/80 text-slate-600 hover:text-[#1562C7] transition';
    });
    if (typeof initQuizGame === 'function') initQuizGame();
  };

  window.toggleQuizAutoFlashcard = function () {
    window.quizStudyConfig.autoShowFlashcard = !window.quizStudyConfig.autoShowFlashcard;
    const btn = document.getElementById('quizAutoCardBtn');
    if (btn) {
      btn.textContent = window.quizStudyConfig.autoShowFlashcard ? 'Thẻ từ mới: BẬT' : 'Thẻ từ mới: TẮT';
      btn.className = window.quizStudyConfig.autoShowFlashcard
        ? 'px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300 transition'
        : 'px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/80 text-slate-500 border border-slate-200 transition';
    }
  };

  window.showQuizWordFlashcard = function (wordObj, isAuto = false) {
    if (!wordObj) return;
    const modal = document.getElementById('quizNewWordCardModal');
    const mount = document.getElementById('quizNewWordCardMount');
    if (!modal || !mount) return;
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    const examples = window.getWordExamplesList(wordObj, lesson);
    const isLu = wordObj.tier === 'levelup';
    window.quizStudyConfig.pendingWord = wordObj;
    window.quizStudyConfig.seenInSession.add(wordObj.zh);

    mount.innerHTML = `
      <div class="p-5 sm:p-7 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${isLu ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-sky-100 text-[#1562C7] border border-sky-200'}">
              ${isAuto ? 'TỪ MỚI · ' : ''}${isLu ? (wordObj.hskTag || 'LEVEL-UP') : 'TỪ SÁCH'}
            </span>
            ${wordObj.hanViet ? `<span class="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-extrabold">Hán–Việt: ${esc(wordObj.hanViet)}</span>` : ''}
          </div>
          <button onclick="closeQuizWordFlashcard()" class="btn-press w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black flex items-center justify-center">✕</button>
        </div>

        <div class="text-center py-2">
          <p class="font-zh text-5xl sm:text-6xl font-bold text-[#143052] leading-tight">${esc(wordObj.zh)}</p>
          <p class="text-lg sm:text-xl font-extrabold text-[#2482F5] mt-1">${esc(wordObj.py)} ${wordObj.pos ? `<span class="text-xs font-bold text-slate-400">(${esc(wordObj.pos)})</span>` : ''}</p>
          <p class="text-lg sm:text-2xl font-black text-[#143052] mt-2">${esc(wordObj.vi)}</p>
          <div class="flex items-center justify-center gap-2 mt-3">
            <button onclick="speakChinese('${escJs(wordObj.zh)}', 0.95)" class="btn-press px-4 py-1.5 rounded-full bg-[#2482F5] text-white text-xs font-extrabold shadow-xs">Nghe phát âm</button>
            <button onclick="speakChinese('${escJs(wordObj.zh)}', 0.65)" class="btn-press px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-[#1562C7] text-xs font-bold">Đọc chậm</button>
          </div>
        </div>

        ${wordObj.noteVi ? `
          <div class="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950">
            <strong class="font-extrabold text-amber-800">Mẹo nhớ:</strong> ${esc(wordObj.noteVi)}
          </div>
        ` : ''}

        <div class="space-y-2">
          <p class="text-[11px] font-black uppercase tracking-wider text-panda-purple">3 Câu Ví Dụ Thực Tế</p>
          ${examples.map((ex, i) => `
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-2.5">
              <div class="min-w-0">
                <p class="font-zh text-sm sm:text-base font-bold text-[#143052] leading-snug"><span class="text-[10px] font-black text-[#2482F5] mr-1">${i + 1}.</span>${esc(ex.zh)}</p>
                ${ex.py ? `<p class="text-[11px] font-semibold text-panda-purple mt-0.5">${esc(ex.py)}</p>` : ''}
                ${ex.vi ? `<p class="text-xs font-medium text-slate-600 mt-0.5">${esc(ex.vi)}</p>` : ''}
              </div>
              <button onclick="speakChinese('${escJs(ex.zh)}', 0.9)" class="btn-press shrink-0 px-2.5 py-1 rounded-lg bg-white border border-sky-200 text-[10px] font-extrabold text-[#1562C7]">Nghe</button>
            </div>
          `).join('')}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
          <button onclick="toggleQuizAutoFlashcard(); closeQuizWordFlashcard();" class="text-[11px] font-bold text-slate-400 hover:text-slate-600">
            ${window.quizStudyConfig.autoShowFlashcard ? 'Tắt tự hiện thẻ từ mới' : 'Bật lại tự hiện thẻ'}
          </button>
          <button onclick="closeQuizWordFlashcard()" class="duo-btn duo-btn-emerald px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-black">Đã hiểu — Trả lời câu hỏi →</button>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (typeof speakChinese === 'function') speakChinese(wordObj.zh, 0.9);
  };

  window.closeQuizWordFlashcard = function () {
    const modal = document.getElementById('quizNewWordCardModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  };
})();
