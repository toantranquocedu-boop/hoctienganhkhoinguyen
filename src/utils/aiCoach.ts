import type { AiFeedback } from '../types';

const PAST_VERBS = [
  'went', 'saw', 'built', 'was', 'were', 'had', 'got', 'took', 'made', 'came',
  'found', 'helped', 'played', 'laughed', 'smiled', 'ran', 'swam', 'flew',
  'bought', 'ate', 'drank', 'fell', 'gave', 'put', 'said', 'told', 'felt',
  'decided', 'looked', 'walked', 'started', 'finished', 'happened', 'opened',
  'washed', 'dropped', 'jumped', 'arrived', 'visited', 'loved', 'cried',
  'shouted', 'caught', 'brought', 'left', 'slept', 'woke', 'heard', 'read',
  'rained', 'stayed', 'sat', 'shone', 'appeared', 'packed', 'climbed', 'searched',
  'watched', 'enjoyed', 'talked', 'listened', 'carried', 'turned', 'stopped',
];

const WRITING_CONNECTORS = [
  'first', 'then', 'next', 'suddenly', 'after', 'later', 'finally', 'because', 'so', 'while', 'when',
];

const SPEAKING_CONNECTORS = [
  'but', 'whereas', 'while', 'because', 'and', 'then', 'first', 'next', 'suddenly', 'finally', 'also',
];

const US_TO_UK_SPELLING: Array<{ us: RegExp; usLabel: string; ukLabel: string }> = [
  { us: /\bcolor(s|ed|ful)?\b/i, usLabel: 'color / colorful', ukLabel: 'colour / colourful' },
  { us: /\bfavorite(s)?\b/i, usLabel: 'favorite', ukLabel: 'favourite' },
  { us: /\bmom\b/i, usLabel: 'mom', ukLabel: 'mum' },
  { us: /\bflashlight\b/i, usLabel: 'flashlight', ukLabel: 'torch' },
  { us: /\btheater\b/i, usLabel: 'theater', ukLabel: 'theatre' },
  { us: /\bbackpack\b/i, usLabel: 'backpack', ukLabel: 'rucksack' },
];

/**
 * Offline Cambridge A2 Flyers Writing Part 7 rubric grader.
 * Evaluates content length, 3-picture coverage, past simple verbs, connectors,
 * sentence mechanics, and British English spelling conventions.
 */
