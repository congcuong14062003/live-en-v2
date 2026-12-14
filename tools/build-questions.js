'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const targets = { A1: 334, A2: 334, B1: 333, B2: 333, C1: 333, C2: 333 };
const header = 'level\ttopic\tsentence\tanswer\twrong1\twrong2\twrong3\texplanation';
const core = fs.readFileSync(path.join(root, 'data/questions-core.tsv'), 'utf8').trim().split(/\r?\n/).slice(1).map(line => line.split('\t'));
const result = core.map(row => row.slice());
const seen = new Set(core.map(row => row[2].toLowerCase()));
const families = [];
for (const level of levels) {
  let remaining = targets[level] - core.filter(row => row[0] === level).length;
  const pendingFamilies = [];
  function add(topic, choicesText, explanation, framesText, contextsText) {
    const choices = choicesText.split('|'), frames = framesText.split('|'), contexts = contextsText.split('|');
    if (choices.length !== 4 || frames.length !== 3 || contexts.length !== 5) throw new Error(`${level}/${topic}: cần 4 lựa chọn, 3 khung, 5 ngữ cảnh.`);
    const candidates = [];
    // Alternate sentence structures within each group of lexical contexts.
    for (const context of contexts) for (const frame of frames) {
      const slots = context.split('~');
      const sentence = frame.replace(/\{(\d*)\}/g, (_, index) => {
        const value = slots[Number(index || 0)];
        if (value === undefined) throw new Error(`${level}/${topic}: thiếu ngữ cảnh ${index}`);
        return value;
      });
      if (seen.has(sentence.toLowerCase())) throw new Error(`Câu bị trùng: ${sentence}`);
      seen.add(sentence.toLowerCase());
      candidates.push([level, topic, sentence, ...choices, explanation]);
    }
    const family = { level, topic, added: 0, frames, contexts: contexts.length };
    families.push(family); pendingFamilies.push({ family, candidates });
  }
  require(`./grammar/${level}.js`)(add);
  // Spread the quota over every topic instead of dropping the topics at the end.
  for (let index = 0; index < 15 && remaining > 0; index++) for (const entry of pendingFamilies) {
    if (!remaining) break;
    result.push(entry.candidates[index]); entry.family.added++; remaining--;
  }
  if (remaining !== 0) throw new Error(`${level}: còn thiếu ${remaining} câu.`);
}
for (const [index, row] of result.entries()) {
  const [level, topic, sentence, answer, ...rest] = row;
  const choices = [answer, ...rest.slice(0, 3)], explanation = rest[3];
  if (row.length !== 8 || !levels.includes(level) || !topic || sentence.split('____').length !== 2
    || sentence.length > 120 || explanation.length > 150 || /[{}]/.test(sentence)
    || row.some(value => !value || value !== value.trim() || /[\r\n\t]/.test(value) || value !== value.normalize('NFC'))
    || choices.some(value => value.length > 18) || new Set(choices.map(value => value.toLowerCase())).size !== 4) {
    throw new Error(`Câu ${index + 1} không hợp lệ: ${JSON.stringify(row)}`);
  }
}
if (result.length !== 2000) throw new Error(`Phải có đúng 2.000 câu, hiện có ${result.length}.`);
const manifest = {
  total: result.length, core: core.length, additions: result.length - core.length,
  byLevel: Object.fromEntries(levels.map(level => [level, result.filter(row => row[0] === level).length])),
  topics: [...new Set(result.map(row => row[1]))].sort((a, b) => a.localeCompare(b, 'vi')),
  families,
};
const outputs = {
  'data/questions.tsv': header + '\n' + result.map(row => row.join('\t')).join('\n') + '\n',
  'data/question-bank-manifest.json': JSON.stringify(manifest, null, 2) + '\n',
};
for (const [name, text] of Object.entries(outputs)) {
  const file = path.join(root, name);
  if (process.argv.includes('--check')) {
    if (fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') !== text) throw new Error(`${name} không khớp nguồn biên soạn.`);
  } else fs.writeFileSync(file, text);
}
console.log(JSON.stringify({ total: manifest.total, byLevel: manifest.byLevel, topics: manifest.topics.length, families: families.length }));
