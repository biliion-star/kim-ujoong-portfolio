const figure=(src,alt,caption='')=>`<figure class="detail-figure"><img src="${src}" alt="${alt}" loading="lazy" data-zoom tabindex="0" role="button" aria-label="${alt} 확대 보기"><figcaption>${caption}</figcaption></figure>`;
const section=(title,body)=>`<section class="detail-section"><h3>${title}</h3>${body}</section>`;
const video=(src,poster,square=false)=>`<div class="video-stage${square?' square':''}"><video controls playsinline preload="metadata" poster="${poster}" aria-label="직접 기획·제작한 포트폴리오 영상"><source src="${src}" type="video/mp4">브라우저에서 동영상을 재생할 수 없습니다. <a href="${src}">영상 파일 열기</a></video></div>`;
const projects={
 youtube:{tag:'개인 유튜브 채널 기획·운영',title:'시청자가 궁금해할 질문부터 설계했습니다.',summary:'구독자 105,192명. 대표 영상 조회수 168.4만 회, 클릭률 11.9%.',keywords:'유튜브 구독자 10만 영상 성과 데이터 스토리텔링 클릭률',meta:['본인 기획·운영','해외 뉴스·사건 스토리텔링','주 시청층 35~44세 남성'],body:()=>`<p class="detail-intro">해외 사건에 관한 여러 기사를 읽고, 인물·시점·배경을 연결해 8~10분 분량의 영상으로 구성했습니다. 주제 선정부터 게시 후 반응 분석까지 직접 운영했습니다.</p><div class="detail-key">채널 구독자 <b>105,192명</b><br>사람들이 클릭할 이유를 찾고, 다음 영상을 볼 이유까지 만들었습니다.</div><div class="detail-metrics"><div><b>168.4만</b><span>대표 영상 조회수</span></div><div><b>11.9%</b><span>대표 영상 노출 클릭률</span></div><div><b>4분 18초</b><span>평균 시청 지속 시간</span></div></div>${figure('assets/f1386ccb7f0eed5bafeb.webp','대표 영상 조회수 168.4만 회의 실제 분석 그래프','대표 영상의 실제 YouTube Analytics 화면. 해당 영상 구독자 증가 약 1,900명.')} ${section('기획의 출발점 | 정보보다 먼저, 질문 하나','<p>기사에 흩어진 인물과 사건을 모은 뒤 “왜 이런 일이 생겼을까?”라는 중심 질문을 골랐습니다. 첫 장면에서 궁금증을 만들고, 그 답을 이해하는 데 필요한 단서를 순서대로 배치했습니다.</p>')}${section('구성 방식 | 단서를 따라갈 수 있게','<ul><li><b>자료 조사:</b> 여러 해외 보도의 인물·사건·시점을 정리하고 연결되는 지점을 찾았습니다.</li><li><b>이야기 설계:</b> 질문 → 배경과 단서 → 해석 → 첫 질문에 대한 답 순서로 구성했습니다.</li><li><b>제목·썸네일:</b> 목표 시청층의 관심사와 댓글 반응을 참고해 클릭할 이유를 문구에 담았습니다.</li><li><b>게시 후 점검:</b> 클릭률과 시청 지속 시간, 댓글을 보며 다음 기획에 반영했습니다.</li></ul>')}${section('직접 맡은 범위','<p>자료 조사 · 스토리 구성 · 제목·썸네일 기획 · 영상 편집 · 업로드 · 반응 분석</p>')}`},
 thumbnail:{tag:'댓글 관찰 · 썸네일 개선',title:'타깃이 클릭할 이유는 댓글에 있었습니다.',summary:'뉴스 댓글에서 관심사와 감정 반응을 읽고 썸네일 문구를 변경했습니다.',keywords:'유튜브 썸네일 클릭률 개선 댓글 타깃 분석 데이터',meta:['실제 채널 개선 사례','문구 변경 전후 추이 관찰'],body:()=>`<p class="detail-intro">목표 시청층인 35~44세 남성이 관심을 가질 만한 뉴스와 댓글을 살폈습니다. 뉴스가 앞세운 소재와 댓글이 반응한 대목을 비교해, 썸네일에 넣을 표현을 찾았습니다.</p>${figure('assets/youtube-thumbnail-reach.webp','썸네일 문구 변경 시점을 표시한 YouTube Studio 도달범위 화면','빨간 화살표는 썸네일 문구를 변경한 시점입니다. 화면의 9.7%는 게시 이후 전체 기간 클릭률입니다.')} ${section('관찰 | 어떤 대목에서 반응하는가','<p>댓글에서 자주 언급되는 주제와 감정 표현을 확인했습니다. 댓글의 내용과 말투로 시청층을 가늠했으며, 이를 제 채널의 목표 시청층과 겹칠 수 있다는 가설로 삼았습니다.</p>')}${section('실행 | 같은 내용도 다르게 소개하기','<p>목표 시청층이 관심을 보일 만한 단어를 골라 기존 썸네일 문구를 바꿨습니다. 이후 YouTube Studio에서 변경 전후 클릭률 추이를 비교했고, 변경 이후 이전보다 높아진 흐름을 확인했습니다.</p>')}${section('배운 점 | 수치를 해석하는 범위까지','<p>시청자 반응에서 다음 표현의 실마리를 찾을 수 있었습니다. 다만 단일 영상의 전후 비교이므로 노출 대상이나 시점의 영향까지 분리한 실험은 아닙니다. 문구 변경만의 효과라고 단정하지 않습니다.</p>')}`},
 review:{tag:'리뷰 분석 기반 · 17초 영상',title:'고객이 반복한 말을, 눈에 보이는 장면으로.',summary:'리뷰 500건 중 158건에서 반복된 표현을 찾아 영상의 질감으로 바꿨습니다.',keywords:'영상 숏폼 리뷰 분석 고객 후기 탄력 촉촉 콜라겐 데이터',meta:['개인 분석·기획·제작 실습','약 17초','뷰티 제품'],poster:'assets/8aabde06c375fccab2cc.webp',category:'customer',cardTitle:'500건의 리뷰에서<br>영상의 질감을 찾다',cardDescription:'‘탱탱·촉촉’이라는 말을 장면으로',proof:'분석 리뷰 500건 · 관련 리뷰 158건',body:()=>`<p class="detail-intro">전체 리뷰 2,693건 중 수집한 500건을 분석했습니다. 그중 158건에서 ‘탱탱·탄력·촉촉·콜라겐’ 관련 키워드가 반복된 점에 주목했습니다.</p>${video('assets/974ac48b1addd5e40d9a.mp4','assets/8aabde06c375fccab2cc.webp')}<div class="detail-key"><b>500건 중 158건, 31.6%</b><br>반복되는 고객 표현을 영상의 색감·움직임·광택으로 바꿨습니다.</div>${figure('assets/e4746892a068e015df4c.webp','수집 리뷰 500건 중 관련 키워드가 포함된 리뷰 158건의 분석표','관련 키워드가 하나 이상 등장한 리뷰를 중복 없이 집계했습니다.')} ${section('인사이트 | 제품 설명보다 고객의 표현','<p>고객은 성분명뿐 아니라 사용 후 느낀 탄력과 수분감을 반복해서 말했습니다. 이 감각을 영상에서도 바로 떠올릴 수 있도록 만드는 것을 목표로 잡았습니다.</p>')}${section('표현 | 탄력은 움직임으로, 수분감은 광택으로','<p>분홍색 공장과 생산 라인을 공간 레퍼런스로 삼았습니다. 젤리가 눌렸다 돌아오는 움직임과 촉촉한 광택을 통해 탄력과 수분감을 직관적으로 연상시키고자 했습니다.</p>')}${section('본인 역할','<p>리뷰 수집·분석, 반복 키워드 선정, 콘셉트 기획, AI 영상 제작 및 편집을 담당했습니다.</p>')}`},
 faq:{tag:'고객 문의 기반 · 12초 영상',title:'“뭐가 다를까?” 구매 전 질문에 먼저 답하다.',summary:'AGE-R 제품 간 차이를 묻는 고객 문의를 비교형 영상으로 구성했습니다.',keywords:'영상 숏폼 문의 질문 FAQ 비교 에이지알 제품 선택',meta:['개인 기획·제작 실습','약 12초','제품 비교'],poster:'assets/b82e8d6f9c55cd55d92b.webp',category:'customer',cardTitle:'“AGE-R, 뭐가 다를까?”<br>문의가 기획이 되다',cardDescription:'기능 차이를 묻는 고객을 위한 비교 영상',proof:'제품 선택 질문 → 비교 콘텐츠',body:()=>`<p class="detail-intro">제품 문의에서 기능의 차이와 선택을 묻는 질문이 반복됐습니다. 소비자가 각 제품의 역할을 쉽게 비교할 수 있도록 약 12초의 영상으로 구성했습니다.</p>${video('assets/8d58810d46f617d03b78.mp4','assets/b82e8d6f9c55cd55d92b.webp')}${section('관찰 | 관심은 있지만 고르기 어려운 고객','<p>제품 자체를 모르는 고객뿐 아니라, 제품군 사이에서 선택을 망설이는 고객의 질문에 주목했습니다.</p>')}${section('기획 | 질문을 그대로 제목으로','<p>“AGE-R, 뭐가 다를까?”라는 질문으로 시작했습니다. 제품을 함께 보여주고 각 역할을 비교하는 방식으로, 선택에 필요한 정보를 짧게 전달하고자 했습니다.</p>')}${section('본인 역할','<p>고객 문의 관찰, 비교 콘텐츠 기획, 영상 제작·편집을 담당했습니다.</p>')}`},
 family:{tag:'구매자 맥락 기반 · 타깃 가설',title:'자녀를 위해 제품을 고르는 부모에게 주목했습니다',summary:'부모가 자녀에게 구매한 후기에서 가족 타깃 확장 가설을 찾았습니다.',keywords:'영상 숏폼 리뷰 후기 가족 타깃 구매자 선물',meta:['개인 기획·제작 실습','후기 관찰','타깃 확장 가설'],poster:'assets/dd254b2388ac6c15e642.webp',category:'customer',cardTitle:'사용자 뒤의 구매자,<br>가족을 발견하다',cardDescription:'부모가 자녀를 위해 구매한 후기에서 출발',proof:'구매 맥락을 콘텐츠로',body:()=>`<p class="detail-intro">메디큐브 레드라인 후기를 살피며 부모가 자녀를 위해 구매한 사례에 주목했습니다. 제품 사용자와 구매자가 다를 수 있다는 점을 타깃 확장 가설로 삼았습니다.</p>${video('assets/38b571f30164dbfd9708.mp4','assets/dd254b2388ac6c15e642.webp')}${section('기획 | 구매에 담긴 마음을 읽기','<p>사용자의 피부 고민과 함께 가족이 대신 고민하고 제품을 골라주는 마음을 연결했습니다. 제품의 기능 설명 외에도 구매 이유가 될 수 있는 맥락을 탐색했습니다.</p>')}${section('표현 | 가족을 향한 마음과 제품 연결','<p>가족을 향한 마음을 제품과 연결하는 정관장 광고의 음악적 분위기를 참고해, AI를 활용한 배경음악과 영상을 제작했습니다.</p>')}${section('본인 역할','<p>후기 관찰, 타깃 가설, 콘셉트 기획, AI 영상·음악 제작 및 편집을 담당했습니다.</p>')}`},
 urgency:{tag:'광고 레퍼런스 응용',title:'빨라지는 초침 소리로 광고의 마감을 알렸습니다',summary:'샴푸 광고 레퍼런스에 초침 소리와 마감 요소를 더해 제작했습니다.',keywords:'영상 숏폼 광고 레퍼런스 스니핏 마감 긴박감',meta:['개인 기획·제작 실습','레퍼런스 분석','표현 방식 응용'],poster:'assets/f49b0c58ec3fc59fc23d.webp',category:'reference',cardTitle:'초침 소리로<br>마감의 긴박감을',cardDescription:'샴푸 광고의 표현을 다른 제품에 적용',proof:'레퍼런스 → 연출 아이디어',body:()=>`<p class="detail-intro">스니핏에서 샴푸 광고의 노출 관련 지표와 게시 기간을 참고해 표현 방식을 살폈습니다. 이를 메디큐브 제품 영상에 응용하고, 점점 빨라지는 초침 소리와 마감 요소를 더했습니다.</p>${video('assets/70d0aa58b4022513b303.mp4','assets/f49b0c58ec3fc59fc23d.webp')}${section('기획 | 제품이 달라도 참고할 수 있는 구조','<p>레퍼런스의 제품군보다 “관심을 어떻게 만들고 행동을 촉구하는가”에 집중했습니다. 시간의 흐름을 소리로 느끼게 해 긴박감을 강화하고자 했습니다.</p>')}${section('본인 역할','<p>광고 레퍼런스 탐색, 장면과 사운드 기획, 영상 제작·편집을 담당했습니다.</p>')}`},
 reference:{tag:'타 분야 레퍼런스 응용',title:'반려견 영양제 광고의 연출을 뷰티 영상에 응용했습니다',summary:'반려견 오메가3 광고의 표현과 제품 공식 자료를 참고해 제작한 영상입니다.',keywords:'영상 숏폼 광고 레퍼런스 반려견 오메가3 스니핏',meta:['개인 기획·제작 실습','카테고리를 넘은 레퍼런스'],poster:'assets/abdfaaee4f395b615168.webp',category:'reference',cardTitle:'카테고리를 넘어<br>연출의 힌트를 찾다',cardDescription:'반려견 오메가3 광고를 표현 레퍼런스로',proof:'타 분야 표현을 제품에 응용',body:()=>`<p class="detail-intro">스니핏에서 반려견 오메가3 광고의 노출 관련 지표와 게시 기간을 확인하고, 표현 방식을 살폈습니다. 이 구조와 메디큐브 공식 홈페이지의 제품 자료를 참고해 영상을 제작했습니다.</p>${video('assets/05ea074abdcde125754b.mp4','assets/abdfaaee4f395b615168.webp')}${section('기획 | 같은 업종 안에서만 찾지 않기','<p>다른 제품군이라도 제품의 특징을 장면으로 보여주는 방식은 참고할 수 있다고 봤습니다. 전달할 메시지에 맞춰 표현을 다시 구성했습니다.</p>')}${section('본인 역할','<p>레퍼런스 탐색, 제품 자료 확인, 영상 기획·제작을 담당했습니다.</p>')}`},
 usp:{tag:'제품 USP 기반 · 이미지 콘텐츠',title:'미스트를 5cm와 20cm에서 뿌리면 어떻게 다를까?',summary:'미스트 분사 거리 5cm와 20cm에 따른 제형 차이를 비교하는 이미지입니다.',keywords:'영상 이미지 광고 USP 미스트 제형 비교 제품 특장점',meta:['개인 기획·제작 실습','제품 특장점 시각화'],poster:'assets/usp.webp',category:'reference',cardTitle:'5cm와 20cm,<br>제형의 차이를 한눈에',cardDescription:'분사 거리별 사용 장면을 비교한 이미지',proof:'제품 USP → 시각적 비교',body:()=>`<p class="detail-intro">제품의 독특한 제형을 시각적으로 보여주는 데 주목했습니다. 분사 거리에 따른 차이를 한 화면에서 비교해 호기심을 만들고자 했습니다.</p>${figure('assets/usp.webp','미스트의 5cm와 20cm 분사 거리에 따른 제형 차이 비교 이미지','제품의 분사 거리별 차이를 보여주기 위해 제작한 개인 실습 이미지.')} ${section('기획 | 기능을 읽기 전에 차이를 보게','<p>제품 썸네일의 문구를 참고해 5cm와 20cm를 비교하는 구성을 만들었습니다. 추상적인 특장점 대신 눈으로 구별할 수 있는 사용 조건을 보여주고자 했습니다.</p>')}`},
 detail:{tag:'현대홈쇼핑 H-Academy · 상세페이지 실습',title:'제품 설명 전에, 내 고민이라고 느끼게.',summary:'바삽 샴푸의 상세페이지 흐름·카피·Figma 제작을 담당했습니다.',keywords:'상세페이지 피그마 Figma 카피 샴푸 바삽 커머스 기획',meta:['상세페이지 흐름 설계','카피 작성','Figma 제작'],body:()=>`<p class="detail-intro">바삽 샴푸를 가상으로 소개하는 실습에서 두피·모발 고민에 대한 공감부터 제품 이해, 구매 제안으로 이어지는 상세페이지를 기획했습니다.</p>${figure('assets/614d50940cf393d417ef.webp','두피·모발 고민에서 시작하는 상세페이지 도입 구성','공포·공감·해결 순서로 구성한 상세페이지 첫 화면.')} ${section('흐름 | 고객이 이해할 순서로','<p>고민에 대한 공감 → 해결 방향 → 제품 강점 → 신뢰 근거 → 구매 제안 → 행동 촉구의 순서로 구성했습니다. 각 구간에서 다음 내용을 읽을 이유가 생기도록 헤드라인을 작성했습니다.</p>')}${section('피드백 | 판매 플랫폼에 맞게 수정하기','<p>플랫폼 특성에 맞는 구성이 필요하다는 피드백을 받았습니다. 기존 같은 라인 제품의 전개 방식을 참고해 첫 헤드라인과 정보 배치를 다듬었습니다.</p>')}${figure('assets/e92e85c4aa7ef6bb25a7.webp','바삽 샴푸 상세페이지 Figma 전체 작업 구성','이미지를 눌러 전체 작업 구성을 확대할 수 있습니다.')} ${section('본인 역할','<p>상세페이지 흐름 설계, 카피 작성, Figma 제작을 담당했습니다.</p>')}`},
 'basap-ad':{tag:'현대홈쇼핑 H-Academy · 광고 제작 실습',title:'‘모발 재건축’을 이미지와 15초 영상으로.',summary:'바삽 제품 메시지를 이미지 광고 1종과 영상 광고 1종으로 확장했습니다.',keywords:'광고 메타 Meta 바삽 샴푸 영상 이미지 황결합 모발 재건축',meta:['본인 소재 기획·제작','이미지 1종','15초 영상 1종'],body:()=>`<p class="detail-intro">바삽 샴푸의 와디즈 출시를 알리기 위해 이미지 광고와 15초 영상 광고를 제작했습니다. 영상은 출시 사전 캠페인의 Meta 광고로 집행됐습니다.</p>${figure('assets/basap-meta-static.webp','황결합 포인트와 모발 결합 케어 메시지를 강조한 바삽 이미지 광고','이미지 광고: 제품의 황결합 포인트를 핵심 카피와 장면으로 강조.')} ${section('이미지 | 한눈에 보이는 핵심 메시지','<p>제품의 포인트인 황결합을 강조해 모발 결합 케어 메시지를 전달했습니다. 제품과 핵심 문구가 먼저 보이도록 구성했습니다.</p>')}${video('assets/basap-meta-video.mp4','assets/basap-meta-poster.webp',true)}${section('15초 영상 | 설명을 구조 장면으로 바꾸기','<p>개비스콘 광고의 긴급 구조 연출에서 착안했습니다. 머리카락이 끊어지는 순간 작은 작업자들이 출동하는 장면으로 바삽의 ‘모발 재건축’ 콘셉트를 전달했습니다.</p>')}${section('본인 역할','<p>이미지·영상 광고 소재의 콘셉트 기획과 제작을 담당했습니다.</p>')}`},
 shoot:{tag:'현대홈쇼핑 H-Academy · 팀 촬영 실습',title:'제품이 중심인 장면을 준비했습니다.',summary:'필요한 촬영 컷을 검토하고, 현장에서 모델 헤어 연출을 맡았습니다.',keywords:'촬영 디렉션 기획 바삽 모델 헤어 연출 협업 팀',meta:['팀 촬영 참여','5시간 촬영 계획','모델 헤어 연출'],body:()=>`<p class="detail-intro">상세페이지에 필요한 장면을 먼저 정하고, 5시간의 촬영을 전제로 모델과 컷을 구성한 팀 프로젝트입니다. 현장에서는 모델의 헤어 연출을 담당했습니다.</p>${figure('assets/basap-academy-shoot.webp','현대홈쇼핑 H-Academy 바삽 샴푸 팀 촬영 현장','팀 촬영 실습 현장. 본인은 모델의 헤어 정돈과 컷별 헤어 상태 조정을 담당했습니다.')} ${section('준비 | 어떤 정보가 장면에 담겨야 하는가','<p>제품 로고가 정면으로 보이는 컷과 손에 든 컷 등, 제품을 명확하게 보여주는 구도를 검토했습니다.</p>')}${section('현장 역할 | 컷마다 헤어 상태를 맞추기','<p>필요한 장면에 맞춰 모델의 머리 모양을 정돈했습니다. 조원들의 요청에 따라 촬영 중 헤어 상태를 조정했습니다.</p>')}${section('배운 점','<p>모델의 동작과 시선도 제품을 잘 보여주기 위한 요소라는 점을 배웠습니다. 촬영 전에 필요한 장면을 정리해야 제한된 시간 안에서 결과물을 만들 수 있었습니다.</p>')}`},
 partnership:{tag:'중국인 인플루언서·국내 의료진 협업',title:'함께할 사람을 찾고, 협업 조건을 맞추다.',summary:'국내 의료진 후보 10명 탐색, 섭외·역할·수익 배분 조건 협상을 맡았습니다.',keywords:'협업 인플루언서 중국어 HSK 섭외 협상 의료진 피부과 통역',meta:['국내 의료진 섭외 주도','조건 협상','한중 통역 지원'],body:()=>`<p class="detail-intro">중국인 인플루언서가 제안한 외국인 환자 유치 프로젝트에서 국내 피부과 의료진을 직접 탐색하고 섭외했습니다. 양측의 역할과 배분 조건을 협의하고 미팅에서 한중 통역을 지원했습니다.</p>${figure('assets/1d7bc5099066a4ef7b96.webp','중국인 인플루언서와 진행한 국내 의료진 협업 미팅','프로젝트 협업 현장. 중국어권 SNS 운영은 중국인 파트너가 담당했습니다.')} ${section('탐색 | 협업 의지가 있는 파트너 찾기','<p>성수·홍대·명동·강남 등 서울 주요 상권을 중심으로 Instagram에서 피부과 의료진 후보 10명을 추렸습니다. 복수 후보에게 협업 가능성과 중국인 환자 유치 의향을 확인한 뒤, 최종 1명과 미팅을 진행했습니다.</p>')}${section('협의 | 역할과 조건을 구체적으로','<p>의료진과 협업 범위와 참여자별 역할을 정리하고 수익 배분 조건을 협상했습니다. 양측이 취지를 이해할 수 있도록 미팅에서 간단한 한중 통역도 맡았습니다.</p>')}${section('본인과 파트너의 역할','<ul><li><b>본인:</b> 국내 의료진 탐색·섭외, 협업 범위와 배분 조건 협의, 미팅 한중 통역 지원</li><li><b>중국인 파트너:</b> 중국어권 SNS 채널 운영</li></ul>')}`},
 profile:{tag:'PROFILE · 김우중',title:'콘텐츠를 끝까지 만드는 사람, 김우중.',summary:'동물생명공학 전공, 유튜브 10만 구독자, 커머스 콘텐츠 제작 경험.',keywords:'소개 이력 전공 동물생명공학 도구 자격 학력 HSK 중국어',meta:[],body:()=>`<div class="profile-big"><img src="assets/profile-kuj.webp" alt="김우중 프로필"><div><h2 class="project-title">김우중</h2><p>콘텐츠 마케터 지원</p></div></div><div class="detail-key">관심을 끄는 표현을 찾고,<br>자료를 이야기로 엮고,<br>직접 만든 뒤 반응을 확인합니다.</div><dl class="detail-table"><dt>학력</dt><dd>중앙대학교 동물생명공학 전공<br>2013.03 ~ 2020.02</dd><dt>콘텐츠 운영</dt><dd>개인 유튜브 채널 기획·운영<br>채널 구독자 105,192명</dd><dt>직무 교육</dt><dd>현대홈쇼핑 H-Academy<br>MD &amp; 바잉 트랙 · 2026.09 ~ 교육 중</dd><dt>협업</dt><dd>중국인 인플루언서 협업<br>국내 의료진 섭외 · 조건 협상 · 한중 통역 지원</dd><dt>활용 도구</dt><dd>CapCut · Premiere Pro · Photoshop<br>Figma · Google Flow · Higgsfield</dd><dt>자격·어학</dt><dd>HSK 6급 · 축산기사 · 컴퓨터활용능력 2급</dd><dt>연락처</dt><dd><a href="mailto:hightz01@naver.com">hightz01@naver.com</a></dd></dl>${section('펫프렌즈에서 만들고 싶은 콘텐츠','<p>보호자가 실제로 궁금해하는 질문에서 시작하고 싶습니다. 제품을 고르는 기준, 사용하면서 겪는 불편, 리뷰에서 반복되는 만족을 쉬운 정보와 생생한 장면으로 풀겠습니다.</p>')}${section('전공을 연결하는 방식','<p>동물생명공학 전공의 배경지식은 자료를 이해하고 추가로 확인할 지점을 찾는 데 활용하겠습니다. 건강·영양 콘텐츠는 정확한 근거와 전문가 검토를 바탕으로 제작하겠습니다.</p>')}<a class="source-link" href="mailto:hightz01@naver.com">김우중에게 이메일 보내기</a>`}
};

