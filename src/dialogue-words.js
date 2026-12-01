export const normalizeWord = (value) => String(value || "").trim().toLowerCase().replaceAll("’", "'");

const CONTRACTIONS = Object.freeze({
  "i'm": ["i", "am"], "you're": ["you", "are"], "we're": ["we", "are"], "they're": ["they", "are"],
  "it's": ["it", "is"], "he's": ["he", "is"], "she's": ["she", "is"], "don't": ["do", "not"],
  "can't": ["can", "not"], "i've": ["i", "have"], "i'll": ["i", "will"], "let's": ["let", "us"],
  "here's": ["here", "is"], "where's": ["where", "is"], "dinner's": ["dinner", "is"], "one's": ["one", "is"],
});

export function dialogueWords(text, names = []) {
  const excluded = new Set(names.map(normalizeWord));
  const words = normalizeWord(text).replace(/\/[a-z]+\//g, " ").match(/[a-z]+(?:'[a-z]+)*/g) || [];
  return [...new Set(words.flatMap(word => Object.hasOwn(CONTRACTIONS, word) ? CONTRACTIONS[word] : [word])
    .filter(word => !excluded.has(word)))];
}
