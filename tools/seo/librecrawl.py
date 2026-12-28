"""Send the public URL list only to a fresh local LibreCrawl instance."""
import json, os, re, sys, time
from pathlib import Path
import requests

def run(url_file):
    urls = Path(url_file).read_text().splitlines()
    if not 0<len(urls)<=500 or len(set(urls))!=len(urls) or any(
        not re.fullmatch(r'https://amerooo6\.github\.io/EnglishWithAmer/(?:[A-Za-z0-9_-]+/)*',u) for u in urls):
        raise ValueError('Invalid public library URL list')
    base='http://127.0.0.1:5000'
    session=requests.Session()
    session.trust_env=False
    response=session.get(base+'/',timeout=10,allow_redirects=False)
    if response.status_code!=200: raise RuntimeError('Use a fresh isolated local-mode instance')
    settings=json.loads(Path(__file__).with_name('librecrawl-settings.json').read_text())
    for endpoint,params in [('save_settings',settings),('start_crawl',{'mode':'list','urls':urls,'headless':False})]:
        result=session.post(base+'/api/'+endpoint,json=params,timeout=20,allow_redirects=False)
        if result.status_code!=200 or not result.json().get('success'):
            raise RuntimeError('LibreCrawl did not accept '+endpoint)
    print('Accepted by local LibreCrawl:',len(urls),'pages')
    for attempt in range(120):
        time.sleep(5)
        status=session.get(base+'/api/crawl_status?stats_only=1',timeout=10,allow_redirects=False).json()
        state=status.get('status')
        count=status.get('stats',{}).get('crawled',0)
        if attempt%6==0: print('LibreCrawl:',state,count,'of',len(urls),flush=True)
        if state in ('error','stopped','demo_stopped') or (state=='idle' and attempt>3):
            raise RuntimeError('Incomplete crawl: '+str(state))
        if state in ('completed','finished'):
            snapshot=session.get(base+'/api/crawl_status',timeout=30,allow_redirects=False).json()
            rows=snapshot.get('urls',[])
            codes={row.get('url'):row.get('status_code') for row in rows}
            failed=[url for url in urls if str(codes.get(url))!='200']
            report=f"LibreCrawl returned HTTP 200 for {len(urls)-len(failed)}/{len(urls)} public pages."
            print(report)
            if os.environ.get('GITHUB_STEP_SUMMARY'):
                with open(os.environ['GITHUB_STEP_SUMMARY'],'a') as out:
                    print('\n'+report,file=out)
            if failed:
                print('Review:',[(u,codes.get(u)) for u in failed[:12]])
                raise RuntimeError('Missing or non-200 pages')
            return
    raise TimeoutError('No completion signal after ten minutes')

if __name__=='__main__': run(sys.argv[1])
