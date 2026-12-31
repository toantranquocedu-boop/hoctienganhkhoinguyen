export interface OddOneOutQuestion {
  id: string;
  targetFocusVi: string;
  words: Array<{
    word: string;
    highlight: string; // part to underline conceptually
    ipa: string;
    sound: string;
  }>;
  answerIndex: number;
  explanationVi: string;
}

export interface StressQuizQuestion {
  id: string;
  word: string;
  syllables: string[];
  stressedIndex: number;
  ipa: string;
  meaningVi: string;
  tipVi: string;
  ruleTagVi?: string;
}

export interface SilentQuizQuestion {
  id: string;
  word: string;
  silentLetter: string;
  options: string[];
  ipa: string;
  meaningVi: string;
  tipVi: string;
}

export interface IpaMatchQuestion {
  id: string;
  word: string;
  meaningVi: string;
  correctIpa: string;
  options: string[];
  tipVi: string;
}

export const ODD_ONE_OUT_EXERCISES: OddOneOutQuestion[] = [
  {
    id: 'ooo-1',
    targetFocusVi: 'Nguyên âm /iː/ dài vs /ɪ/ ngắn',
    words: [
      { word: 'beach', highlight: 'ea', ipa: '/biːtʃ/', sound: '/iː/' },
      { word: 'sheep', highlight: 'ee', ipa: '/ʃiːp/', sound: '/iː/' },
      { word: 'ship', highlight: 'i', ipa: '/ʃɪp/', sound: '/ɪ/' },
      { word: 'wheel', highlight: 'ee', ipa: '/wiːl/', sound: '/iː/' },
    ],
    answerIndex: 2,
    explanationVi: '“ship” đọc là /ɪ/ ngắn, còn “beach, sheep, wheel” đều đọc là /iː/ dài.',
  },
  {
    id: 'ooo-2',
    targetFocusVi: 'Đuôi quá khứ -ed (/t/, /d/, /ɪd/)',
    words: [
      { word: 'watched', highlight: 'ed', ipa: '/wɒtʃt/', sound: '/t/' },
      { word: 'laughed', highlight: 'ed', ipa: '/lɑːft/', sound: '/t/' },
      { word: 'jumped', highlight: 'ed', ipa: '/dʒʌmpt/', sound: '/t/' },
      { word: 'painted', highlight: 'ed', ipa: '/ˈpeɪntɪd/', sound: '/ɪd/' },
    ],
    answerIndex: 3,
    explanationVi: '“painted” kết thúc bằng âm /t/ nên -ed đọc /ɪd/. Ba từ còn lại đọc /t/.',
  },
  {
    id: 'ooo-3',
    targetFocusVi: 'Chữ “ch” (/tʃ/ vs /k/)',
    words: [
      { word: 'chair', highlight: 'ch', ipa: '/tʃeə/', sound: '/tʃ/' },
      { word: 'stomach', highlight: 'ch', ipa: '/ˈstʌmək/', sound: '/k/' },
      { word: 'cheese', highlight: 'ch', ipa: '/tʃiːz/', sound: '/tʃ/' },
      { word: 'chicken', highlight: 'ch', ipa: '/ˈtʃɪkɪn/', sound: '/tʃ/' },
    ],
    answerIndex: 1,
    explanationVi: '“stomach” đọc chữ “ch” thành /k/ (/ˈstʌmək/). Ba từ kia đều là /tʃ/.',
  },
  {
    id: 'ooo-4',
    targetFocusVi: 'Chữ “ea” (/e/ vs /iː/)',
    words: [
      { word: 'bread', highlight: 'ea', ipa: '/bred/', sound: '/e/' },
      { word: 'head', highlight: 'ea', ipa: '/hed/', sound: '/e/' },
      { word: 'weather', highlight: 'ea', ipa: '/ˈweðə/', sound: '/e/' },
      { word: 'stream', highlight: 'ea', ipa: '/striːm/', sound: '/iː/' },
    ],
    answerIndex: 3,
    explanationVi: '“stream” đọc /iː/ dài, còn “bread, head, weather” đều đọc /e/.',
  },
  {
    id: 'ooo-5',
    targetFocusVi: 'Chữ “u” (/ʌ/ vs /ʊ/)',
    words: [
      { word: 'sugar', highlight: 'u', ipa: '/ˈʃʊɡə/', sound: '/ʊ/' },
      { word: 'butter', highlight: 'u', ipa: '/ˈbʌtə/', sound: '/ʌ/' },
      { word: 'summer', highlight: 'u', ipa: '/ˈsʌmə/', sound: '/ʌ/' },
      { word: 'hungry', highlight: 'u', ipa: '/ˈhʌŋɡri/', sound: '/ʌ/' },
    ],
    answerIndex: 0,
    explanationVi: '“sugar” đọc /ʊ/ ngắn (và “s” đọc /ʃ/). Ba từ còn lại có âm /ʌ/.',
  },
  {
    id: 'ooo-6',
    targetFocusVi: 'Chữ “th” (/θ/ vô thanh vs /ð/ hữu thanh)',
    words: [
      { word: 'theatre', highlight: 'th', ipa: '/ˈθɪətə/', sound: '/θ/' },
      { word: 'thirsty', highlight: 'th', ipa: '/ˈθɜːsti/', sound: '/θ/' },
      { word: 'weather', highlight: 'th', ipa: '/ˈweðə/', sound: '/ð/' },
      { word: 'toothache', highlight: 'th', ipa: '/ˈtuːθeɪk/', sound: '/θ/' },
    ],
    answerIndex: 2,
    explanationVi: '“weather” đọc /ð/ rung cổ họng, còn “theatre, thirsty, toothache” đọc /θ/ vô thanh.',
  },
  {
    id: 'ooo-7',
    targetFocusVi: 'Chữ “a” kiểu Anh-Anh (/ɑː/ vs /æ/)',
    words: [
      { word: 'castle', highlight: 'a', ipa: '/ˈkɑːsl/', sound: '/ɑː/' },
      { word: 'passport', highlight: 'a', ipa: '/ˈpɑːspɔːt/', sound: '/ɑː/' },
      { word: 'path', highlight: 'a', ipa: '/pɑːθ/', sound: '/ɑː/' },
      { word: 'camel', highlight: 'a', ipa: '/ˈkæml/', sound: '/æ/' },
    ],
    answerIndex: 3,
    explanationVi: 'Trong Anh-Anh (RP), “castle, passport, path” đọc /ɑː/, còn “camel” đọc /æ/.',
  },
  {
    id: 'ooo-8',
    targetFocusVi: 'Đuôi số nhiều -s / -es (/s/, /z/, /ɪz/)',
    words: [
      { word: 'bridges', highlight: 'es', ipa: '/ˈbrɪdʒɪz/', sound: '/ɪz/' },
      { word: 'rockets', highlight: 's', ipa: '/ˈrɒkɪts/', sound: '/s/' },
      { word: 'helmets', highlight: 's', ipa: '/ˈhelmɪts/', sound: '/s/' },
      { word: 'tents', highlight: 's', ipa: '/tents/', sound: '/s/' },
    ],
    answerIndex: 0,
    explanationVi: '“bridges” kết thúc bằng âm /dʒ/ nên thêm -es đọc /ɪz/. Ba từ còn lại đọc /s/.',
  },
  {
    id: 'ooo-9',
    targetFocusVi: 'Nguyên âm đôi /eɪ/ vs /e/',
    words: [
      { word: 'cave', highlight: 'a_e', ipa: '/keɪv/', sound: '/eɪ/' },
      { word: 'stage', highlight: 'a_e', ipa: '/steɪdʒ/', sound: '/eɪ/' },
      { word: 'lake', highlight: 'a_e', ipa: '/leɪk/', sound: '/eɪ/' },
      { word: 'heavy', highlight: 'ea', ipa: '/ˈhevi/', sound: '/e/' },
    ],
    answerIndex: 3,
    explanationVi: '“heavy” đọc /e/, còn “cave, stage, lake” đều chứa nguyên âm đôi /eɪ/.',
  },
  {
    id: 'ooo-10',
    targetFocusVi: 'Chữ “o” (/əʊ/ vs /ɒ/)',
    words: [
      { word: 'octopus', highlight: 'o', ipa: '/ˈɒktəpəs/', sound: '/ɒ/' },
      { word: 'rocket', highlight: 'o', ipa: '/ˈrɒkɪt/', sound: '/ɒ/' },
      { word: 'volcano', highlight: 'o', ipa: '/vɒlˈkeɪnəʊ/', sound: '/ɒ/' },
      { word: 'comb', highlight: 'o', ipa: '/kəʊm/', sound: '/əʊ/' },
    ],
    answerIndex: 3,
    explanationVi: '“comb” đọc nguyên âm đôi /əʊ/ (và câm chữ b). Ba từ kia nhấn âm /ɒ/.',
  },
  {
    id: 'ooo-11',
    targetFocusVi: 'Chữ “s” (/ʃ/ vs /s/)',
    words: [
      { word: 'scissors', highlight: 's', ipa: '/ˈsɪzəz/', sound: '/s/' },
      { word: 'suitcase', highlight: 's', ipa: '/ˈsuːtkeɪs/', sound: '/s/' },
      { word: 'stream', highlight: 's', ipa: '/striːm/', sound: '/s/' },
      { word: 'shell', highlight: 'sh', ipa: '/ʃel/', sound: '/ʃ/' },
    ],
    answerIndex: 3,
    explanationVi: '“shell” đọc /ʃ/ (chu môi), còn “scissors, suitcase, stream” bắt đầu bằng /s/.',
  },
  {
    id: 'ooo-12',
    targetFocusVi: 'Chữ “i” (/aɪ/ vs /ɪ/)',
    words: [
      { word: 'island', highlight: 'i', ipa: '/ˈaɪlənd/', sound: '/aɪ/' },
      { word: 'knife', highlight: 'i', ipa: '/naɪf/', sound: '/aɪ/' },
      { word: 'lightning', highlight: 'i', ipa: '/ˈlaɪtnɪŋ/', sound: '/aɪ/' },
      { word: 'biscuit', highlight: 'i', ipa: '/ˈbɪskɪt/', sound: '/ɪ/' },
    ],
    answerIndex: 3,
    explanationVi: '“biscuit” đọc /ɪ/ ngắn (/ˈbɪskɪt/). Ba từ còn lại đều đọc nguyên âm đôi /aɪ/.',
  },
];