projects.youtube.title='유튜브 콘텐츠 기획·운영 성과';
projects.thumbnail.title='댓글 관찰을 통한 썸네일 문구 개선';
projects.review.title='리뷰 속 탄력과 촉촉함을 17초 영상으로';
projects.review.cardTitle='리뷰 500건 분석을 활용한<br>사용감 표현 영상';
projects.review.cardDescription='약 17초 · 젤리의 움직임과 광택으로 표현';
projects.faq.title='“AGE-R, 뭐가 다를까?”에 답하는 12초 영상';
projects.faq.cardTitle='제품 차이를 묻는 문의를<br>비교형 영상으로 구성';
projects.faq.cardDescription='약 12초 · AGE-R 제품의 역할 비교';
projects.detail.title='두피 고민에서 시작하는 바삽 상세페이지';
projects['basap-ad'].title='바삽 샴푸 15초 광고, 노출 순위 상위 24%';
projects['basap-ad'].summary='와디즈 출시 사전 캠페인에 집행한 15초 영상 광고가 스니핏 노출 순위 636개 중 152위를 기록했습니다.';
projects.shoot.title='바삽 촬영 컷을 검토하고 모델의 헤어를 연출했습니다';
projects.partnership.title='후보 10명을 추려 의료진 1명과 미팅을 진행했습니다';
projects.story={tag:'유튜브 · 스토리 구성',title:'여러 자료를 하나의 이야기로 구성한 방식',summary:'자료 조사에서 중심 질문과 정보 배치까지의 기획 과정입니다.',keywords:'스토리 스토리텔링 자료 조사 기획 구성',meta:['개인 채널 기획·운영'],body:()=>document.querySelector('#story').innerHTML};
projects.proposal={tag:'펫프렌즈 · 브랜드 숏폼 제안',title:'강아지가 더 잘 안다',summary:'자기 택배인 줄 아는 듯 상자를 먼저 물고 오는 강아지가 주인공인 브랜드 숏폼입니다.',keywords:'펫프렌즈 강아지 반려동물 택배 장난감 숏폼 제안',meta:['브랜드 숏폼','약 21초'],body:()=>document.querySelector('#proposal').innerHTML};
const galleryIds=['review','faq'];
const grid=document.querySelector('#video-grid');
function workCard(id){const p=projects[id];return `<button class="work-card" data-open="${id}" data-category="${p.category}"><div class="thumb"><img src="${p.poster}" alt="${p.title}" loading="lazy"><span class="type-label">${id==='usp'?'이미지 제작':'영상 제작'}</span>${id==='usp'?'':'<span class="play" aria-hidden="true">▶</span>'}</div><span class="work-tag">${p.tag}</span><h3>${p.cardTitle}</h3><p>${p.cardDescription}</p><span class="small-proof">${p.proof}</span></button>`;}
grid.innerHTML=galleryIds.map(workCard).join('');
document.querySelector('#extra-video-grid').innerHTML=['family','urgency','reference','usp'].map(workCard).join('');


