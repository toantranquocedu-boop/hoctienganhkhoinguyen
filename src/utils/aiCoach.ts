import type { AiFeedback } from '../types';

const PAST_VERBS = [
  'went', 'saw', 'built', 'was', 'were', 'had', 'got', 'took', 'made', 'came',
  'found', 'helped', 'played', 'laughed', 'smiled', 'ran', 'swam', 'flew',
  'bought', 'ate', 'drank', 'fell', 'gave', 'put', 'said', 'told', 'felt',
  'decided', 'looked', 'walked', 'started', 'finished', 'happened', 'opened',
  'washed', 'dropped', 'jumped', 'arrived', 'visited', 'loved', 'cried',
  'shouted', 'caught', 'brought', 'left', 'slept', 'woke', 'heard', 'read',
];

function extractJsonBlock(text: string): Record<string, unknown> | null {
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function parseAiFeedback(raw: Record<string, unknown> | null, fallback: AiFeedback): AiFeedback {
  if (!raw) return fallback;
  const shields = Math.max(1, Math.min(5, Math.round(Number(raw.shields) || fallback.shields)));
  const rawScores = Array.isArray(raw.scores) ? raw.scores : [];
  const scores = rawScores.length
    ? rawScores.map((s) => {
        const obj = s as Record<string, unknown>;
        return {
          label: String(obj.label || 'Tiêu chí'),
          value: Math.max(0, Math.min(Number(obj.max) || 5, Number(obj.value) || 0)),
          max: Number(obj.max) || 5,
        };
      })
    : fallback.scores;

  const rawCorr = Array.isArray(raw.corrections) ? raw.corrections : [];
  const corrections = rawCorr.slice(0, 6).map((c) => {
    const obj = c as Record<string, unknown>;
    return {
      original: String(obj.original || ''),
      better: String(obj.better || ''),
      reasonVi: String(obj.reasonVi || ''),
    };
  });

  return {
    source: 'gemini',
    shields,
    summaryVi: String(raw.summaryVi || fallback.summaryVi),
    scores,
    corrections,
    improvedAnswer: String(raw.improvedAnswer || fallback.improvedAnswer),
    encouragementVi: String(raw.encouragementVi || fallback.encouragementVi),
  };
}

/** Smart offline fallback grader for Flyers Writing Part 7 */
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
  const startsCap = /^[A-Z]/.test(trimmed);
  const endsPunct = /[.!?]$/.test(trimmed);

  const contentScore = Math.min(5, Math.round((words.length / Math.max(1, minWords)) * 3 + (matchedKeywords.length >= 2 ? 2 : matchedKeywords.length)));
  const vocabScore = Math.min(5, matchedKeywords.length >= 4 ? 5 : matchedKeywords.length >= 2 ? 4 : words.length >= 15 ? 3 : 2);
  const grammarScore = Math.min(5, (usedPast.length >= 2 ? 3 : usedPast.length === 1 ? 2 : 1) + (startsCap ? 1 : 0) + (endsPunct ? 1 : 0));

  const avg = (contentScore + vocabScore + grammarScore) / 3;
  const shields = Math.max(1, Math.min(5, Math.round(avg)));

  const corrections: AiFeedback['corrections'] = [];
  if (!startsCap && trimmed) {
    corrections.push({
      original: trimmed.slice(0, 18) + '...',
      better: trimmed.charAt(0).toUpperCase() + trimmed.slice(1, 18) + '...',
      reasonVi: 'Nên viết hoa chữ cái đầu tiên của câu.',
    });
  }
  if (!endsPunct && trimmed) {
    corrections.push({
      original: '...' + trimmed.slice(-18),
      better: '...' + trimmed.slice(-18) + '.',
      reasonVi: 'Đừng quên đặt dấu chấm (.) kết thúc câu chuyện.',
    });
  }
  if (usedPast.length === 0 && words.length >= 8) {
    corrections.push({
      original: 'Chưa thấy động từ Quá khứ đơn',
      better: 'Dùng: went, saw, built, helped, laughed...',
      reasonVi: 'Trong Flyers Writing Part 7, dùng thì Quá khứ đơn sẽ dễ đạt 5 Khiên hơn.',
    });
  }

  return {
    source: 'local',
    shields,
    summaryVi: `Chấm nhanh trên máy: ${words.length} từ, ${sentences.length} câu, dùng ${matchedKeywords.length}/${keywords.length} từ gợi ý và ${usedPast.length} động từ quá khứ. (Thêm Gemini API key ở Góc Phụ Huynh để AI sửa ngữ pháp từng câu!)`,
    scores: [
      { label: 'Nội dung & độ dài', value: contentScore, max: 5 },
      { label: 'Từ vựng A2', value: vocabScore, max: 5 },
      { label: 'Ngữ pháp & câu', value: grammarScore, max: 5 },
    ],
    corrections,
    improvedAnswer: sampleAnswer,
    encouragementVi:
      shields >= 4
        ? 'Xuất sắc! Câu chuyện của con rất rõ ràng và tự nhiên!'
        : 'Rất cố gắng! Thử thêm 1–2 câu kể cảm xúc ở cuối truyện để đạt 5 Khiên nhé!',
  };
}