export const STRESS_QUIZ_EXERCISES: StressQuizQuestion[] = [
  { id: 'sq-1', word: 'astronaut', syllables: ['as', 'tro', 'naut'], stressedIndex: 0, ipa: '/ˈæstrənɔːt/', meaningVi: 'phi hành gia', tipVi: 'Danh từ ghép 3 âm tiết thường nhấn âm 1.' },
  { id: 'sq-2', word: 'museum', syllables: ['mu', 'se', 'um'], stressedIndex: 1, ipa: '/mjuːˈziːəm/', meaningVi: 'bảo tàng', tipVi: 'Chú ý nhấn mạnh ở âm 2 “-SE-”.' },
  { id: 'sq-3', word: 'geography', syllables: ['ge', 'og', 'ra', 'phy'], stressedIndex: 1, ipa: '/dʒiˈɒɡrəfi/', meaningVi: 'môn Địa lý', tipVi: 'Từ có đuôi -graphy luôn nhấn ngay trước đuôi đó (âm 2).' },
  { id: 'sq-4', word: 'competition', syllables: ['com', 'pe', 'ti', 'tion'], stressedIndex: 2, ipa: '/ˌkɒmpəˈtɪʃn/', meaningVi: 'cuộc thi', tipVi: 'Mọi từ kết thúc bằng -tion luôn nhấn âm liền trước (-TI-).' },
  { id: 'sq-5', word: 'environment', syllables: ['en', 'vi', 'ron', 'ment'], stressedIndex: 1, ipa: '/ɪnˈvaɪrənmənt/', meaningVi: 'môi trường', tipVi: 'Nhấn mạnh âm 2 “-VI-” (/vaɪ/).' },
  { id: 'sq-6', word: 'university', syllables: ['u', 'ni', 'ver', 'si', 'ty'], stressedIndex: 2, ipa: '/ˌjuːnɪˈvɜːsəti/', meaningVi: 'trường đại học', tipVi: 'Từ có đuôi -ity nhấn âm liền trước (-VER-).' },
  { id: 'sq-7', word: 'magazine', syllables: ['mag', 'a', 'zine'], stressedIndex: 2, ipa: '/ˌmæɡəˈziːn/', meaningVi: 'tạp chí', tipVi: 'Đuôi -zine kéo trọng âm về cuối (-ZINE).' },
  { id: 'sq-8', word: 'expensive', syllables: ['ex', 'pen', 'sive'], stressedIndex: 1, ipa: '/ɪkˈspensɪv/', meaningVi: 'đắt tiền', tipVi: 'Nhấn rõ âm 2 “-PEN-”, không nhấn “ex”.' },
  { id: 'sq-9', word: 'delicious', syllables: ['de', 'li', 'cious'], stressedIndex: 1, ipa: '/dɪˈlɪʃəs/', meaningVi: 'thơm ngon', tipVi: 'Đuôi -cious luôn kéo trọng âm về âm liền trước (-LI-).' },
  { id: 'sq-10', word: 'hotel', syllables: ['ho', 'tel'], stressedIndex: 1, ipa: '/həʊˈtel/', meaningVi: 'khách sạn', tipVi: 'Ngoại lệ quan trọng: nhấn âm 2 “ho-TEL”.' },
  { id: 'sq-11', word: 'volcano', syllables: ['vol', 'ca', 'no'], stressedIndex: 1, ipa: '/vɒlˈkeɪnəʊ/', meaningVi: 'núi lửa', tipVi: 'Nhấn mạnh âm 2 “-CA-” (/keɪ/).' },
  { id: 'sq-12', word: 'experiment', syllables: ['ex', 'per', 'i', 'ment'], stressedIndex: 1, ipa: '/ɪkˈsperɪmənt/', meaningVi: 'thí nghiệm', tipVi: 'Nhấn rõ âm 2 “-PER-”, các âm sau đọc nhẹ.' },
];

