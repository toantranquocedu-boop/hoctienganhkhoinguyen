import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd(), 'src');

// Load TS exam/vocab/scoring files via Vite-free regex/dynamic checks by bundling with esbuild (bundled in Vite!)
import('vite').then(async ({ build }) => {
  console.log('🧪 Flyers Quest Automated Test Suite');
  console.log('-----------------------------------');

  // 1. Check all critical source files exist
  const requiredFiles = [
    'data/exams-listening.ts',
    'data/exams-rw.ts',
    'data/exams-speaking.ts',
    'data/exams-expansion.ts',
    'data/exams-mock.ts',
    'data/vocabulary.ts',
    'utils/scoring.ts',
    'utils/aiCoach.ts',
    'utils/storage.ts',
    'components/PlanetArt.tsx',
    'components/SceneIllustration.tsx',
    'components/ExtraGames.tsx',
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing file: ${rel}`);
  }
  console.log(`✅ All ${requiredFiles.length} core modules present.`);

  // 2. Check no spoiler hints remain (F-R-O-S-T, B-A-K-E-R, C-R-O-W-N)
  const dataDir = path.join(root, 'data');
  for (const file of fs.readdirSync(dataDir)) {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
    assert.ok(!content.includes('F-R-O-S-T') || content.includes("text: 'Of course!"), `Spoiler hint found in ${file}`);
    // Ensure hint fields don't contain hyphenated spelled answers
    const hintMatches = [...content.matchAll(/hint:\s*'([^']+)'/g)].map((m) => m[1]);
    for (const h of hintMatches) {
      assert.ok(!/[A-Z]-[A-Z]-[A-Z]/.test(h), `Spoiler spelling hint detected: "${h}" in ${file}`);
    }
    assert.ok(!content.includes('🪙'), `Unsupported coin emoji found in ${file}`);
  }
  console.log('✅ Zero spoiler spelling hints & zero missing-glyph coin emojis in data files.');

  // 3. Verify no duplicate question IDs, valid Word Bank matches, valid Dialogue A-G, valid MCQ answers
  const esbuildRes = await build({
    logLevel: 'silent',
    build: {
      write: false,
      ssr: path.join(root, 'data/exams-mock.ts'),
      rollupOptions: { output: { format: 'esm' } },
    },
  });
  const out = Array.isArray(esbuildRes) ? esbuildRes[0].output[0].code : esbuildRes.output[0].code;
  const modPath = path.resolve(process.cwd(), '.tmp-test-exams.mjs');
  fs.writeFileSync(modPath, out, 'utf8');
  const { ALL_EXAMS } = await import(`file://${modPath.replace(/\\/g, '/')}`);
  fs.unlinkSync(modPath);

  const seenExamIds = new Set();
  const seenPartIds = new Set();
  const seenQuestionIds = new Set();
  let totalQuestions = 0;

  for (const exam of ALL_EXAMS) {
    assert.ok(!seenExamIds.has(exam.id), `Duplicate exam id: ${exam.id}`);
    seenExamIds.add(exam.id);
    assert.ok(exam.parts.length > 0, `Exam ${exam.id} has 0 parts`);

    for (const part of exam.parts) {
      // Allow mock exam to reuse parts from primary exams
      if (exam.id !== 'flyers-mock-1') {
        assert.ok(!seenPartIds.has(part.id), `Duplicate part id: ${part.id}`);
        seenPartIds.add(part.id);
      }
      assert.ok(part.questions.length > 0, `Part ${part.id} has 0 questions`);

      for (const q of part.questions) {
        if (exam.id !== 'flyers-mock-1') {
          assert.ok(!seenQuestionIds.has(q.id), `Duplicate question id: ${q.id}`);
          seenQuestionIds.add(q.id);
          totalQuestions += 1;
        }
        assert.ok(q.explanationVi && q.explanationVi.trim().length > 4, `Missing Vietnamese explanation for ${q.id}`);

        if (q.kind === 'mcq') {
          assert.ok(q.options.some((o) => o.id === q.correctAnswer), `MCQ answer "${q.correctAnswer}" not in options for ${q.id}`);
        }
        if (q.kind === 'word-match') {
          assert.ok(Array.isArray(part.wordBank), `word-match missing wordBank in ${part.id}`);
          assert.ok(part.wordBank.includes(q.correctAnswer), `word-match answer "${q.correctAnswer}" missing from wordBank in ${part.id}`);
          if (part.exampleAnswer) {
            assert.notEqual(
              q.correctAnswer.toLowerCase(),
              part.exampleAnswer.toLowerCase(),
              `Question ${q.id} collides with exampleAnswer "${part.exampleAnswer}"`
            );
          }
        }
        if (q.kind === 'dialogue-match') {
          assert.ok(Array.isArray(part.dialogueOptions), `dialogue-match missing dialogueOptions in ${part.id}`);
          assert.ok(
            part.dialogueOptions.some((d) => d.id === q.correctAnswer),
            `dialogue-match answer "${q.correctAnswer}" not in A-G options for ${q.id}`
          );
        }
      }
      if (part.extraTitleQuestion && exam.id !== 'flyers-mock-1') {
        totalQuestions += 1;
        assert.ok(
          part.extraTitleQuestion.options.some((o) => o.id === part.extraTitleQuestion.correctAnswer),
          `Extra title question invalid answer in ${part.id}`
        );
      }
    }
  }
  console.log(`✅ Exam Integrity PASS: ${ALL_EXAMS.length} exams, ${seenPartIds.size} unique parts, ${totalQuestions} unique questions verified.`);

  // 4. Verify scoring & Cambridge Shield math
  const scoringRes = await build({
    logLevel: 'silent',
    build: {
      write: false,
      ssr: path.join(root, 'utils/scoring.ts'),
      rollupOptions: { output: { format: 'esm' } },
    },
  });
  const sOut = Array.isArray(scoringRes) ? scoringRes[0].output[0].code : scoringRes.output[0].code;
  const sPath = path.resolve(process.cwd(), '.tmp-test-scoring.mjs');
  fs.writeFileSync(sPath, sOut, 'utf8');
  const { percentageToShields, isQuestionCorrect, normalizeAnswer } = await import(`file://${sPath.replace(/\\/g, '/')}`);
  fs.unlinkSync(sPath);

  assert.equal(percentageToShields(95), 5);
  assert.equal(percentageToShields(75), 4);
  assert.equal(percentageToShields(60), 3);
  assert.equal(percentageToShields(40), 2);
  assert.equal(percentageToShields(10), 1);
  assert.equal(normalizeAnswer('  Thursday! '), 'thursday');
  assert.equal(
    isQuestionCorrect({ id: 't1', number: 1, kind: 'gap-fill', prompt: '', correctAnswer: '8:30', acceptedAnswers: ['half past eight'], explanationVi: '', explanationEn: '' }, 'Half past eight'),
    true
  );
  assert.equal(
    isQuestionCorrect({ id: 't2', number: 1, kind: 'colour-item', prompt: '', targetObjectId: 'fridge', targetObjectLabel: '', correctColour: 'blue', correctAnswer: 'blue', explanationVi: '', explanationEn: '' }, 'blue'),
    true
  );
  console.log('✅ Scoring & Cambridge Shield calculation PASS.');

  // 5. Verify Vocabulary Bank size & uniqueness
  const vocabRes = await build({
    logLevel: 'silent',
    build: {
      write: false,
      ssr: path.join(root, 'data/vocabulary.ts'),
      rollupOptions: { output: { format: 'esm' } },
    },
  });
  const vOut = Array.isArray(vocabRes) ? vocabRes[0].output[0].code : vocabRes.output[0].code;
  const vPath = path.resolve(process.cwd(), '.tmp-test-vocab.mjs');
  fs.writeFileSync(vPath, vOut, 'utf8');
  const { FLYERS_VOCAB } = await import(`file://${vPath.replace(/\\/g, '/')}`);
  fs.unlinkSync(vPath);

  const vIds = new Set();
  for (const v of FLYERS_VOCAB) {
    assert.ok(!vIds.has(v.id), `Duplicate vocab id: ${v.id}`);
    vIds.add(v.id);
    assert.ok(v.word && v.meaningVi && v.example, `Incomplete vocab entry: ${v.id}`);
  }
  assert.ok(FLYERS_VOCAB.length >= 150, `Expected >=150 vocab items, got ${FLYERS_VOCAB.length}`);
  console.log(`✅ Vocabulary Bank PASS: ${FLYERS_VOCAB.length} unique Cambridge A2 Flyers words verified.`);

  // 6. Verify R&W Test 1 & Test 2 counts
  const rw1 = ALL_EXAMS.find((e) => e.id === 'flyers-rw-1');
  const rw2 = ALL_EXAMS.find((e) => e.id === 'flyers-rw-3');
  const l3 = ALL_EXAMS.find((e) => e.id === 'flyers-listening-3');
  assert.equal(rw1.parts.length, 7, 'R&W #1 must have 7 parts');
  assert.equal(rw1.parts[0].questions.length, 10, 'R&W #1 Part 1 must have 10 defs');
  assert.equal(rw1.parts[0].wordBank.length, 15, 'R&W #1 Part 1 must have 15 words');
  assert.equal(rw2.parts.length, 7, 'R&W #2 must have 7 parts');
  assert.equal(rw2.parts[0].questions.length, 10, 'R&W #2 Part 1 must have 10 defs');
  assert.equal(rw2.parts[0].wordBank.length, 15, 'R&W #2 Part 1 must have 15 words');
  const l3Count = l3.parts.reduce((s, p) => s + p.questions.length, 0);
  assert.equal(l3Count, 25, 'Listening #3 must have exact 25 questions');
  console.log('✅ Official Cambridge Flyers Question Counts PASS (L3=25q, RW1=7 parts 10/15, RW2=7 parts 10/15).');

  console.log('-----------------------------------');
  console.log('🎉 ALL AUTOMATED TESTS PASSED!');
}).catch((err) => {
  console.error('❌ TEST FAILED:', err);
  process.exit(1);
});
