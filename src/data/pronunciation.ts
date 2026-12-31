export type PhonemeCategory = 'short-vowel' | 'long-vowel' | 'diphthong' | 'consonant';

export interface PhonemeExample {
  word: string;
  ipa: string;
  meaningVi: string;
}

export interface PhonemeEntry {
  id: string;
  symbol: string;
  category: PhonemeCategory;
  groupLabelVi: string;
  voicing?: 'voiced' | 'unvoiced';
  pairWith?: string;
  trickyForVi?: boolean;
  howToVi: string;
  spellingHints: string;
  commonMistakeVi?: string;
  examples: [PhonemeExample, PhonemeExample, PhonemeExample];
}

export interface StressRule {
  id: string;
  titleVi: string;
  patternLabel: string;
  ruleVi: string;
  examples: Array<{
    word: string;
    syllables: string[];
    stressedIndex: number;
    ipa: string;
    meaningVi: string;
  }>;
}

export interface SentenceStressItem {
  id: string;
  contextVi: string;
  fullText: string;
  tokens: Array<{
    text: string;
    stressed: boolean;
    weakIpa?: string;
  }>;
  tipVi: string;
}

export type ContourType = 'fall' | 'rise' | 'rise-fall' | 'fall-rise' | 'list';

export interface IntonationPattern {
  id: string;
  titleVi: string;
  contour: ContourType;
  symbol: string;
  flyersUseVi: string;
  ruleVi: string;
  examples: Array<{
    sentence: string;
    focusWord: string;
    translationVi: string;
  }>;
}

export interface EndingGroup {
  id: string;
  titleVi: string;
  sound: string;
  ruleVi: string;
  examples: Array<{
    word: string;
    ipa: string;
    meaningVi: string;
  }>;
}

export interface ConnectedSpeechItem {
  id: string;
  written: string;
  spokenHint: string;
  ipa: string;
  meaningVi: string;
  tipVi: string;
}

export interface SilentLetterItem {
  word: string;
  silent: string;
  ipa: string;
  meaningVi: string;
}

export interface MinimalPair {
  id: string;
  soundA: string;
  soundB: string;
  wordA: string;
  ipaA: string;
  meaningA: string;
  wordB: string;
  ipaB: string;
  meaningB: string;
  tipVi: string;
}

export interface ShadowingDrill {
  id: string;
  partTag: string;
  labelVi: string;
  sentence: string;
  markedSentence: string;
  contour: ContourType;
  ipaNote: string;
  tipVi: string;
}

export interface TrustedReference {
  id: string;
  org: string;
  titleVi: string;
  url: string;
  focusVi: string;
  howToUseVi: string;
}

/* ============================================================================
 * 1. COMPLETE 44 BRITISH ENGLISH (RP / en-GB) IPA PHONEMES
 *    12 Monophthongs (7 short + 5 long) + 8 Diphthongs + 24 Consonants = 44
 * ============================================================================ */