export const SILENT_QUIZ_EXERCISES: SilentQuizQuestion[] = [
  { id: 'slq-1', word: 'castle', silentLetter: 't', options: ['c', 'a', 't', 'l'], ipa: '/ˈkɑːsl/', meaningVi: 'lâu đài', tipVi: 'Chữ “t” hoàn toàn câm trong castle.' },
  { id: 'slq-2', word: 'island', silentLetter: 's', options: ['i', 's', 'l', 'd'], ipa: '/ˈaɪlənd/', meaningVi: 'hòn đảo', tipVi: 'Đừng đọc /s/! Đọc là /ˈaɪlənd/.' },
  { id: 'slq-3', word: 'knife', silentLetter: 'k', options: ['k', 'n', 'i', 'f'], ipa: '/naɪf/', meaningVi: 'con dao', tipVi: 'Tổ hợp “kn” đầu từ luôn câm chữ “k”.' },
  { id: 'slq-4', word: 'whisper', silentLetter: 'h', options: ['w', 'h', 's', 'p'], ipa: '/ˈwɪspə/', meaningVi: 'nói thì thầm', tipVi: 'Trong Anh-Anh chuẩn, “h” trong “wh” thường câm.' },
  { id: 'slq-5', word: 'comb', silentLetter: 'b', options: ['c', 'o', 'm', 'b'], ipa: '/kəʊm/', meaningVi: 'cái lược', tipVi: 'Tổ hợp “mb” cuối từ luôn câm chữ “b”.' },
  { id: 'slq-6', word: 'biscuit', silentLetter: 'u', options: ['b', 's', 'c', 'u'], ipa: '/ˈbɪskɪt/', meaningVi: 'bánh quy', tipVi: 'Chữ “u” không đọc! Đọc là /ˈbɪskɪt/.' },
  { id: 'slq-7', word: 'sandwich', silentLetter: 'd', options: ['s', 'n', 'd', 'w'], ipa: '/ˈsænwɪtʃ/', meaningVi: 'bánh mì kẹp', tipVi: 'Chữ “d” giữa n và w thường được lược bỏ khi đọc.' },
  { id: 'slq-8', word: 'listen', silentLetter: 't', options: ['l', 's', 't', 'n'], ipa: '/ˈlɪsn/', meaningVi: 'lắng nghe', tipVi: 'Chữ “t” trong “-sten” hoàn toàn câm!' },
  { id: 'slq-9', word: 'knee', silentLetter: 'k', options: ['k', 'n', 'e'], ipa: '/niː/', meaningVi: 'đầu gối', tipVi: 'Tổ hợp “kn” đầu từ luôn câm “k”.' },
  { id: 'slq-10', word: 'answer', silentLetter: 'w', options: ['a', 'n', 's', 'w'], ipa: '/ˈɑːnsə/', meaningVi: 'câu trả lời', tipVi: 'Chữ “w” hoàn toàn câm trong “answer”.' },
  { id: 'slq-11', word: 'hour', silentLetter: 'h', options: ['h', 'o', 'u', 'r'], ipa: '/ˈaʊə/', meaningVi: 'tiếng đồng hồ', tipVi: 'Chữ “h” câm nên ta dùng “an hour”.' },
  { id: 'slq-12', word: 'climbing', silentLetter: 'b', options: ['c', 'l', 'm', 'b'], ipa: '/ˈklaɪmɪŋ/', meaningVi: 'leo trèo', tipVi: 'Chữ “b” câm cả khi thêm -ing.' },
];

export const IPA_MATCH_EXERCISES: IpaMatchQuestion[] = [
  { id: 'im-1', word: 'castle', meaningVi: 'lâu đài', correctIpa: '/ˈkɑːsl/', options: ['/ˈkɑːsl/', '/ˈkæstəl/', '/ˈkɑːstɪl/', '/ˈkeɪsl/'], tipVi: 'Anh-Anh dùng /ɑː/ dài và câm chữ “t”.' },
  { id: 'im-2', word: 'island', meaningVi: 'hòn đảo', correctIpa: '/ˈaɪlənd/', options: ['/ˈɪslænd/', '/ˈaɪslənd/', '/ˈaɪlənd/', '/ˈiːlənd/'], tipVi: 'Câm “s” và âm đầu là /aɪ/.' },
  { id: 'im-3', word: 'biscuit', meaningVi: 'bánh quy', correctIpa: '/ˈbɪskɪt/', options: ['/ˈbɪskjuːt/', '/ˈbaɪskɪt/', '/ˈbɪskɪt/', '/ˈbɪʃkɪt/'], tipVi: 'Cả hai nguyên âm đều là /ɪ/ ngắn.' },
  { id: 'im-4', word: 'theatre', meaningVi: 'nhà hát', correctIpa: '/ˈθɪətə/', options: ['/ˈtiːtə/', '/ˈθɪətə/', '/ˈðeɪtə/', '/ˈθiːtɜː/'], tipVi: 'Bắt đầu bằng /θ/ vô thanh và có nguyên âm đôi /ɪə/.' },
  { id: 'im-5', word: 'yoghurt', meaningVi: 'sữa chua', correctIpa: '/ˈjɒɡət/', options: ['/ˈjəʊɡɜːt/', '/ˈjɒɡət/', '/ˈdʒɒɡət/', '/ˈjɔːɡʊt/'], tipVi: 'Trong Anh-Anh (RP), “yoghurt” đọc /ɒ/ ngắn.' },
  { id: 'im-6', word: 'tortoise', meaningVi: 'con rùa cạn', correctIpa: '/ˈtɔːtəs/', options: ['/ˈtɔːtɔɪz/', '/ˈtɒrtɪs/', '/ˈtɔːtəs/', '/ˈtɜːtəs/'], tipVi: 'Kết thúc nhẹ bằng /-təs/, KHÔNG đọc /-toɪz/.' },
  { id: 'im-7', word: 'chocolate', meaningVi: 'sô-cô-la', correctIpa: '/ˈtʃɒklət/', options: ['/ˈtʃɒkəleɪt/', '/ˈʃɒklət/', '/ˈtʃɒklət/', '/ˈtʃəʊklɪt/'], tipVi: 'Chỉ đọc 2 âm tiết gọn gàng: CHOC-luh-t.' },
  { id: 'im-8', word: 'comfortable', meaningVi: 'thoải mái', correctIpa: '/ˈkʌmftəbl/', options: ['/kɒmˈfɔːtəbl/', '/ˈkʌmftəbl/', '/ˈkɒmfətəbəl/', '/ˈkʊmftəbl/'], tipVi: 'Đọc gọn 3 âm tiết: KUMF-tuh-bl.' },
  { id: 'im-9', word: 'vegetable', meaningVi: 'rau củ', correctIpa: '/ˈvedʒtəbl/', options: ['/ˌvedʒəˈteɪbl/', '/ˈvedʒtəbl/', '/ˈveɡətəbl/', '/ˈvetʃtəbl/'], tipVi: 'Đọc gọn 3 âm tiết: VEJ-tuh-bl.' },
  { id: 'im-10', word: 'restaurant', meaningVi: 'nhà hàng', correctIpa: '/ˈrestərɒnt/', options: ['/rɪˈstɔːrənt/', '/ˈrestərɒnt/', '/ˈriːstərənt/', '/ˈresˈtɔːnt/'], tipVi: 'Nhấn âm 1 “RES-” rõ ràng.' },
  { id: 'im-11', word: 'stomach', meaningVi: 'dạ dày / bụng', correctIpa: '/ˈstʌmək/', options: ['/ˈstɒmætʃ/', '/ˈstʌmək/', '/ˈstəʊmɑːk/', '/ˈstʌmʃ/'], tipVi: 'Đuôi “-ch” đọc là /k/, âm đầu là /ʌ/.' },
  { id: 'im-12', word: 'climb', meaningVi: 'leo trèo', correctIpa: '/klaɪm/', options: ['/klɪmb/', '/klaɪmb/', '/klaɪm/', '/klɑːm/'], tipVi: 'Chữ “b” câm hoàn toàn ở cuối từ.' },
];

/* =====================================================================
   PART 2: +48 CONNECTED SPEECH, INTONATION, ENDINGS & SENTENCE STRESS
   ===================================================================== */

export interface LinkingQuizQuestion {
  id: string;
  phrase: string;
  spokenHint: string;
  ipa: string;
  meaningVi: string;
  options: string[];
  correctAnswer: string;
  phenomenonVi: string;
  tipVi: string;
}

export interface IntonationQuizQuestion {
  id: string;
  sentence: string;
  meaningVi: string;
  contextVi: string;
  correctContour: 'rise' | 'fall' | 'rise-fall' | 'fall-rise';
  tipVi: string;
}

