import type {
  EndingsQuizQuestion,
  IntonationQuizQuestion,
  IpaMatchQuestion,
  LinkingQuizQuestion,
  OddOneOutQuestion,
  SentenceStressQuizQuestion,
  SilentQuizQuestion,
  StressQuizQuestion,
} from '../data/pronunciationExercises';

export interface QuickPronunciationTip {
  id: string;
  badgeVi: string;
  badgeEn: string;
  titleVi: string;
  titleEn: string;
  summaryVi: string;
  summaryEn: string;
  examples: string[];
  accent: 'sky' | 'amber' | 'emerald' | 'rose';
}

export const QUICK_PRONUNCIATION_TIPS: QuickPronunciationTip[] = [
  {
    id: 'vowels',
    badgeVi: 'Nguyên âm',
    badgeEn: 'Vowels',
    titleVi: 'Nguyên âm dài & ngắn',
    titleEn: 'Long vs Short Vowels',
    summaryVi:
      'Âm có dấu hai chấm (ː) đọc ngân dài rõ miệng; âm ngắn bật gọn và thả lỏng. Chú ý kiểu Anh–Anh (RP) ở chữ “a” và “o”.',
    summaryEn:
      'Symbols with (ː) are held longer; short vowels snap quickly. Watch British RP sounds for letters “a” and “o”.',
    examples: ['/iː/ sheep ≠ /ɪ/ ship', '/ɑː/ castle ≠ /æ/ camel', '/uː/ food ≠ /ʊ/ foot'],
    accent: 'sky',
  },
  {
    id: 'stress-silent',
    badgeVi: 'Từ vựng',
    badgeEn: 'Word Rules',
    titleVi: 'Trọng âm & Âm câm',
    titleEn: 'Stress & Silent Letters',
    summaryVi:
      'Từ có đuôi -tion, -cious, -ity, -graphy thường nhấn âm ngay trước đuôi đó. Với âm câm, hãy để ý các cụm chữ quen thuộc.',
    summaryEn:
      'Endings -tion, -cious, -ity, -graphy pull stress to the syllable just before them. Watch classic silent clusters.',
    examples: ['com-pe-TI-tion · ge-OG-raphy', 'kn- (knife), -mb (comb)', '-sten (listen), wh- (whisper)'],
    accent: 'amber',
  },
  {
    id: 'endings',
    badgeVi: 'Đuôi từ',
    badgeEn: 'Endings',
    titleVi: 'Đuôi -ed & -s/-es',
    titleEn: '-ed & -s/-es Endings',
    summaryVi:
      'Đặt 2 ngón tay lên cổ họng khi đọc âm cuối của từ gốc: KHÔNG rung (vô thanh) → /t/ hoặc /s/; CÓ rung (hữu thanh) → /d/ hoặc /z/.',
    summaryEn:
      'Touch your throat on the base word’s final sound: voiceless → /t/, /s/; voiced → /d/, /z/. Special pairs add a syllable.',
    examples: ['-ed: /t, d/ → thêm âm /ɪd/', '-s: /s, z, ʃ, ʒ, tʃ, dʒ/ → /ɪz/', 'watch→/t/ · play→/d/ · need→/ɪd/'],
    accent: 'emerald',
  },
  {
    id: 'linking-intonation',
    badgeVi: 'Câu nói',
    badgeEn: 'Connected Speech',
    titleVi: 'Nối âm & Ngữ điệu tự nhiên',
    titleEn: 'Linking & Intonation',
    summaryVi:
      'Người Anh nối phụ âm cuối sang nguyên âm đầu và bật nhẹ Linking /r/. Câu hỏi Yes/No đi lên (↗), Wh- đi xuống (↘), liệt kê (↗↗↘).',
    summaryEn:
      'Link final consonants to opening vowels and glide Linking /r/. Yes/No rises (↗), Wh- falls (↘), lists go (↗↗↘).',
    examples: ['turn on → tur‿non', 'far away → fa‿r‿away', 'Are you ready? ↗ · Where…? ↘'],
    accent: 'rose',
  },
];