/** Smart offline fallback feedback for Speaking */
export function localEvaluateSpeaking(
  transcript: string,
  keyPhrases: string[],
  sampleAnswer: string,
  hasAudio: boolean
): AiFeedback {
  const words = transcript.trim() ? transcript.trim().split(/\s+/).filter(Boolean) : [];
  const lower = transcript.toLowerCase();
  const hitConnectors = ['but', 'because', 'and', 'then', 'first', 'finally', 'suddenly'].filter((w) =>
    new RegExp(`\\b${w}\\b`).test(lower)
  );

  const lengthScore = words.length >= 20 ? 5 : words.length >= 12 ? 4 : words.length >= 6 ? 3 : hasAudio ? 3 : 2;
  const fluencyScore = Math.min(5, 2 + hitConnectors.length + (hasAudio ? 1 : 0));
  const vocabScore = Math.min(5, keyPhrases.some((p) => lower.includes(p.toLowerCase().slice(0, 8))) ? 5 : words.length >= 10 ? 4 : 3);
  const shields = Math.max(1, Math.min(5, Math.round((lengthScore + fluencyScore + vocabScore) / 3)));

  return {
    source: 'local',
    shields,
    summaryVi: hasAudio
      ? `Đã thu âm giọng nói!${words.length ? ` Nhận diện được khoảng ${words.length} từ.` : ''} Con bấm nghe lại bản thu rồi so sánh với bài mẫu nhé. (Gắn Gemini API key ở Góc Phụ Huynh để AI nghe trực tiếp & chấm phát âm IPA!)`
      : `Đã đánh giá phần nói của con (${words.length} từ).`,
    scores: [
      { label: 'Độ đầy đủ ý', value: lengthScore, max: 5 },
      { label: 'Mạch lạc & nối câu', value: fluencyScore, max: 5 },
      { label: 'Từ vựng Flyers', value: vocabScore, max: 5 },
    ],
    corrections:
      hitConnectors.length === 0
        ? [
            {
              original: 'Câu còn hơi rời rạc',
              better: 'Thêm: "but", "because", "then", "finally"',
              reasonVi: 'Dùng từ nối giúp giám khảo Cambridge chấm điểm lưu loát cao hơn!',
            },
          ]
        : [],
    improvedAnswer: sampleAnswer,
    encouragementVi: 'Tuyệt vời! Luyện nói to rõ ràng mỗi ngày giúp con tự tin bước vào phòng thi Speaking!',
  };
}

/** Real Gemini AI evaluation for Flyers Writing Part 7 */
export async function evaluateWritingWithGemini(params: {
  apiKey: string;
  model?: string;
  story: string;
  prompt: string;
  minWords: number;
  keywords: string[];
  sampleAnswer: string;
}): Promise<AiFeedback> {
  const fallback = localEvaluateWriting(params.story, params.minWords, params.keywords, params.sampleAnswer);
  if (!params.apiKey.trim()) return fallback;

  const model = params.model?.trim() || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(params.apiKey.trim())}`;

  const instruction = `You are a warm, encouraging Cambridge A2 Flyers examiner helping a Vietnamese child (age 9-12).
Task prompt: ${params.prompt}
Suggested keywords: ${params.keywords.join(', ')}
Student's story: """${params.story}"""

