'use strict';
const fs = require('node:fs');
const path = require('node:path');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const rows = fs.readFileSync(path.join(__dirname, 'data/questions.tsv'), 'utf8')
  .trim().split(/\r?\n/).slice(1).map((line, index) => {
    const fields = line.split('\t');
    if (fields.length !== 8) throw new Error(`Câu ${index + 1}: cần đúng 8 cột.`);
    const [level, topic, sentence, answer, wrong1, wrong2, wrong3, explanation] = fields;
    const choices = [answer, wrong1, wrong2, wrong3];
    if (!LEVELS.includes(level) || !topic || sentence.split('____').length !== 2
      || !explanation || choices.some(x => !x.trim())
      || new Set(choices.map(x => x.toLowerCase())).size !== 4) {
      throw new Error(`Câu ${index + 1} không hợp lệ.`);
    }
    return { id: `grammar-${String(index + 1).padStart(3, '0')}`, level, topic, sentence, answer, choices, explanation };
  });
if (rows.length < 2 || new Set(rows.map(q => q.sentence.toLowerCase())).size !== rows.length) throw new Error('Ngân hàng câu hỏi thiếu hoặc bị trùng.');
const bank = Object.fromEntries(LEVELS.map(level => [level, rows.filter(q => q.level === level)]));
const stats = { total: rows.length, byLevel: Object.fromEntries(LEVELS.map(level => [level, bank[level].length])) };
function shuffle(items, random = Math.random) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function withChoices(question, random = Math.random) {
  const { choices, ...rest } = question;
  const options = shuffle(choices, random);
  return { ...rest, options, correctOption: 'ABCD'[options.indexOf(question.answer)], completed: question.sentence.replace('____', () => question.answer) };
}
function createDeck(random = Math.random) {
  let deck, at;
  function reset() { deck = shuffle(rows, random); at = 0; }
  function draw(previousId) {
    if (at === deck.length) reset();
    if (at === 0 && deck[0].id === previousId) [deck[0], deck[1]] = [deck[1], deck[0]];
    return withChoices(deck[at++], random);
  }
  reset();
  return { reset, draw };
}
module.exports = { LEVELS, bank, stats, withChoices, createDeck };