export function getOddOneOutHint(q: OddOneOutQuestion): string {
  const focus = q.targetFocusVi.toLowerCase();
  if (focus.includes('-ed')) {
    return 'Hãy bỏ đuôi -ed ra, đặt tay lên cổ họng đọc âm cuối của 4 động từ gốc để so sánh xem từ nào có nhóm rung khác (hoặc tận cùng /t, d/).';
  }
  if (focus.includes('-s') || focus.includes('số nhiều')) {
    return 'Che đuôi -s/-es lại và lắng nghe âm cuối của danh từ gốc: nhóm vô thanh, hữu thanh hay âm gió (ch, sh, s, g mềm...)?';
  }
  if (focus.includes('th')) {
    return 'Đặt nhẹ đầu lưỡi giữa hai hàm răng và sờ cổ họng: tìm từ có độ rung cổ họng khác hẳn 3 từ còn lại.';
  }
  if (focus.includes('anh-anh') || focus.includes('rp')) {
    return 'Đọc theo giọng Anh–Anh (RP): nghe xem từ nào có âm “a” mở ngắn, trong khi 3 từ kia kéo dài hơn ở sâu trong vòm họng.';
  }
  if (focus.includes('ch')) {
    return 'Nghe kỹ hai chữ “ch” trong cả 4 từ: đa số đọc bật gió mềm, nhưng có một từ mượn gốc Hy Lạp đọc cứng ở cuống họng.';
  }
  if (focus.includes('iː') && focus.includes('ɪ')) {
    return 'Bấm nghe từng từ rồi để ý độ dài nguyên âm: ba từ có miệng cười căng và ngân dài, chỉ một từ bật rất gọn và ngắn.';
  }
  if (focus.includes('ea')) {
    return 'Chú ý cụm “ea” có thể đọc ngắn hoặc ngân dài. Hãy đọc chậm từng từ cạnh nhau để bắt ra 1 từ lạc nhịp.';
  }
  if (focus.includes('u')) {
    return 'Nghe độ tròn môi ở chữ “u”: ba từ mở miệng tự nhiên giữa họng, một từ hơi chúm môi lại ngắn hơn.';
  }
  if (focus.includes('o')) {
    return 'So sánh xem từ nào chỉ có một âm mở ngắn gọn, còn từ nào trượt môi sang hai âm nối tiếp.';
  }
  if (focus.includes('eɪ')) {
    return 'Nghe kỹ xem chữ cái đang xét có giữ nguyên một âm đơn ngắn gọn, hay trượt nhẹ thành nguyên âm đôi.';
  }
  if (focus.includes('s')) {
    return 'Chú ý dáng môi ở âm đầu: có từ nào cần chu môi tròn hơn và đẩy luồng hơi dày hơn không?';
  }
  if (focus.includes('i')) {
    return 'Chú ý xem chữ “i” trong mỗi từ đọc thành âm trượt hai bước dài hay chỉ là một âm ngắn gọn.';
  }
  return `Nghe chậm cả 4 từ và tập trung so sánh đúng phần gạch chân (${q.targetFocusVi}) để tìm ra 1 âm lạc giọng.`;
}

