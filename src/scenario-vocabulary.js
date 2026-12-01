import { THEME_CONFIGS } from "../theme-learning.js?v=2.28";
import { buildThemeCatalog } from "./theme-overview.js?v=1.21";
import { totalLearnedWordSet } from "./total-word-library.js?v=1.10";
import { FIRST_MEETING_VOCABULARY } from "../data/scenarios.js?v=1.12";
import { dialogueWords, normalizeWord } from "./dialogue-words.js?v=1.0";
export { FIRST_MEETING_VOCABULARY, dialogueWords, normalizeWord };
export function knownScenarioWords(storage, learnedWords = [], suffix = "") {
  const known = totalLearnedWordSet(storage, buildThemeCatalog(THEME_CONFIGS), { suffix });
  for (const word of learnedWords) if (typeof word === "string") known.add(normalizeWord(word));
  return known;
}
export function collectScenarioVocabulary(scenarios, known = new Set()) {
  const entries = new Map();
  for (const scenario of scenarios) {
    for (const item of scenario.vocabulary || []) {
      const key = normalizeWord(item.word);
      if (!key) continue;
      const sources = scenario.lines.filter((line) => dialogueWords(line.text).includes(key)).map((line) => ({ scenarioId: scenario.id, title: scenario.chineseTitle || scenario.title, text: line.text }));
      if (!entries.has(key)) entries.set(key, { ...item, word: key, learned: known.has(key), sources: [] });
      entries.get(key).sources.push(...sources);
    }
  }
  return [...entries.values()];
}

// Catalog order is the authored addition order, independent of learning progress.
export function collectNewScenarioVocabulary(scenarios, scenarioId, known = new Set()) {
  const index = scenarios.findIndex((scenario) => scenario.id === scenarioId);
  if (index < 0) return [];
  const earlierWords = new Set(scenarios.slice(0, index).flatMap((scenario) =>
    (scenario.vocabulary || []).map((item) => normalizeWord(item.word))));
  return collectScenarioVocabulary([scenarios[index]], known)
    .filter((item) => !earlierWords.has(item.word));
}