export const IPA_PHONEMES: PhonemeEntry[] = [
  /* --- 7 Short Vowels --- */
  {
    id: 'v-i-short',
    symbol: 'ɪ',
    category: 'short-vowel',
    groupLabelVi: 'Nguyên âm đơn ngắn',
    trickyForVi: true,
    howToVi: 'Miệng thả lỏng, hé vừa phải. Phát âm ngắn và dứt khoát giữa âm "i" và "ê" trong tiếng Việt.',
    spellingHints: 'i (sit), y (gym), e (pretty)',
    commonMistakeVi: 'Hay đọc kéo dài thành /iː/ khiến "ship" giống "sheep".',
    examples: [
      { word: 'ship', ipa: '/ʃɪp/', meaningVi: 'con tàu' },
      { word: 'biscuit', ipa: '/ˈbɪskɪt/', meaningVi: 'bánh quy' },
      { word: 'bridge', ipa: '/brɪdʒ/', meaningVi: 'cây cầu' },
    ],
  },
  {
    id: 'v-u-short',
    symbol: 'ʊ',
    category: 'short-vowel',
    groupLabelVi: 'Nguyên âm đơn ngắn',
    trickyForVi: true,
    howToVi: 'Môi hơi tròn, thả lỏng, phát âm thật ngắn giữa "u" và "ô". Không chu môi mạnh.',
    spellingHints: 'oo (book), u (put), oul (could)',
    commonMistakeVi: 'Hay chu môi quá căng và kéo dài giống /uː/.',
    examples: [
      { word: 'book', ipa: '/bʊk/', meaningVi: 'quyển sách' },
      { word: 'cushion', ipa: '/ˈkʊʃən/', meaningVi: 'gối tựa sofa' },
      { word: 'foot', ipa: '/fʊt/', meaningVi: 'bàn chân' },
    ],
  },
  {
    id: 'v-e',
    symbol: 'e',
    category: 'short-vowel',
    groupLabelVi: 'Nguyên âm đơn ngắn',
    howToVi: 'Miệng mở vừa, lưỡi nâng nhẹ ở phía trước. Đọc ngắn, gọn giống âm "e" tiếng Việt.',
    spellingHints: 'e (bed), ea (bread), a (many)',
    examples: [
      { word: 'tent', ipa: '/tent/', meaningVi: 'cái lều' },
      { word: 'sledge', ipa: '/sledʒ/', meaningVi: 'xe trượt tuyết' },
      { word: 'helmet', ipa: '/ˈhelmɪt/', meaningVi: 'mũ bảo hiểm' },
    ],
  },
  {
    id: 'v-schwa',
    symbol: 'ə',
    category: 'short-vowel',
    groupLabelVi: 'Nguyên âm đơn ngắn (Schwa)',
    trickyForVi: true,
    howToVi: 'Âm phổ biến nhất tiếng Anh! Miệng, môi, lưỡi thả lỏng hoàn toàn, phát ra âm "ơ" cực nhẹ và ngắn.',
    spellingHints: 'a (about), er (teacher), or (doctor), o (today)',
    commonMistakeVi: 'Học sinh Việt hay nhấn rõ từng âm tiết thay vì lướt nhẹ thành /ə/.',
    examples: [
      { word: 'teacher', ipa: '/ˈtiːtʃə/', meaningVi: 'giáo viên' },
      { word: 'umbrella', ipa: '/ʌmˈbrelə/', meaningVi: 'cây dù' },
      { word: 'harbour', ipa: '/ˈhɑːbə/', meaningVi: 'bến cảng' },
    ],
  },
  {
    id: 'v-ae',
    symbol: 'æ',
    category: 'short-vowel',
    groupLabelVi: 'Nguyên âm đơn ngắn',
    trickyForVi: true,
    howToVi: 'Mở rộng hàm xuống dưới (như sắp nói "a"), nhưng hơi nghiêng sang âm "e" dẹt. Đọc ngắn.',
    spellingHints: 'a (cat, bag, map)',
    commonMistakeVi: 'Hay đọc giống hệt âm /e/ khiến "bad" nghe như "bed".',
    examples: [
      { word: 'backpack', ipa: '/ˈbækpæk/', meaningVi: 'ba-lô' },
      { word: 'map', ipa: '/mæp/', meaningVi: 'bản đồ' },
      { word: 'calendar', ipa: '/ˈkælɪndə/', meaningVi: 'tờ lịch' },
    ],
  },
  {
    id: 'v-wedge',
    symbol: 'ʌ',
    category: 'short-vowel',
    groupLabelVi: 'Nguyên âm đơn ngắn',
    howToVi: 'Miệng mở vừa tự nhiên, phát âm "ă" ngắn và chắc, không kéo dài.',
    spellingHints: 'u (cup), o (love), ou (cousin)',
    examples: [
      { word: 'rucksack', ipa: '/ˈrʌksæk/', meaningVi: 'ba-lô du lịch' },
      { word: 'compass', ipa: '/ˈkʌmpəs/', meaningVi: 'la bàn' },
      { word: 'summer', ipa: '/ˈsʌmə/', meaningVi: 'mùa hè' },
    ],
  },
  {
    id: 'v-o-short',
    symbol: 'ɒ',
    category: 'short-vowel',
    groupLabelVi: 'Nguyên âm đơn ngắn (Anh-Anh)',
    howToVi: 'Đặc trưng Anh-Anh: miệng mở tròn sâu ở cuống họng, đọc âm "o" ngắn và gọn.',
    spellingHints: 'o (hot, shop), a (watch, what)',
    examples: [
      { word: 'clock', ipa: '/klɒk/', meaningVi: 'đồng hồ treo tường' },
      { word: 'watch', ipa: '/wɒtʃ/', meaningVi: 'đồng hồ đeo tay' },
      { word: 'holiday', ipa: '/ˈhɒlədeɪ/', meaningVi: 'kỳ nghỉ' },
    ],
  },

  /* --- 5 Long Vowels --- */
  {
    id: 'v-i-long',
    symbol: 'iː',
    category: 'long-vowel',
    groupLabelVi: 'Nguyên âm đơn dài',
    howToVi: 'Kéo nhẹ khóe miệng sang hai bên như đang cười, giữ hơi dài gấp đôi âm /ɪ/.',
    spellingHints: 'ee (sheep), ea (beach), e (me), ie (field)',
    examples: [
      { word: 'sheep', ipa: '/ʃiːp/', meaningVi: 'con cừu' },
      { word: 'beach', ipa: '/biːtʃ/', meaningVi: 'bãi biển' },
      { word: 'seagull', ipa: '/ˈsiːɡʌl/', meaningVi: 'chim mòng biển' },
    ],
  },
  {
    id: 'v-u-long',
    symbol: 'uː',
    category: 'long-vowel',
    groupLabelVi: 'Nguyên âm đơn dài',
    howToVi: 'Chu môi tròn về phía trước, lưỡi nâng cao ở phía sau và kéo hơi dài.',
    spellingHints: 'oo (moon), ew (new), u_e (June), ue (blue)',
    examples: [
      { word: 'school', ipa: '/skuːl/', meaningVi: 'trường học' },
      { word: 'museum', ipa: '/mjuːˈziːəm/', meaningVi: 'bảo tàng' },
      { word: 'balloon', ipa: '/bəˈluːn/', meaningVi: 'bóng bay' },
    ],
  },
  {
    id: 'v-er-long',
    symbol: 'ɜː',
    category: 'long-vowel',
    groupLabelVi: 'Nguyên âm đơn dài (Anh-Anh)',
    trickyForVi: true,
    howToVi: 'Anh-Anh chuẩn KHÔNG cuộn lưỡi chữ "r". Giữ lưỡi thả lỏng ở giữa khoang miệng, kéo dài âm "ơ".',
    spellingHints: 'ir (bird), ur (nurse), er (her), ear (learn)',
    commonMistakeVi: 'Nếu đọc theo giọng Anh-Anh RP, đừng đọc gắt âm "r" cuối từ.',
    examples: [
      { word: 'nurse', ipa: '/nɜːs/', meaningVi: 'y tá' },
      { word: 'search', ipa: '/sɜːtʃ/', meaningVi: 'tìm kiếm' },
      { word: 'journalist', ipa: '/ˈdʒɜːnəlɪst/', meaningVi: 'nhà báo' },
    ],
  },
  {
    id: 'v-or-long',
    symbol: 'ɔː',
    category: 'long-vowel',
    groupLabelVi: 'Nguyên âm đơn dài (Anh-Anh)',
    howToVi: 'Môi tròn và mở sâu hơn /ɒ/, giữ âm "o" dài và tròn đều (không đọc rõ "r" ở cuối).',
    spellingHints: 'or (sport), aw (draw), al (walk), our (four)',
    examples: [
      { word: 'torch', ipa: '/tɔːtʃ/', meaningVi: 'đèn pin' },
      { word: 'tortoise', ipa: '/ˈtɔːtəs/', meaningVi: 'con rùa cạn' },
      { word: 'airport', ipa: '/ˈeəpɔːt/', meaningVi: 'sân bay' },
    ],
  },
  {
    id: 'v-a-long',
    symbol: 'ɑː',
    category: 'long-vowel',
    groupLabelVi: 'Nguyên âm đơn dài (Anh-Anh)',
    howToVi: 'Mở miệng to và sâu xuống cuống họng, kéo dài âm "a" trầm (chuẩn Anh-Anh trong castle, park, car).',
    spellingHints: 'ar (park), a+s/f/t (castle, fast), al (half)',
    examples: [
      { word: 'castle', ipa: '/ˈkɑːsəl/', meaningVi: 'lâu đài' },
      { word: 'scarf', ipa: '/skɑːf/', meaningVi: 'khăn quàng' },
      { word: 'harbour', ipa: '/ˈhɑːbə/', meaningVi: 'bến cảng' },
    ],
  },

  /* --- 8 Diphthongs --- */
  {
    id: 'd-ia',
    symbol: 'ɪə',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi (Anh-Anh)',
    howToVi: 'Lướt mượt từ âm /ɪ/ ngắn sang âm /ə/ nhẹ. Rất đặc trưng trong tiếng Anh-Anh.',
    spellingHints: 'ear (near), eer (cheer), ere (here)',
    examples: [
      { word: 'near', ipa: '/nɪə/', meaningVi: 'gần' },
      { word: 'theatre', ipa: '/ˈθɪətə/', meaningVi: 'nhà hát' },
      { word: 'cheer', ipa: '/tʃɪə/', meaningVi: 'cổ vũ' },
    ],
  },
  {
    id: 'd-ea',
    symbol: 'eə',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi (Anh-Anh)',
    howToVi: 'Mở miệng từ /e/ rồi trượt thả lỏng về âm /ə/ (không cuộn "r").',
    spellingHints: 'air (hair), ear (bear), are (square)',
    examples: [
      { word: 'square', ipa: '/skweə/', meaningVi: 'quảng trường / hình vuông' },
      { word: 'stairs', ipa: '/steəz/', meaningVi: 'cầu thang' },
      { word: 'airport', ipa: '/ˈeəpɔːt/', meaningVi: 'sân bay' },
    ],
  },
  {
    id: 'd-ua',
    symbol: 'ʊə',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi (Anh-Anh)',
    howToVi: 'Trượt nhẹ từ /ʊ/ sang /ə/ (nhiều người Anh trẻ đọc gần giống /ɔː/ ở từ "sure").',
    spellingHints: 'ure (sure), our (tour), oor (poor)',
    examples: [
      { word: 'tour', ipa: '/tʊə/', meaningVi: 'chuyến tham quan' },
      { word: 'tourist', ipa: '/ˈtʊərɪst/', meaningVi: 'khách du lịch' },
      { word: 'sure', ipa: '/ʃʊə/', meaningVi: 'chắc chắn' },
    ],
  },
  {
    id: 'd-ei',
    symbol: 'eɪ',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi',
    howToVi: 'Bắt đầu từ /e/ rồi khép nhẹ khóe miệng lên /ɪ/ (đừng đọc phẳng thành "ê").',
    spellingHints: 'a_e (lake), ai (rain), ay (play)',
    examples: [
      { word: 'raincoat', ipa: '/ˈreɪnkəʊt/', meaningVi: 'áo mưa' },
      { word: 'railway', ipa: '/ˈreɪlweɪ/', meaningVi: 'đường sắt' },
      { word: 'lake', ipa: '/leɪk/', meaningVi: 'cái hồ' },
    ],
  },
  {
    id: 'd-ai',
    symbol: 'aɪ',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi',
    howToVi: 'Mở miệng từ âm "a" rồi lướt lên âm /ɪ/ nhẹ ở cuối.',
    spellingHints: 'i_e (kite), igh (light), y (sky)',
    examples: [
      { word: 'lighthouse', ipa: '/ˈlaɪthaʊs/', meaningVi: 'ngọn hải đăng' },
      { word: 'island', ipa: '/ˈaɪlənd/', meaningVi: 'hòn đảo' },
      { word: 'diary', ipa: '/ˈdaɪəri/', meaningVi: 'cuốn nhật ký' },
    ],
  },
  {
    id: 'd-oi',
    symbol: 'ɔɪ',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi',
    howToVi: 'Bắt đầu tròn môi ở /ɔː/ rồi lướt nhanh sang /ɪ/ (giống "oi" nhưng tròn hơn).',
    spellingHints: 'oi (coin), oy (toy, enjoy)',
    examples: [
      { word: 'coin', ipa: '/kɔɪn/', meaningVi: 'đồng xu' },
      { word: 'noisy', ipa: '/ˈnɔɪzi/', meaningVi: 'ồn ào' },
      { word: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', meaningVi: 'thích thú' },
    ],
  },
  {
    id: 'd-ou',
    symbol: 'əʊ',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi (Anh-Anh)',
    trickyForVi: true,
    howToVi: 'Đặc sản giọng Anh-Anh! Bắt đầu thả lỏng ở /ə/ ("ơ") rồi mới tròn môi dần sang /ʊ/.',
    spellingHints: 'o_e (home), oa (boat), ow (snow), o (go)',
    commonMistakeVi: 'Người Việt hay đọc thành "ô" tròn ngay từ đầu thay vì "ơ-u".',
    examples: [
      { word: 'coach', ipa: '/kəʊtʃ/', meaningVi: 'huấn luyện viên / xe khách' },
      { word: 'coast', ipa: '/kəʊst/', meaningVi: 'bờ biển' },
      { word: 'rainbow', ipa: '/ˈreɪnbəʊ/', meaningVi: 'cầu vồng' },
    ],
  },
  {
    id: 'd-au',
    symbol: 'aʊ',
    category: 'diphthong',
    groupLabelVi: 'Nguyên âm đôi',
    howToVi: 'Mở rộng từ "a" rồi thu tròn môi dần về /ʊ/.',
    spellingHints: 'ou (cloud, house), ow (town, brown)',
    examples: [
      { word: 'cloudy', ipa: '/ˈklaʊdi/', meaningVi: 'nhiều mây' },
      { word: 'mountain', ipa: '/ˈmaʊntɪn/', meaningVi: 'ngọn núi' },
      { word: 'ground', ipa: '/ɡraʊnd/', meaningVi: 'mặt đất' },
    ],
  },

  /* --- 24 Consonants --- */
  {
    id: 'c-p',
    symbol: 'p',
    category: 'consonant',
    groupLabelVi: 'Phụ âm bật (Plosives)',
    voicing: 'unvoiced',
    pairWith: 'b',
    howToVi: 'Mím hai môi rồi bật mạnh một luồng hơi (không rung dây thanh quản).',
    spellingHints: 'p (park), pp (happy)',
    examples: [
      { word: 'pilot', ipa: '/ˈpaɪlət/', meaningVi: 'phi công' },
      { word: 'postcard', ipa: '/ˈpəʊstkɑːd/', meaningVi: 'bưu thiếp' },
      { word: 'cup', ipa: '/kʌp/', meaningVi: 'cái cốc' },
    ],
  },
  {
    id: 'c-b',
    symbol: 'b',
    category: 'consonant',
    groupLabelVi: 'Phụ âm bật (Plosives)',
    voicing: 'voiced',
    pairWith: 'p',
    howToVi: 'Mím hai môi giống /p/ nhưng RUNG cổ họng khi mở môi bật âm.',
    spellingHints: 'b (bus), bb (rabbit)',
    examples: [
      { word: 'bicycle', ipa: '/ˈbaɪsɪkəl/', meaningVi: 'xe đạp' },
      { word: 'bag', ipa: '/bæɡ/', meaningVi: 'cái túi' },
      { word: 'rabbit', ipa: '/ˈræbɪt/', meaningVi: 'con thỏ' },
    ],
  },
  {
    id: 'c-t',
    symbol: 't',
    category: 'consonant',
    groupLabelVi: 'Phụ âm bật (Plosives)',
    voicing: 'unvoiced',
    pairWith: 'd',
    howToVi: 'Chạm đầu lưỡi vào gờ lợi trên ngay sau răng cửa rồi bật hơi gọn, sắc (đặc trưng Anh-Anh).',
    spellingHints: 't (tent), tt (butter), -ed (laughed)',
    examples: [
      { word: 'timetable', ipa: '/ˈtaɪmˌteɪbəl/', meaningVi: 'thời khóa biểu' },
      { word: 'water', ipa: '/ˈwɔːtə/', meaningVi: 'nước uống' },
      { word: 'tent', ipa: '/tent/', meaningVi: 'cái lều' },
    ],
  },
  {
    id: 'c-d',
    symbol: 'd',
    category: 'consonant',
    groupLabelVi: 'Phụ âm bật (Plosives)',
    voicing: 'voiced',
    pairWith: 't',
    howToVi: 'Đặt lưỡi giống /t/ nhưng RUNG dây thanh quản. Nhớ bật nhẹ khi ở cuối từ.',
    spellingHints: 'd (dad), dd (ladder), -ed (played)',
    examples: [
      { word: 'diary', ipa: '/ˈdaɪəri/', meaningVi: 'nhật ký' },
      { word: 'wind', ipa: '/wɪnd/', meaningVi: 'cơn gió' },
      { word: 'bed', ipa: '/bed/', meaningVi: 'cái giường' },
    ],
  },
  {
    id: 'c-k',
    symbol: 'k',
    category: 'consonant',
    groupLabelVi: 'Phụ âm bật (Plosives)',
    voicing: 'unvoiced',
    pairWith: 'g',
    howToVi: 'Nâng cuống lưỡi chạm vòm mềm rồi bật hơi ra ngoài (không rung cổ).',
    spellingHints: 'k (key), c (cake), ch (chemist), ck (clock)',
    examples: [
      { word: 'chemist', ipa: '/ˈkemɪst/', meaningVi: 'hiệu thuốc' },
      { word: 'cake', ipa: '/keɪk/', meaningVi: 'bánh kem' },
      { word: 'backpack', ipa: '/ˈbækpæk/', meaningVi: 'ba-lô' },
    ],
  },
  {
    id: 'c-g',
    symbol: 'ɡ',
    category: 'consonant',
    groupLabelVi: 'Phụ âm bật (Plosives)',
    voicing: 'voiced',
    pairWith: 'k',
    howToVi: 'Vị trí lưỡi giống /k/ nhưng RUNG cổ họng.',
    spellingHints: 'g (globe), gg (egg)',
    examples: [
      { word: 'globe', ipa: '/ɡləʊb/', meaningVi: 'quả địa cầu' },
      { word: 'golf', ipa: '/ɡɒlf/', meaningVi: 'môn gôn' },
      { word: 'flag', ipa: '/flæɡ/', meaningVi: 'lá cờ' },
    ],
  },
  {
    id: 'c-tf',
    symbol: 'tʃ',
    category: 'consonant',
    groupLabelVi: 'Phụ âm tắc-xát (Affricates)',
    voicing: 'unvoiced',
    pairWith: 'dʒ',
    trickyForVi: true,
    howToVi: 'Hơi chu môi nhẹ, đặt lưỡi sau gờ lợi rồi bật nhanh âm "ch" kèm luồng hơi xát.',
    spellingHints: 'ch (cheese), tch (watch), ture (picture)',
    examples: [
      { word: 'picture', ipa: '/ˈpɪktʃə/', meaningVi: 'bức tranh' },
      { word: 'beach', ipa: '/biːtʃ/', meaningVi: 'bãi biển' },
      { word: 'torch', ipa: '/tɔːtʃ/', meaningVi: 'đèn pin' },
    ],
  },
  {
    id: 'c-d3',
    symbol: 'dʒ',
    category: 'consonant',
    groupLabelVi: 'Phụ âm tắc-xát (Affricates)',
    voicing: 'voiced',
    pairWith: 'tʃ',
    trickyForVi: true,
    howToVi: 'Chu môi và đặt lưỡi giống /tʃ/ nhưng RUNG mạnh cổ họng (như "ch" có thanh).',
    spellingHints: 'j (jump), g (giraffe), dge (bridge)',
    examples: [
      { word: 'journey', ipa: '/ˈdʒɜːni/', meaningVi: 'chuyến hành trình' },
      { word: 'sledge', ipa: '/sledʒ/', meaningVi: 'xe trượt tuyết' },
      { word: 'bridge', ipa: '/brɪdʒ/', meaningVi: 'cây cầu' },
    ],
  },
  {
    id: 'c-f',
    symbol: 'f',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Fricatives)',
    voicing: 'unvoiced',
    pairWith: 'v',
    howToVi: 'Hàm răng trên chạm nhẹ môi dưới, thổi đều luồng hơi qua khe (không rung cổ).',
    spellingHints: 'f (fog), ff (coffee), ph (photo), gh (laugh)',
    examples: [
      { word: 'foggy', ipa: '/ˈfɒɡi/', meaningVi: 'có sương mù' },
      { word: 'photo', ipa: '/ˈfəʊtəʊ/', meaningVi: 'bức ảnh' },
      { word: 'leaf', ipa: '/liːf/', meaningVi: 'chiếc lá' },
    ],
  },
  {
    id: 'c-v',
    symbol: 'v',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Fricatives)',
    voicing: 'voiced',
    pairWith: 'f',
    howToVi: 'Răng trên chạm môi dưới giống /f/ nhưng RUNG cổ họng rõ ràng.',
    spellingHints: 'v (very), ve (glove, live)',
    examples: [
      { word: 'volleyball', ipa: '/ˈvɒlibɔːl/', meaningVi: 'bóng chuyền' },
      { word: 'glove', ipa: '/ɡlʌv/', meaningVi: 'găng tay' },
      { word: 'silver', ipa: '/ˈsɪlvə/', meaningVi: 'màu bạc' },
    ],
  },
  {
    id: 'c-th-u',
    symbol: 'θ',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Răng – Lưỡi)',
    voicing: 'unvoiced',
    pairWith: 'ð',
    trickyForVi: true,
    howToVi: 'Thè NHẸ đầu lưỡi đặt giữa răng trên và răng dưới, thổi hơi ra ngoài (không rung cổ).',
    spellingHints: 'th (think, three, theatre)',
    commonMistakeVi: 'Lỗi phổ biến nhất: đọc "think" thành "sink" hoặc "three" thành "tree".',
    examples: [
      { word: 'theatre', ipa: '/ˈθɪətə/', meaningVi: 'nhà hát' },
      { word: 'three', ipa: '/θriː/', meaningVi: 'số ba' },
      { word: 'toothbrush', ipa: '/ˈtuːθbrʌʃ/', meaningVi: 'bàn chải đánh răng' },
    ],
  },
  {
    id: 'c-th-v',
    symbol: 'ð',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Răng – Lưỡi)',
    voicing: 'voiced',
    pairWith: 'θ',
    trickyForVi: true,
    howToVi: 'Đầu lưỡi đặt giữa hai hàm răng giống /θ/ nhưng RUNG dây thanh quản.',
    spellingHints: 'th (this, that, weather, brother)',
    commonMistakeVi: 'Đừng đọc thành chữ "đ" hoặc "d" cứng của tiếng Việt.',
    examples: [
      { word: 'weather', ipa: '/ˈweðə/', meaningVi: 'thời tiết' },
      { word: 'feather', ipa: '/ˈfeðə/', meaningVi: 'lông vũ' },
      { word: 'together', ipa: '/təˈɡeðə/', meaningVi: 'cùng nhau' },
    ],
  },
  {
    id: 'c-s',
    symbol: 's',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Fricatives)',
    voicing: 'unvoiced',
    pairWith: 'z',
    howToVi: 'Hai hàm răng khép hờ, đầu lưỡi gần lợi trên, xì hơi nhẹ nhàng như tiếng gió.',
    spellingHints: 's (sun), ss (glass), c (city, bicycle)',
    examples: [
      { word: 'suitcase', ipa: '/ˈsuːtkeɪs/', meaningVi: 'va-li' },
      { word: 'science', ipa: '/ˈsaɪəns/', meaningVi: 'môn khoa học' },
      { word: 'space', ipa: '/speɪs/', meaningVi: 'không gian' },
    ],
  },
  {
    id: 'c-z',
    symbol: 'z',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Fricatives)',
    voicing: 'voiced',
    pairWith: 's',
    howToVi: 'Giống /s/ nhưng RUNG cổ họng đều như tiếng ong bay "zzzz".',
    spellingHints: 'z (zoo), zz (buzz), s (music, museum)',
    examples: [
      { word: 'zoo', ipa: '/zuː/', meaningVi: 'sở thú' },
      { word: 'noisy', ipa: '/ˈnɔɪzi/', meaningVi: 'ồn ào' },
      { word: 'museum', ipa: '/mjuːˈziːəm/', meaningVi: 'bảo tàng' },
    ],
  },
  {
    id: 'c-sh',
    symbol: 'ʃ',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Fricatives)',
    voicing: 'unvoiced',
    pairWith: 'ʒ',
    trickyForVi: true,
    howToVi: 'Chu môi tròn vừa, lùi lưỡi ra sau và xì hơi dài giống khi ra hiệu im lặng "shhhh!".',
    spellingHints: 'sh (shop), ti (station), ci (special), s (sure)',
    commonMistakeVi: 'Hay đọc dẹt môi giống âm /s/ làm "she" thành "see".',
    examples: [
      { word: 'cushion', ipa: '/ˈkʊʃən/', meaningVi: 'gối tựa' },
      { word: 'station', ipa: '/ˈsteɪʃən/', meaningVi: 'nhà ga' },
      { word: 'spaceship', ipa: '/ˈspeɪsʃɪp/', meaningVi: 'tàu vũ trụ' },
    ],
  },
  {
    id: 'c-zh',
    symbol: 'ʒ',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Fricatives)',
    voicing: 'voiced',
    pairWith: 'ʃ',
    trickyForVi: true,
    howToVi: 'Đặt môi và lưỡi hệt như /ʃ/ nhưng RUNG dây thanh quản liên tục.',
    spellingHints: 's (usually, television), ge (garage)',
    examples: [
      { word: 'television', ipa: '/ˈtelɪvɪʒən/', meaningVi: 'ti-vi' },
      { word: 'usually', ipa: '/ˈjuːʒuəli/', meaningVi: 'thường xuyên' },
      { word: 'treasure', ipa: '/ˈtreʒə/', meaningVi: 'kho báu' },
    ],
  },
  {
    id: 'c-h',
    symbol: 'h',
    category: 'consonant',
    groupLabelVi: 'Phụ âm xát (Họng)',
    voicing: 'unvoiced',
    howToVi: 'Mở họng và thở nhẹ một làn hơi ấm (giống hà hơi vào kính). Không cọ xát mạnh.',
    spellingHints: 'h (hat, hill), wh (who, whose)',
    examples: [
      { word: 'helmet', ipa: '/ˈhelmɪt/', meaningVi: 'mũ bảo hiểm' },
      { word: 'hill', ipa: '/hɪl/', meaningVi: 'ngọn đồi' },
      { word: 'holiday', ipa: '/ˈhɒlədeɪ/', meaningVi: 'kỳ nghỉ' },
    ],
  },
  {
    id: 'c-m',
    symbol: 'm',
    category: 'consonant',
    groupLabelVi: 'Phụ âm mũi (Nasals)',
    voicing: 'voiced',
    howToVi: 'Khép nhẹ hai môi, đẩy âm vang qua mũi và rung dây thanh.',
    spellingHints: 'm (map), mm (summer), mb (climb)',
    examples: [
      { word: 'mountain', ipa: '/ˈmaʊntɪn/', meaningVi: 'núi' },
      { word: 'camera', ipa: '/ˈkæmərə/', meaningVi: 'máy ảnh' },
      { word: 'storm', ipa: '/stɔːm/', meaningVi: 'cơn bão' },
    ],
  },
  {
    id: 'c-n',
    symbol: 'n',
    category: 'consonant',
    groupLabelVi: 'Phụ âm mũi (Nasals)',
    voicing: 'voiced',
    howToVi: 'Đầu lưỡi chạm nhẹ gờ lợi trên, âm thoát vang qua khoang mũi.',
    spellingHints: 'n (name), nn (sunny), kn (knee, knight)',
    examples: [
      { word: 'night', ipa: '/naɪt/', meaningVi: 'ban đêm' },
      { word: 'planet', ipa: '/ˈplænɪt/', meaningVi: 'hành tinh' },
      { word: 'rainbow', ipa: '/ˈreɪnbəʊ/', meaningVi: 'cầu vồng' },
    ],
  },
  {
    id: 'c-ng',
    symbol: 'ŋ',
    category: 'consonant',
    groupLabelVi: 'Phụ âm mũi (Nasals)',
    voicing: 'voiced',
    trickyForVi: true,
    howToVi: 'Nâng cuống lưỡi chạm vòm mềm, âm ngân nhẹ ở mũi như "ng" tiếng Việt. Đừng bật thêm "g" sau "sing".',
    spellingHints: 'ng (sing, king), n+k (pink, think)',
    examples: [
      { word: 'spring', ipa: '/sprɪŋ/', meaningVi: 'mùa xuân' },
      { word: 'king', ipa: '/kɪŋ/', meaningVi: 'nhà vua' },
      { word: 'evening', ipa: '/ˈiːvnɪŋ/', meaningVi: 'buổi tối' },
    ],
  },
  {
    id: 'c-l',
    symbol: 'l',
    category: 'consonant',
    groupLabelVi: 'Phụ âm lỏng (Liquid)',
    voicing: 'voiced',
    trickyForVi: true,
    howToVi: 'Đầu lưỡi chạm lợi trên (light L: lake). Khi ở cuối từ (dark L: ball, school), nâng thêm gốc lưỡi lên một chút.',
    spellingHints: 'l (lake), ll (ball, hill)',
    commonMistakeVi: 'Tránh nhầm giữa /l/ và /n/ hoặc nuốt mất âm /l/ cuối từ.',
    examples: [
      { word: 'lake', ipa: '/leɪk/', meaningVi: 'cái hồ' },
      { word: 'hotel', ipa: '/həʊˈtel/', meaningVi: 'khách sạn' },
      { word: 'camel', ipa: '/ˈkæməl/', meaningVi: 'con lạc đà' },
    ],
  },
  {
    id: 'c-r',
    symbol: 'r',
    category: 'consonant',
    groupLabelVi: 'Phụ âm tiếp cận (Approximant)',
    voicing: 'voiced',
    trickyForVi: true,
    howToVi: 'Môi hơi tròn, cong nhẹ đầu lưỡi về phía sau nhưng KHÔNG chạm nóc họng. Không rung lưỡi như "r" Việt.',
    spellingHints: 'r (rain), rr (borrow), wr (write)',
    examples: [
      { word: 'rocket', ipa: '/ˈrɒkɪt/', meaningVi: 'tên lửa' },
      { word: 'rain', ipa: '/reɪn/', meaningVi: 'cơn mưa' },
      { word: 'write', ipa: '/raɪt/', meaningVi: 'viết' },
    ],
  },
  {
    id: 'c-j',
    symbol: 'j',
    category: 'consonant',
    groupLabelVi: 'Phụ âm tiếp cận (Approximant)',
    voicing: 'voiced',
    howToVi: 'Lướt nhanh từ tư thế /iː/ sang nguyên âm theo sau (giống chữ "d/y" rất nhẹ trong "yes").',
    spellingHints: 'y (yellow), u (university, museum)',
    examples: [
      { word: 'yellow', ipa: '/ˈjeləʊ/', meaningVi: 'màu vàng' },
      { word: 'yoghurt', ipa: '/ˈjɒɡət/', meaningVi: 'sữa chua' },
      { word: 'university', ipa: '/ˌjuːnɪˈvɜːsəti/', meaningVi: 'trường đại học' },
    ],
  },
  {
    id: 'c-w',
    symbol: 'w',
    category: 'consonant',
    groupLabelVi: 'Phụ âm tiếp cận (Approximant)',
    voicing: 'voiced',
    howToVi: 'Chu môi tròn như /uː/ rồi mở nhanh sang nguyên âm kế tiếp.',
    spellingHints: 'w (water), wh (wheel), qu (queen = /kw/)',
    examples: [
      { word: 'waterfall', ipa: '/ˈwɔːtəfɔːl/', meaningVi: 'thác nước' },
      { word: 'windy', ipa: '/ˈwɪndi/', meaningVi: 'nhiều gió' },
      { word: 'queen', ipa: '/kwiːn/', meaningVi: 'nữ hoàng' },
    ],
  },
];