export interface EndingsQuizQuestion {
  id: string;
  word: string;
  endingType: 'ed' | 's';
  ipa: string;
  meaningVi: string;
  correctSound: '/t/' | '/d/' | '/ɪd/' | '/s/' | '/z/' | '/ɪz/';
  options: Array<'/t/' | '/d/' | '/ɪd/' | '/s/' | '/z/' | '/ɪz/'>;
  tipVi: string;
}

export interface SentenceStressQuizQuestion {
  id: string;
  words: string[];
  stressedIndex: number;
  meaningVi: string;
  focusHintVi: string;
  tipVi: string;
}

export const LINKING_QUIZ_EXERCISES: LinkingQuizQuestion[] = [
  { id: 'lk-1', phrase: 'turn on', spokenHint: 'tur‿non', ipa: '/tɜːn ɒn/', meaningVi: 'bật lên', options: ['tur‿non (nối âm /n/ sang /ɒ/)', 'tu‿rn on (nuốt âm /n/)', 'turn‿won (thêm âm /w/)'], correctAnswer: 'tur‿non (nối âm /n/ sang /ɒ/)', phenomenonVi: 'Nối phụ âm + nguyên âm', tipVi: 'Âm cuối /n/ của “turn” dính thẳng sang nguyên âm /ɒ/ của “on”.' },
  { id: 'lk-2', phrase: 'pick up', spokenHint: 'pi‿kup', ipa: '/pɪk ʌp/', meaningVi: 'nhặt lên', options: ['pi‿kup (nối âm /k/ sang /ʌ/)', 'pick‿hup (thêm âm /h/)', 'pih‿cup (bỏ âm /k/)'], correctAnswer: 'pi‿kup (nối âm /k/ sang /ʌ/)', phenomenonVi: 'Nối phụ âm + nguyên âm', tipVi: 'Trong lời nói tự nhiên, đọc liền mạch như “pi-CUP”.' },
  { id: 'lk-3', phrase: 'an apple', spokenHint: 'a‿napple', ipa: '/ən ˈæpl/', meaningVi: 'một quả táo', options: ['a‿napple (nối /n/ sang /æ/)', 'an‿happle (thêm /h/)', 'a‿apple (tách hẳn 2 từ)'], correctAnswer: 'a‿napple (nối /n/ sang /æ/)', phenomenonVi: 'Nối mạo từ + danh từ', tipVi: '“an” đọc nhẹ /ən/ rồi nối mượt chữ /n/ sang “apple”.' },
  { id: 'lk-4', phrase: 'look at it', spokenHint: 'loo‿ka‿tit', ipa: '/ˈlʊk ət ɪt/', meaningVi: 'nhìn vào nó đi', options: ['loo‿ka‿tit (nối cả 3 từ)', 'look / at / it (ngắt rời)', 'loo‿cat / it (không nối cuối)'], correctAnswer: 'loo‿ka‿tit (nối cả 3 từ)', phenomenonVi: 'Chuỗi nối âm liên hoàn', tipVi: 'Âm /k/ nối /ə/, rồi /t/ nối /ɪ/ thành nhịp gọn “loo-ka-tit”.' },
  { id: 'lk-5', phrase: 'go away', spokenHint: 'go‿w‿away', ipa: '/ˌɡəʊ əˈweɪ/', meaningVi: 'đi ra chỗ khác', options: ['Chèn nhẹ âm /w/ (go-w-away)', 'Chèn âm /r/ (go-r-away)', 'Nuốt nguyên âm “a”'], correctAnswer: 'Chèn nhẹ âm /w/ (go-w-away)', phenomenonVi: 'Âm đệm /w/ giữa 2 nguyên âm', tipVi: 'Sau nguyên âm tròn môi /əʊ/, người Anh chèn rất nhẹ /w/ để chuyển mượt sang /ə/.' },
  { id: 'lk-6', phrase: 'see it', spokenHint: 'see‿y‿it', ipa: '/ˈsiː ɪt/', meaningVi: 'nhìn thấy nó', options: ['Chèn nhẹ âm /j/ (see-y-it)', 'Chèn âm /w/ (see-w-it)', 'Đọc câm chữ “t”'], correctAnswer: 'Chèn nhẹ âm /j/ (see-y-it)', phenomenonVi: 'Âm đệm /j/ giữa 2 nguyên âm', tipVi: 'Sau nguyên âm dài /iː/, miệng trượt nhẹ qua âm /j/ sang /ɪ/.' },
  { id: 'lk-7', phrase: 'far away', spokenHint: 'fa‿r‿away', ipa: '/ˌfɑːr əˈweɪ/', meaningVi: 'xa xôi', options: ['Linking /r/ (bật /r/ nối sang away)', 'Bỏ hẳn âm /r/', 'Thêm âm /w/'], correctAnswer: 'Linking /r/ (bật /r/ nối sang away)', phenomenonVi: 'Linking /r/ kiểu Anh–Anh', tipVi: 'Từ “far” đứng lẻ không đọc /r/, nhưng đứng trước nguyên âm “away” thì bật /r/ để nối.' },
  { id: 'lk-8', phrase: 'for a minute', spokenHint: 'fo‿rə minute', ipa: '/fər ə ˈmɪnɪt/', meaningVi: 'trong một phút', options: ['fo‿rə minute (nối /r/ nhẹ)', 'for / a / minute (nhấn mạnh “for”)', 'fa / minute (bỏ chữ “a”)'], correctAnswer: 'fo‿rə minute (nối /r/ nhẹ)', phenomenonVi: 'Linking /r/ + dạng yếu /fə/', tipVi: 'Cụm cực hay gặp khi nghe Flyers: “for” và “a” đều đọc nhẹ và nối qua /r/.' },
  { id: 'lk-9', phrase: 'next door', spokenHint: 'nex‿door', ipa: '/ˌneks ˈdɔː/', meaningVi: 'ngay nhà bên cạnh', options: ['Nuốt nhẹ âm /t/ (nex-door)', 'Đọc thật to âm /t/', 'Thay /d/ bằng /t/'], correctAnswer: 'Nuốt nhẹ âm /t/ (nex-door)', phenomenonVi: 'Nuốt âm (Elision /t/)', tipVi: 'Âm /t/ kẹp giữa hai phụ âm /s/ và /d/ thường được lược nhẹ khi nói nhanh.' },
  { id: 'lk-10', phrase: 'nice to meet you', spokenHint: 'mee‿tʃuː', ipa: '/ˌnaɪs tə ˈmiːtʃuː/', meaningVi: 'rất vui được gặp bạn', options: ['Biến âm /t/ + /j/ → /tʃ/ (mee-chu)', 'Đọc tách rõ meet | you', 'Biến âm thành /dʒ/'], correctAnswer: 'Biến âm /t/ + /j/ → /tʃ/ (mee-chu)', phenomenonVi: 'Đồng hóa âm (Assimilation)', tipVi: 'Trong Anh–Anh giao tiếp, /t/ gặp /j/ của “you” hòa vào nhau nghe như /tʃ/.' },
  { id: 'lk-11', phrase: 'did you', spokenHint: 'di‿dʒuː', ipa: '/ˈdɪdʒuː/', meaningVi: 'bạn đã ... chưa?', options: ['Biến âm /d/ + /j/ → /dʒ/ (di-ju)', 'Đọc thành /tʃ/', 'Bỏ hẳn chữ “you”'], correctAnswer: 'Biến âm /d/ + /j/ → /dʒ/ (di-ju)', phenomenonVi: 'Đồng hóa âm (Assimilation)', tipVi: 'Giám khảo Speaking thường hỏi “Did you enjoy it?” nghe rất mượt như “Di-ju”.' },
  { id: 'lk-12', phrase: 'cup of tea', spokenHint: 'cu‿pə tea', ipa: '/ˌkʌp əv ˈtiː/', meaningVi: 'một tách trà', options: ['“of” đọc yếu /əv/ và nối /p/', '“of” đọc mạnh /ɒf/', 'Nhấn mạnh cả 3 từ ngang nhau'], correctAnswer: '“of” đọc yếu /əv/ và nối /p/', phenomenonVi: 'Dạng yếu (Weak form) + nối âm', tipVi: '“of” trong cụm thường hạ thành /ə/ hoặc /əv/, nhường nhấn cho “cup” và “tea”.' },
];

