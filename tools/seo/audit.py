"""EnglishWithAmer public pages only. No student accounts or API keys required."""
import argparse
import collections
import hashlib
import json
import re
import sys
import tempfile
import time
from pathlib import Path
from urllib.request import urlopen, Request

import advertools as adv
from bs4 import BeautifulSoup

ROOT = 'https://amerooo6.github.io/EnglishWithAmer/'
PREVIEWS = {
    'resources/top-goal-1-page-22/': 'zN0sS_A3yXU',
    'resources/top-goal-1-page-24/': 'xoo0myEfk0k',
    'resources/top-goal-2-page-22/': 'K-yAhH9Y4Wo',
    'resources/top-goal-2-page-24/': 'y_QmvytT9L0',
    'resources/top-goal-3-page-22/': 'YaKno3uMdQY',
    'resources/top-goal-3-page-24/': 'JC3zB5gR3ag',
}
SOURCES = json.loads(Path(__file__).with_name('sources.json').read_text())
parser = argparse.ArgumentParser()
parser.add_argument('--local', type=Path, help='Built Hugo directory instead of production')
parser.add_argument('--tools', type=Path, required=True, help='Separate clean audit dependency directory')
parser.add_argument('--out', type=Path, required=True)
args = parser.parse_args()
args.out.mkdir(parents=True,exist_ok=True)

def download(url):
    with urlopen(Request(url,headers={'User-Agent':'EnglishWithAmer-Site-Check/1.0'}),timeout=25) as response:
        if response.url != url:
            raise ValueError('Unexpected redirect: ' + url)
        blob = response.read(4_000_001)
        if len(blob)>4_000_000:
            raise ValueError('Unexpected download size')
        return blob

for name in ['claude','geo']:
    spec = SOURCES[name]
    scripts = args.tools/name/'scripts'
    scripts.mkdir(parents=True,exist_ok=True)
    for filename,expected in spec['scripts'].items():
        path = scripts/filename
        if not path.is_file():
            url = 'https://raw.githubusercontent.com/{}/{}/scripts/{}'.format(spec['repository'],spec['revision'],filename)
            path.write_bytes(download(url))
        if hashlib.sha256(path.read_bytes()).hexdigest()!=expected:
            raise ValueError('Unverified dependency: '+filename)
    sys.path.insert(0,str(scripts.resolve()))
from page_checks import run_checks
from citability_scorer import score_passage

def read(path):
    if args.local:
        return (args.local/path/('index.html' if not path or path.endswith('/') else '')).read_bytes()
    time.sleep(0.5)
    return download(ROOT+path)

with tempfile.TemporaryDirectory() as tmp:
    xml=Path(tmp)/'map.xml'
    xml.write_bytes(read('sitemap.xml'))
    df=adv.sitemap_to_df(xml.resolve().as_uri(), recursive=False)
urls=df['loc'].tolist()
if not urls or len(set(urls))!=len(urls) or len(urls)>500:
    raise ValueError('Unexpected sitemap count or duplicates')
for url in urls:
    if not url.startswith(ROOT) or not re.fullmatch(r'(?:[A-Za-z0-9_-]+/)*',url[len(ROOT):]):
        raise ValueError('Unexpected sitemap location '+url)
if sorted(urls)!=sorted(read('sitemap-pages.txt').decode().splitlines()):
    raise ValueError('XML and text sitemap differ')
(args.out/'librecrawl-urls.txt').write_text(''.join(u+'\n' for u in urls))
issues=collections.Counter()
titles=collections.defaultdict(list)
reports={}
fragments=[]
checked_previews=set()
bad=[]
for u in urls:
    path=u[len(ROOT):]
    try:
        html=read(path).decode('utf-8')
        result=run_checks(html,u)
        facts=result['facts']
        titles[facts['title']].append(path)
        codes=[f['id'] for f in result['findings']]
        issues.update(codes)
        reports[path]={'warnings':codes,'headings':facts['h1_count'],'title_length':facts['title_length']}
        if facts['canonical']!=u or not facts['title'] or facts['jsonld_invalid'] or 'noindex' in str(facts['meta_robots']).lower():
            bad.append(path or '/')
        if path in PREVIEWS:
            doc=BeautifulSoup(html,'html.parser')
            img=doc.select_one('meta[property="og:image"]')['content']
            expected=ROOT+'previews/'+path.split('/')[1]+'_hu_'
            if (not img.startswith(expected) or not re.fullmatch('[a-zA-Z0-9_-]+[.]jpg',img[len(expected):])
                    or img!=doc.select_one('meta[name="twitter:image"]')['content']
                    or not doc.select_one('iframe[src*="/embed/'+PREVIEWS[path]+'"]')
                    or not read(img[len(ROOT):]).startswith(b'\xff\xd8\xff')):
                raise ValueError('Check the lesson image or video')
            checked_previews.add(path)
            print('Verified share image and player:',path,img,flush=True)
        if path.endswith('/reading/'):
            doc=BeautifulSoup(html,'html.parser')
            for block in doc.select('.example-block[lang=en]'):
                text=block.get_text(' ',strip=True)
                if text and not re.search(r'[\u0600-\u06ff]',text):
                    signals=score_passage(text)
                    fragments.append({'page':path,'words':signals['word_count'],'structure':signals['breakdown']['structural_readability']})
    except Exception as e:
        if (path or '/') not in bad: bad.append(path or '/')
        reports[path]={'error':type(e).__name__}
bad.extend(sorted(set(PREVIEWS)-checked_previews-set(bad)))
summary={'pages':len(urls),'videos':int(df['video_player_loc'].notna().sum()),
         'verified_share_images':len(checked_previews),
         'duplicate_titles':[p for p in titles.values() if len(p)>1],
         'warnings':dict(issues),'errors':bad,'reading_passages':len(fragments)}
print(json.dumps(summary,ensure_ascii=False,indent=2))
for path, details in reports.items():
    # List specific, actionable warnings in the run log. Short video text and
    # the published repository's case-sensitive prefix are reviewed separately.
    review = [code for code in details.get('warnings',[]) if code not in ('thin-content','url-uppercase')]
    if review or details.get('error'):
        print(ROOT+path, details.get('error') or ', '.join(review), details.get('title_length',''))
(args.out/'report.json').write_text(json.dumps({'summary':summary,'by_path':reports,'english_passages':fragments},ensure_ascii=False,indent=2))
if bad or len(fragments)<12:
    raise SystemExit('Review the affected pages or reading exercises.')