Score strictly on Cambridge A2 Flyers Writing Part 7 (each criterion out of 5). Respond ONLY with valid JSON matching this exact structure:
{
  "shields": 4,
  "summaryVi": "Nhận xét tổng quan ngắn gọn, dễ hiểu bằng tiếng Việt cho bé",
  "scores": [
    { "label": "Nội dung 3 tranh", "value": 4, "max": 5 },
    { "label": "Từ vựng A2", "value": 4, "max": 5 },
    { "label": "Ngữ pháp & chính tả", "value": 3, "max": 5 }
  ],
  "corrections": [
    { "original": "cụm sai của bé", "better": "cách sửa chuẩn A2", "reasonVi": "giải thích ngắn dễ hiểu" }
  ],
  "improvedAnswer": "Phiên bản nâng cấp tự nhiên khoảng 25-40 từ giữ nguyên ý của bé",
  "encouragementVi": "Lời khen + 1 mẹo nhỏ để lần sau đạt 5 Khiên"
}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: instruction }] }],
        generationConfig: { temperature: 0.3, responseMimeType: 'application/json' },
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return parseAiFeedback(extractJsonBlock(text), fallback);
  } catch {
    return {
      ...fallback,
      summaryVi: `⚠️ Không gọi được Gemini API (kiểm tra lại API key hoặc mạng). Đây là kết quả chấm nhanh trên máy: ${fallback.summaryVi}`,
    };
  }
}

/** Real Gemini Multimodal AI evaluation for Flyers Speaking (accepts audio Blob + optional transcript!) */
export async function evaluateSpeakingWithGemini(params: {
  apiKey: string;
  model?: string;
  prompt: string;
  sampleAnswer: string;
  keyPhrases: string[];
  transcript: string;
  audioBlob?: Blob | null;
}): Promise<AiFeedback> {
  const fallback = localEvaluateSpeaking(
    params.transcript,
    params.keyPhrases,
    params.sampleAnswer,
    Boolean(params.audioBlob)
  );
  if (!params.apiKey.trim()) return fallback;

  const model = params.model?.trim() || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(params.apiKey.trim())}`;

  const promptText = `You are a friendly Cambridge A2 Flyers Speaking examiner coaching a Vietnamese child (age 9-12).
Speaking task: ${params.prompt}
Target phrases: ${params.keyPhrases.join(' | ')}
Optional speech-to-text transcript: "${params.transcript || '(Listen to the attached audio directly)'}"

Evaluate pronunciation clarity, vocabulary, grammar, and fluency out of 5. Point out up to 3 specific pronunciation (with simple IPA) or grammar tips. Respond ONLY with valid JSON:
{
  "shields": 4,
  "summaryVi": "Nhận xét chi tiết cách phát âm, độ trôi chảy và ý trả lời bằng tiếng Việt dễ thương",
  "scores": [
    { "label": "Phát âm & rõ chữ", "value": 4, "max": 5 },
    { label: "Từ vựng & cấu trúc", "value": 4, "max": 5 },
    { "label": "Trôi chảy & đầy đủ ý", "value": 4, "max": 5 }
  ],
  "corrections": [
    { "original": "từ/câu cần sửa", "better": "cách nói/phát âm đúng + /IPA/", "reasonVi": "mẹo ngắn dễ nhớ" }
  ],
  "improvedAnswer": "Bài nói mẫu tự nhiên A2 khoảng 2-4 câu",
  "encouragementVi": "Lời động viên ngắn để bé tự tin nói tiếp"
}`;

  const parts: Array<Record<string, unknown>> = [{ text: promptText }];
  if (params.audioBlob) {
    try {
      const b64 = await blobToBase64(params.audioBlob);
      parts.push({
        inlineData: {
          mimeType: params.audioBlob.type || 'audio/webm',
          data: b64,
        },
      });
    } catch {
      // Fallback to transcript only
    }
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: { temperature: 0.3, responseMimeType: 'application/json' },
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return parseAiFeedback(extractJsonBlock(text), fallback);
  } catch {
    return {
      ...fallback,
      summaryVi: `⚠️ Không gọi được Gemini API (kiểm tra key hoặc mạng). Kết quả chấm nhanh: ${fallback.summaryVi}`,
    };
  }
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