/* ============================================================================
 * 2. WORD STRESS & SENTENCE STRESS RULES (BBC / Cambridge British English)
 * ============================================================================ */

export const STRESS_RULES: StressRule[] = [
  {
    id: 'sr-noun2',
    titleVi: 'Danh từ & Tính từ 2 âm tiết',
    patternLabel: '● ○ (Nhấn âm 1)',
    ruleVi: 'Đa số danh từ và tính từ có 2 âm tiết nhấn mạnh vào âm tiết đầu tiên.',
    examples: [
      { word: 'river', syllables: ['RI', 'ver'], stressedIndex: 0, ipa: '/ˈrɪvə/', meaningVi: 'dòng sông' },
      { word: 'sunny', syllables: ['SUN', 'ny'], stressedIndex: 0, ipa: '/ˈsʌni/', meaningVi: 'có nắng' },
      { word: 'castle', syllables: ['CAS', 'tle'], stressedIndex: 0, ipa: '/ˈkɑːsəl/', meaningVi: 'lâu đài' },
    ],
  },
  {
    id: 'sr-verb2',
    titleVi: 'Động từ 2 âm tiết',
    patternLabel: '○ ● (Nhấn âm 2)',
    ruleVi: 'Phần lớn động từ 2 âm tiết nhấn vào âm tiết thứ hai (âm đầu đọc nhẹ).',
    examples: [
      { word: 'arrive', syllables: ['a', 'RRIVE'], stressedIndex: 1, ipa: '/əˈraɪv/', meaningVi: 'đến nơi' },
      { word: 'decide', syllables: ['de', 'CIDE'], stressedIndex: 1, ipa: '/dɪˈsaɪd/', meaningVi: 'quyết định' },
      { word: 'enjoy', syllables: ['en', 'JOY'], stressedIndex: 1, ipa: '/ɪnˈdʒɔɪ/', meaningVi: 'tận hưởng' },
    ],
  },
  {
    id: 'sr-compound',
    titleVi: 'Danh từ ghép (Compound Nouns)',
    patternLabel: '● ○ (Nhấn từ đầu)',
    ruleVi: 'Khi ghép 2 danh từ lại (school + bag, tooth + brush), luôn nhấn mạnh ở từ đầu tiên.',
    examples: [
      { word: 'schoolbag', syllables: ['SCHOOL', 'bag'], stressedIndex: 0, ipa: '/ˈskuːlbæɡ/', meaningVi: 'cặp đi học' },
      { word: 'raincoat', syllables: ['RAIN', 'coat'], stressedIndex: 0, ipa: '/ˈreɪnkəʊt/', meaningVi: 'áo mưa' },
      { word: 'lighthouse', syllables: ['LIGHT', 'house'], stressedIndex: 0, ipa: '/ˈlaɪthaʊs/', meaningVi: 'ngọn hải đăng' },
    ],
  },
  {
    id: 'sr-tion',
    titleVi: 'Từ có đuôi -tion / -sion / -ic',
    patternLabel: 'Nhấn NGAY TRƯỚC đuôi',
    ruleVi: 'Các từ kết thúc bằng -tion, -sion, -ic luôn nhấn vào âm tiết đứng ngay liền trước nó.',
    examples: [
      { word: 'station', syllables: ['STA', 'tion'], stressedIndex: 0, ipa: '/ˈsteɪʃən/', meaningVi: 'nhà ga' },
      { word: 'competition', syllables: ['com', 'pe', 'TI', 'tion'], stressedIndex: 2, ipa: '/ˌkɒmpəˈtɪʃən/', meaningVi: 'cuộc thi' },
      { word: 'fantastic', syllables: ['fan', 'TAS', 'tic'], stressedIndex: 1, ipa: '/fænˈtæstɪk/', meaningVi: 'tuyệt vời' },
    ],
  },
  {
    id: 'sr-er-ly',
    titleVi: 'Hậu tố không làm đổi trọng âm',
    patternLabel: '-er / -ly / -ful / -ment',
    ruleVi: 'Khi thêm đuôi -er, -ly, -ful, -less, -ment, vị trí trọng âm của từ gốc vẫn giữ nguyên.',
    examples: [
      { word: 'colourful', syllables: ['COL', 'our', 'ful'], stressedIndex: 0, ipa: '/ˈkʌləfəl/', meaningVi: 'đầy màu sắc' },
      { word: 'carefully', syllables: ['CARE', 'ful', 'ly'], stressedIndex: 0, ipa: '/ˈkeəfəli/', meaningVi: 'cẩn thận' },
      { word: 'environment', syllables: ['en', 'VI', 'ron', 'ment'], stressedIndex: 1, ipa: '/ɪnˈvaɪrənmənt/', meaningVi: 'môi trường' },
    ],
  },
  {
    id: 'sr-ee',
    titleVi: 'Đuôi -ee / -eer / -ese',
    patternLabel: 'Nhấn CHÍNH đuôi đó',
    ruleVi: 'Từ kết thúc bằng -ee, -eer, -ese nhấn mạnh ngay vào chính âm tiết cuối cùng.',
    examples: [
      { word: 'engineer', syllables: ['en', 'gi', 'NEER'], stressedIndex: 2, ipa: '/ˌendʒɪˈnɪə/', meaningVi: 'kỹ sư' },
      { word: 'Japanese', syllables: ['Ja', 'pa', 'NESE'], stressedIndex: 2, ipa: '/ˌdʒæpəˈniːz/', meaningVi: 'tiếng Nhật' },
      { word: 'agree', syllables: ['a', 'GREE'], stressedIndex: 1, ipa: '/əˈɡriː/', meaningVi: 'đồng ý' },
    ],
  },
];