export const INTONATION_QUIZ_EXERCISES: IntonationQuizQuestion[] = [
  { id: 'in-1', sentence: 'Are you ready to start?', meaningVi: 'Con đã sẵn sàng bắt đầu chưa?', contextVi: 'Câu hỏi Yes / No', correctContour: 'rise', tipVi: 'Câu hỏi Yes/No luôn nâng nhẹ giọng ở cuối câu (↗).' },
  { id: 'in-2', sentence: 'Where did you go yesterday?', meaningVi: 'Hôm qua con đã đi đâu?', contextVi: 'Câu hỏi Wh- (Where/What/Who)', correctContour: 'fall', tipVi: 'Câu hỏi bắt đầu bằng Wh- (hỏi thông tin) thường hạ giọng chắc chắn ở cuối (↘).' },
  { id: 'in-3', sentence: 'I bought apples, bananas, and pears.', meaningVi: 'Con mua táo, chuối và lê.', contextVi: 'Liệt kê danh sách 3 món', correctContour: 'rise-fall', tipVi: 'Khi liệt kê: nâng nhẹ giọng ở từng món đầu (↗) và hạ xuống ở món cuối cùng (↘).' },
  { id: 'in-4', sentence: 'Could you spell your surname, please?', meaningVi: 'Con đánh vần họ của mình được không?', contextVi: 'Câu đề nghị lịch sự (Yes/No)', correctContour: 'rise', tipVi: 'Lời nhờ vả lịch sự kèm “please” nâng giọng nhẹ ở cuối để nghe thân thiện (↗).' },
  { id: 'in-5', sentence: 'It was a brilliant holiday!', meaningVi: 'Đó là một kỳ nghỉ tuyệt vời!', contextVi: 'Câu cảm thán / kể chuyện', correctContour: 'fall', tipVi: 'Câu trần thuật và cảm thán tự nhiên hạ giọng ở từ khóa cuối để chốt ý (↘).' },
  { id: 'in-6', sentence: 'Is that your rucksack over there?', meaningVi: 'Kia có phải ba lô của con không?', contextVi: 'Câu hỏi Yes / No', correctContour: 'rise', tipVi: 'Bắt đầu bằng trợ động từ “Is” -> lên giọng ở cụm cuối “over there?” (↗).' },
  { id: 'in-7', sentence: 'What time does the train leave?', meaningVi: 'Mấy giờ tàu khởi hành?', contextVi: 'Câu hỏi Wh- (What time)', correctContour: 'fall', tipVi: 'Hỏi giờ cụ thể -> xuống giọng dứt khoát ở “leave” (↘).' },
  { id: 'in-8', sentence: 'We packed a tent, a torch, and warm coats.', meaningVi: 'Tụi tớ xếp lều, đèn pin và áo ấm.', contextVi: 'Liệt kê đồ cắm trại', correctContour: 'rise-fall', tipVi: 'Mỗi món trước “and” đi lên nhẹ (↗) báo chưa hết ý; món cuối hạ xuống (↘).' },
  { id: 'in-9', sentence: 'Well, it’s quite expensive…', meaningVi: 'Ừm, nó hơi đắt một chút (nhưng vẫn ổn)...', contextVi: 'Câu ngập ngừng / còn ý phía sau', correctContour: 'fall-rise', tipVi: 'Ngữ điệu xuống rồi lên nhẹ (↘↗) ở cuối biểu thị còn ý chưa nói hết hoặc hơi phân vân.' },
  { id: 'in-10', sentence: 'Do you prefer painting or cycling?', meaningVi: 'Con thích vẽ hay đạp xe hơn?', contextVi: 'Câu hỏi lựa chọn (A or B)', correctContour: 'rise-fall', tipVi: 'Phương án A (painting ↗) đi lên, phương án B (cycling ↘) hạ xuống!' },
  { id: 'in-11', sentence: 'You like chocolate, don’t you?', meaningVi: 'Con thích sô-cô-la phải không?', contextVi: 'Câu hỏi đuôi khi chắc chắn', correctContour: 'fall', tipVi: 'Khi hỏi xác nhận điều mình đoán khá chắc -> hạ giọng ở “don’t you?” (↘).' },
  { id: 'in-12', sentence: 'Excuse me, is this seat free?', meaningVi: 'Xin lỗi, chỗ này còn trống không ạ?', contextVi: 'Câu hỏi Yes / No lịch sự', correctContour: 'rise', tipVi: 'Lên giọng ở “seat free?” (↗) nghe tự nhiên và lịch sự kiểu người Anh.' },
];

export const ENDINGS_QUIZ_EXERCISES: EndingsQuizQuestion[] = [
  { id: 'en-1', word: 'watched', endingType: 'ed', ipa: '/wɒtʃt/', meaningVi: 'đã xem', correctSound: '/t/', options: ['/t/', '/d/', '/ɪd/'], tipVi: 'Âm cuối của “watch” là /tʃ/ (vô thanh) → -ed đọc /t/.' },
  { id: 'en-2', word: 'visited', endingType: 'ed', ipa: '/ˈvɪzɪtɪd/', meaningVi: 'đã thăm', correctSound: '/ɪd/', options: ['/t/', '/d/', '/ɪd/'], tipVi: '“visit” tận cùng bằng âm /t/ → thêm -ed bắt buộc đọc thêm 1 âm /ɪd/.' },
  { id: 'en-3', word: 'played', endingType: 'ed', ipa: '/pleɪd/', meaningVi: 'đã chơi', correctSound: '/d/', options: ['/t/', '/d/', '/ɪd/'], tipVi: '“play” kết thúc bằng nguyên âm đôi /eɪ/ (hữu thanh) → -ed đọc /d/.' },
  { id: 'en-4', word: 'needed', endingType: 'ed', ipa: '/ˈniːdɪd/', meaningVi: 'đã cần', correctSound: '/ɪd/', options: ['/t/', '/d/', '/ɪd/'], tipVi: '“need” tận cùng bằng âm /d/ → thêm -ed đọc /ɪd/.' },
  { id: 'en-5', word: 'washed', endingType: 'ed', ipa: '/wɒʃt/', meaningVi: 'đã rửa / giặt', correctSound: '/t/', options: ['/t/', '/d/', '/ɪd/'], tipVi: '“wash” kết thúc bằng âm vô thanh /ʃ/ → -ed đọc /t/.' },
  { id: 'en-6', word: 'climbed', endingType: 'ed', ipa: '/klaɪmd/', meaningVi: 'đã leo', correctSound: '/d/', options: ['/t/', '/d/', '/ɪd/'], tipVi: 'Chữ “b” câm, âm cuối là /m/ (hữu thanh) → -ed đọc /d/.' },
  { id: 'en-7', word: 'rockets', endingType: 's', ipa: '/ˈrɒkɪts/', meaningVi: 'những tên lửa', correctSound: '/s/', options: ['/s/', '/z/', '/ɪz/'], tipVi: 'Kết thúc bằng âm vô thanh /t/ → -s đọc gọn là /s/.' },
  { id: 'en-8', word: 'watches', endingType: 's', ipa: '/ˈwɒtʃɪz/', meaningVi: 'đồng hồ đeo tay (số nhiều)', correctSound: '/ɪz/', options: ['/s/', '/z/', '/ɪz/'], tipVi: 'Âm cuối /tʃ/ thuộc nhóm âm gió → thêm -es đọc /ɪz/.' },
  { id: 'en-9', word: 'bags', endingType: 's', ipa: '/bæɡz/', meaningVi: 'những chiếc túi', correctSound: '/z/', options: ['/s/', '/z/', '/ɪz/'], tipVi: 'Âm cuối /ɡ/ rung cổ họng (hữu thanh) → -s đọc /z/.' },
  { id: 'en-10', word: 'bridges', endingType: 's', ipa: '/ˈbrɪdʒɪz/', meaningVi: 'những cây cầu', correctSound: '/ɪz/', options: ['/s/', '/z/', '/ɪz/'], tipVi: '“bridge” tận cùng âm /dʒ/ → thêm -s đọc thêm âm /ɪz/.' },
  { id: 'en-11', word: 'maps', endingType: 's', ipa: '/mæps/', meaningVi: 'những tấm bản đồ', correctSound: '/s/', options: ['/s/', '/z/', '/ɪz/'], tipVi: 'Âm cuối /p/ vô thanh → -s đọc nhẹ /s/.' },
  { id: 'en-12', word: 'animals', endingType: 's', ipa: '/ˈænɪmlz/', meaningVi: 'các loài động vật', correctSound: '/z/', options: ['/s/', '/z/', '/ɪz/'], tipVi: 'Âm cuối /l/ hữu thanh → -s đọc /z/.' },
];