const aprSource='https://kim-ujoong-portfolio.springycandy1.chatgpt.site/assets/';
const intentData={
 review:{flow:'‘탱탱·탄력·촉촉·콜라겐’이 반복되는 리뷰 관찰 → 사용감을 움직임과 광택으로 시각화',rows:[
 ['관찰한 내용','전체 리뷰 2,693건 중 Apify로 수집한 500건을 분석했습니다. 158건(31.6%)에 ‘탱탱·탄력·촉촉·콜라겐’ 중 하나 이상이 등장했습니다.'],
 ['기획 판단','고객이 후기에 남긴 사용감이 첫 장면에서 드러나도록 기획했습니다.'],
 ['영상에 반영','분홍색 공장과 생산라인을 공간 레퍼런스로 삼았습니다. 젤리가 눌리는 움직임으로 탄력을, 촉촉한 광택으로 수분감을 표현했습니다.']
 ],proofs:[['e74ef118e274cbc5063b.png','‘쫀쫀·촉촉’을 언급한 실제 후기']],refs:[['de785af525e0696569d6.jpg','공간·색감 레퍼런스 · 분홍색 공장']]},
 faq:{flow:'“AGE-R, 뭐가 다를까?”에 관한 문의글 관찰 → 제품별 역할 비교',rows:[
 ['관찰한 내용','제품 문의란에서 “어떤 제품을 추천하나요?”, “기능이 다른가요?”, “제품 간 차이점이 뭔가요?”처럼 선택과 기능 차이를 묻는 질문을 반복해서 확인했습니다.'],
 ['기획 판단','구매 전에 헷갈리는 제품별 역할을 비교할 수 있도록, 같은 기준으로 각 제품을 보여주기로 했습니다.'],
 ['영상에 반영','고객의 질문으로 영상을 열고, 약 12초 동안 각 제품과 역할을 순서대로 보여줬습니다.']
 ],proofs:[['36613b772953bec88e42.png','AGE-R 제품 선택·기능 비교에 관한 실제 문의글 6건']]},
 family:{flow:'부모가 자녀를 위해 구매한 후기 관찰 → 사용자와 구매자를 나눈 가족 타깃 기획',rows:[
 ['관찰한 내용','레드라인 후기에서 부모가 자녀의 피부 고민 때문에 제품을 고르고, 사용 후 경험을 남긴 사례를 확인했습니다.'],
 ['기획 판단','자녀의 피부 고민을 덜어주려는 부모도 콘텐츠의 독자가 될 수 있다고 보고, 가족을 대상으로 한 영상을 기획했습니다.'],
 ['레퍼런스 적용','정관장 광고에서 가족을 향한 마음을 제품과 연결하는 배경음악의 분위기를 참고했습니다. 이 감정의 흐름을 AI 영상과 음악으로 옮겼습니다.']
 ],proofs:[['6203cbb75577ddabf7b3.png','부모의 자녀용 레드라인 구매·사용 경험 후기 6건']],refs:[['53754630c43b5ca92a09.mp4','음악·감정 표현 레퍼런스 · 정관장 광고']]},
 urgency:{flow:'TS샴푸 광고의 마감 연출 관찰 → 초침 소리를 더해 긴박감 강화',rows:[
 ['레퍼런스 선정','APR 제작 당시 스니핏에서 TS샴푸 광고의 상위 4% 표시와 112일간 게시 기록을 확인하고, 관심을 끄는 표현을 살펴볼 대상으로 골랐습니다.'],
 ['기획 판단','제품 종류보다 “시간이 지나면 기회를 놓친다”는 마감 구조에 주목했습니다. 이 구조를 뷰티 제품 영상에 응용하고자 했습니다.'],
 ['영상에 반영','마감 요소에 점점 빨라지는 초침 소리를 더했습니다. 시간이 흐르는 감각을 시각과 소리로 함께 전달해 긴박감을 강화했습니다.']
 ],proofs:[['b76ad883d201cf932586.png','APR 제작 당시 확보한 TS샴푸 광고 참고 화면']],refs:[['2275cdd28d75e6157a5b.mp4','연출 레퍼런스 · TS샴푸 광고']]},
 reference:{flow:'반려견 오메가3 광고 표현 분석 → 제품 공식 B/F 자료를 활용한 뷰티 영상',rows:[
 ['레퍼런스 선정','스니핏에서 반려견 오메가3 광고의 상위 1% 표시와 446일간 게시 기록을 확인한 뒤, 다른 제품군에서도 응용할 표현을 찾았습니다.'],
 ['기획 판단','같은 업종의 광고에만 한정하지 않고, 제품의 특징과 변화를 장면으로 전달하는 방식에 주목했습니다.'],
 ['영상에 반영','광고의 표현 방식을 참고하고, 메디큐브 공식 홈페이지의 비포·애프터 자료를 제작에 활용했습니다.']
 ],proofs:[['0a7eede8a60c4cc0299a.png','APR 제작 당시 확보한 오메가3 광고 참고 지표'],['33a28399673de25138e5.png','영상 제작에 참고한 메디큐브 공식 비포·애프터 자료']],refs:[['d051a851323448bd7974.mp4','표현 레퍼런스 · 반려견 오메가3 광고']]},
 usp:{flow:'제품의 분사 거리별 제형 차이 관찰 → 5cm·20cm 비교 이미지',rows:[
 ['관찰한 내용','제품의 독특한 제형이 충분히 드러나지 않는다는 점에 주목했습니다.'],
 ['기획 판단','제품 특장점을 문장으로 설명하기보다, 분사 거리라는 사용 조건에 따라 달라지는 모습을 한눈에 보여주고자 했습니다.'],
 ['이미지에 반영','올리브영의 해당 제품 썸네일 문구를 참고해 5cm와 20cm를 나란히 배치했습니다. 거리별 차이를 비교하며 호기심을 느끼도록 구성했습니다.']
 ],proofs:[['baf3154c88c3fc82580b.png','제형 차이 기획의 출발점이 된 제품 참고 화면']],refs:[['7b963cd430e073f25cdd.png','카피 레퍼런스 · 올리브영 제품 썸네일']]},
 detail:{flow:'두피·모발 고민에서 출발 → 제품 이해와 구매 제안으로 이어지는 상세페이지',rows:[
 ['기획 의도','두피·모발 고민에 먼저 공감한 뒤, 제품의 역할과 강점을 이해할 수 있도록 정보의 순서를 설계했습니다.'],
 ['구성에 반영','고민 공감 → 해결 방향 → 제품 강점 → 신뢰 근거 → 구매 제안 순서로 흐름을 만들고, 각 구간의 헤드라인을 작성했습니다.'],
 ['피드백 반영','와디즈에 맞는 구성이 필요하다는 피드백을 받았습니다. 같은 라인 제품의 상세페이지를 참고해 첫 헤드라인에서 두피 고민과 샴푸의 역할이 바로 연결되도록 문구와 정보 배치를 다듬었습니다.']
 ]},
 'basap-ad':{flow:'개비스콘 광고의 긴급 구조 연출 관찰 → 바삽의 ‘모발 재건축’ 장면으로 응용',rows:[
 ['이미지 기획','이미지에는 ‘황결합’을 핵심 문구로 배치해 모발 결합 케어라는 제품 메시지를 담았습니다.'],
 ['레퍼런스 선택','개비스콘 광고에서 작은 소방수들이 긴급하게 투입되는 구조 장면에 주목했습니다. 문제 상황과 해결을 짧게 보여주는 방식이 제품 메시지와 연결된다고 판단했습니다.'],
 ['영상에 반영','작은 구조대원이 길게 늘어나는 샴푸 제형을 타고 오르는 장면으로 ‘모발 재건축’을 표현했습니다. 직접 제작한 15초 영상은 와디즈 출시 사전 캠페인의 Meta 광고로 집행됐습니다.']
 ]},
 shoot:{flow:'상세페이지에 필요한 장면 검토 → 제품 중심의 컷과 현장 헤어 연출',rows:[
 ['촬영 준비','팀은 5시간 촬영을 전제로 모델과 촬영 컷을 구성했습니다. 저는 로고가 정면으로 보이는 컷과 모델이 제품을 손에 든 컷처럼 상세페이지에 쓸 구도를 검토했습니다.'],
 ['현장에 반영','필요한 장면과 조원들의 요청에 맞춰 모델의 머리 모양을 정돈하고, 컷마다 헤어 상태를 조정했습니다.']
 ]},
 partnership:{flow:'국내 의료진 후보 탐색 → 협업 의향 확인 → 역할·배분 조건 조율',rows:[
 ['섭외 기준','성수·홍대·명동·강남 등 서울 주요 상권의 의료진을 Instagram에서 탐색하고 후보 10명을 추렸습니다.'],
 ['협업 진행','중국인 환자 유치 의향과 협업 가능성을 확인한 뒤 최종 1명과 미팅을 진행했습니다. 국내 의료진과 역할·배분 조건을 협의하고 한중 통역을 지원했습니다.']
 ]}
};
function renderIntent(id){
 const data=intentData[id];if(!data)return '';
 return '<div class="intent-explanation"><h4>콘텐츠 기획 의도</h4><p class="intent-flow">'+data.flow+'</p><dl>'+data.rows.map(([label,text])=>'<div><dt>'+label+'</dt><dd>'+text+'</dd></div>').join('')+'</dl></div>'+
 (data.proofs||[]).map(([file,label])=>'<figure class="intent-proof"><figcaption>'+label+'</figcaption><img src="'+aprSource+file+'" alt="'+label+'" loading="lazy" decoding="async"></figure>').join('')+
 ((data.refs||[]).length?'<div class="intent-references">'+data.refs.map(([file,label])=>'<a class="source-link" href="'+aprSource+file+'" target="_blank" rel="noopener">'+label+' ↗</a>').join('')+'</div>':'');
}