export function getStressHint(q: StressQuizQuestion): string {
  const lower = q.word.toLowerCase();
  if (lower.endsWith('tion')) {
    return 'Mẹo hậu tố: mọi từ kết thúc bằng “-tion” đều kéo trọng âm chính về âm tiết đứng ngay liền trước nó (chú ý phân biệt với trọng âm phụ ở đầu từ).';
  }
  if (lower.endsWith('cious')) {
    return 'Mẹo hậu tố: các tính từ kết thúc bằng “-cious” luôn nhấn mạnh vào âm tiết ngay trước đuôi đó.';
  }
  if (lower.endsWith('ity')) {
    return 'Mẹo hậu tố: từ có đuôi “-ity” thường rơi trọng âm vào âm tiết đứng ngay sát trước hậu tố “-ity”.';
  }
  if (lower.endsWith('graphy')) {
    return 'Mẹo hậu tố: các danh từ tận cùng bằng “-graphy” luôn nhấn vào âm tiết liền trước đuôi này.';
  }
  if (lower.endsWith('eer') || lower.endsWith('eering')) {
    return 'Mẹo hậu tố: nhóm từ chỉ nghề/ngành có đuôi chứa “-eer” thường kéo trọng âm chính ngay vào âm tiết đó.';
  }
  if (lower.endsWith('ese')) {
    return 'Mẹo hậu tố quốc tịch: các từ tận cùng bằng “-ese” thường ngân dài và nhấn chính về gần cuối từ.';
  }
  if (lower.endsWith('ic')) {
    return 'Mẹo hậu tố: tính từ và danh từ tận cùng bằng “-ic” hầu như luôn nhấn mạnh vào âm tiết ngay liền trước đuôi đó.';
  }
  if (lower.endsWith('zine')) {
    return 'Mẹo hậu tố: hãy nghe xem âm cuối có được đọc dài, rõ và cao giọng hơn hai âm đầu không (dạng từ ngoại lai).';
  }
  if (lower.endsWith('ment')) {
    return 'Đuôi “-ment” luôn đọc nhẹ không bao giờ nhận trọng âm — hãy nghe kỹ các âm tiết ở phía trước để tìm chỗ cao nhất.';
  }
  if (lower.startsWith('un')) {
    return 'Mẹo tiền tố phủ định: tiền tố “un-” hầu như đọc nhẹ, từ gốc giữ nguyên trọng âm vốn có của nó.';
  }
  if (lower === 'photographer') {
    return 'So sánh với từ gốc “photograph”: khi thêm đuôi chỉ người “-er”, trọng âm trong tiếng Anh thường bị dịch sang bên phải một nhịp.';
  }
  if (lower === 'dictionary' || lower === 'temperature') {
    return 'Trong giọng Anh–Anh (RP), từ này đọc lướt và nuốt gọn một nguyên âm yếu ở phần sau — hãy nghe xem nhịp đầu hay nhịp giữa cao nhất.';
  }
  if (lower === 'timetable') {
    return 'Mẹo danh từ ghép: hai danh từ đứng liền nhau ghép thành một đồ vật/lịch trình thường nhấn mạnh vào thành tố đầu tiên.';
  }
  if (lower === 'binoculars') {
    return 'Đừng để âm đầu đánh lừa — bấm “Nghe chậm” xem nguyên âm đầu đọc nhẹ hay nhấn mạnh, rồi nghe âm tiết nào bật mở to và rõ nhất.';
  }
  if (lower === 'ambulance') {
    return 'Danh từ 3 âm tiết tận cùng bằng “-ance” rất hay dồn lực bật rõ ngay từ phần mở đầu từ rồi hạ nhẹ dần.';
  }
  if (q.syllables.length === 2) {
    return 'Từ 2 âm tiết có ngoại lệ! Đừng đoán theo thói quen, hãy bấm “Nghe chậm” xem phần đầu hay phần sau đọc cao và rõ hơn.';
  }
  if (lower === 'astronaut') {
    return 'Danh từ chỉ người ghép từ các thành tố Hy Lạp cổ thường được nhấn dứt khoát ngay từ đầu từ.';
  }
  return `Từ này có ${q.syllables.length} âm tiết: bấm “Nghe chậm” và gõ nhẹ tay theo nhịp to – nhỏ – nhỏ để bắt đúng âm tiết cao, dài nhất.`;
}

