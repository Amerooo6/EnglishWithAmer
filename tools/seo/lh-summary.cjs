const fs=require('node:fs');
const expected = require('./lighthouserc.cjs').ci.collect.url;
const rows = [];
for(const file of fs.readdirSync('.lighthouseci').filter(f=>/^lhr-.*\.json$/.test(f))){
  const data=JSON.parse(fs.readFileSync('.lighthouseci/'+file,'utf8'));
  if(data.runtimeError || !expected.includes(data.finalDisplayedUrl||data.finalUrl))throw Error('Unexpected page or incomplete run');
  const categories = ['seo','performance','accessibility','best-practices'];
  const scores=categories.map(c=>data.categories[c]?.score);
  if (scores.some(x=>typeof x!=='number')) throw Error('Missing Lighthouse category');
  rows.push('| '+new URL(data.finalDisplayedUrl||data.finalUrl).pathname+' | '+scores.map(x=>Math.round(100*x)).join(' | ')+' |');
  console.log(rows.at(-1));
}
if (rows.length!==expected.length) throw Error('Missing pages');
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,
  '### Lighthouse mobile sample, video players excluded\n| Page | SEO | Performance | Accessibility | Best practices |\n|---|---:|---:|---:|---:|\n'+rows.sort().join('\n')+'\n');
