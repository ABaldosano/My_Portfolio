// Run from the repo root: node patch-worker.js
const fs = require('fs');

const edits = {
  'worker/src/knowledge.js': [
    ['technical SEO specialist and systems and data analyst', 'Business Analyst and technical SEO\nspecialist'],
    ['On the systems side', 'On the business analysis side'],
    ['systems analysis and design, data analytics', 'business\nanalysis, data analytics'],
    ['remote analyst roles', 'remote Business Analyst roles'],
  ],
  'worker/src/index.js': [
    ['technical SEO and systems expertise', 'business analysis and technical\n   SEO expertise'],
    ['technical SEO and systems and data analysis', 'business analysis and technical SEO'],
  ],
};

const output = {};
const missing = [];
for (const [file, list] of Object.entries(edits)) {
  let text = fs.readFileSync(file, 'utf8');
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  for (const [from, to] of list) {
    const pattern = new RegExp(from.split(' ').join('\\s+'));
    if (!pattern.test(text)) missing.push(`${file}: ${from}`);
    text = text.replace(pattern, () => to.replace(/\n/g, eol));
  }
  output[file] = text;
}

if (missing.length) {
  console.error('Nothing changed. Not found:\n' + missing.join('\n'));
  process.exit(1);
}
for (const [file, text] of Object.entries(output)) fs.writeFileSync(file, text);
console.log('Updated ' + Object.keys(output).join(' and '));