export const SENTENCE_STRESS_ITEMS: SentenceStressItem[] = [
  {
    id: 'ss-1',
    contextVi: 'Speaking Part 1 · Tả tranh',
    fullText: 'The big dog is sleeping on a sofa.',
    tokens: [
      { text: 'The', stressed: false, weakIpa: '/ðə/' },
      { text: 'BIG', stressed: true },
      { text: 'DOG', stressed: true },
      { text: 'is', stressed: false, weakIpa: '/ɪz/' },
      { text: 'SLEEPing', stressed: true },
      { text: 'on', stressed: false, weakIpa: '/ɒn/' },
      { text: 'a', stressed: false, weakIpa: '/ə/' },
      { text: 'SOfa.', stressed: true },
    ],
    tipVi: 'Nhấn vào từ mang nghĩa chính (BIG, DOG, SLEEPing, SOfa). Lướt thật nhẹ các từ nhỏ như "the /ðə/", "a /ə/".',
  },
  {
    id: 'ss-2',
    contextVi: 'Speaking Part 2 · Hỏi thông tin',
    fullText: 'We went to the museum for an hour.',
    tokens: [
      { text: 'We', stressed: false, weakIpa: '/wi/' },
      { text: 'WENT', stressed: true },
      { text: 'to', stressed: false, weakIpa: '/tə/' },
      { text: 'the', stressed: false, weakIpa: '/ðə/' },
      { text: 'muSEum', stressed: true },
      { text: 'for', stressed: false, weakIpa: '/fə/' },
      { text: 'an', stressed: false, weakIpa: '/ən/' },
      { text: 'HOUR.', stressed: true },
    ],
    tipVi: 'Nghe kỹ dạng yếu (weak forms) trong bài nghe Cambridge: "to" đọc /tə/, "for" đọc /fə/, "an" đọc /ən/.',
  },
  {
    id: 'ss-3',
    contextVi: 'Speaking Part 4 · Giao tiếp cá nhân',
    fullText: 'I can play tennis and football.',
    tokens: [
      { text: 'I', stressed: false },
      { text: 'can', stressed: false, weakIpa: '/kən/' },
      { text: 'PLAY', stressed: true },
      { text: 'TENnis', stressed: true },
      { text: 'and', stressed: false, weakIpa: '/ən/' },
      { text: 'FOOTball.', stressed: true },
    ],
    tipVi: '"can" ở câu khẳng định đọc rất nhẹ /kən/ (trái ngược với "can’t" luôn nhấn mạnh /kɑːnt/!).',
  },
];

