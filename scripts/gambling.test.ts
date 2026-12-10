import { describe, expect, test } from 'bun:test';
import { thrillSynonyms, scoreSynonyms, modalsPractice, vocabularyActivities, lotteryReading } from '../src/data/gamblingData';

describe('gambling lesson answer keys', () => {
  test('every synonym answer is one of its options and scoring counts correct choices', () => {
    expect(thrillSynonyms).toHaveLength(15);
    for (const s of thrillSynonyms) expect(s.options).toContain(s.answer);
    expect(scoreSynonyms({})).toBe(0);
    expect(scoreSynonyms({ 1: 'discernment', 2: 'implied', 8: 'have a go at' })).toBe(2);
    expect(scoreSynonyms(Object.fromEntries(thrillSynonyms.map((s) => [s.n, s.answer])))).toBe(15);
  });

  test('multiple-choice keys point at a real option and gap prompts have one gap', () => {
    for (const a of [...modalsPractice, ...vocabularyActivities, ...lotteryReading]) {
      for (const q of a.mcq ?? []) expect(q.answerIndex).toBeLessThan(q.options.length);
      for (const b of a.blanks ?? []) expect(b.prompt.split('___').length).toBe(2);
    }
  });

  test('modals key matches the book-style rules', () => {
    const choose = modalsPractice[0].mcq!;
    expect(choose[1].options[choose[1].answerIndex]).toBe('would');
    expect(choose[4].options[choose[4].answerIndex]).toBe('should');
  });
});
