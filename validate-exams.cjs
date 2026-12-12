'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = __dirname;
const context = vm.createContext({ window: {} });
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const [, file] of html.matchAll(/<script[^>]+src=["'](?:\.\/)?(data-exams-[^"']+\.js)["']/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, {filename: file});
}
const exams = [...context.window.VSTEP_EXAMS_B2, ...context.window.VSTEP_EXAMS_C1];
const issues = [];
const seen = new Map();
let listening = 0, reading = 0, writing = 0, speaking = 0;
function unique(value, location) {
  const key = value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  if (seen.has(key)) issues.push(location + ' duplicates ' + seen.get(key));
  else seen.set(key, location);
}
for (const level of ['B2','C1']) {
  if (exams.filter(e => e.level === level).length !== 5) issues.push(level + ' exam count');
}
for (const exam of exams) {
  const check = (condition, message) => { if (!condition) issues.push(exam.id + ' ' + message); };
  const passages = [exam.reading].flat();
  const recordings = exam.listening.flatMap(p => p.recordings);
  const lq = recordings.flatMap(r => r.questions);
  const rq = passages.flatMap(p => p.questions);
  const wordCount = passages.reduce((sum,p) => {
    const plain = p.passageHtml.replace(/<[^>]+>/g,' ').replace(/\[\d+\]/g,' ');
    unique(plain, exam.id + ' ' + p.title);
    return sum + (plain.match(/[A-Za-z0-9]+(?:['’–-][A-Za-z0-9]+)*/g) || []).length;
  },0);
  const structure = exam.listening.map(p => p.recordings.map(r => r.questions.length).join(',')).join('/');
  check(structure === '1,1,1,1,1,1,1,1/4,4,4/5,5,5','listening structure ' + structure);
  check(passages.length === 4 && passages.every(p => p.questions.length === 10),'reading structure');
  check(wordCount >= 1900 && wordCount <= 2050,'reading length ' + wordCount);
  check(exam.writing.task1 && exam.writing.task2,'writing');
  check(exam.speaking.part1 && exam.speaking.part2 && exam.speaking.part3,'speaking');
  check(new Set(lq.map(q=>q.qNum)).size===lq.length,'duplicate listening storage key');
  check(new Set(rq.map(q=>q.id)).size===rq.length,'duplicate reading storage key');
  for (const passage of passages) {
    const marks = new Set([...passage.passageHtml.matchAll(/data-ev=["']([^"']+)["']/g)].map(match=>match[1]));
    for (const q of passage.questions) check(marks.has(q.evidenceId),'missing evidence ' + q.id);
  }
  for (const rec of recordings) {
    check(rec.lines.length && rec.lines.every(line => line.en?.trim() && line.vi?.trim()),'transcript ' + rec.id);
    unique(rec.lines.map(line => line.en).join(' '), exam.id + ' ' + rec.id);
  }
  for (const q of [...lq,...rq]) {
    unique(q.stem,exam.id + ' ' + q.stem);
    check(q.options.length === 4 && new Set(q.options.map(o=>o.trim().toLowerCase())).size === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 && q.explainVi?.trim(),'invalid item ' + q.stem);
  }
  writing += Object.keys(exam.writing).filter(k => /^task\d+$/.test(k)).length;
  speaking += Object.keys(exam.speaking).filter(k => /^part\d+$/.test(k)).length;
  listening += lq.length;
  reading += rq.length;
  console.log(exam.id, lq.length, rq.length, wordCount);
}
if (writing !== 20 || speaking !== 30) issues.push('writing/speaking total');
console.log({listening, reading, writing, speaking, issues: issues.length});
for (const issue of issues) console.error(issue);
process.exitCode = issues.length ? 1 : 0;