function inlineCase(id){
 const p=projects[id], source=document.createElement('div');source.innerHTML=p.body();
 const visuals=[...source.querySelectorAll('.detail-figure,.video-stage')].map(el=>{
 el.querySelectorAll('[data-zoom]').forEach(img=>{img.removeAttribute('data-zoom');img.removeAttribute('role');img.removeAttribute('tabindex');img.removeAttribute('aria-label');});
 el.querySelectorAll('video').forEach(v=>{v.setAttribute('muted','');v.setAttribute('autoplay','');v.setAttribute('loop','');v.muted=true;v.autoplay=true;v.loop=true;});
 return el.outerHTML;
 }).join('');
 const notes={
 youtube:['질문 → 배경·단서 → 해석','자료 조사 · 구성 · 제목·썸네일 · 편집 · 게시 · 반응 분석'],
 review:['탱탱·탄력 → 젤리의 움직임 / 촉촉 → 광택','리뷰 수집·분석 · 장면 기획 · AI 제작·편집'],
 faq:['“AGE-R, 뭐가 다를까?” → 제품별 역할 비교','고객 문의 조사 · 비교 구성 · 영상 제작·편집'],
 family:['부모가 자녀를 위해 구매한 후기 → 가족 타깃 가설','후기 관찰 · 콘셉트 · AI 영상·음악 · 편집'],
 urgency:['레퍼런스의 마감 연출 → 빨라지는 초침 소리','광고 탐색 · 장면·사운드 기획 · 편집'],
 reference:['반려견 오메가3 광고의 표현 → 뷰티 제품 영상에 응용','레퍼런스 탐색 · 제품 자료 확인 · 제작'],
 usp:['5cm / 20cm → 분사 거리별 제형 비교','제품 특장점 선정 · 비교 이미지 기획·제작'],
 detail:['고민 공감 → 해결 방향 → 강점·근거 → 구매 제안','흐름 설계 · 카피 작성 · Figma 제작'],
 'basap-ad':['황결합 메시지 → 이미지 광고 / 모발 재건축 → 15초 영상','이미지·영상 콘셉트 기획 · 소재 제작'],
 shoot:['5시간 촬영 계획 / 제품 로고·손에 든 컷 검토','모델 헤어 정돈 · 조원 요청에 따른 컷별 상태 조정'],
 partnership:['서울 주요 상권 조사 → 후보 10명 → 최종 1명 미팅','국내 의료진 섭외 · 조건 협상 · 한중 통역 지원']
 };
 const n=notes[id];
 const extra=id==='youtube'?source.querySelector('.detail-metrics').outerHTML:
 id==='review'?'<div class="detail-metrics"><div><b>500건</b><span>분석 리뷰</span></div><div><b>158건</b><span>관련 표현 포함</span></div><div><b>31.6%</b><span>분석 표본 내 비율</span></div></div>':
 id==='basap-ad'?'<p class="detail-key"><b>15초 영상 광고 · 636개 중 152위</b><br>와디즈 오픈예정 광고 노출 순위 · 스니핏, 2026.12.01 확인</p>':'';
 const learning=id==='youtube'?'<div class="visual-caption"><p><b>채널 운영</b>2022.12–2026.08 · 해외 뉴스·사건 기반 스토리텔링</p><p><b>시청층·형식</b>35~44세 남성 중심 · 8~10분 영상</p><p><b>대표 영상 구독 증가</b>약 1,900명</p></div>':id==='shoot'?'<div class="visual-caption shoot-learning"><p><b>배운 점</b>제품이 화면의 중심이 되도록 컷을 구성하는 법을 배웠습니다. 모델의 동작과 시선도 제품이 돋보이도록 설계해야 한다는 점을 배웠습니다.</p></div>':'';
 const reference=id==='basap-ad'?'<a class="source-link" href="https://www.youtube.com/watch?v=GW5BTiqjbxA" target="_blank" rel="noopener">연출 레퍼런스 · 개비스콘 광고 ↗</a>':'';
 return '<article class="inline-case" id="case-'+id+'"><span class="eyebrow">'+p.tag+'</span><h3>'+p.title+'</h3>'+extra+visuals+renderIntent(id)+'<div class="visual-caption">'+(intentData[id]?'':'<p><b>기획</b>'+n[0]+'</p>')+'<p><b>담당</b>'+n[1]+'</p></div>'+learning+reference+(source.querySelector('.detail-note')?.outerHTML||'')+'</article>';
}
const inlineSections={youtube:['youtube'],videos:['review','faq','family','urgency','reference','usp'],commerce:['detail','basap-ad','shoot'],collaboration:['partnership']};
for(const [target,ids] of Object.entries(inlineSections)){
 const el=document.getElementById(target),heading=el.querySelector('.section-title')?.outerHTML||'';
 el.innerHTML=heading+ids.map(inlineCase).join('');
}
document.querySelector('#case-youtube > h3')?.remove();
document.querySelector('#case-youtube > .eyebrow')?.remove();
const profileSource=document.createElement('div');profileSource.innerHTML=projects.profile.body();
document.querySelector('#about').insertAdjacentHTML('afterend','<div class="inline-profile">'+profileSource.querySelector('.detail-table').outerHTML+'</div>');
document.querySelectorAll('[data-open]').forEach(el=>{
 const id=el.dataset.open;const a=document.createElement('a');a.className=el.className;a.href=id==='profile'?'#about':'#case-'+id;a.textContent=id==='profile'?'소개·이력':'대표 성과';el.replaceWith(a);
});
document.querySelector('#story .story-workflow').classList.add('compact-workflow');
document.querySelectorAll('#story .case-step p,#story .case-lead,#story .case-insight').forEach(el=>el.remove());
const projectDialog=document.querySelector('#project-dialog');
const projectBody=document.querySelector('#project-body');
const searchDialog=document.querySelector('#search-dialog');
const imageDialog=document.querySelector('#image-dialog');
let lastFocused=null;
function openProject(id){if(searchDialog.open)searchDialog.close();const el=document.getElementById(id==='profile'?'about':id==='story'?'story':id==='proposal'?'proposal':id==='thumbnail'?'improvement':'case-'+id);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#'+el.id);}}
function lockScroll(){document.body.style.overflow=document.querySelector('dialog[open]')?'hidden':'';}
document.addEventListener('click',e=>{const open=e.target.closest('[data-open]');if(open){openProject(open.dataset.open);return;}const zoom=e.target.closest('[data-zoom]');if(zoom){const z=document.querySelector('#zoom-image');z.src=zoom.src;z.alt=zoom.alt;imageDialog.showModal();lockScroll();return;}const close=e.target.closest('.close-dialog');if(close){close.closest('dialog').close();}});
document.querySelectorAll('dialog').forEach(dialog=>{dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());lockScroll();if(!document.querySelector('dialog[open]')&&lastFocused&&document.contains(lastFocused))lastFocused.focus({preventScroll:true});});});
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn));});grid.querySelectorAll('[data-category]').forEach(card=>card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter);}));
const queryInput=document.querySelector('#modal-query');
function renderResults(q){const words=q.trim().toLowerCase().split(/\s+/).filter(Boolean);const hits=Object.entries(projects).filter(([id,p])=>words.every(w=>(p.title+' '+p.summary+' '+p.keywords).toLowerCase().includes(w)));const container=document.querySelector('#search-results');container.replaceChildren();const summary=document.createElement('p');summary.className='result-summary';summary.textContent=words.length?`“${q}” 검색 결과 ${hits.length}건`:'관심 있는 경험을 골라보세요.';container.append(summary);if(!hits.length){const el=document.createElement('p');el.className='no-results';el.textContent='일치하는 경험이 없어요. 유튜브, 리뷰, 영상, 상세페이지로 검색해보세요.';container.append(el);}hits.forEach(([id,p])=>{const btn=document.createElement('button');btn.className='search-result';btn.dataset.open=id;const tag=document.createElement('small');tag.textContent=p.tag;const name=document.createElement('b');name.textContent=p.title;const description=document.createElement('p');description.textContent=p.summary;btn.append(tag,name,description);container.append(btn);});}
function openSearch(q=''){lastFocused=document.activeElement;queryInput.value=q;renderResults(q);if(!searchDialog.open)searchDialog.showModal();lockScroll();queryInput.focus();}
document.querySelector('#mobile-search').addEventListener('click',()=>openSearch());
document.querySelector('.intro-panel .search-form').addEventListener('submit',e=>{e.preventDefault();openSearch(document.querySelector('#experience-search').value);});
document.querySelector('.modal-search').addEventListener('submit',e=>{e.preventDefault();renderResults(queryInput.value);});
queryInput.addEventListener('input',()=>renderResults(queryInput.value));
document.querySelectorAll('[data-search]').forEach(btn=>btn.addEventListener('click',()=>openSearch(btn.dataset.search)));
const navLinks=[...document.querySelectorAll('.tabs a')];
const trackedSections=[...document.querySelectorAll('#home,main > section[id]')];
const sectionGroups={home:'home',youtube:'youtube',story:'youtube',improvement:'youtube',retention:'youtube',followup:'youtube',videos:'videos',commerce:'commerce',collaboration:'collaboration',proposal:'proposal'};
let currentNavGroup='';
function updateNav(){
 const tabs=document.querySelector('.tabs');
 const marker=tabs.getBoundingClientRect().bottom+20;
 document.documentElement.style.setProperty('--navigation-height',Math.ceil(marker)+'px');
 let active='home';
 for(const sec of trackedSections){if(sec.getBoundingClientRect().top<=marker+1)active=sec.id;}
 const group=sectionGroups[active]||'home';
 navLinks.forEach(a=>{const selected=a.getAttribute('href')==='#'+group;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
 if(currentNavGroup!==group){
  currentNavGroup=group;
  const selected=navLinks.find(a=>a.getAttribute('href')==='#'+group);
  if(selected){const tr=tabs.getBoundingClientRect(),ar=selected.getBoundingClientRect();if(ar.left<tr.left+12)tabs.scrollLeft-=tr.left+12-ar.left;else if(ar.right>tr.right-12)tabs.scrollLeft+=ar.right-tr.right+12;}
 }
}
let scrollTick=false;
function scheduleNav(){if(!scrollTick){scrollTick=true;requestAnimationFrame(()=>{updateNav();scrollTick=false;});}}
window.addEventListener('scroll',scheduleNav,{passive:true});
window.addEventListener('resize',scheduleNav,{passive:true});
updateNav();
let anchorRequest=0;
document.addEventListener('click',async e=>{
 const link=e.target.closest('a[href^="#"]');if(!link)return;
 const href=link.getAttribute('href');if(!href||href==='#')return;
 const target=document.getElementById(href.slice(1));if(!target)return;
 e.preventDefault();const request=++anchorRequest;
 const before=[...document.querySelectorAll('main img')].filter(img=>Boolean(img.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING));
 before.forEach(img=>img.loading='eager');
 await Promise.allSettled(before.map(img=>img.decode()));
 if(request!==anchorRequest)return;
 updateNav();
 target.scrollIntoView({behavior:'instant',block:'start'});
 history.replaceState(null,'',href);updateNav();
});
document.addEventListener('keydown',e=>{if(e.target.matches('[data-zoom]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click();}});


// Export a self-contained copy using the public files on this page.
let preparingDownload=false;
document.querySelectorAll('[data-download]').forEach(link=>link.addEventListener('click',async e=>{
 e.preventDefault();if(preparingDownload)return;preparingDownload=true;
 const label=link.textContent;link.textContent='파일 준비 중…';link.setAttribute('aria-busy','true');
 try{
  let output;
  if(location.protocol==='file:'){
   const copy=document.documentElement.cloneNode(true);
   copy.querySelectorAll('dialog[open]').forEach(d=>d.removeAttribute('open'));
   copy.querySelector('body').style.overflow='';
   copy.querySelectorAll('[data-download]').forEach(a=>{a.textContent=a===link?'HTML 다운로드':a.textContent;a.removeAttribute('aria-busy');});
   output='<!doctype html>\n'+copy.outerHTML;
  }else{
   const fetchText=async path=>{const r=await fetch(new URL(path,location.href));if(!r.ok)throw Error('파일을 불러오지 못했습니다.');return r.text();};
   const [page,css,script]=await Promise.all(['index.html','style.css','app.js'].map(fetchText));
   output=page.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>');
   output=output.replace(/<script src="app\.js(?:\?[^"<>]*)?"><\/script>/,'<scr'+'ipt>'+script+'</scr'+'ipt>');
   const refs=[...new Set(output.match(/assets\/[A-Za-z0-9_.-]+/g)||[])];
   const embedded=new Map();let next=0;
   async function worker(){while(next<refs.length){const ref=refs[next++];const response=await fetch(new URL(ref,location.href));if(!response.ok)throw Error('이미지 또는 영상을 불러오지 못했습니다.');const blob=await response.blob();const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);});embedded.set(ref,data);}}
   await Promise.all([worker(),worker(),worker()]);
   for(const ref of refs.sort((a,b)=>b.length-a.length))output=output.split(ref).join(embedded.get(ref));
  }
  const url=URL.createObjectURL(new Blob([output],{type:'text/html;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='김우중_펫프렌즈_포트폴리오.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }catch(error){alert('다운로드를 준비하지 못했습니다. 잠시 후 다시 시도해주세요.');}
 finally{preparingDownload=false;link.textContent=label;link.removeAttribute('aria-busy');}
}));