export function getSilentHint(q: SilentQuizQuestion): string {
  const lower = q.word.toLowerCase();
  if (lower.startsWith('kn')) {
    return 'Mẹo chữ ghép đầu từ: hãy nhìn kỹ cặp hai chữ cái đầu tiên — trong tiếng Anh, đứng trước “n” ở đầu từ có một phụ âm luôn bị tắt tiếng.';
  }
  if (lower.endsWith('mb') || lower.includes('mbi')) {
    return 'Mẹo chữ ghép với “m”: khi cặp hai phụ âm đôi đi liền nhau sau nguyên âm, chữ đứng sau “m” thường không bật ra hơi.';
  }
  if (lower.includes('stl') || lower.includes('sten')) {
    return 'Mẹo cụm “-st-”: nghe kỹ xem giữa âm gió /s/ và âm sau đó có phụ âm nào bị nuốt biến mất hoàn toàn không.';
  }
  if (lower.startsWith('wh')) {
    return 'Trong giọng Anh–Anh (RP), ở cụm hai chữ cái đầu từ hỏi/nói nhỏ này, chỉ một âm bật rõ còn chữ đi kèm bị lặng đi.';
  }
  if (lower.includes('sw')) {
    return 'Đọc chậm và kiểm tra sau âm /s/: có một chữ cái ở giữa từ hoàn toàn không xuất hiện khi phát âm chuẩn.';
  }
  if (lower === 'hour') {
    return 'Nhớ mẹo ngữ pháp mạo từ “an …” — từ này bắt đầu bằng nguyên âm khi đọc, nên chữ cái đứng đầu tiên là chữ câm.';
  }
  if (lower === 'island') {
    return 'Hãy lắng nghe thật kỹ âm đầu rồi sang ngay âm /l/ — có một phụ âm quen thuộc nằm ở giữa bị bỏ qua hoàn toàn.';
  }
  if (lower === 'biscuit') {
    return 'Lắng nghe nguyên âm giữa chữ “c” và “i” — có một nguyên âm nằm ngay cạnh “c” không được đọc thành tiếng.';
  }
  if (lower === 'sandwich') {
    return 'Khi đọc nhanh giữa cụm phụ âm ở giữa từ, một phụ âm bật răng đứng giữa /n/ và /w/ thường bị lược bỏ.';
  }
  return 'Bấm “Nghe chậm” và đọc thầm từng chữ cái theo đúng thứ tự — chữ cái nào bạn không hề nghe thấy tiếng thì chính là âm câm.';
}

export function getIpaMatchHint(q: IpaMatchQuestion): string {
  const lower = q.word.toLowerCase();
  if (lower === 'castle') {
    return 'Chú ý hai đặc điểm Anh–Anh (RP): nguyên âm đầu mở dài và trong cụm “-stl-” có một phụ âm bị câm.';
  }
  if (lower === 'island') {
    return 'Từ này bắt đầu bằng nguyên âm đôi rõ nét và bỏ qua phụ âm đứng giữa nguyên âm đầu với chữ “l”.';
  }
  if (lower === 'biscuit') {
    return 'Cả hai âm tiết đều dùng nguyên âm ngắn gọn giống nhau — nghe xem có âm trượt dài hay âm /juː/ nào không.';
  }
  if (lower === 'theatre') {
    return 'Để ý âm gió đầu lưỡi ở đầu từ và kiểm tra xem âm cuối của Anh–Anh có giữ chữ “r” hay không.';
  }
  if (lower === 'yoghurt') {
    return 'Nghe kỹ âm đầu kiểu bán nguyên âm và nhớ giọng Anh–Anh đọc nguyên âm thứ nhất ngắn tròn, không trượt đôi.';
  }
  if (lower === 'tortoise') {
    return 'Đừng bị mặt chữ “-oise” đánh lừa! Bấm “Nghe chậm” để kiểm tra âm tiết cuối đọc rất nhẹ và gọn.';
  }
  if (lower === 'chocolate' || lower === 'comfortable' || lower === 'vegetable') {
    return 'Mẹo đếm âm tiết: người Anh nuốt gọn một nguyên âm yếu ở giữa từ — hãy đếm xem nghe thực tế còn mấy nhịp!';
  }
  if (lower === 'restaurant') {
    return 'Chú ý vị trí dấu nhấn (ˈ) nằm ở âm tiết nào và nguyên âm đầu đọc là âm mở ngắn.';
  }
  if (lower === 'stomach') {
    return 'Nghe thật kỹ cụm “-ch” ở cuối từ xem nó mềm gió hay cứng ở cuống họng.';
  }
  if (lower === 'climb') {
    return 'Nghe xem nguyên âm giữa đọc dài trượt đôi hay ngắn, và có bật phụ âm cuối cùng hay không.';
  }
  return 'Bấm “Nghe chậm”, đếm số âm tiết và kiểm tra vị trí dấu nhấn (ˈ) cùng nguyên âm chính để loại trừ đáp án sai.';
}

