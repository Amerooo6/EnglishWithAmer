"""Send the public URL list only to a fresh local LibreCrawl instance."""
import json, re, sys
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
    print('Status at',base+'/api/crawl_status?stats_only=1')
    import time
    for _ in range(120):
        time.sleep(5)
        status=session.get(base+'/api/crawl_status?stats_only=1',timeout=10,allow_redirects=False).json()
        if status.get('status') in ('completed','finished','stopped','error'):
            print('LibreCrawl',status['status'],status.get('stats',{}))
            if status['status'] in ('error','stopped'): raise RuntimeError('Incomplete crawl')
            return
    raise TimeoutError('No completion signal after ten minutes')

if __name__=='__main__': run(sys.argv[1])
