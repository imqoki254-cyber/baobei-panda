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

  const HSK5_WRITING_PACKS = [
    {
      id: 1,
      titleZh: '一次难忘的尝试',
      topic: 'Một lần thử sức đáng nhớ (Kinh nghiệm cá nhân)',
      targetChars: 85,
      requiredWords: [
        { zh: '尝试', py: 'chángshì', vi: 'thử sức' },
        { zh: '克服', py: 'kèfú', vi: 'vượt qua' },
        { zh: '鼓励', py: 'gǔlì', vi: 'động viên' },
        { zh: '收获', py: 'shōuhuò', vi: 'thu hoạch' },
        { zh: '难忘', py: 'nánwàng', vi: 'khó quên' }
      ],
      translations: [
        { promptVi: 'Lúc đầu tôi không dám thử, nhưng nhờ bạn bè động viên tôi đã vượt qua khó khăn.', context: 'HSK 5 · Câu nối', answerZh: '起初我不敢尝试，但是在朋友的鼓励下，我终于克服了困难。', answerPy: 'Qǐchū wǒ bù gǎn chángshì, dànshì zài péngyou de gǔlì xià, wǒ zhōngyú kèfú le kùnnan.', hints: ['尝试', '鼓励', '克服'], grammarTag: '在……下' },
        { promptVi: 'Chuyến đi lần này không những vui mà còn giúp tôi gặt hái được nhiều kinh nghiệm.', context: 'HSK 5 · Tăng tiến', answerZh: '这次经历不仅很开心，而且让我收获了不少宝贵的经验。', answerPy: 'Zhè cì jīnglì bùjǐn hěn kāixīn, érqiě ràng wǒ shōuhuò le bùshǎo bǎoguì de jīngyàn.', hints: ['不仅', '收获'], grammarTag: '不仅……而且……' }
      ],
      modelParagraph: '去年我第一次尝试用中文参加演讲比赛。起初我紧张极了，但是老师和朋友们一直鼓励我不要放弃。经过一个月的练习，我终于克服了心理障碍，顺利完成了演讲。这次难忘的经历让我收获了满满的自信，也让我明白了坚持不懈的重要性。'
    },
    {
      id: 2,
      titleZh: '保持健康的生活方式',
      topic: 'Duy trì lối sống lành mạnh & cân bằng áp lực',
      targetChars: 85,
      requiredWords: [
        { zh: '熬夜', py: 'áoyè', vi: 'thức khuya' },
        { zh: '压力', py: 'yālì', vi: 'áp lực' },
        { zh: '规律', py: 'guīlǜ', vi: 'đều đặn' },
        { zh: '精力', py: 'jīnglì', vi: 'năng lượng' },
        { zh: '调整', py: 'tiáozhěng', vi: 'điều chỉnh' }
      ],
      translations: [
        { promptVi: 'Vì áp lực công việc quá lớn, dạo gần đây anh ấy thường xuyên thức khuya.', context: 'HSK 5 · Nguyên nhân', answerZh: '由于工作压力太大，他最近经常熬夜。', answerPy: 'Yóuyú gōngzuò yālì tài dà, tā zuìjìn jīngcháng áoyè.', hints: ['压力', '熬夜'], grammarTag: '由于……' },
        { promptVi: 'Chỉ khi điều chỉnh thời gian nghỉ ngơi đều đặn thì mới có đủ năng lượng làm việc.', context: 'HSK 5 · Điều kiện', answerZh: '只有调整好规律的作息，才能有充足的精力工作。', answerPy: 'Zhǐyǒu tiáozhěng hǎo guīlǜ de zuòxī, cái néng yǒu chōngzú de jīnglì gōngzuò.', hints: ['调整', '规律', '精力'], grammarTag: '只有……才……' }
      ],
      modelParagraph: '以前因为学习压力大，我经常熬夜看书，结果白天一点儿精力也没有。后来我意识到这样下去不行，于是决定主动调整生活习惯。现在我每天保持规律的作息，晚上十一点前睡觉，早上坚持跑步。慢慢地，我的身体和心情都变得越来越好了。'
    },
    {
      id: 3,
      titleZh: '科技如何改变生活',
      topic: 'Công nghệ hiện đại và thói quen tiêu dùng',
      targetChars: 85,
      requiredWords: [
        { zh: '便利', py: 'biànlì', vi: 'tiện lợi' },
        { zh: '效率', py: 'xiàolǜ', vi: 'hiệu suất' },
        { zh: '消费', py: 'xiāofèi', vi: 'tiêu dùng' },
        { zh: '理性', py: 'lǐxìng', vi: 'lý trí' },
        { zh: '依赖', py: 'yīlài', vi: 'phụ thuộc' }
      ],
      translations: [
        { promptVi: 'Thanh toán điện tử giúp việc mua sắm trở nên vô cùng tiện lợi và nâng cao hiệu suất.', context: 'HSK 5 · Câu kiêm ngữ', answerZh: '手机支付让购物变得十分便利，也大大提高了效率。', answerPy: 'Shǒujī zhīfù ràng gòuwù biànde shífēn biànlì, yě dàdà tígāo le xiàolǜ.', hints: ['便利', '效率'], grammarTag: '让……变得……' },
        { promptVi: 'Dù mua sắm online rất tiện, chúng ta vẫn phải giữ sự lý trí khi tiêu dùng.', context: 'HSK 5 · Nhượng bộ', answerZh: '尽管网购很方便，我们还是要保持理性消费。', answerPy: 'Jǐnguǎn wǎnggòu hěn fāngbiàn, wǒmen háishi yào bǎochí lǐxìng xiāofèi.', hints: ['理性', '消费'], grammarTag: '尽管……还是……' }
      ],
      modelParagraph: '如今科技给我们的生活带来了极大的便利，无论是点外卖还是在线办公，都明显提高了办事效率。然而，我们也渐渐变得过于依赖手机，甚至在网上冲动消费。因此，在享受现代科技的同时，我们应该学会理性消费，合理安排使用电子产品的时间。'
    },
    {
      id: 4,
      titleZh: '一次难忘的旅行',
      topic: 'Chuyến du lịch mở mang tầm mắt & văn hóa',
      targetChars: 85,
      requiredWords: [
        { zh: '风景', py: 'fēngjǐng', vi: 'phong cảnh' },
        { zh: '独特', py: 'dútè', vi: 'độc đáo' },
        { zh: '热情', py: 'rèqíng', vi: 'nhiệt tình' },
        { zh: '风俗', py: 'fēngsú', vi: 'phong tục' },
        { zh: '印象', py: 'yìnxiàng', vi: 'ấn tượng' }
      ],
      translations: [
        { promptVi: 'Phong cảnh nơi này đẹp đến mức để lại cho tôi ấn tượng vô cùng sâu sắc.', context: 'HSK 5 · Kết quả', answerZh: '这里的风景美极了，给我留下了非常深刻的印象。', answerPy: 'Zhèlǐ de fēngjǐng měi jí le, gěi wǒ liúxià le fēicháng shēnkè de yìnxiàng.', hints: ['风景', '印象'], grammarTag: '给……留下印象' },
        { promptVi: 'Mỗi địa phương đều có nét văn hóa và phong tục độc đáo riêng.', context: 'HSK 5 · Miêu tả', answerZh: '每个地方都有自己独特的文化和风俗。', answerPy: 'Měi gè dìfang dōu yǒu zìjǐ dútè de wénhuà hé fēngsú.', hints: ['独特', '风俗'], grammarTag: '有自己……' }
      ],
      modelParagraph: '今年假期我和朋友去了一座历史古城旅游。那里的自然风景十分美丽，而且有着独特的建筑和传统风俗。更让我感动的是，当地人非常热情好客，主动给我们介绍了很多地道的美食。这次愉快的旅行给我留下了难以磨灭的深刻印象。'
    },
    {
      id: 5,
      titleZh: '职场沟通与团队合作',
      topic: 'Giao tiếp công sở và làm việc nhóm hiệu quả',
      targetChars: 90,
      requiredWords: [
        { zh: '沟通', py: 'gōutōng', vi: 'giao tiếp' },
        { zh: '合作', py: 'hézuò', vi: 'hợp tác' },
        { zh: '效率', py: 'xiàolǜ', vi: 'hiệu suất' },
        { zh: '主动', py: 'zhǔdòng', vi: 'chủ động' },
        { zh: '信任', py: 'xìnrèn', vi: 'tin tưởng' }
      ],
      translations: [
        { promptVi: 'Chỉ có giao tiếp thẳng thắn mới có thể xây dựng sự tin tưởng giữa các đồng nghiệp.', context: 'HSK 5 · Điều kiện', answerZh: '只有坦诚沟通，才能建立同事之间的信任。', answerPy: 'Zhǐyǒu tǎnchéng gōutōng, cái néng jiànlì tóngshì zhījiān de xìnrèn.', hints: ['沟通', '信任'], grammarTag: '只有……才……' },
        { promptVi: 'Trong làm việc nhóm, mọi người nên chủ động hợp tác để nâng cao hiệu suất.', context: 'HSK 5 · Khuyên nhủ', answerZh: '在团队合作中，大家应该主动沟通，提高整体效率。', answerPy: 'Zài tuánduì hézuò zhōng, dàjiā yīnggāi zhǔdòng gōutōng, tígāo zhěngtǐ xiàolǜ.', hints: ['合作', '主动', '效率'], grammarTag: '在……中' }
      ],
      modelParagraph: '在现代职场中，良好的团队合作比个人能力更加重要。上周我们小组接到了一个紧急项目，大家主动分工并及时沟通进展。由于彼此之间充满信任，遇到分歧也能冷静讨论，最后我们的工作效率大大提高，提前完成了任务，得到了经理的一致表扬。'
    },
    {
      id: 6,
      titleZh: '学会有效学习外语',
      topic: 'Phương pháp tự học ngoại ngữ đạt hiệu quả cao',
      targetChars: 90,
      requiredWords: [
        { zh: '方法', py: 'fāngfǎ', vi: 'phương pháp' },
        { zh: '坚持', py: 'jiānchí', vi: 'kiên trì' },
        { zh: '积累', py: 'jīlěi', vi: 'tích lũy' },
        { zh: '习惯', py: 'xíguàn', vi: 'thói quen' },
        { zh: '明显', py: 'míngxiǎn', vi: 'rõ rệt' }
      ],
      translations: [
        { promptVi: 'Chọn đúng phương pháp học sẽ giúp bạn làm ít mà hiệu quả gấp đôi.', context: 'HSK 5 · Thành ngữ', answerZh: '选择正确的学习方法，往往能让你事半功倍。', answerPy: 'Xuǎnzé zhèngquè de xuéxí fāngfǎ, wǎngwǎng néng ràng nǐ shì bàn gōng bèi.', hints: ['方法'], grammarTag: '往往……' },
        { promptVi: 'Sau ba tháng kiên trì tích lũy từ vựng, trình độ tiếng Trung của tôi tiến bộ rõ rệt.', context: 'HSK 5 · Thời gian', answerZh: '坚持积累生词三个月以后，我的中文水平有了明显提高。', answerPy: 'Jiānchí jīlěi shēngcí sān gè yuè yǐhòu, wǒ de Zhōngwén shuǐpíng yǒu le míngxiǎn tígāo.', hints: ['坚持', '积累', '明显'], grammarTag: '有了明显……' }
      ],
      modelParagraph: '学好一门外语没有捷径，关键在于找到适合自己的方法并养成好习惯。我每天都会抽出二十分钟复习生词，把新词放进生活句子里慢慢积累。只要坚持不懈，几个月后你就会发现自己的口语和阅读能力有了非常明显的进步，真正受益匪浅。'
    }
  ];

  window.baobeiWritingState = {
    sourceMode: 'lesson', // 'lesson' (HSK 1-4B current lesson) | 'hsk5' (6 authentic HSK 5 exam packs)
    hsk5PackIdx: 0,
    drafts: loadDrafts(),
    apiKey: loadApiKey(),
    showKeyBox: false,
    lastAiReport: null,
    lastLocalReport: null,
    translationChecks: {}, // `${lessonKey}_${idx}` -> report
    showModelMap: {},
    showGuide: false
  };

  function scopedDraftKey() {
    const uid = (typeof baobeiUser !== 'undefined' && baobeiUser?.uid) ? baobeiUser.uid : 'guest';
    return `${DRAFT_KEY}_${uid}`;
  }
  function loadDrafts() {
    try {
      if (typeof state !== 'undefined' && state.writingDrafts && Object.keys(state.writingDrafts).length) {
        return { ...state.writingDrafts };
      }
      return JSON.parse(localStorage.getItem(scopedDraftKey()) || localStorage.getItem(DRAFT_KEY) || '{}') || {};
    } catch (e) { return {}; }
  }
  function saveDrafts() {
    try {
      localStorage.setItem(scopedDraftKey(), JSON.stringify(window.baobeiWritingState.drafts));
      if (typeof state !== 'undefined') {
        state.writingDrafts = { ...window.baobeiWritingState.drafts };
        state.writingChecks = { ...window.baobeiWritingState.translationChecks };
        if (typeof saveState === 'function') saveState();
      }
    } catch (e) {}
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

  function getActiveWritingContext() {
    if (window.baobeiWritingState.sourceMode === 'hsk5') {
      const pack = HSK5_WRITING_PACKS[window.baobeiWritingState.hsk5PackIdx] || HSK5_WRITING_PACKS[0];
      return {
        isHsk5Pack: true,
        lessonKey: `hsk5_pack_${pack.id}`,
        titleLabel: `HSK 5 · Đề ${pack.id}: ${pack.titleZh}`,
        lesson: { id: pack.id, level: 'hsk5', titleZh: pack.titleZh, titleVi: pack.topic, topic: pack.topic },
        translations: pack.translations || [],
        paragraph: {
          topic: pack.topic,
          targetChars: pack.targetChars,
          requiredWords: pack.requiredWords,
          grammarHint: [],
          modelParagraph: pack.modelParagraph,
          levelLabel: 'HSK 5'
        }
      };
    }
    const lesson = typeof getActiveLessonRich === 'function' ? getActiveLessonRich() : null;
    if (!lesson) return null;
    const tasks = getWritingTasksForLesson(lesson);
    return {
      isHsk5Pack: false,
      lessonKey: getLessonKey(lesson),
      titleLabel: `${tasks.paragraph.levelLabel} · Bài ${lesson.id}: Dịch Câu & Viết Đoạn`,
      lesson,
      ...tasks
    };
  }

  window.setWritingSourceMode = function (mode, packIdx) {
    window.baobeiWritingState.sourceMode = mode === 'hsk5' ? 'hsk5' : 'lesson';
    if (typeof packIdx === 'number') window.baobeiWritingState.hsk5PackIdx = packIdx;
    window.baobeiWritingState.lastLocalReport = null;
    window.baobeiWritingState.lastAiReport = null;
    if (typeof playSfx === 'function') playSfx('select');
    renderWritingLabPanel();
  };

  window.setWriterPageMode = function (mode) {
    const strokeWrap = document.getElementById('writerStrokeSection');
    const compWrap = document.getElementById('writerCompositionSection');
    const bStroke = document.getElementById('writerModeBtn-stroke');
    const bComp = document.getElementById('writerModeBtn-comp');
    const isComp = mode === 'comp';
    if (strokeWrap) strokeWrap.classList.toggle('hidden', isComp);
    if (compWrap) compWrap.classList.toggle('hidden', !isComp);
    if (bStroke) bStroke.className = !isComp
      ? 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-b from-[#3B9EFF] to-[#2482F5] text-white border-b-[3px] border-[#1562C7] shadow-sm'
      : 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold bg-white border border-sky-200 text-slate-600 hover:text-[#1562C7]';
    if (bComp) bComp.className = isComp
      ? 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-b from-teal-500 to-emerald-600 text-white border-b-[3px] border-teal-800 shadow-sm'
      : 'btn-press px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold bg-white border border-teal-200 text-teal-800 hover:bg-teal-50';
    if (isComp) renderWritingLabPanel();
  };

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
    const ctx = getActiveWritingContext();
    if (!ctx) return;
    const task = ctx.translations[idx];
    if (!task) return;
    const lessonKey = ctx.lessonKey;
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
    saveDrafts();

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
      const ctx = getActiveWritingContext();
      const target = ctx?.paragraph?.targetChars || 80;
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
    const ctx = getActiveWritingContext();
    if (!ctx) return;
    const { paragraph, lesson } = ctx;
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
    const ctx = getActiveWritingContext();
    if (!ctx) return;
    const { lesson, paragraph } = ctx;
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
    const ctx = getActiveWritingContext();
    if (!ctx) return;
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
    const { lesson, paragraph } = ctx;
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

  // Main renderer for BOTH Kho Bài Học sub-tab AND Tập Viết tab (supports HSK 1-4B lessons + 6 HSK 5 exam packs)
  window.renderWritingLabPanel = function () {
    const ctx = getActiveWritingContext();
    const boxes = [
      document.getElementById('writingLabContainer'),
      document.getElementById('writerCompositionMount')
    ].filter(Boolean);
    if (!boxes.length) return;
    if (!ctx) {
      boxes.forEach(b => { b.innerHTML = `<div class="p-6 text-center text-xs font-bold text-inkMuted">Chọn một bài học để bắt đầu luyện viết!</div>`; });
      return;
    }
    const activeTarget = (typeof currentTab !== 'undefined' && currentTab === 'writer')
      ? (document.getElementById('writerCompositionMount') || boxes[0])
      : (document.getElementById('writingLabContainer') || boxes[0]);
    boxes.forEach(b => { if (b !== activeTarget) b.innerHTML = ''; });

    const { lessonKey, lesson, translations, paragraph, isHsk5Pack, titleLabel } = ctx;
    const paraDraft = window.baobeiWritingState.drafts[`${lessonKey}_para`] || '';
    const paraCount = countHanzi(paraDraft);
    const localRep = window.baobeiWritingState.lastLocalReport;
    const aiRep = window.baobeiWritingState.lastAiReport;

    const html = `
      <div class="space-y-6">
        <!-- HSK 1 -> HSK 5 LEVEL SWITCHER -->
        <div class="p-3.5 rounded-2xl bg-white border-2 border-teal-100 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="setWritingSourceMode('lesson')" class="btn-press px-4 py-2 rounded-xl text-xs font-extrabold transition ${!isHsk5Pack ? 'bg-gradient-to-b from-[#3B9EFF] to-[#2482F5] text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-sky-50'}">
              Bài Đang Học (HSK 1 → 4B)
            </button>
            <button onclick="setWritingSourceMode('hsk5', ${window.baobeiWritingState.hsk5PackIdx || 0})" class="btn-press px-4 py-2 rounded-xl text-xs font-extrabold transition ${isHsk5Pack ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs' : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'}">
              Kho Đề Viết HSK 5 (${HSK5_WRITING_PACKS.length} đề chuẩn)
            </button>
          </div>
          ${isHsk5Pack ? `
            <div class="flex flex-wrap gap-1.5">
              ${HSK5_WRITING_PACKS.map((p, i) => `
                <button onclick="setWritingSourceMode('hsk5', ${i})" class="btn-press px-3 py-1 rounded-full text-[11px] font-extrabold transition ${window.baobeiWritingState.hsk5PackIdx === i ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-amber-50'}">Đề ${p.id}</button>
              `).join('')}
            </div>
          ` : `<span class="text-[11px] font-bold text-slate-500">Đang chọn: ${esc(paragraph.levelLabel)} · Bài ${lesson.id}</span>`}
        </div>

        <!-- HEADER & HSK 5-6 WRITING GUIDE TOGGLE -->
        <div class="rounded-[26px] bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#2563EB] text-white p-5 sm:p-6 shadow-md">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="max-w-2xl">
              <span class="inline-flex px-3 py-1 rounded-full bg-white/20 border border-white/30 text-[10px] font-black uppercase tracking-wider">LUYỆN VIẾT THỰC CHIẾN · HSK 1 → HSK 5</span>
              <h3 class="text-xl sm:text-2xl font-black mt-2">${esc(titleLabel)}</h3>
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
    activeTarget.innerHTML = html;
  };
})();