export function getLinkingHint(q: LinkingQuizQuestion): string {
  const phen = q.phenomenonVi.toLowerCase();
  if (phen.includes('h-dropping') || phen.includes('nuốt âm /h/')) {
    return 'Khi nói tự nhiên, các đại từ ngắn không nhấn (him, her, them) thường bị lặng mất âm hơi đầu tiên để nối thẳng vào phụ âm đứng trước.';
  }
  if (phen.includes('intrusive /r/')) {
    return 'Cẩn thận mẹo Anh–Anh nâng cao: dù từ đứng trước KHÔNG hề có chữ “r” trên mặt chữ, người Anh vẫn hay thêm một âm nối mềm giữa hai nguyên âm mở.';
  }
  if (phen.includes('gộp âm đôi') || phen.includes('geminate')) {
    return 'Hãy nhìn phụ âm cuối từ thứ nhất và phụ âm đầu từ thứ hai — khi hai âm giống hệt nhau chạm mặt, người bản xứ thường gộp chúng thành một nhịp duy nhất.';
  }
  if (phen.includes('đồng hóa vô thanh')) {
    return 'Đặt tay lên cổ họng khi đọc cụm hai phụ âm nối tiếp nhau: phụ âm vô thanh đi sau thường kéo âm hữu thanh đứng trước mất rung theo!';
  }
  if (phen.includes('cụm 3 phụ âm')) {
    return 'Khi ba phụ âm xếp sát nhau ở ranh giới từ, phụ âm bật ở chính giữa thường bị nuốt nhẹ đi cho lưỡi đỡ vấp.';
  }
  if (phen.includes('linking /r/')) {
    return 'Trong Anh–Anh, từ kết thúc bằng “r” đứng lẻ thường câm — nhưng khi từ sau mở đầu bằng nguyên âm, hãy nghe xem chữ gì hiện ra để bắc cầu!';
  }
  if (phen.includes('âm đệm /w/') || phen.includes('đệm /w/')) {
    return 'Đặt tay sát môi khi đọc chậm từ thứ nhất: môi đang tròn lại nên khi trượt sang nguyên âm sau sẽ tự nhiên sinh ra âm đệm tròn môi.';
  }
  if (phen.includes('âm đệm /j/') || phen.includes('đệm /j/')) {
    return 'Môi đang căng nhẹ ở nguyên âm trước — trượt thẳng sang nguyên âm sau sẽ tự tạo ra một âm nối rất nhẹ ở giữa vòm miệng.';
  }
  if (phen.includes('nuốt âm')) {
    return 'Khi một phụ âm bị kẹp giữa hai phụ âm khác lúc nói nhanh, người bản xứ thường bỏ nhẹ nó đi để cụm từ trôi mượt hơn.';
  }
  if (phen.includes('đồng hóa')) {
    return 'Nghe kỹ ranh giới giữa hai từ: phụ âm đứng trước hòa trộn trực tiếp với âm /j/ của từ sau để tạo thành một âm gió bật mới.';
  }
  if (phen.includes('dạng yếu')) {
    return 'Những từ chức năng ngắn (giới từ, mạo từ, từ nối) không mang ý chính nên bị đọc lướt thật nhẹ và nối liền vào từ phía trước.';
  }
  return 'Thử đọc chậm không ngắt nghỉ ở khoảng trắng: phụ âm cuối của từ đứng trước sẽ “trượt” sang bám vào nguyên âm đầu của từ tiếp theo.';
}

