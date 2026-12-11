'use strict';
const $=s=>document.querySelector(s);
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// A downloaded single-file copy resolves the same media without a network connection.
const assetCache=new Map();
function assetURL(path){
 const data=window.PORTFOLIO_ASSETS?.[path];if(!data)return path;
 if(assetCache.has(path))return assetCache.get(path);
 const [header,base64]=data.split(',');const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
 const url=URL.createObjectURL(new Blob([bytes],{type:header.slice(5,header.indexOf(';'))}));assetCache.set(path,url);return url;
}
const intentRows=id=>intentData[id]?section('관찰에서 콘텐츠로',`<div class="intent-explanation"><dl>${intentData[id].rows.map(([label,text])=>`<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(text)}</dd></div>`).join('')}</dl></div>`):'';

projects.youtube.title='질문으로 시작하고, 반응으로 개선한 유튜브 채널';
projects.youtube.body=()=>originalSections.youtube;
projects.proposal={tag:'펫프렌즈 · 브랜드 숏폼 제안',title:'강아지가 더 잘 안다',summary:'보호자보다 먼저 택배를 반기고, 장난감을 즐기는 강아지로 전하는 브랜드 메시지.',keywords:'펫프렌즈 강아지 반려동물 택배 장난감 숏폼 제안',meta:['개인 기획·제작','콘셉트 · 장면 구성 · 영상 제작'],body:()=>originalSections.proposal};
projects.detail.title='두피 고민에서 시작하는 바삽 상세페이지';
projects.detail.body=()=>originalSections.detail;
projects.shoot.title='팀 촬영 컷 세 장, 와디즈 상세페이지에 반영';
projects.shoot.body=()=>originalSections.shoot+section('촬영 현장에서 맡은 역할','<p>필요한 촬영 컷을 검토하고, 현장에서는 모델의 헤어 상태를 정돈했습니다. 팀의 촬영 결과물 중 세 장이 실제 와디즈 상세페이지에 반영됐습니다.</p>')+figure('assets/basap-academy-shoot.webp','바삽 샴푸 팀 촬영 현장','촬영 컷 검토 · 현장 모델 헤어 연출');
projects['basap-ad'].title='바삽 15초 광고, 노출 순위 상위 24%';
projects['basap-ad'].summary='이미지·영상 소재를 기획·제작하고, 와디즈 출시 사전 Meta 광고에 활용했습니다.';
projects['basap-ad'].body=()=>originalSections['basap-ad'];
projects.faq.title='제품명만으로 알기 어려운 차이, 12초 비교 영상으로';
projects.faq.summary='메디큐브 뷰티 디바이스의 제품별 용도를 묻는 질문에서 출발한 비교형 콘텐츠입니다.';
projects.faq.body=()=>`<p class="detail-intro">제품 문의에서 “어떤 제품을 추천하나요?”, “기능이 다른가요?”, “제품 간 차이점이 뭔가요?”처럼 선택과 용도를 묻는 질문을 반복해서 확인했습니다. 제품명만으로 용도를 구분하기 어려운 고객에게 각 제품의 기능과 사용 목적을 간단히 설명하고자 했습니다.</p>${video('assets/8d58810d46f617d03b78.mp4','assets/b82e8d6f9c55cd55d92b.webp')}${section('기획 목적 | 반복되는 질문에 먼저 답하기','<p>제품별 용도를 묻는 반복 문의를 줄이고, 고객이 자신에게 맞는 제품을 고르는 데 도움이 되는 영상을 기획했습니다. “AGE-R, 뭐가 다를까?”라는 질문으로 시작해 각 제품과 역할을 약 12초 동안 비교했습니다.</p>')}${intentRows('faq')}${section('본인 역할','<p>고객 문의 관찰 · 비교 콘텐츠 기획 · 영상 제작·편집</p>')}<p class="detail-note">개인 기획·제작 실습입니다. 실제 문의 감소량이나 구매 전환 성과를 측정한 결과는 아닙니다.</p>`;
projects.partnership.title='직접 찾은 파트너, 25%에서 32%로 높인 배분율';
projects.partnership.summary='의료진 후보 10명 중 협업 대상 1명을 선정하고, 매출 확대 방향을 제안해 수익 배분 조건을 개선했습니다.';
projects.partnership.meta=['국내 의료진 발굴·섭외','협업 조건 협상','한중 통역 지원'];
projects.partnership.body=()=>`<p class="detail-intro">중국인 인플루언서와 외국인 환자 유치 관련 사업을 추진하며 국내에서 협업할 피부과 의료진을 찾았습니다.</p><div class="detail-metrics"><div><b>10명 → 1명</b><span>후보 조사 → 협업 대상 선정</span></div><div><b>25% → 32%</b><span>수익 배분율 협상</span></div><div><b>+7%p</b><span>최초 제안 대비 상향</span></div></div>${figure('assets/1d7bc5099066a4ef7b96.webp','중국인 인플루언서와 국내 의료진 협업 미팅','국내 의료진 섭외 · 조건 협의 · 미팅 한중 통역 지원')}${section('상황·과제 | 협업할 상대를 직접 찾기','<p>사업 취지에 맞는 의료진을 발굴하고, 협업 의사를 확인한 뒤 참여 조건과 수익 배분 비율을 협의하는 역할을 맡았습니다.</p>')}${section('행동 | 후보 조사에서 직접 제안까지','<p>성수·홍대·명동·강남 등 서울 주요 상권을 중심으로 피부과 의료진 후보 10명을 조사했습니다. 젊은 원장이 직접 운영하는 병원을 중심으로 후보를 검토하고, 인스타그램으로 연락해 협업 취지와 참여 방식을 설명했습니다. 협업 대상 1명을 선정한 뒤 역할과 참여 조건을 협의했습니다.</p>')}${section('협상 | 상대의 매출 확대와 연결한 제안','<p>상대 측이 처음 제시한 수익 배분율은 25%였습니다. 매출을 높여 상대방의 수익도 확대하는 방향으로 제안하며 배분율 상향을 협상했고, 최종적으로 32%의 조건을 확보했습니다.</p>')}${section('결과 | 배분율 7%p 상향','<p>의료진 후보 10명 중 협업 대상 1명을 선정하고, 수익 배분율을 25%에서 32%로 높였습니다. 상대의 이익과 연결한 제안으로 협업 조건을 개선했습니다.</p>')}${section('역할 구분','<ul><li><b>본인:</b> 국내 의료진 조사·섭외, 역할과 배분 조건 협상, 미팅 한중 통역 지원</li><li><b>중국인 파트너:</b> 중국어권 SNS 채널 운영</li></ul>')}`;
projects.china={tag:'중국 어학연수 · 중국어 활용',title:'베이징과 상하이에서 쌓은 중국어 경험',summary:'세 차례의 중국 어학연수와 HSK 6급, 중국인 유학생 지원 및 협업 경험.',keywords:'중국 중국어 어학연수 유학 HSK 베이징 상하이 수도경제무역 화동이공 봉사',meta:['어학연수 3회','HSK 6급 · 185점','중국인 유학생 적응 지원'],body:()=>`<p class="detail-intro">베이징과 상하이에서 세 차례 어학연수를 했습니다. 이후 중국인 유학생의 학교생활 적응을 돕고, 중국인 인플루언서 협업 미팅에서 한중 통역을 지원했습니다.</p><div class="detail-key"><b>新 HSK 6급 · 185점</b><br>응시일 2019.10.13</div>${[['2017.12–2018.02','수도경제무역대학 · 베이징','language-study-2017-beijing.webp'],['2018.06–2018.08','화동이공대학 · 상하이','language-study-2018-shanghai.webp'],['2019.06–2019.08','수도경제무역대학 · 베이징','language-study-2019-beijing.webp']].map(([date,school,img])=>`<article class="study-entry"><span class="eyebrow">${date}</span><h3>${school}</h3>${figure('assets/'+img,school+' 어학연수 당시 사진',date+' · '+school)}</article>`).join('')}${section('중앙대학교 청룡봉사단 | 중국인 유학생 적응 지원','<p>2018.09–2018.12, 중국인 유학생 2명을 담당해 교내 시설을 안내하고 학교생활과 한국 생활에 적응할 수 있도록 지원했습니다.</p>')}${section('협업에서 활용한 중국어','<p>중국인 인플루언서와 국내 의료진이 협업 취지와 조건을 이해할 수 있도록 미팅에서 한중 통역을 지원했습니다.</p>')}`};
projects.skills={tag:'업무 방식 · 활용 도구',title:'새롭게 시도하고, 함께 만들고, 반응으로 개선합니다.',summary:'목표지향성 · 협동성 · 추진력 · 새로운 시도를 선호하는 성향을 실제 행동으로 연결합니다.',keywords:'역량 도구 툴 포토샵 피그마 Figma 프리미어 캡컷 구글 플로우 Higgsfield 목표 협동 추진 도전',meta:['콘텐츠 기획·제작','고객 반응 분석','외부 파트너 협업'],body:()=>`<div class="skills-grid"><div><b>목표지향성</b><p>유튜브 운영 과정에서 클릭률과 시청 지속 시간을 확인하고, 클릭과 지속 시청을 위해 제목·썸네일·도입부를 수정했습니다.</p></div><div><b>협동성</b><p>중국인 인플루언서·의료진과 역할과 조건을 협의하고, 바삽 팀 촬영에서 컷 검토와 모델 헤어 연출을 맡았습니다.</p></div><div><b>추진력</b><p>의료진 후보를 직접 조사하고 SNS로 연락했으며, 협업 제안과 배분 조건 협상까지 진행했습니다.</p></div><div><b>새로운 시도</b><p>다른 분야의 광고 표현을 참고하고, Google Flow 등 생성형 AI 도구를 활용해 기획을 영상으로 제작했습니다.</p></div></div>${section('활용 도구','<dl class="detail-table"><dt>영상·편집</dt><dd>CapCut · Premiere Pro</dd><dt>이미지·구성</dt><dd>Photoshop · Figma</dd><dt>AI 제작</dt><dd>Google Flow · Higgsfield</dd><dt>분석·참고</dt><dd>YouTube Studio · 스니핏 · Excel</dd></dl>')}`};
const oldProfile=projects.profile.body;
projects.profile.title='새로운 시도를 콘텐츠로 만드는 김우중입니다.';
projects.profile.body=()=>oldProfile().replace(/<dt>연락처<\/dt><dd>[\s\S]*?<\/dd>/,'').replace(/<a class="source-link" href="mailto:[\s\S]*?<\/a>/,'')+section('경험을 이어 온 방식','<p>콘텐츠를 직접 만들고 반응을 확인하며 다음 기획에 반영했습니다. 고객이 궁금해하는 것을 찾고, 필요한 사람과 협업해 결과물로 만드는 일을 계속하고 싶습니다.</p>');

const cards=[
 {id:'youtube',group:'experience',title:'유튜브 채널 운영',desc:'기획·제작·반응 분석',proof:'구독자 105,192명',type:'youtube'},
 {id:'china',group:'experience',title:'중국 어학연수',desc:'베이징·상하이 / HSK 6급',img:'assets/language-study-2017-beijing.webp',className:'study-tile'},
 {id:'partnership',group:'experience',title:'파트너 발굴·협상',desc:'후보 10명 → 1명 선정',proof:'배분율 25% → 32%',img:'assets/1d7bc5099066a4ef7b96.webp'},
 {id:'proposal',group:'content',title:'펫프렌즈 광고 제안',desc:'강아지가 먼저 반기는 택배',img:'assets/petfriends-proposal-cover.jpg',badge:'브랜드 숏폼'},
 {id:'faq',group:'content',title:'메디큐브 비교 영상',desc:'고객 질문에서 출발한 12초',img:'assets/b82e8d6f9c55cd55d92b.webp'},
 {id:'basap-ad',group:'content',title:'바삽 광고 제작',desc:'15초 Meta 영상·이미지',proof:'노출 순위 상위 24%',img:'assets/basap-meta-poster.webp'},
 {id:'detail',group:'content',title:'상세페이지 기획',desc:'흐름·카피·Figma',img:'assets/614d50940cf393d417ef.webp'},
 {id:'review',group:'content',title:'리뷰 기반 영상',desc:'리뷰 500건 분석 → 17초',img:'assets/8aabde06c375fccab2cc.webp'},
 {id:'shoot',group:'content',title:'제품 촬영 협업',desc:'촬영 컷 검토·모델 헤어 연출',img:'assets/basap-academy-shoot.webp'},
 {id:'family',group:'more',title:'가족 타깃 콘텐츠',desc:'후기에서 발견한 구매 맥락',img:'assets/dd254b2388ac6c15e642.webp'},
 {id:'urgency',group:'more',title:'마감 연출 영상',desc:'장면·초침 소리로 긴박감 표현',img:'assets/f49b0c58ec3fc59fc23d.webp'},
 {id:'reference',group:'more',title:'타 분야 광고 응용',desc:'반려견 광고에서 얻은 힌트',img:'assets/abdfaaee4f395b615168.webp'},
 {id:'usp',group:'more',title:'제품 USP 시각화',desc:'5cm·20cm 분사 거리 비교',img:'assets/usp.webp'},
 {id:'skills',group:'profile',title:'업무 방식·도구',desc:'직접 만들고, 함께 개선하기',img:'assets/e92e85c4aa7ef6bb25a7.webp'},
 {id:'profile',group:'profile',title:'김우중 소개',desc:'전공·교육·자격·경험',img:'assets/profile-kuj.webp',className:'profile-card-image'}
];
let filter='all',query='';
const catalog=$('#catalog');
function cardHTML(c){
 const visual=c.type==='youtube'?'<small>CONTENTS CREATOR</small><strong>10만</strong><span class="tile-line"></span>':`<img src="${assetURL(c.img)}" alt="${escapeHTML(c.title)}" loading="lazy" decoding="async">`;
 return `<button class="experience-card" data-open="${c.id}" aria-label="${escapeHTML(c.title)} 상세 보기" aria-haspopup="dialog"><span class="card-image ${c.className||''} ${c.type==='youtube'?'youtube-tile':''}">${visual}${c.badge?`<span class="card-badge">${c.badge}</span>`:''}<span class="card-plus" aria-hidden="true">＋</span></span><span class="card-title">${c.title}</span><span class="card-desc">${c.desc}</span>${c.proof?`<span class="card-proof">${c.proof}</span>`:''}</button>`;
}
function renderCatalog(){
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const hits=cards.filter(c=>{
  const category=filter==='all'||(filter==='content'&&['content','more'].includes(c.group))||(filter==='collaboration'&&['partnership','shoot'].includes(c.id))||(filter==='china'&&c.id==='china')||(filter==='profile'&&c.group==='profile');
  const p=projects[c.id];
  return category&&words.every(w=>(c.title+' '+c.desc+' '+p.title+' '+p.summary+' '+p.keywords).toLowerCase().includes(w));
 });
 const groups=filter==='all'&&!query?[['experience','어떤 경험이 궁금하세요?','이미지를 눌러 자세히 보기'],['content','직접 만든 콘텐츠','기획부터 제작까지'],['more','표현의 폭을 넓히는 시도','고객·제품·레퍼런스에서 찾은 아이디어'],['profile','함께 일할 김우중','전공과 경험, 그리고 일하는 방식']]:[['filtered',query?`“${query}” 검색 결과`:({content:'직접 만든 콘텐츠',collaboration:'함께 만든 경험',china:'중국어로 연결한 경험',profile:'김우중을 소개합니다'})[filter],hits.length+'개의 경험 · 클릭하면 상세 보기']];
 catalog.innerHTML=groups.map(([id,title,sub])=>{const list=id==='filtered'?hits:hits.filter(c=>c.group===id);return list.length?`<section class="catalog-section"><div class="section-heading"><h2>${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p></div><div class="card-grid">${list.map(cardHTML).join('')}</div></section>`:'';}).join('')||'<p class="empty">검색 결과가 없어요.<br>유튜브, 광고, 협업, 중국어로 다시 찾아보세요.</p>';
 $('#catalog-status').textContent=`${hits.length}개의 경험을 표시했습니다.`;
 document.querySelectorAll('[data-filter]').forEach(b=>{const selected=b.dataset.filter===filter;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
}
function setFilter(value){filter=value;query='';$('#catalog-query').value='';$('#experience-search').value='';renderCatalog();if(innerWidth<=900)$('#main').scrollIntoView({behavior:'instant'});}
function search(value){filter='all';query=value.trim();$('#catalog-query').value=query;$('#inline-search').hidden=false;renderCatalog();$('#main').scrollIntoView({behavior:'instant'});}

const dialog=$('#project-dialog'),scrollArea=$('#project-scroll'),imageDialog=$('#image-dialog');
let returnFocus=null,imageReturnFocus=null,previousHash='',changingHash=false;
function lockScroll(){document.body.classList.toggle('modal-open',!!document.querySelector('dialog[open]'));}
function openProject(id,fromHash=false){
 const p=projects[id];if(!p)return;
 if(!dialog.open){returnFocus=document.activeElement;previousHash=location.hash.startsWith('#project=')?'':location.hash;}
 $('#project-body').querySelectorAll('video').forEach(v=>v.pause());
 $('#dialog-tag').textContent=cards.find(c=>c.id===id)?.title||p.tag;
 $('#project-tag').textContent=p.tag;$('#project-title').textContent=p.title;$('#project-summary').textContent=p.summary;
 $('#project-meta').innerHTML=p.meta.map(t=>`<span>${escapeHTML(t)}</span>`).join('');
 $('#project-body').innerHTML=p.body().replace(/(src|poster|href)="(assets\/[^"<>]+)"/g,(_,attr,path)=>`${attr}="${assetURL(path)}"`);
 if(['review','family','urgency','reference','usp'].includes(id))$('#project-body').insertAdjacentHTML('beforeend',intentRows(id));
 $('#project-body').querySelectorAll('[src],[poster],a[href]').forEach(el=>{for(const attr of ['src','poster','href']){const value=el.getAttribute(attr);if(value?.startsWith('assets/'))el.setAttribute(attr,assetURL(value));}});
 $('#project-body').querySelectorAll('video').forEach(v=>v.load());
 // Keep every piece of case evidence visible during scrolling.
 $('#project-body').querySelectorAll('details').forEach(d=>d.open=true);
 $('#project-body').querySelectorAll('figure img').forEach(img=>{img.dataset.zoom='';img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label',(img.alt||'작업 이미지')+' 확대 보기');});
 if(!dialog.open)dialog.showModal();lockScroll();scrollArea.scrollTop=0;scrollArea.focus({preventScroll:true});
 if(!fromHash)history.replaceState(null,'','#project='+encodeURIComponent(id));
 updateProgress();
}
function updateProgress(){const max=scrollArea.scrollHeight-scrollArea.clientHeight;const pc=max>0?Math.round(scrollArea.scrollTop/max*100):100;$('#reading-status').textContent=pc>=98?'모든 내용을 확인했습니다.':`작업 과정 살펴보기 · ${pc}%`;}
scrollArea.addEventListener('scroll',updateProgress,{passive:true});
$('#popup-top').addEventListener('click',()=>scrollArea.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());lockScroll();if(location.hash.startsWith('#project='))history.replaceState(null,'',location.pathname+location.search+previousHash);if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});});
imageDialog.addEventListener('close',()=>{lockScroll();if(imageReturnFocus?.isConnected)imageReturnFocus.focus({preventScroll:true});});
document.addEventListener('click',e=>{
 const close=e.target.closest('[data-close]');if(close){close.closest('dialog').close();return;}
 const opener=e.target.closest('[data-open]');if(opener){openProject(opener.dataset.open);return;}
 const zoom=e.target.closest('[data-zoom]');if(zoom){const img=zoom.matches('img')?zoom:zoom.querySelector('img');if(!img)return;imageReturnFocus=zoom;$('#zoom-image').src=img.currentSrc||img.src;$('#zoom-image').alt=img.alt;imageDialog.showModal();$('.image-scroll').scrollTop=0;lockScroll();return;}
 const filterButton=e.target.closest('[data-filter]');if(filterButton){setFilter(filterButton.dataset.filter);return;}
 const keyword=e.target.closest('[data-search]');if(keyword){search(keyword.dataset.search);return;}
 const anchor=e.target.closest('a[href^="#"]');if(anchor){const hash=anchor.getAttribute('href');if(hash==='#home'){e.preventDefault();setFilter('all');window.scrollTo({top:0,behavior:'smooth'});return;}const target=dialog.open?$('#project-body').querySelector(hash):null;if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});}}
});
document.addEventListener('keydown',e=>{if(e.target.matches('[data-zoom]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click();}});
// Close on a true backdrop click, not when selecting or dragging case content.
for(const d of [dialog,imageDialog]){let downOnBackdrop=false;d.addEventListener('pointerdown',e=>{downOnBackdrop=e.target===d;});d.addEventListener('click',e=>{if(e.target!==d||!downOnBackdrop)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});}
$('.search-form').addEventListener('submit',e=>{e.preventDefault();search($('#experience-search').value);});
$('#inline-search').addEventListener('submit',e=>{e.preventDefault();search($('#catalog-query').value);});
$('#catalog-query').addEventListener('input',e=>{query=e.target.value;filter='all';renderCatalog();});
$('#search-toggle').addEventListener('click',()=>{$('#inline-search').hidden=!$('#inline-search').hidden;if(!$('#inline-search').hidden)$('#catalog-query').focus();});
$('#clear-search').addEventListener('click',()=>{setFilter('all');$('#inline-search').hidden=true;});
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#project='))openProject(decodeURIComponent(location.hash.slice(9)),true);else if(dialog.open)dialog.close();});
renderCatalog();
if(location.hash.startsWith('#project='))openProject(decodeURIComponent(location.hash.slice(9)),true);