export const SENTENCE_STRESS_QUIZ_EXERCISES: SentenceStressQuizQuestion[] = [
  { id: 'ss-1', words: ['My', 'brother', 'is', 'a', 'pilot.'], stressedIndex: 4, meaningVi: 'Anh trai tớ là phi công.', focusHintVi: 'Thông tin chính quan trọng nhất ở cuối câu', tipVi: 'Các từ chức năng “my, is, a” đọc lướt rất nhẹ; nhấn mạnh vào danh từ “PILOT”.' },
  { id: 'ss-2', words: ['We', 'saw', 'a', 'huge', 'whale.'], stressedIndex: 4, meaningVi: 'Tụi tớ thấy một con cá voi khổng lồ.', focusHintVi: 'Danh từ mang thông tin mới ở cuối', tipVi: 'Đọc nhẹ “we” và “a”; bật cao rõ ràng ở “WHALE” (và nhấn vừa ở “huge”).' },
  { id: 'ss-3', words: ['It’s', 'on', 'the', 'second', 'floor.'], stressedIndex: 3, meaningVi: 'Nó ở tầng hai.', focusHintVi: 'Từ chỉ con số phân biệt vị trí', tipVi: 'Nhấn mạnh “SECOND” để người nghe biết chính xác là tầng 2 chứ không phải tầng khác.' },
  { id: 'ss-4', words: ['I', 'lost', 'my', 'silver', 'key.'], stressedIndex: 4, meaningVi: 'Tớ làm mất chiếc chìa khóa bạc.', focusHintVi: 'Danh từ trọng tâm của câu', tipVi: 'Bỏ qua “I” và “my” thật nhẹ; nhấn chốt ở “KEY”.' },
  { id: 'ss-5', words: ['She', 'has', 'never', 'visited', 'London.'], stressedIndex: 4, meaningVi: 'Cô ấy chưa bao giờ đến London.', focusHintVi: 'Tên riêng địa điểm nổi bật nhất', tipVi: 'Trong câu kể tự nhiên, tên riêng “LONDON” luôn mang trọng âm chính.' },
  { id: 'ss-6', words: ['Wait', 'until', 'the', 'rain', 'stops.'], stressedIndex: 3, meaningVi: 'Chờ đến khi trời tạnh mưa.', focusHintVi: 'Danh từ nội dung chính trước hành động cuối', tipVi: '“until” và “the” lướt nhẹ; nhấn rõ “RAIN” để tạo nhịp nói tiếng Anh.' },
  { id: 'ss-7', words: ['No,', 'it’s', 'the', 'blue', 'umbrella!'], stressedIndex: 3, meaningVi: 'Không, là chiếc ô màu xanh dương cơ!', focusHintVi: 'Sửa lại thông tin sai (contrastive stress)', tipVi: 'Khi đính chính màu sắc, nhấn cực rõ vào tính từ đối lập “BLUE”.' },
  { id: 'ss-8', words: ['They', 'arrived', 'at', 'half', 'past', 'six.'], stressedIndex: 5, meaningVi: 'Họ đến nơi lúc sáu giờ rưỡi.', focusHintVi: 'Mốc giờ chính trong bài nghe', tipVi: 'Mạo từ/giới từ “at” đọc /ət/ siêu nhẹ; nhấn rõ vào con số giờ “SIX”.' },
  { id: 'ss-9', words: ['Don’t', 'forget', 'your', 'warm', 'jacket.'], stressedIndex: 4, meaningVi: 'Đừng quên áo khoác ấm nhé.', focusHintVi: 'Đồ vật cần nhớ mang theo', tipVi: '“your” đọc lướt /jə/; nhấn chính ở danh từ “JACKET”.' },
  { id: 'ss-10', words: ['My', 'favourite', 'subject', 'is', 'geography.'], stressedIndex: 4, meaningVi: 'Môn học yêu thích của tớ là Địa lý.', focusHintVi: 'Câu trả lời chính của câu hỏi', tipVi: 'Nhấn mạnh tên môn học “ge-OG-raphy” (âm 2 của từ).' },
  { id: 'ss-11', words: ['Can', 'you', 'help', 'me', 'carry', 'this?'], stressedIndex: 2, meaningVi: 'Cậu giúp tớ bê cái này được không?', focusHintVi: 'Động từ yêu cầu hành động chính', tipVi: '“Can you” đọc nhanh nhẹ /kən ju/; nhấn vào động từ chính “HELP”.' },
  { id: 'ss-12', words: ['The', 'concert', 'starts', 'on', 'Sunday.'], stressedIndex: 4, meaningVi: 'Buổi hòa nhạc bắt đầu vào Chủ nhật.', focusHintVi: 'Ngày diễn ra sự kiện (rất hay gặp ở Part 2)', tipVi: 'Nhấn rõ ngày “SUNDAY” để người nghe ghi chép chính xác trong bài thi Listening.' },
];

/* =====================================================================
   PART 3: +24 CAMBRIDGE A2 FLYERS ADVANCED WORD STRESS & LINKING
   ===================================================================== */

