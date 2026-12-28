const home = 'https://amerooo6.github.io/EnglishWithAmer/';
const pages = ['', 'top-goal-1/', 'top-goal-2/', 'top-goal-3/',
  'top-goal-3/grammar/', 'resources/top-goal-3-page-24/'];
module.exports = {ci:{
  collect: {
    url: pages.map(p=>home+p),
    numberOfRuns: 3,
    settings: {onlyCategories:['performance','seo','accessibility','best-practices'],
      blockedUrlPatterns: ['*youtube-nocookie.com/*','*youtube.com/*','*googlevideo.com/*']}
  },
  assert: {assertions: {
    'categories:seo': ['warn',{minScore:0.9}],
    'categories:accessibility': ['warn',{minScore:0.9}],
    'categories:performance': ['warn',{minScore:0.75}],
    'document-title': 'error', 'is-crawlable': 'error'
  }},
  upload: {target:'filesystem',outputDir:'./lhci-local'}
}};