/* ============================================================================
 * 3. CORE BRITISH ENGLISH INTONATION CONTOURS (Cambridge Flyers Speaking)
 * ============================================================================ */

export const INTONATION_PATTERNS: IntonationPattern[] = [
  {
    id: 'int-fall-statement',
    titleVi: 'Hạ giọng ở cuối câu kể (Falling)',
    contour: 'fall',
    symbol: '↘',
    flyersUseVi: 'Speaking Part 1, 3, 4 · Câu khẳng định & kết thúc ý',
    ruleVi: 'Nâng nhẹ ở từ khóa quan trọng rồi hạ giọng đi xuống rõ ràng ở cuối câu để thể hiện sự tự tin, hoàn tất ý.',
    examples: [
      {
        sentence: 'My sister is wearing a yellow raincoat.',
        focusWord: 'raincoat',
        translationVi: 'Chị gái con đang mặc áo mưa màu vàng.',
      },
      {
        sentence: 'We visited the science museum yesterday.',
        focusWord: 'yesterday',
        translationVi: 'Hôm qua tụi con đi thăm bảo tàng khoa học.',
      },
    ],
  },
  {
    id: 'int-fall-wh',
    titleVi: 'Hạ giọng cho câu hỏi Wh- (Falling)',
    contour: 'fall',
    symbol: '↘',
    flyersUseVi: 'Speaking Part 2 · Hỏi thông tin bằng What, Where, When, How much',
    ruleVi: 'Lỗi rất hay gặp: học sinh Việt hay lên giọng ở mọi câu hỏi. Với Wh- questions, người Anh HẠ giọng cuối câu!',
    examples: [
      {
        sentence: 'Where is the History Museum?',
        focusWord: 'Museum',
        translationVi: 'Bảo tàng Lịch sử ở đâu vậy ạ?',
      },
      {
        sentence: 'What time does the club open?',
        focusWord: 'open',
        translationVi: 'Câu lạc bộ mở cửa lúc mấy giờ?',
      },
    ],
  },
  {
    id: 'int-rise-yn',
    titleVi: 'Lên giọng cho câu hỏi Có/Không (Rising)',
    contour: 'rise',
    symbol: '↗',
    flyersUseVi: 'Speaking Part 2 · Câu hỏi bắt đầu bằng Is, Are, Do, Does, Can',
    ruleVi: 'Nâng cao giọng ở từ cuối cùng để giám khảo nhận ra rõ ràng đây là câu hỏi Yes/No lịch sự.',
    examples: [
      {
        sentence: 'Is there a café inside?',
        focusWord: 'inside',
        translationVi: 'Ở bên trong có quán cà phê không ạ?',
      },
      {
        sentence: 'Does it open on Sunday?',
        focusWord: 'Sunday',
        translationVi: 'Chủ nhật có mở cửa không ạ?',
      },
    ],
  },
  {
    id: 'int-list',
    titleVi: 'Ngữ điệu liệt kê (Rise, Rise, Fall)',
    contour: 'list',
    symbol: '↗ ↗ ↘',
    flyersUseVi: 'Speaking Part 1 & 4 · Kể từ 3 đồ vật / sở thích trở lên',
    ruleVi: 'Mỗi món trước dấu phẩy lên giọng nhẹ ("còn nữa nhé!"), riêng món cuối cùng hạ giọng để báo hiệu hết danh sách.',
    examples: [
      {
        sentence: 'In my rucksack, I have a torch, a map, and some biscuits.',
        focusWord: 'biscuits',
        translationVi: 'Trong ba-lô của con có đèn pin, bản đồ và ít bánh quy.',
      },
      {
        sentence: 'I like swimming, cycling, and playing chess.',
        focusWord: 'chess',
        translationVi: 'Con thích bơi, đạp xe và chơi cờ vua.',
      },
    ],
  },
  {
    id: 'int-choice',
    titleVi: 'Câu hỏi lựa chọn A hay B (Rise → Fall)',
    contour: 'rise-fall',
    symbol: '↗ ↘',
    flyersUseVi: 'Speaking Part 4 · Hỏi chọn lựa có chữ "or"',
    ruleVi: 'Lên giọng ở lựa chọn thứ nhất để mở ra câu hỏi, rồi hạ giọng dứt khoát ở lựa chọn thứ hai.',
    examples: [
      {
        sentence: 'Do you prefer beach holidays or mountain holidays?',
        focusWord: 'mountain',
        translationVi: 'Con thích đi biển hay đi núi hơn?',
      },
      {
        sentence: 'Would you like hot chocolate or orange juice?',
        focusWord: 'juice',
        translationVi: 'Con muốn sô-cô-la nóng hay nước cam?',
      },
    ],
  },
];