export function localEvaluateWriting(
  story: string,
  minWords: number,
  keywords: string[],
  sampleAnswer: string
): AiFeedback {
  const trimmed = story.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const lower = trimmed.toLowerCase();
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 2);

  const matchedKeywords = keywords.filter((k) => lower.includes(k.toLowerCase()));
  const usedPast = PAST_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, 'i').test(lower));
  const usedConnectors = WRITING_CONNECTORS.filter((c) => new RegExp(`\\b${c}\\b`, 'i').test(lower));

  const startsCap = /^[A-Z]/.test(trimmed);
  const endsPunct = /[.!?]$/.test(trimmed);
  const hasLowercaseI = /(^|[\s,(])i([\s,.!?;:'’]|$)/.test(trimmed);
  const usSpellingHit = US_TO_UK_SPELLING.find((item) => item.us.test(trimmed));

  // Content & 3-picture progression (out of 5)
  let contentScore = 1;
  if (words.length >= minWords) contentScore += 2;
  else if (words.length >= Math.round(minWords * 0.65)) contentScore += 1;
  if (sentences.length >= 3) contentScore += 1;
  if (matchedKeywords.length >= 3) contentScore += 1;
  contentScore = Math.min(5, contentScore);

  // Vocabulary & linking words (out of 5)
  let vocabScore = 1;
  if (matchedKeywords.length >= 4) vocabScore += 2;
  else if (matchedKeywords.length >= 2) vocabScore += 1;
  if (usedConnectors.length >= 2) vocabScore += 2;
  else if (usedConnectors.length === 1) vocabScore += 1;
  else if (words.length >= minWords) vocabScore += 1;
  vocabScore = Math.min(5, vocabScore);

  // Grammar & sentence mechanics (out of 5)
  let grammarScore = 1;
  if (usedPast.length >= 3) grammarScore += 2;
  else if (usedPast.length >= 1) grammarScore += 1;
  if (startsCap && endsPunct) grammarScore += 1;
  if (!hasLowercaseI && sentences.length >= 2) grammarScore += 1;
  grammarScore = Math.min(5, grammarScore);

  const avg = (contentScore + vocabScore + grammarScore) / 3;
  const shields = Math.max(1, Math.min(5, Math.round(avg)));

  const corrections: AiFeedback['corrections'] = [];
  if (words.length < minWords) {
    corrections.push({
      original: `${words.length} từ (còn thiếu ${minWords - words.length} từ)`,
      better: `Viết đủ từ ${minWords}–40 từ để kể trọn 3 bức tranh`,
      reasonVi: 'Đề Cambridge Flyers Part 7 yêu cầu viết tối thiểu 20 từ.',
    });
  }
  if (!startsCap && trimmed) {
    corrections.push({
      original: `${trimmed.slice(0, 18)}...`,
      better: `${trimmed.charAt(0).toUpperCase()}${trimmed.slice(1, 18)}...`,
      reasonVi: 'Luôn viết hoa chữ cái đầu tiên của câu.',
    });
  }
  if (!endsPunct && trimmed) {
    corrections.push({
      original: `...${trimmed.slice(-18)}`,
      better: `...${trimmed.slice(-18)}.`,
      reasonVi: 'Đừng quên đặt dấu chấm (.) kết thúc câu chuyện.',
    });
  }
  if (hasLowercaseI) {
    corrections.push({
      original: 'Chữ "i" đứng một mình chưa viết hoa',
      better: 'Đổi thành "I" viết hoa',
      reasonVi: 'Đại từ "I" trong tiếng Anh luôn luôn phải viết hoa.',
    });
  }
  if (usedPast.length === 0 && words.length >= 8) {
    corrections.push({
      original: 'Chưa thấy động từ Quá khứ đơn',
      better: 'Dùng: went, saw, built, rained, stayed, sat...',
      reasonVi: 'Trong Flyers Writing Part 7, kể chuyện bằng Quá khứ đơn sẽ dễ đạt 5 Khiên hơn.',
    });
  }
  if (usedConnectors.length === 0 && words.length >= 12) {
    corrections.push({
      original: 'Chưa có từ nối giữa 3 bức tranh',
      better: 'Thêm: First, Suddenly, Then, Finally...',
      reasonVi: 'Từ nối giúp câu chuyện 3 tranh liền mạch và tăng điểm Tổ chức ý.',
    });
  }
  if (usSpellingHit) {
    corrections.push({
      original: usSpellingHit.usLabel,
      better: usSpellingHit.ukLabel,
      reasonVi: 'Mẹo Anh-Anh: Kỳ thi Cambridge ưu tiên chính tả chuẩn Anh-Anh.',
    });
  }

  return {
    source: 'local',
    shields,
    summaryVi: `Đánh giá theo tiêu chí Flyers Part 7: ${words.length} từ, ${sentences.length} câu, dùng ${matchedKeywords.length}/${keywords.length} từ khóa tranh, ${usedPast.length} động từ quá khứ và ${usedConnectors.length} từ nối.`,
    scores: [
      { label: 'Nội dung 3 tranh', value: contentScore, max: 5 },
      { label: 'Từ vựng & từ nối', value: vocabScore, max: 5 },
      { label: 'Ngữ pháp & chính tả', value: grammarScore, max: 5 },
    ],
    corrections: corrections.slice(0, 6),
    improvedAnswer: sampleAnswer,
    encouragementVi:
      shields >= 4
        ? 'Xuất sắc! Câu chuyện của con mạch lạc, đúng trọng tâm 3 tranh và rất tự nhiên.'
        : 'Rất cố gắng! Con thử thêm 1 câu nối giữa tranh 2 và tranh 3 để nâng lên 5 Khiên nhé.',
  };
}

/**
 * Offline Cambridge A2 Flyers Speaking rubric grader.
 * Evaluates completeness, linking phrases, target vocabulary coverage, and voice recording.
 */
export function localEvaluateSpeaking(
  transcript: string,
  keyPhrases: string[],
  sampleAnswer: string,
  hasAudio: boolean
): AiFeedback {
  const words = transcript.trim() ? transcript.trim().split(/\s+/).filter(Boolean) : [];
  const lower = transcript.toLowerCase();
  const hitConnectors = SPEAKING_CONNECTORS.filter((w) => new RegExp(`\\b${w}\\b`).test(lower));

  // Match meaningful content words from keyPhrases
  const phraseTokens = keyPhrases
    .flatMap((p) => p.toLowerCase().split(/[^a-z]+/))
    .filter((w) => w.length >= 4 && !['this', 'that', 'with', 'picture', 'there', 'they', 'from', 'have'].includes(w));
  const uniqueTokens = Array.from(new Set(phraseTokens));
  const matchedTokens = uniqueTokens.filter((tok) => lower.includes(tok));
  const tokenCoverage = uniqueTokens.length ? matchedTokens.length / uniqueTokens.length : 0;

  const lengthScore =
    words.length >= 24 ? 5 : words.length >= 14 ? 4 : words.length >= 7 ? 3 : hasAudio ? 3 : 2;
  const fluencyScore = Math.min(5, 2 + Math.min(2, hitConnectors.length) + (hasAudio ? 1 : 0));
  const vocabScore =
    tokenCoverage >= 0.45 ? 5 : tokenCoverage >= 0.25 ? 4 : words.length >= 12 ? 4 : hasAudio ? 3 : 2;

  const shields = Math.max(1, Math.min(5, Math.round((lengthScore + fluencyScore + vocabScore) / 3)));

  const corrections: AiFeedback['corrections'] = [];
  if (words.length > 0 && words.length < 12) {
    corrections.push({
      original: `Câu trả lời còn ngắn (${words.length} từ)`,
      better: 'Mở rộng thành 2–3 câu đầy đủ chủ ngữ + lý do',
      reasonVi: 'Giám khảo Flyers đánh giá cao khi bé chủ động nói trọn câu thay vì chỉ nêu 1–2 từ.',
    });
  }
  if (hitConnectors.length === 0) {
    corrections.push({
      original: 'Chưa thấy từ nối so sánh hoặc kể chuyện',
      better: 'Thêm: "but", "whereas", "because", "first", "finally"',
      reasonVi: 'Dùng từ nối giúp phần nói trôi chảy và ghi điểm Fluency cao hơn.',
    });
  }
  if (words.length > 0 && tokenCoverage < 0.25 && keyPhrases.length > 0) {
    corrections.push({
      original: 'Bỏ sót một vài ý chính của đề',
      better: keyPhrases[0],
      reasonVi: 'Tham khảo các cụm từ gợi ý ngay phía trên để không thiếu ý quan trọng.',
    });
  }

  return {
    source: 'local',
    shields,
    summaryVi: hasAudio
      ? `Đã lưu bản thu âm giọng nói!${
          words.length ? ` Hệ thống nhận diện được ${words.length} từ và ${hitConnectors.length} từ nối.` : ''
        } Con bấm nghe lại bản thu rồi so với bài mẫu Anh-Anh bên dưới nhé.`
      : `Đã chấm nhanh phần nói (${words.length} từ, ${hitConnectors.length} từ nối).`,
    scores: [
      { label: 'Độ đầy đủ ý', value: lengthScore, max: 5 },
      { label: 'Trôi chảy & từ nối', value: fluencyScore, max: 5 },
      { label: 'Từ vựng Flyers', value: vocabScore, max: 5 },
    ],
    corrections,
    improvedAnswer: sampleAnswer,
    encouragementVi:
      shields >= 4
        ? 'Giọng nói tự tin và ý rất đầy đủ! Giữ phong độ này khi vào phòng thi Speaking nhé.'
        : 'Rất tốt khi con mạnh dạn thu âm! Nghe câu mẫu 1 lượt rồi thử nói chậm và rõ âm cuối hơn nhé.',
  };
}

export function getSpeechRecognitionCtor(): (new () => {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as ReturnType<
    typeof getSpeechRecognitionCtor
  >;
}