export const ADVANCED_STRESS_QUIZ_EXERCISES: StressQuizQuestion[] = [
  { id: 'asq-1', word: 'photographer', syllables: ['pho', 'tog', 'ra', 'pher'], stressedIndex: 1, ipa: '/fəˈtɒɡrəfə/', meaningVi: 'nhiếp ảnh gia', ruleTagVi: 'Từ nghề nghiệp -er', tipVi: 'Khác với “PHOtograph” (nhấn âm 1), từ chỉ người “phoTOGrapher” dịch trọng âm sang âm 2.' },
  { id: 'asq-2', word: 'engineering', syllables: ['en', 'gi', 'neer', 'ing'], stressedIndex: 2, ipa: '/ˌendʒɪˈnɪərɪŋ/', meaningVi: 'ngành kỹ thuật', ruleTagVi: 'Hậu tố -eer', tipVi: 'Nhóm từ có hậu tố -eer luôn mang trọng âm chính ngay tại âm tiết chứa “-NEER-”.' },
  { id: 'asq-3', word: 'dictionary', syllables: ['dic', 'tion', 'ar', 'y'], stressedIndex: 0, ipa: '/ˈdɪkʃənri/', meaningVi: 'từ điển', ruleTagVi: 'Đuôi -ary (RP rút gọn)', tipVi: 'Trong Anh–Anh (RP), “DIC-tion-a-ry” nhấn mạnh âm 1 và đọc lướt rất gọn phần cuối /ʃənri/.' },
  { id: 'asq-4', word: 'information', syllables: ['in', 'for', 'ma', 'tion'], stressedIndex: 2, ipa: '/ˌɪnfəˈmeɪʃn/', meaningVi: 'thông tin', ruleTagVi: 'Trọng âm chính & phụ (-tion)', tipVi: 'Âm 1 chỉ có trọng âm phụ (ˌɪn); trọng âm chính luôn rơi ngay trước đuôi -tion là “-MA-”.' },
  { id: 'asq-5', word: 'temperature', syllables: ['tem', 'per', 'a', 'ture'], stressedIndex: 0, ipa: '/ˈtemprətʃə/', meaningVi: 'nhiệt độ', ruleTagVi: 'Đuôi -ture (nuốt âm yếu)', tipVi: 'Người Anh nhấn mạnh âm 1 “TEM-” và thường nuốt âm giữa, nghe gọn như 3 âm tiết /ˈtemprətʃə/.' },
  { id: 'asq-6', word: 'binoculars', syllables: ['bi', 'noc', 'u', 'lars'], stressedIndex: 1, ipa: '/bɪˈnɒkjʊləz/', meaningVi: 'ống nhòm', ruleTagVi: 'Danh từ 4 âm tiết Flyers', tipVi: 'Từ kinh điển của Cambridge Flyers: nhấn mạnh âm 2 “-NOC-” (/nɒk/), âm đầu đọc nhẹ /bɪ/.' },
  { id: 'asq-7', word: 'invitation', syllables: ['in', 'vi', 'ta', 'tion'], stressedIndex: 2, ipa: '/ˌɪnvɪˈteɪʃn/', meaningVi: 'thiệp mời / lời mời', ruleTagVi: 'Hậu tố -ation', tipVi: 'Hậu tố -ation luôn kéo trọng âm chính về âm tiết “-TA-” (/teɪ/), còn âm 1 chỉ nhấn phụ.' },
  { id: 'asq-8', word: 'ambulance', syllables: ['am', 'bu', 'lance'], stressedIndex: 0, ipa: '/ˈæmbjələns/', meaningVi: 'xe cứu thương', ruleTagVi: 'Danh từ 3 âm tiết (-ance)', tipVi: 'Nhấn dứt khoát âm 1 “AM-” (/æm/), hai âm sau hạ xuống thật nhẹ /bjələns/.' },
  { id: 'asq-9', word: 'mechanic', syllables: ['me', 'chan', 'ic'], stressedIndex: 1, ipa: '/mɪˈkænɪk/', meaningVi: 'thợ sửa máy', ruleTagVi: 'Hậu tố -ic', tipVi: 'Mọi từ có hậu tố -ic đều nhấn âm ngay liền trước nó (“-CHAN-”). Chú ý “ch” đọc /k/.' },
  { id: 'asq-10', word: 'timetable', syllables: ['time', 'ta', 'ble'], stressedIndex: 0, ipa: '/ˈtaɪmteɪbl/', meaningVi: 'thời khóa biểu', ruleTagVi: 'Danh từ ghép Flyers', tipVi: 'Danh từ ghép (time + table) luôn nhấn mạnh vào thành tố thứ nhất: “TIME-table”.' },
  { id: 'asq-11', word: 'unusual', syllables: ['un', 'u', 'su', 'al'], stressedIndex: 1, ipa: '/ʌnˈjuːʒuəl/', meaningVi: 'khác thường / hiếm gặp', ruleTagVi: 'Tiền tố un-', tipVi: 'Tiền tố phủ định un- hầu như không nhận trọng âm chính; từ gốc giữ nhấn ở “-U-” (/juː/).' },
  { id: 'asq-12', word: 'Japanese', syllables: ['Jap', 'a', 'nese'], stressedIndex: 2, ipa: '/ˌdʒæpəˈniːz/', meaningVi: 'người / tiếng Nhật', ruleTagVi: 'Hậu tố quốc tịch -ese', tipVi: 'Các từ quốc tịch tận cùng bằng -ese (Japanese, Chinese) luôn nhấn chính vào âm cuối “-NESE”.' },
];