/* ============================================================================
 * 4. ENDINGS (-ed, -s/-es), CONNECTED SPEECH & SILENT LETTERS
 * ============================================================================ */

export const ED_ENDING_GROUPS: EndingGroup[] = [
  {
    id: 'ed-t',
    titleVi: 'Đọc là /t/',
    sound: '/t/',
    ruleVi: 'Sau các phụ âm vô thanh (không rung cổ): p, k, f, s, sh, ch, x.',
    examples: [
      { word: 'laughed', ipa: '/lɑːft/', meaningVi: 'đã cười' },
      { word: 'watched', ipa: '/wɒtʃt/', meaningVi: 'đã xem' },
      { word: 'helped', ipa: '/helpt/', meaningVi: 'đã giúp' },
      { word: 'washed', ipa: '/wɒʃt/', meaningVi: 'đã rửa' },
    ],
  },
  {
    id: 'ed-d',
    titleVi: 'Đọc là /d/',
    sound: '/d/',
    ruleVi: 'Sau nguyên âm và các phụ âm hữu thanh (rung cổ): b, g, l, m, n, r, v, z.',
    examples: [
      { word: 'played', ipa: '/pleɪd/', meaningVi: 'đã chơi' },
      { word: 'rained', ipa: '/reɪnd/', meaningVi: 'đã mưa' },
      { word: 'climbed', ipa: '/klaɪmd/', meaningVi: 'đã leo' },
      { word: 'loved', ipa: '/lʌvd/', meaningVi: 'đã yêu thích' },
    ],
  },
  {
    id: 'ed-id',
    titleVi: 'Đọc là /ɪd/',
    sound: '/ɪd/',
    ruleVi: 'CHỈ khi từ gốc kết thúc bằng âm /t/ hoặc /d/ (thêm 1 âm tiết rõ).',
    examples: [
      { word: 'visited', ipa: '/ˈvɪzɪtɪd/', meaningVi: 'đã ghé thăm' },
      { word: 'decided', ipa: '/dɪˈsaɪdɪd/', meaningVi: 'đã quyết định' },
      { word: 'started', ipa: '/ˈstɑːtɪd/', meaningVi: 'đã bắt đầu' },
      { word: 'wanted', ipa: '/ˈwɒntɪd/', meaningVi: 'đã muốn' },
    ],
  },
];

export const S_ENDING_GROUPS: EndingGroup[] = [
  {
    id: 's-s',
    titleVi: 'Đọc là /s/',
    sound: '/s/',
    ruleVi: 'Sau các phụ âm vô thanh: p, t, k, f, th (/θ/).',
    examples: [
      { word: 'maps', ipa: '/mæps/', meaningVi: 'những tấm bản đồ' },
      { word: 'tents', ipa: '/tents/', meaningVi: 'những cái lều' },
      { word: 'books', ipa: '/bʊks/', meaningVi: 'những quyển sách' },
      { word: 'biscuits', ipa: '/ˈbɪskɪts/', meaningVi: 'những chiếc bánh quy' },
    ],
  },
  {
    id: 's-z',
    titleVi: 'Đọc là /z/',
    sound: '/z/',
    ruleVi: 'Sau nguyên âm và các phụ âm hữu thanh còn lại (b, d, g, l, m, n, r, v...).',
    examples: [
      { word: 'bags', ipa: '/bæɡz/', meaningVi: 'những cái túi' },
      { word: 'trees', ipa: '/triːz/', meaningVi: 'những cái cây' },
      { word: 'flags', ipa: '/flæɡz/', meaningVi: 'những lá cờ' },
      { word: 'clouds', ipa: '/klaʊdz/', meaningVi: 'những đám mây' },
    ],
  },
  {
    id: 's-iz',
    titleVi: 'Đọc là /ɪz/',
    sound: '/ɪz/',
    ruleVi: 'Sau âm xì/tắc-xát: s, z, sh, ch, ge, ce, x (thêm 1 âm tiết).',
    examples: [
      { word: 'bridges', ipa: '/ˈbrɪdʒɪz/', meaningVi: 'những cây cầu' },
      { word: 'buses', ipa: '/ˈbʌsɪz/', meaningVi: 'những xe buýt' },
      { word: 'watches', ipa: '/ˈwɒtʃɪz/', meaningVi: 'những đồng hồ' },
      { word: 'boxes', ipa: '/ˈbɒksɪz/', meaningVi: 'những cái hộp' },
    ],
  },
];

