/* Lộ trình 30 ngày. Mỗi task: [nội dung, link] */
(function () {
  const srs = ['🔁 Ôn từ vựng đến hạn (SRS) – 15 phút', 'vocab.html#review'];
  const v = n => [`📚 Học bộ từ ${n}: ${window.VOCAB_SETS[n - 1].topic}`, `vocab.html#set=${n}`];
  const g = id => {
    const t = window.GRAMMAR.find(x => x.id === id);
    return [`✏️ Ngữ pháp: ${t.title} (lý thuyết + bài tập)`, `grammar.html#${id}`];
  };
  const p6 = n => [`📖 Part 6 – Đoạn ${n}`, `reading.html#p6-${n}`];
  const p7 = n => [`📖 Part 7 – Bài ${n}`, `reading.html#p7-${n}`];
  const w = (txt, tab) => [`📝 Writing: ${txt}`, `writing.html#${tab}`];
  const mini = ['⏱️ Mini Test (30 câu P5 + 2 đoạn P6 + 3 bài P7)', 'test.html#mini'];
  const wrong = ['📕 Làm lại Sổ lỗi sai', 'test.html#wrong'];
  const ets = (txt) => [`📘 ${txt}`, ''];

  window.PLAN = [
    { week: 'Tuần 1 – Nền tảng Part 5 & làm quen Part 6/7', days: [
      { title: 'Khởi động', tasks: [ets('Làm 1 đề Reading ETS (75 phút, bấm giờ) để biết điểm xuất phát – ghi lại số câu đúng'), v(1), g('wordform'), ['📖 Đọc Chiến thuật Reading', 'reading.html#tips'], w('Đọc lý thuyết + Sắp xếp câu 1–10', 'scramble')] },
      { title: 'Thì động từ', tasks: [srs, v(2), g('tenses'), p7(1), w('Viết câu theo từ khóa 1–5', 'keyword')] },
      { title: 'Bị động', tasks: [srs, v(3), g('passive'), p6(1), w('Sửa lỗi sai 1–12', 'errors')] },
      { title: 'Hòa hợp S–V', tasks: [srs, v(4), g('agreement'), p7(2), p7(3), w('Nhật ký từ vựng (5 câu)', 'journal')] },
      { title: 'Đại từ', tasks: [srs, v(5), g('pronouns'), p6(2), w('Email 1', 'email')] },
      { title: 'Giới từ', tasks: [srs, v(6), g('prepositions'), p7(4), p7(5), w('Sắp xếp câu 11–20', 'scramble')] },
      { title: 'Ôn tập tuần 1', tasks: [srs, v(7), mini, wrong, w('Nhật ký từ vựng (5 câu)', 'journal')] }
    ]},
    { week: 'Tuần 2 – Ngữ pháp nâng cao & Part 6', days: [
      { title: 'Liên từ & từ nối', tasks: [srs, v(8), g('connectors'), p6(3), w('Viết câu theo từ khóa 6–10', 'keyword')] },
      { title: 'Mệnh đề quan hệ', tasks: [srs, v(9), g('relative'), p7(6), w('Email 2', 'email')] },
      { title: 'To V / V-ing', tasks: [srs, v(10), g('verbforms'), p6(4), w('Sửa lỗi sai 13–24', 'errors')] },
      { title: 'So sánh', tasks: [srs, v(11), g('comparison'), p7(7), w('Essay 1: đọc bài mẫu + tự lập dàn ý', 'essay')] },
      { title: 'Câu điều kiện', tasks: [srs, v(12), g('conditionals'), p6(5), w('Sắp xếp câu 21–30', 'scramble')] },
      { title: 'Lượng từ', tasks: [srs, v(13), g('quantifiers'), p6(6), w('Email 3', 'email')] },
      { title: 'Ôn tập tuần 2', tasks: [srs, v(14), mini, wrong, ets('Làm 1 đề Reading ETS full (75 phút) + chữa kỹ'), w('Essay 1: viết hoàn chỉnh 30 phút', 'essay')] }
    ]},
    { week: 'Tuần 3 – Part 7 chuyên sâu (đoạn đôi, đoạn ba)', days: [
      { title: 'Cặp liên từ & đảo ngữ', tasks: [srs, v(15), g('paired'), p7(8), w('Viết câu theo từ khóa 11–20', 'keyword')] },
      { title: 'Collocation Part 5', tasks: [srs, v(16), g('vocabcol'), p7(9), w('Email 4', 'email')] },
      { title: 'Đoạn ba', tasks: [srs, v(17), ['✏️ Làm lại: Từ loại (mục tiêu 100%)', 'grammar.html#wordform'], p7(10), w('Essay 2 (30 phút)', 'essay')] },
      { title: 'Tốc độ đọc', tasks: [srs, v(18), ['✏️ Làm lại: Thì + Bị động', 'grammar.html#tenses'], p7(11), p7(12), w('Nhật ký từ vựng (5 câu)', 'journal')] },
      { title: 'Luyện Part 7 ETS', tasks: [srs, v(19), mini, ets('ETS: làm Part 7 của 1 đề (54 câu, 55 phút)'), w('Email 5', 'email')] },
      { title: 'Đề full', tasks: [srs, v(20), wrong, ets('ETS: 1 đề Reading full + chữa, chép từ mới vào sổ'), w('Essay 3 (30 phút)', 'essay')] },
      { title: 'Ôn tập tuần 3', tasks: [srs, v(21), mini, ['✏️ Làm lại 2 chủ đề ngữ pháp có điểm thấp nhất', 'grammar.html'], w('Email 6', 'email')] }
    ]},
    { week: 'Tuần 4 – Luyện đề & tăng tốc', days: [
      { title: 'Đề full #1', tasks: [srs, v(22), ets('ETS: đề Reading full #1 (75 phút)'), ets('Chữa đề: phân loại lỗi (từ vựng / ngữ pháp / hết giờ)'), w('Essay 4 (30 phút)', 'essay')] },
      { title: 'Chữa & vá lỗ hổng', tasks: [srs, v(23), wrong, mini, w('Nhật ký từ vựng (5 câu)', 'journal')] },
      { title: 'Đề full #2', tasks: [srs, v(24), ets('ETS: đề Reading full #2 (75 phút)'), ets('Chữa đề + chép từ mới'), w('Essay 5 (30 phút)', 'essay')] },
      { title: 'Ôn tập tổng hợp', tasks: [srs, wrong, mini, w('Viết lại 2 email đã làm, nhanh hơn (8 phút/email)', 'email')] },
      { title: 'Đề full #3', tasks: [srs, ets('ETS: đề Reading full #3 (75 phút)'), ets('Chữa đề'), w('Essay 6 (30 phút)', 'essay')] },
      { title: 'Ngữ pháp yếu nhất', tasks: [srs, wrong, ['✏️ Làm lại toàn bộ chủ đề có điểm < 90%', 'grammar.html'], w('Sửa lỗi sai (toàn bộ)', 'errors')] },
      { title: 'Đề full #4', tasks: [srs, ets('ETS: đề Reading full #4 (75 phút)'), ets('Chữa đề'), w('Nhật ký từ vựng', 'journal')] },
      { title: 'Ôn nhẹ', tasks: [srs, wrong, mini, ['📖 Đọc lại Chiến thuật Reading', 'reading.html#tips']] },
      { title: 'Về đích 🎯', tasks: [srs, ets('Thi thử lần cuối hoặc nghỉ ngơi, ngủ đủ giấc'), ets('Chuẩn bị giấy tờ, bút chì 2B, đến sớm 30 phút')] }
    ]}
  ];
})();