export const ADVANCED_LINKING_QUIZ_EXERCISES: LinkingQuizQuestion[] = [
  { id: 'alk-1', phrase: 'tell him about it', spokenHint: 'te‿llim‿ə-bau‿tit', ipa: '/ˈtelɪm əˈbaʊtɪt/', meaningVi: 'kể cho anh ấy nghe về việc đó', options: ['Nuốt /h/ của “him” + nối liền /l-ɪ/, /t-ɪ/', 'Đọc rõ “him” có bật /h/ và ngắt từng từ', 'Bỏ hẳn âm /m/ ở cuối “him”'], correctAnswer: 'Nuốt /h/ của “him” + nối liền /l-ɪ/, /t-ɪ/', phenomenonVi: 'Nuốt âm /h/ (H-dropping) + nối âm kép', tipVi: 'Trong lời nói Anh–Anh nhanh, đại từ “him/her” không nhấn thường lược /h/ để nối mượt: “tell-im”.' },
  { id: 'alk-2', phrase: 'what did you do', spokenHint: 'wɒ‿dɪdʒuː duː', ipa: '/ˈwɒt dɪdʒuː duː/', meaningVi: 'con đã làm gì thế?', options: ['“did you” đồng hóa thành /dɪdʒuː/ + nuốt nhẹ /t/', 'Tách rõ what | did | you | do', 'Biến “did you” thành /dɪtʃuː/'], correctAnswer: '“did you” đồng hóa thành /dɪdʒuː/ + nuốt nhẹ /t/', phenomenonVi: 'Đồng hóa /d+j/ → /dʒ/ + nuốt /t/', tipVi: 'Câu hỏi Speaking Part 4 kinh điển! Âm /t/ cuối “what” giảm nhẹ và /d+j/ hòa thành /dʒ/.' },
  { id: 'alk-3', phrase: 'fish and chips', spokenHint: 'fɪʃ‿ən tʃɪps', ipa: '/ˌfɪʃ ən ˈtʃɪps/', meaningVi: 'cá tẩm bột và khoai tây chiên', options: ['“and” đọc yếu /ən/ (bỏ /d/) và nối sau /ʃ/', 'Nhấn mạnh “AND” /ænd/ ngang “fish”', 'Đọc thêm âm /r/ sau “fish”'], correctAnswer: '“and” đọc yếu /ən/ (bỏ /d/) và nối sau /ʃ/', phenomenonVi: 'Dạng yếu “and” /ən/ + nuốt /d/', tipVi: 'Từ nối “and” trong cụm quen thuộc hầu như luôn hạ xuống /ən/ hoặc /n/ (như “fish ’n chips”).' },
  { id: 'alk-4', phrase: 'I saw a film', spokenHint: 'aɪ sɔː‿rə fɪlm', ipa: '/aɪ ˈsɔːr ə fɪlm/', meaningVi: 'tớ đã xem một bộ phim', options: ['Intrusive /r/: chèn nhẹ /r/ giữa “saw” và “a”', 'Chèn âm /w/ giữa “saw” và “a”', 'Tách hẳn “saw” và “a” bằng quãng nghỉ'], correctAnswer: 'Intrusive /r/: chèn nhẹ /r/ giữa “saw” và “a”', phenomenonVi: 'Intrusive /r/ (chèn /r/ kiểu Anh–Anh)', tipVi: 'Dù “saw” không viết chữ “r”, người Anh–Anh (RP) vẫn thường chèn nhẹ /r/ giữa nguyên âm /ɔː/ và /ə/.' },
  { id: 'alk-5', phrase: 'first time', spokenHint: 'fɜːs‿taɪm', ipa: '/ˈfɜːs taɪm/', meaningVi: 'lần đầu tiên', options: ['Gộp hai âm /t/ sát nhau thành 1 nhịp bật “furs-time”', 'Bật rõ 2 lần âm /t/ tách biệt', 'Bỏ hẳn âm /s/ trong “first”'], correctAnswer: 'Gộp hai âm /t/ sát nhau thành 1 nhịp bật “furs-time”', phenomenonVi: 'Gộp âm đôi /t/ (Geminate merging)', tipVi: 'Khi từ trước kết thúc bằng cùng một phụ âm với từ sau bắt đầu (/t/ + /t/), ta chỉ đọc giữ 1 nhịp duy nhất.' },
  { id: 'alk-6', phrase: 'would you like a snack', spokenHint: 'wʊdʒuː laɪ‿kə snæk', ipa: '/ˌwʊdʒuː laɪk ə ˈsnæk/', meaningVi: 'bạn có muốn ăn nhẹ một chút không?', options: ['“would you” → /wʊdʒuː/ + nối “like‿a” /laɪkə/', 'Biến “would you” thành /wʊtʃuː/', 'Đọc nhấn mạnh cả “you” và “a”'], correctAnswer: '“would you” → /wʊdʒuː/ + nối “like‿a” /laɪkə/', phenomenonVi: 'Đồng hóa /d+j/ → /dʒ/ + nối /k+ə/', tipVi: 'Câu mời lịch sự siêu hay gặp trong Listening: “would you” gọn thành /wʊdʒuː/, rồi /k/ nối thẳng sang /ə/.' },
  { id: 'alk-7', phrase: 'last year', spokenHint: 'lɑːs‿tʃɪə', ipa: '/ˌlɑːstʃɪə/', meaningVi: 'năm ngoái', options: ['Đồng hóa /t/ + /j/ → /tʃ/ (“laas-cheer”)', 'Đọc thành /lɑːzdɪə/', 'Bỏ luôn chữ “y” thành “last-ear”'], correctAnswer: 'Đồng hóa /t/ + /j/ → /tʃ/ (“laas-cheer”)', phenomenonVi: 'Đồng hóa /t+j/ → /tʃ/ qua ranh giới từ', tipVi: 'Khi nghe kể chuyện quá khứ trong Flyers Listening, “last year” dính rất mượt thành /lɑːstʃɪə/.' },
  { id: 'alk-8', phrase: 'must be great', spokenHint: 'mʌs‿bi ɡreɪt', ipa: '/ˌmʌs bi ˈɡreɪt/', meaningVi: 'chắc hẳn tuyệt vời lắm', options: ['Nuốt nhẹ /t/ giữa cụm 3 phụ âm /s-t-b/', 'Bật mạnh âm /t/ trước “be”', 'Nuốt luôn phụ âm /b/ của “be”'], correctAnswer: 'Nuốt nhẹ /t/ giữa cụm 3 phụ âm /s-t-b/', phenomenonVi: 'Nuốt /t/ giữa cụm 3 phụ âm', tipVi: 'Quy tắc vàng của elision: phụ âm /t/ hoặc /d/ nằm giữa hai phụ âm khác (/s/–/t/–/b/) thường bị lược bỏ.' },
  { id: 'alk-9', phrase: 'have to go', spokenHint: 'hæf‿tə ɡəʊ', ipa: '/ˈhæftə ɡəʊ/', meaningVi: 'phải đi thôi', options: ['“have” bị vô thanh hóa /v→f/ + “to” yếu /tə/', 'Đọc nhấn mạnh “have” /hæv/ và “to” /tuː/', 'Biến /t/ thành /d/ (“hav-da”)'], correctAnswer: '“have” bị vô thanh hóa /v→f/ + “to” yếu /tə/', phenomenonVi: 'Đồng hóa vô thanh /v+t/ → /ft/ + dạng yếu “to”', tipVi: 'Vì /t/ của “to” vô thanh, âm /v/ hữu thanh đứng trước bị kéo sang vô thanh /f/, tạo thành “hafta”.' },
  { id: 'alk-10', phrase: 'miss you so much', spokenHint: 'mɪʃuː səʊ mʌtʃ', ipa: '/ˈmɪʃuː səʊ mʌtʃ/', meaningVi: 'nhớ bạn nhiều lắm', options: ['Đồng hóa /s/ + /j/ → /ʃ/ (“mish-u”)', 'Đồng hóa thành /ʒ/ (“mi-zhu”)', 'Đọc câm âm /s/ thành “mi-u”'], correctAnswer: 'Đồng hóa /s/ + /j/ → /ʃ/ (“mish-u”)', phenomenonVi: 'Đồng hóa /s+j/ → /ʃ/ trước “you”', tipVi: 'Âm gió /s/ gặp bán nguyên âm /j/ khi nói nhanh tự nhiên hòa quyện thành âm chu môi /ʃ/.' },
  { id: 'alk-11', phrase: 'butter and jam', spokenHint: 'bʌtə‿rən dʒæm', ipa: '/ˌbʌtər ən ˈdʒæm/', meaningVi: 'bơ và mứt', options: ['Bật Linking /r/ nối sang dạng yếu “and” /ən/', 'Bỏ /r/ và nhấn mạnh /ænd/', 'Nối bằng âm đệm /w/'], correctAnswer: 'Bật Linking /r/ nối sang dạng yếu “and” /ən/', phenomenonVi: 'Linking /r/ + dạng yếu “and” /ən/', tipVi: 'Đuôi “-er” của “butter” trong Anh–Anh không có /r/, nhưng gặp nguyên âm yếu /ən/ thì bật /r/ bắc cầu.' },
  { id: 'alk-12', phrase: 'a lot of fun', spokenHint: 'ə lɒ‿tə fʌn', ipa: '/ə ˈlɒt ə fʌn/', meaningVi: 'rất nhiều niềm vui', options: ['Nối /t/ sang dạng yếu “of” (/ə/) → “lo-tə”', 'Nhấn mạnh chữ “OF” /ɒf/', 'Nuốt mất phụ âm /t/ ở “lot”'], correctAnswer: 'Nối /t/ sang dạng yếu “of” (/ə/) → “lo-tə”', phenomenonVi: 'Nối /t+ə/ + dạng yếu “of” /ə/', tipVi: 'Cụm cực hay xuất hiện trong Flyers: “of” đọc siêu nhẹ /ə/ và kéo âm /t/ của “lot” nối vào “a lo-tə fun”.' },
];

export const TOTAL_PRONUNCIATION_EXERCISES =
  ODD_ONE_OUT_EXERCISES.length +
  STRESS_QUIZ_EXERCISES.length +
  SILENT_QUIZ_EXERCISES.length +
  IPA_MATCH_EXERCISES.length +
  LINKING_QUIZ_EXERCISES.length +
  INTONATION_QUIZ_EXERCISES.length +
  ENDINGS_QUIZ_EXERCISES.length +
  SENTENCE_STRESS_QUIZ_EXERCISES.length +
  ADVANCED_STRESS_QUIZ_EXERCISES.length +
  ADVANCED_LINKING_QUIZ_EXERCISES.length;