export const CONNECTED_SPEECH_ITEMS: ConnectedSpeechItem[] = [
  {
    id: 'cs-1',
    written: 'an apple',
    spokenHint: 'a-napple',
    ipa: '/ən‿ˈæpəl/',
    meaningVi: 'một quả táo',
    tipVi: 'Phụ âm cuối "n" nối thẳng vào nguyên âm đầu "a" — đọc liền một mạch, không ngắt nghỉ.',
  },
  {
    id: 'cs-2',
    written: 'pick it up',
    spokenHint: 'pi-ki-tup',
    ipa: '/pɪk‿ɪt‿ʌp/',
    meaningVi: 'nhặt nó lên',
    tipVi: 'Ba từ dính liền thành một cụm nhịp duy nhất như khi người Anh nói tự nhiên.',
  },
  {
    id: 'cs-3',
    written: 'turn off the light',
    spokenHint: 'tur-noff the light',
    ipa: '/tɜːn‿ɒf ðə laɪt/',
    meaningVi: 'tắt đèn đi',
    tipVi: 'Chữ "n" nối mượt sang "off" giúp nghe nhanh trong Flyers Listening Part 4 không bị hụt từ.',
  },
  {
    id: 'cs-4',
    written: 'half an hour',
    spokenHint: 'har-fa-hour',
    ipa: '/hɑːf‿ən‿ˈaʊə/',
    meaningVi: 'nửa tiếng đồng hồ',
    tipVi: 'Vì chữ "h" trong "hour" câm nên "an" nối thẳng vào nguyên âm /aʊ/.',
  },
  {
    id: 'cs-5',
    written: 'look at it',
    spokenHint: 'loo-ka-tit',
    ipa: '/lʊk‿ət‿ɪt/',
    meaningVi: 'nhìn vào nó kìa',
    tipVi: 'Từ "at" đọc yếu thành /ət/ và nối liền với hai từ bên cạnh.',
  },
  {
    id: 'cs-6',
    written: 'next day',
    spokenHint: 'nex day',
    ipa: '/neks(t) deɪ/',
    meaningVi: 'ngày hôm sau',
    tipVi: 'Nuốt âm (Elision): âm /t/ giữa 2 phụ âm s và d thường đọc lướt cực nhẹ khi nói nhanh.',
  },
];

export const SILENT_LETTER_ITEMS: SilentLetterItem[] = [
  { word: 'castle', silent: 't', ipa: '/ˈkɑːsəl/', meaningVi: 'lâu đài' },
  { word: 'island', silent: 's', ipa: '/ˈaɪlənd/', meaningVi: 'hòn đảo' },
  { word: 'climb', silent: 'b', ipa: '/klaɪm/', meaningVi: 'leo trèo' },
  { word: 'Wednesday', silent: 'd', ipa: '/ˈwenzdeɪ/', meaningVi: 'thứ Tư' },
  { word: 'knee', silent: 'k', ipa: '/niː/', meaningVi: 'đầu gối' },
  { word: 'knight', silent: 'k, gh', ipa: '/naɪt/', meaningVi: 'hiệp sĩ' },
  { word: 'hour', silent: 'h', ipa: '/ˈaʊə/', meaningVi: 'một giờ' },
  { word: 'write', silent: 'w', ipa: '/raɪt/', meaningVi: 'viết' },
  { word: 'listen', silent: 't', ipa: '/ˈlɪsən/', meaningVi: 'lắng nghe' },
  { word: 'answer', silent: 'w', ipa: '/ˈɑːnsə/', meaningVi: 'trả lời' },
];

/* ============================================================================
 * 5. MINIMAL PAIRS (Vietnamese Learners' Top Confusions)
 * ============================================================================ */

export const MINIMAL_PAIRS: MinimalPair[] = [
  {
    id: 'mp-1',
    soundA: '/ɪ/',
    soundB: '/iː/',
    wordA: 'ship',
    ipaA: '/ʃɪp/',
    meaningA: 'con tàu',
    wordB: 'sheep',
    ipaB: '/ʃiːp/',
    meaningB: 'con cừu',
    tipVi: '/ɪ/ đọc ngắn, thả lỏng; /iː/ kéo dài và hơi mỉm cười.',
  },
  {
    id: 'mp-2',
    soundA: '/θ/',
    soundB: '/s/',
    wordA: 'think',
    ipaA: '/θɪŋk/',
    meaningA: 'suy nghĩ',
    wordB: 'sink',
    ipaB: '/sɪŋk/',
    meaningB: 'chìm / bồn rửa',
    tipVi: 'Với /θ/, đầu lưỡi phải thè nhẹ ra giữa 2 hàm răng rồi mới xì hơi.',
  },
  {
    id: 'mp-3',
    soundA: '/θ/',
    soundB: '/t/',
    wordA: 'three',
    ipaA: '/θriː/',
    meaningA: 'số ba',
    wordB: 'tree',
    ipaB: '/triː/',
    meaningB: 'cái cây',
    tipVi: 'Đừng bật mạnh bằng lợi; giữ lưỡi giữa răng để tạo âm gió êm ở "three".',
  },
  {
    id: 'mp-4',
    soundA: '/ʃ/',
    soundB: '/s/',
    wordA: 'she',
    ipaA: '/ʃiː/',
    meaningA: 'cô ấy',
    wordB: 'see',
    ipaB: '/siː/',
    meaningB: 'nhìn thấy',
    tipVi: 'Chu môi tròn hơn cho "she" (/ʃ/) và dẹt môi cười cho "see" (/s/).',
  },
  {
    id: 'mp-5',
    soundA: '/e/',
    soundB: '/æ/',
    wordA: 'bed',
    ipaA: '/bed/',
    meaningA: 'cái giường',
    wordB: 'bad',
    ipaB: '/bæd/',
    meaningB: 'tệ / xấu',
    tipVi: 'Hạ hàm mở rộng hơn rõ rệt khi đọc "bad" (/æ/).',
  },
  {
    id: 'mp-6',
    soundA: '/ʊ/',
    soundB: '/uː/',
    wordA: 'full',
    ipaA: '/fʊl/',
    meaningA: 'đầy',
    wordB: 'fool',
    ipaB: '/fuːl/',
    meaningB: 'ngốc nghếch',
    tipVi: '/ʊ/ thả lỏng và cực ngắn; /uː/ chu môi tròn và kéo dài.',
  },
  {
    id: 'mp-7',
    soundA: '/l/',
    soundB: '/n/',
    wordA: 'light',
    ipaA: '/laɪt/',
    meaningA: 'ánh sáng',
    wordB: 'night',
    ipaB: '/naɪt/',
    meaningB: 'ban đêm',
    tipVi: 'Với /l/, hơi thoát hai bên lưỡi; với /n/, hơi vang qua mũi.',
  },
  {
    id: 'mp-8',
    soundA: '/k/',
    soundB: '/ɡ/',
    wordA: 'back',
    ipaA: '/bæk/',
    meaningA: 'cái lưng / quay lại',
    wordB: 'bag',
    ipaB: '/bæɡ/',
    meaningB: 'cái túi',
    tipVi: 'Giữ nguyên khẩu hình cuối, âm /k/ tắt gọn còn âm /ɡ/ rung nhẹ cuống họng.',
  },
  {
    id: 'mp-9',
    soundA: '/v/',
    soundB: '/b/',
    wordA: 'very',
    ipaA: '/ˈveri/',
    meaningA: 'rất',
    wordB: 'berry',
    ipaB: '/ˈberi/',
    meaningB: 'quả mọng',
    tipVi: 'Với /v/, răng trên chạm môi dưới và xì rung; không mím 2 môi như /b/.',
  },
  {
    id: 'mp-10',
    soundA: '/æ/',
    soundB: '/ʌ/',
    wordA: 'cap',
    ipaA: '/kæp/',
    meaningA: 'mũ lưỡi trai',
    wordB: 'cup',
    ipaB: '/kʌp/',
    meaningB: 'cái cốc',
    tipVi: '"cap" mở miệng ngang dẹt (/æ/), còn "cup" đọc giống "ă" ngắn gọn (/ʌ/).',
  },
];

