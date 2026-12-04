import asyncio, hashlib, json, math, re, urllib.request, shutil
from pathlib import Path
import fitz
from playwright.async_api import async_playwright

ROOT=Path.cwd()
TMP=ROOT/'tmp/pdfs'
ASSETS=ROOT
PUBLIC='https://biliion-star.github.io/kim-ujoong-portfolio/'
OUTPUT=ROOT/'output/pdf/Kim_Ujoong_Wadiz_Portfolio.pdf'

def prepare():
    TMP.mkdir(parents=True,exist_ok=True)
    OUTPUT.parent.mkdir(parents=True,exist_ok=True)
    source=(ROOT/'index.html').read_text()
    assert '김우중 알아보기' in source, 'Expected latest cover button'
    refs=sorted(set(re.findall(r'assets/[\w.\-]+',source)))
    for ref in refs:
        target=ASSETS/ref
        if not target.exists():
            target.parent.mkdir(parents=True,exist_ok=True)
            with urllib.request.urlopen(PUBLIC+ref,timeout=60) as response:
                target.write_bytes(response.read())
    source=re.sub(r'<script\b[^>]*>.*?</script>','',source,flags=re.S|re.I)
    source=source.replace('<head>','<head><base href="'+ASSETS.as_uri()+'/">',1)
    (TMP/'portfolio-print.html').write_text(source)
    return source

async def export():
    prepare()
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
        page=await browser.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1)
        await page.emulate_media(media='screen',reduced_motion='reduce')
        await page.goto((TMP/'portfolio-print.html').as_uri(),wait_until='load')
        await page.add_style_tag(content='''
          html,body{margin:0!important;padding:0!important;overflow:visible!important;scroll-behavior:auto!important;background:white!important}
          .site-header,.site-footer,dialog,.motion-toggle,[data-pf-editor],.portfolio-count-frame{display:none!important}
          main>section:not([data-pdf-active]){display:none!important}
          main>section[data-pdf-active]{min-height:1000px!important;box-sizing:border-box!important;break-inside:avoid!important;position:relative!important}
          .page-number{z-index:3!important}
          *{animation:none!important;transition:none!important;text-shadow:none!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}
          .portfolio-count-final{opacity:1!important}
          .pdf-video-link{display:block;position:relative}
          .pdf-video-link img{display:block;width:100%;height:auto;max-height:620px;object-fit:contain;border-radius:12px}
          .pdf-video-label{position:absolute;left:14px;bottom:14px;background:#103638;color:white;padding:5px 12px;border-radius:18px;font-size:14px;line-height:1.5}
        ''')
        await page.evaluate('''(url)=>{
          document.querySelectorAll('dialog').forEach(e=>e.remove());
          document.querySelectorAll('img').forEach(i=>{i.loading='eager';i.decoding='sync'});
          document.querySelectorAll('video').forEach(v=>{
            const a=document.createElement('a');a.className='pdf-video-link';
            a.href=url+'#'+v.closest('section').id;
            const img=document.createElement('img');img.src=v.poster;img.alt=v.getAttribute('aria-label')||'제작 영상';
            const label=document.createElement('span');label.className='pdf-video-label';label.textContent='▶ 온라인에서 영상 보기';
            a.append(img,label);v.replaceWith(a);
          });
          document.querySelectorAll('.reel-thumb').forEach(b=>{
            const a=document.createElement('a');a.className=b.className;a.innerHTML=b.innerHTML;
            a.href=url+'#'+b.closest('section').id;b.replaceWith(a);
          });
          document.querySelectorAll('a[href^="#"]').forEach(a=>a.href=url+a.getAttribute('href'));
        }''',PUBLIC)
        await page.evaluate('''async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).map(i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=r;i.onerror=r})));}''')
        errors=await page.evaluate('''()=>Array.from(document.images).filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src'))''')
        assert not errors, errors
        sections=await page.evaluate('''()=>Array.from(document.querySelectorAll('main>section[id]')).map(s=>({id:s.id,title:s.querySelector('h1,h2')?.textContent.trim()}))''')
        assert len(sections)==20,len(sections)
        manifest=[]
        for number,section in enumerate(sections,1):
            await page.evaluate('''id=>{document.querySelectorAll('[data-pdf-active]').forEach(s=>s.removeAttribute('data-pdf-active'));document.getElementById(id).setAttribute('data-pdf-active','');window.scrollTo(0,0)}''',section['id'])
            height=await page.locator('#'+section['id']).evaluate('(s)=>Math.ceil(s.getBoundingClientRect().height)')
            file=TMP/f'page-{number:02}.pdf'
            await page.pdf(path=str(file),width='1440px',height=f'{height+2}px',margin={'top':'0','bottom':'0','left':'0','right':'0'},print_background=True,display_header_footer=False)
            check=fitz.open(file)
            assert len(check)==1,(number,len(check),height)
            manifest.append({**section,'number':number,'height':height,'path':str(file)})
            print(json.dumps({'page':number,'height':height,'title':section['title']},ensure_ascii=False),flush=True)
        await browser.close()
    result=fitz.open()
    for item in manifest:
        with fitz.open(item['path']) as section_pdf:result.insert_pdf(section_pdf,links=True)
    pages={item['id']:item['number']-1 for item in manifest}
    video_sections={'p09','p10','p11','basap-meta'}
    for i,page in enumerate(result):
        for link in page.get_links():
            uri=link.get('uri','')
            if uri.startswith(PUBLIC+'#'):
                target=uri.split('#',1)[1]
                if target in pages and target!=manifest[i]['id']:
                    page.delete_link(link)
                    page.insert_link({'kind':fitz.LINK_GOTO,'from':link['from'],'page':pages[target],'to':fitz.Point(0,0)})
    result.set_toc([[1,f'{item["number"]:02}  {item["title"]}',item['number']] for item in manifest])
    result.set_metadata({'title':'김우중 · 와디즈 콘텐츠 마케터 포트폴리오','author':'김우중','subject':'콘텐츠 기획·유튜브 운영·협업·제품 콘텐츠 포트폴리오','keywords':'와디즈, 콘텐츠 마케터, 김우중'})
    result.save(OUTPUT,garbage=4,deflate=True)
    result.close()
    (TMP/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
    print(json.dumps({'output':str(OUTPUT),'bytes':OUTPUT.stat().st_size,'pages':len(manifest)},ensure_ascii=False),flush=True)

asyncio.run(export())
