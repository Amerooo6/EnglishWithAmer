const fs = require('node:fs');
const {url: expected, numberOfRuns} = require('./lighthouserc.cjs').ci.collect;
const runs = new Map(expected.map(url => [url, []]));
const categories = ['seo', 'performance', 'accessibility', 'best-practices'];
const metrics = ['largest-contentful-paint', 'cumulative-layout-shift','total-blocking-time'];
for (const file of fs.readdirSync('.lighthouseci').filter(f => /^lhr-.*\.json$/.test(f))) {
  const data = JSON.parse(fs.readFileSync('.lighthouseci/'+file, 'utf8'));
  const url = data.finalDisplayedUrl || data.finalUrl;
  if (data.runtimeError || !runs.has(url)) throw Error('Unexpected page or incomplete run');
  const scores = categories.map(c => data.categories[c]?.score);
  const timings = metrics.map(m => data.audits[m]?.numericValue);
  const values = scores.concat(timings);
  if (!values.every(Number.isFinite)) throw Error('Missing Lighthouse measure on '+url);
  runs.get(url).push(values);
}

const rows = [];
for (const [url, samples] of runs) {
  if (samples.length !== numberOfRuns) throw Error('Unexpected run count on '+url);
  const midpoint = Math.floor(numberOfRuns / 2);
  const median = samples[0].map((_,i) => samples.map(s => s[i]).sort((a,b) => a-b)[midpoint]);
  const scores = median.slice(0,4).map(x => Math.round(100*x));
  const details = [(median[4]/1000).toFixed(2), median[5].toFixed(3), Math.round(median[6])];
  const range = samples.map(s => Math.round(100*s[1]));
  rows.push('| '+[new URL(url).pathname,...scores,...details,Math.min(...range)+'–'+Math.max(...range)].join(' | ')+' |');
  console.log(rows.at(-1));
}
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,
  '### Mobile Lighthouse medians ('+numberOfRuns+' lab runs per page, players excluded)\n'+
  '| Page | SEO | Performance | Accessibility | Best practices | LCP (s) | CLS | TBT (ms) | Performance range |\n'+
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|\n'+rows.join('\n')+'\n');