/* ============================================================================
 * 6. FLYERS SHADOWING DRILLS (Listen → Record → Compare)
 * ============================================================================ */

export const SHADOWING_DRILLS: ShadowingDrill[] = [
  {
    id: 'sh-1',
    partTag: 'Speaking Part 1',
    labelVi: 'So sánh 2 bức tranh có nhịp ngắt rõ ràng',
    sentence: 'In Picture A, it is sunny, but in Picture B it is cloudy.',
    markedSentence: 'In Picture A ↗, it is SUNny, | but in Picture B ↗, it is CLOUdy ↘.',
    contour: 'fall',
    ipaNote: '/ɪn ˈpɪktʃər‿eɪ | ɪt ɪz ˈsʌni | bʌt ɪn ˈpɪktʃə biː | ɪt ɪz ˈklaʊdi/',
    tipVi: 'Ngắt nhẹ ở chữ "but" để giám khảo nghe thật rõ 2 vế đối lập.',
  },
  {
    id: 'sh-2',
    partTag: 'Speaking Part 2',
    labelVi: 'Câu hỏi Wh- hạ giọng cuối câu',
    sentence: 'What time does the Science Museum open?',
    markedSentence: 'WHAT TIME does the SCIence muSEum Open ↘?',
    contour: 'fall',
    ipaNote: '/wɒt taɪm dəz ðə ˈsaɪəns mjuːˈziːəm ˈəʊpən/',
    tipVi: '"does" đọc nhẹ /dəz/, hạ giọng êm ở cuối chữ "open".',
  },
  {
    id: 'sh-3',
    partTag: 'Speaking Part 2',
    labelVi: 'Câu hỏi Yes/No lên giọng lịch sự',
    sentence: 'Is there a café on the top floor?',
    markedSentence: 'Is there a CAfé on the TOP FLOOR ↗?',
    contour: 'rise',
    ipaNote: '/ɪz ðeər‿ə ˈkæfeɪ ɒn ðə tɒp flɔː/',
    tipVi: 'Nối "there a" (/ðeər‿ə/) và nâng giọng rõ ở cụm "top floor".',
  },
  {
    id: 'sh-4',
    partTag: 'Speaking Part 3',
    labelVi: 'Kể truyện có từ nối & đuôi -ed chuẩn',
    sentence: 'Suddenly, it rained heavily, so they stayed inside the tent.',
    markedSentence: 'SUDdenly ↗, it RAINED /d/ HEAvily, | so they STAYED /d/ inSIDE the TENT ↘.',
    contour: 'fall',
    ipaNote: '/ˈsʌdənli ɪt reɪnd ˈhevɪli | səʊ ðeɪ steɪd ɪnˈsaɪd ðə tent/',
    tipVi: 'Đọc rõ đuôi /d/ ở "rained" và "stayed", không nuốt mất âm quá khứ.',
  },
  {
    id: 'sh-5',
    partTag: 'Speaking Part 4',
    labelVi: 'Liệt kê 3 sở thích chuẩn ngữ điệu Anh-Anh',
    sentence: 'At the weekend, I like swimming, cycling, and reading stories.',
    markedSentence: 'At the weekEND, I like SWIMming ↗, CYcling ↗, and READing STOries ↘.',
    contour: 'list',
    ipaNote: '/æt ðə ˌwiːkˈend aɪ laɪk ˈswɪmɪŋ ˈsaɪklɪŋ ən ˈriːdɪŋ ˈstɔːriz/',
    tipVi: 'Lên giọng ở 2 hoạt động đầu và hạ giọng ở "reading stories".',
  },
  {
    id: 'sh-6',
    partTag: 'Connected Speech',
    labelVi: 'Luyện nối âm & dạng yếu tự nhiên',
    sentence: 'Pick up an umbrella and put on your raincoat.',
    markedSentence: 'PICK‿up‿an‿umBRELla | and PUT‿on your RAINcoat ↘.',
    contour: 'fall',
    ipaNote: '/pɪk‿ʌp‿ən‿ʌmˈbrelə ən pʊt‿ɒn jɔː ˈreɪnkəʊt/',
    tipVi: 'Nối liền "pick up an umbrella" và đọc nhẹ "and" thành /ən/.',
  },
];

/* ============================================================================
 * 7. VERIFIED AUTHORITATIVE PRONUNCIATION REFERENCES
 * ============================================================================ */

export const TRUSTED_REFERENCES: TrustedReference[] = [
  {
    id: 'ref-bbc-pron',
    org: 'BBC Learning English',
    titleVi: 'Pronunciation & The Sounds of English (44 âm RP)',
    url: 'https://www.bbc.co.uk/learningenglish/english/features/pronunciation',
    focusVi: 'Video hướng dẫn khẩu hình chi tiết cho từng âm trong 44 âm Anh-Anh chuẩn.',
    howToUseVi: 'Mỗi ngày mở 1 âm bé hay sai (như /θ/, /ð/, /ʃ/) để quan sát khẩu hình môi và lưỡi thật.',
  },
  {
    id: 'ref-bbc-tim',
    org: 'BBC Learning English',
    titleVi: 'Tim’s Pronunciation Workshop (Nối âm & Ngữ điệu thực tế)',
    url: 'https://www.bbc.co.uk/learningenglish/english/course/towards-advanced',
    focusVi: 'Giải thích dễ hiểu cách người Anh nối âm, dùng âm yếu (schwa /ə/) và nuốt âm.',
    howToUseVi: 'Phù hợp cho phụ huynh và bé khá muốn nâng kỹ năng nghe Flyers Part 4 & giao tiếp tự nhiên.',
  },
  {
    id: 'ref-bc-chart',
    org: 'British Council TeachingEnglish',
    titleVi: 'Bảng phiên âm tương tác (Phonemic Chart)',
    url: 'https://www.teachingenglish.org.uk/teaching-resources/teaching-primary/activities/classroom-management/phonemic-chart',
    focusVi: 'Bảng 44 âm IPA chuẩn British Council có thể dùng in ra hoặc đối chiếu trên lớp.',
    howToUseVi: 'Mở song song khi tra từ mới để đối chiếu vị trí nguyên âm ngắn, dài và phụ âm.',
  },
  {
    id: 'ref-bc-kids',
    org: 'British Council LearnEnglish Kids',
    titleVi: 'Phát âm qua bài hát, truyện & trò chơi cho thiếu nhi',
    url: 'https://learnenglishkids.britishcouncil.org/',
    focusVi: 'Kho bài nghe, chant và bài hát ngữ điệu Anh-Anh thiết kế riêng cho lứa tuổi tiểu học.',
    howToUseVi: 'Rất hiệu quả để bé bắt chước nhịp điệu câu (rhythm) tự nhiên thông qua hát theo.',
  },
  {
    id: 'ref-camb-dict',
    org: 'Cambridge Dictionary',
    titleVi: 'Từ điển chuẩn Cambridge (Nghe đối chiếu UK / US)',
    url: 'https://dictionary.cambridge.org/',
    focusVi: 'Tra phiên âm IPA chuẩn xác kèm nút nghe bản xứ thu thật ở giọng Anh-Anh (UK).',
    howToUseVi: 'Bấm loa màu xanh dương (UK) cạnh mỗi từ khó để bé nhại lại đúng chuẩn Cambridge.',
  },
  {
    id: 'ref-camb-help',
    org: 'Cambridge Dictionary Help',
    titleVi: 'Bảng giải thích ký hiệu phiên âm IPA Cambridge',
    url: 'https://dictionary.cambridge.org/help/phonetics.html',
    focusVi: 'Hướng dẫn đọc từng ký hiệu phiên âm chính thức dùng trong toàn bộ từ điển Cambridge.',
    howToUseVi: 'Tài liệu tra cứu nhanh khi gặp ký hiệu lạ như /ə/, /ɜː/, /dʒ/, /ʃ/, /ŋ/.',
  },
  {
    id: 'ref-camb-flyers',
    org: 'Cambridge Assessment English',
    titleVi: 'Trang luyện thi A2 Flyers chính thức (Handbook & Wordlist)',
    url: 'https://www.cambridgeenglish.org/learning-english/parents-and-children/information-for-parents/exams-information/flyers/',
    focusVi: 'Tài liệu chính thống gồm Picture Wordlist, đề mẫu và video thi Speaking thật.',
    howToUseVi: 'Xem video thi nói A2 Flyers mẫu cùng con để nghe rõ tốc độ, ngữ điệu giám khảo chấm 5 Khiên.',
  },
];