export function getIntonationHint(q: IntonationQuizQuestion): string {
  const ctx = q.contextVi.toLowerCase();
  const s = q.sentence.trim();
  if (ctx.includes('yes / no') || ctx.includes('yes/no')) {
    return 'Đây là câu hỏi có thể trả lời “Yes” hoặc “No” — người Anh thường chỉnh cao độ giọng ở cuối câu thế nào để mời người nghe đáp lại?';
  }
  if (ctx.includes('wh-')) {
    return 'Câu hỏi bắt đầu bằng từ để hỏi thông tin (Where/What/Who...) không hỏi Có/Không — giọng cuối câu nghe dứt khoát hay bỏ ngỏ?';
  }
  if (ctx.includes('liệt kê')) {
    return 'Quan sát dấu phẩy trong câu: mỗi món đứng trước “and” báo hiệu “chưa nói xong”, còn món cuối cùng mới khép lại ý câu.';
  }
  if (ctx.includes('lựa chọn') || s.includes(' or ')) {
    return 'Câu hỏi có hai phương án nối bằng “or”: để ý phần trước “or” và phần sau “or” đi theo hai hướng cao độ trái ngược nhau.';
  }
  if (ctx.includes('ngập ngừng') || s.includes('…') || s.includes('...')) {
    return 'Cuối câu có dấu ba chấm biểu thị người nói còn điều chưa nói hết hoặc hơi phân vân — đường giọng cần tạo cảm giác lửng lơ.';
  }
  if (ctx.includes('đuôi')) {
    return 'Khi người nói đã khá chắc chắn về điều mình hỏi trong câu hỏi đuôi, giọng ở cuối câu sẽ nghe chắc nịch hay ngờ vực?';
  }
  if (ctx.includes('cảm thán') || s.endsWith('!')) {
    return 'Câu kể chuyện hoặc cảm thán trọn vẹn ý thường hạ nhẹ độ cao ở từ khóa cuối cùng để tạo điểm rơi tự nhiên.';
  }
  return 'Bấm “Nghe chậm” và nhắm mắt lắng nghe từ cuối cùng của câu đang đi cao lên, hạ xuống hay đổi hướng giữa chừng.';
}

export function getEndingsHint(q: EndingsQuizQuestion): string {
  if (q.endingType === 'ed') {
    return 'Che đuôi “-ed” đi và đặt 2 ngón tay lên cổ họng đọc âm cuối của động từ gốc: tận cùng /t, d/ thì thêm 1 âm tiết; không rung thì bật nhẹ gió; có rung thì đọc nhẹ hữu thanh.';
  }
  return 'Che đuôi “-s/-es” đi và đọc âm cuối của từ gốc: nếu là âm gió (ch, sh, s, x, ge/dge...) phải thêm 1 âm tiết; còn lại kiểm tra cổ họng KHÔNG rung hay CÓ rung!';
}

export function getSentenceStressHint(q: SentenceStressQuizQuestion): string {
  const hint = q.focusHintVi ? `Gợi ý trọng tâm: ${q.focusHintVi}. ` : '';
  return `${hint}Mẹo nghe tiếng Anh: lướt nhanh các từ chức năng (mạo từ, đại từ, giới từ, trợ động từ) và bắt lấy TỪ MANG Ý CHÍNH được đọc to, dài và cao giọng nhất.`;
}
