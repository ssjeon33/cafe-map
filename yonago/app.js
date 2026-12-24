import { CATS, PLACES, PLANS, MUST, ZONES } from './data.js';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const by=Object.fromEntries(PLACES.map(p=>[p.id,p]));
const I={
 crab:'<path d="M12 9c-4 0-6.5 2-6.5 4.600S8.5 18 12 18s6.5-1.8 6.5-4.400S16 9 12 9zM10 9V6.500M14 9V6.500M5.5 12 3 9.5 4.5 5M18.5 12 21 9.5 19.5 5M6 16l-2.5 2.500M18 16l2.5 2.5"/>',
 sea:'<path d="M3 12c3-5 9-6 13-2l5-3v10l-5-3c-4 4-10 3-13-2zM8 11.500v.01"/>',
 meat:'<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-4 4-5.5 4-11 4 2 9 6 9 11 0 3.4-2.5 6-6.5 6zM12 21c-1.8-1.5-1.8-4 0-6 1.8 2 1.8 4.5 0 6z"/>',
 udon:'<path d="M3 12h18c0 4-3 7-6 8H9c-3-1-6-4-6-8zM9 12V4M13 12V4M7 6l12-2"/>',
 ramen:'<path d="M3 12h18c0 4-3 7-6 8H9c-3-1-6-4-6-8zM8 8c0-2 1.5-2 1.5-4M12.5 8c0-2 1.5-2 1.5-4"/>',
 izakaya:'<path d="M6 8h9v12H6zM15 11h3a1.500 1.500 0 0 1 1.500 1.500v3A1.500 1.500 0 0 1 18 17h-3M6 8a2.500 2.500 0 0 1 1-4.500 3 3 0 0 1 5.500 0A2.300 2.300 0 0 1 15 8M9 12v4M12 12v4"/>',
 cafe:'<path d="M5 10h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 11h1.500a2.500 2.500 0 0 1 0 5H17M9 3.500v3M13 3.500v3"/>',
 eve:'<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>',
 diner:'<path d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2 5v14M22 5v14"/>',
 meal:'<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 3c-2 2-2.500 5-2.500 9H17zM17 12v9"/>',
 station:'<path d="M6 4h12v12H6zM6 10h12M9 13v.01M15 13v.01M8 20l2-4M16 20l-2-4"/>',
 airport:'<path d="M12 3v18M12 9 3 14M12 9l9 5M12 18l-4 3M12 18l4 3"/>',
 market:'<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-5h6v5M9 4v6M15 4v6"/>',
 sight:'<path d="M3 6c6 1.5 12 1.5 18 0M5 11h14M7 7v14M17 7v14M12 7v4"/>',
 figure:'<path d="M8 3h8v5H8zM7 10h10v6H7zM9 16v5M15 16v5M4 10v5M20 10v5M11 5.500h2"/>',
 shop:'<path d="M5 8h14l1 13H4zM9 11V7a3 3 0 0 1 6 0v4"/>',
 base:'<path d="M4 11 12 4l8 7v9H4zM10 20v-6h4v6"/>',
 star:'<path d="m12 3 2.7 5.7 6.3.800-4.6 4.3 1.2 6.200L12 17l-5.6 3 1.2-6.200L3 9.500l6.3-.800z"/>',
 heart:'<path d="M12 20.500S3.5 15.5 3.5 9.300A4.6 4.6 0 0 1 12 6.800a4.6 4.6 0 0 1 8.5 2.500c0 6.2-8.5 11.2-8.5 11.200z"/>',
 all:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',back:'<path d="m15 5-7 7 7 7"/>',
 ok:'<path d="m5 12.5 4.5 4.500L19 7.5"/>',usual:'<path d="M12 11.900v.2"/>',warn:'<path d="M12 5v9M12 19v.01"/>',closed:'<path d="M6 6l12 12M18 6 6 18"/>'
};
const ico=p=>I[p.id]?p.id:p.cat,meal=p=>CATS[p.cat].big==='meal',MEALS=Object.keys(CATS).filter(k=>CATS[k].big==='meal');
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const ST={ok:'영업 확인',usual:'평소 영업일',warn:'확인 필요',closed:'휴무'},DN=['28 월','29 화','30 수'],DL=['28일 월요일','29일 화요일','30일 수요일'];
const st=k=>`<i class="st ${k}" role="img" aria-label="${ST[k]}">${svg(k)}</i>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// 저장: 이 기기에만
const store={get(k,d){try{return JSON.parse(localStorage.getItem('yonago:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('yonago:'+k,JSON.stringify(v))}catch{}}};
const valid=a=>new Set((Array.isArray(a)?a:[]).filter(i=>by[i]));
const S={day:-1,cat:'all',sub:'all',zone:'all',must:valid(store.get('must',MUST)),tab:'list',sel:null,plan:store.get('plan','1a')==='1b'?'1b':'1a',want:valid(store.get('want',[])),been:valid(store.get('been',[])),friend:valid(store.get('friend',[])),todo:new Set(store.get('todo',[])),snap:'half'};
const save=k=>store.set(k,[...S[k]]);

const km=p=>{const a=(p.g[0]-by.hotel.g[0])*111,b=(p.g[1]-by.hotel.g[1])*90.7;return Math.hypot(a,b)*1.3};
const fare=p=>{const d=km(p);return d<=1.45?800:Math.round((800+Math.ceil((d-1.45)/.279)*100)/100)*100};
const dur=m=>m>=60?`${Math.floor(m/60)}<u>시간</u>${m%60?` ${m%60}<u>분</u>`:''}`:`${m}<u>분</u>`;
const dtxt=m=>m>=60?`${Math.floor(m/60)}시간${m%60?` ${m%60}분`:''}`:`${m}분`;
const short=p=>p.base&&p.id==='hotel'?'우리 숙소':p.area?`열차로 <b>약 ${dtxt(p.b)}</b>`:p.w&&p.w<=30?`도보 <b>${p.w}분</b>`:`택시 <b>${p.t}분</b>`;
const mins=p=>p.area?p.b:p.w&&p.w<=30?p.w:(p.t||0)+20;

const shown=()=>PLACES.filter(p=>S.cat==='all'?true:S.cat==='star'?S.must.has(p.id)||S.want.has(p.id):S.cat==='eve'?!!p.eve:S.cat==='meal'?meal(p)&&(S.sub==='all'||p.cat===S.sub)&&(S.zone==='all'||p.z===S.zone):p.cat===S.cat);
const planKey=()=>S.day===1?S.plan:S.day<0?0:S.day;

function card(p){const shut=S.day>=0&&p.d[S.day]==='closed',both=S.want.has(p.id)&&S.friend.has(p.id),fr=S.friend.has(p.id);
 return `<article class="card${shut?' shut':''}"><button class="go" data-id="${p.id}"><div class="ph"><img src="thumbs/${p.id}.webp" alt="" loading="lazy" width="480" height="360">${shut?'<span class="tag">휴무</span>':S.must.has(p.id)?'<span class="tag">꼭 가기</span>':''}</div><h3>${p.n}</h3>${meal(p)&&p.z!=='city'?`<p class="zn">${ZONES[p.z]} 근처</p>`:''}<p class="mv">${short(p)}</p>${p.eve?`<p class="ev">${svg('eve')}${p.eve}</p>`:''}${both?'<p class="both">둘 다 찜했어요</p>':fr?'<p class="both">친구가 찜했어요</p>':''}<div class="dd">${p.d.map((d,i)=>`<span>${28+i} ${st(d)}</span>`).join('')}</div></button><button class="heart" data-want="${p.id}" aria-pressed="${S.want.has(p.id)}" aria-label="${p.n} 찜">${svg('heart')}</button>${S.cat==='star'?`<button class="addm" data-must="${p.id}" aria-pressed="${S.must.has(p.id)}">${S.must.has(p.id)?'꼭 가기에서 빼기':'꼭 가기에 추가'}</button>`:''}</article>`}
const legend=`<div class="legend">${Object.keys(ST).map(k=>`<span>${st(k)}${k==='ok'?'영업 확인':k==='usual'?'평소 영업일, 연말 미확인':k==='warn'?'정보 엇갈림':'휴무'}</span>`).join('')}</div>`;
function vList(){let a=shown().filter(p=>S.cat!=='all'||p.cat!=='base');if(S.day>=0)a.sort((x,y)=>(x.d[S.day]==='closed')-(y.d[S.day]==='closed'));if(S.near)a=[...a].sort((x,y)=>mins(x)-mins(y));
 const open=S.day>=0?a.filter(p=>p.d[S.day]!=='closed').length:a.length;
 const G=(k,n,b,c)=>b.length?`<h2 style="--c:${c}">${svg(k)}${n}</h2><div class="grid">${b.map(card).join('')}</div>`:'';
 if(S.cat==='star'){const m=a.filter(p=>S.must.has(p.id)),w=a.filter(p=>!S.must.has(p.id));return legend+G('star','꼭 가기',m,'#d8412a')+(m.length?'':'<p class="empty">꼭 가기로 정한 곳이 없어요.</p>')+(w.length?`<h2 style="--c:#d8412a">${svg('heart')}찜한 곳</h2><p class="hint">가기로 정했으면 꼭 가기에 추가하세요.</p><div class="grid">${w.map(card).join('')}</div>`:'<p class="empty">장소를 열고 "꼭 가기에 추가"를 누르면 여기에 모여요. 고민 중인 곳은 하트로 찜해두세요.</p>')}
 if(S.cat==='eve'){const o=['donki','ouland','illum','aeoneki','superfreaks','aeonmall','hobbyoff','mizuki'];a.sort((x,y)=>o.indexOf(x.id)-o.indexOf(y.id));return `<div class="tools"><p>저녁 6시 이후 갈 수 있는 관광·쇼핑 ${a.length}곳</p></div><p class="hint">늦게까지 하는 순서예요. 식당은 "식사"에서 보세요.</p>${legend}`+G('eve','요나고 시내',a.filter(p=>p.z==='city'),'#5b3f8c')+G('eve','사카이미나토, 열차 44분',a.filter(p=>p.z!=='city'),'#5b3f8c')}
 const inMeal=PLACES.filter(meal),row=(at,cur,L,lb)=>`<div class="subs" role="group" aria-label="${lb}">${L.map(([k,n,c])=>`<button data-${at}="${k}" aria-pressed="${cur===k}" ${c?'':'disabled'}>${n}<small>${c}</small></button>`).join('')}</div>`;
 const cnt=(z,c)=>inMeal.filter(p=>(z==='all'||p.z===z)&&(c==='all'||p.cat===c)).length;
 const subs=S.cat==='meal'?row('zone',S.zone,[['all','모든 지역',cnt('all','all')],...Object.keys(ZONES).map(z=>[z,ZONES[z],cnt(z,'all')])],'지역')+row('sub',S.sub,[['all','모든 메뉴',cnt(S.zone,'all')],...MEALS.map(k=>[k,CATS[k].n,cnt(S.zone,k)])],'메뉴'):'';
 let h=subs+`<div class="tools"><p>${S.day>=0?`${DL[S.day]}, 갈 수 있는 곳 ${open}`:`장소 ${a.length}`}곳 <small>숙소 출발 기준</small></p><button class="pill" data-near aria-pressed="${!!S.near}">가까운 순</button></div>${legend}`;
 if(!a.length)return h+`<p class="empty">이 조건에 맞는 곳이 없어요. 지역이나 메뉴를 바꿔보세요.</p>`;
 if(S.cat==='meal'&&S.sub==='all'&&!S.near)return h+MEALS.map(k=>G(k,CATS[k].n,a.filter(p=>p.cat===k),CATS[k].c)).join('');
 if(S.cat!=='all'||S.near)return h+`<div class="grid">${a.map(card).join('')}</div>`;
 h+=G('market',CATS.market.n,a.filter(p=>p.cat==='market'),CATS.market.c)+G('sight',CATS.sight.n,a.filter(p=>p.cat==='sight'),CATS.sight.c)+G('meal','식사',a.filter(meal),CATS.crab.c)+G('figure',CATS.figure.n,a.filter(p=>p.cat==='figure'),CATS.figure.c)+G('shop',CATS.shop.n,a.filter(p=>p.cat==='shop'),CATS.shop.c);
 return h}
const q=p=>p.q||p.j+(p.area==='saka'?' 境港市':p.area?'':' 米子市');
const gm=p=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q(p))}${p.pid?'&query_place_id='+p.pid:''}`;
const gd=p=>`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('ホテルルートイン米子')}&origin_place_id=${by.hotel.pid}&destination=${encodeURIComponent(q(p))}${p.pid?'&destination_place_id='+p.pid:''}&travelmode=${p.area||(!p.w||p.w>30)&&p.b?'transit':'walking'}`;
function near(p){if(p.z==='city')return'';const a=PLACES.filter(x=>x.z===p.z&&x.id!==p.id&&meal(x)!==meal(p)&&!x.base);const b=meal(p)?a:PLACES.filter(x=>x.z===p.z&&meal(x)&&x.id!==p.id);if(!b.length)return'';if(S.day>=0)b.sort((x,y)=>(x.d[S.day]==='closed')-(y.d[S.day]==='closed'));
 return `<h2 style="--c:${meal(p)?CATS.sight.c:CATS.crab.c}">${svg(meal(p)?'sight':'meal')}${meal(p)?'근처 가볼 곳':'근처 식당·카페'}</h2><ul class="near">${b.map(x=>`<li><button data-id="${x.id}"><img src="thumbs/${x.id}.webp" alt="" loading="lazy"><span><b>${x.n}</b><i>${CATS[x.cat].n}</i></span><span class="dd">${x.d.map((d,i)=>`<span>${28+i} ${st(d)}</span>`).join('')}</span></button></li>`).join('')}</ul>`}
function vOne(p){const c=CATS[p.cat],B=[];
 if(p.area)B.push(['숙소에서 열차로 약',dur(p.b),'도보·환승 포함, 대기 시간에 따라 달라져요']);else if(p.id!=='hotel'){if(p.w&&p.w<=60)B.push(['도보',dur(p.w),km(p)<1?`약 ${Math.round(km(p)*10)*100}m`:`약 ${km(p).toFixed(1)}km`]);if(p.b&&p.b<(p.w||999))B.push(['대중교통',dur(p.b),'대기 시간 별도']);if(p.t)B.push(['택시',dur(p.t),`약 ${fare(p).toLocaleString()}엔`])}
 return `<button class="back" data-back>${svg('back')}목록으로</button><div class="hero"><div><span class="kind" style="--c:${c.c}">${meal(p)?'식사 · ':''}${c.n}</span><h2>${p.n}</h2><small lang="ja">${p.j}</small></div><div class="ph"><img src="thumbs/${p.id}.webp" alt=""></div></div>
 ${B.length?`<div class="big">${B.map(b=>`<div><span>${b[0]}</span><strong>${b[1]}</strong><i>${b[2]}</i></div>`).join('')}</div>`:''}
 ${p.steps?`<ol class="steps">${p.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`:''}
 <p class="txt">${p.m}</p>${p.x?`<p class="note">${p.x}</p>`:''}
 ${p.h.some(Boolean)?`<ul class="hours">${p.d.map((d,i)=>`<li class="${S.day===i?'on':''}">${st(d)}<b>${DN[i]}</b><span class="t">${p.h[i]}</span><em>${ST[d]}</em></li>`).join('')}</ul>`:''}
 ${p.price?`<table><tr><td>가격 참고</td><td style="white-space:normal">${p.price}</td></tr></table>`:''}
 <div class="acts">${p.id!=='hotel'?`<a class="btn pri" target="_blank" rel="noopener" href="${esc(gd(p))}">숙소에서 길찾기</a>`:''}<a class="btn" target="_blank" rel="noopener" href="${esc(gm(p))}">사진·후기 보기</a>${p.tel?`<a class="btn" href="tel:+81${p.tel.replace(/^0|-/g,'')}">전화 ${p.tel}</a>`:''}
 ${p.base?'':`<button class="btn must" data-must="${p.id}" aria-pressed="${S.must.has(p.id)}">${S.must.has(p.id)?'꼭 가기에 담았어요 · 빼기':'꼭 가기에 추가'}</button>`}
 <button class="btn want" data-want="${p.id}" aria-pressed="${S.want.has(p.id)}">${S.want.has(p.id)?'찜했어요':'찜하기'}</button><button class="btn" data-been="${p.id}" aria-pressed="${S.been.has(p.id)}">${S.been.has(p.id)?'다녀왔어요 ✓':'다녀왔어요'}</button></div>
 ${near(p)}${p.src?`<a class="src" target="_blank" rel="noopener" href="${esc(p.src)}">영업 정보 출처</a>`:''}`}
function vPlan(){const k=planKey(),P=PLANS[k],i=S.day<0?0:S.day;
 return `<div class="phead"><strong>${DL[i]}, ${P.t}</strong><span>${P.s}</span></div>${S.day===1?`<div class="seg"><button data-plan="1a" aria-pressed="${S.plan==='1a'}">맑으면 코난 + 사구</button><button data-plan="1b" aria-pressed="${S.plan==='1b'}">흐리면 아다치 미술관</button></div>`:''}
 <ol class="line">${P.items.map((a,n)=>{const p=by[a[1]];return `<li><button data-id="${p.id}"><span class="num" style="--c:${CATS[p.cat].c}">${n+1}</span><h3>${p.n}</h3><time>${a[0]}</time><p>${a[2]}</p></button></li>`}).join('')}</ol>${S.day<0?'<p class="foot">위에서 29일이나 30일을 누르면 그날 일정이 나와요.</p>':''}`}
const TODO=['출발 전에 대게 집과 이자카야 전화 예약. 연말이라 자리가 빨리 차요','29일 날씨 보고 사구와 아다치 중 고르기. 13:18 요나고역에서 정해도 돼요','사구에 간다면 손전등과 장갑','28일 밤 구글 지도에서 수산물 직판센터 29일 영업 다시 확인','방풍 겉옷과 접이식 우산. 28~30일은 비나 눈 예보가 섞여 있어요','현금 챙기기. 카드가 안 되는 작은 식당이 있어요','온천용 샴푸·비누·수건'];
function vInfo(){return `<div class="phead"><strong>사구에 가면 패스가 이득이에요</strong><span>1인 기준, 2026년 12월 24일 조사</span></div>
 <div class="sum"><h3>돗토리·마쓰에 패스</h3><strong>4,000엔</strong><p>코난 거리와 사구를 가는 날은 열차만 약 5,200엔이라 패스가 더 싸요. 사구 버스는 평일에 따로 내요.</p><p>아다치 미술관을 가는 날은 열차가 약 1,060엔이라 필요 없어요. 패스는 한국에서 교환권을 미리 사고 요나고역에서 바꿔요.</p></div>
 <h2>따로 살 때 요금</h2><table>
 <tr><td>공항 → 요나고역<small>JR 사카이선 34분</small></td><td>240엔</td></tr><tr><td>요나고역 → 사카이미나토역<small>JR 사카이선 44분</small></td><td>330엔</td></tr><tr><td>사카이미나토역 → 유라역<small>요나고역에서 환승</small></td><td>1,170엔</td></tr><tr><td>유라역 → 요나고역<small>보통열차 1시간 3분</small></td><td>770엔</td></tr><tr><td>요나고역 → 돗토리역<small>특급 1시간 5분, 자유석</small></td><td>2,890엔</td></tr><tr><td>돗토리역 → 쿠라요시역<small>특급 약 30분, 자유석</small></td><td>1,440엔</td></tr><tr><td>쿠라요시역 → 요나고역<small>특급 약 34분, 자유석</small></td><td>약 2,190엔</td></tr><tr><td>돗토리역 ↔ 사구<small>버스 약 22분, 평일엔 패스 불가</small></td><td>편도 380엔</td></tr><tr><td>요나고역 → 야스기역<small>아다치 미술관 셔틀은 무료</small></td><td>200엔</td></tr><tr><td>요나고역 → 마쓰에역<small>보통열차 약 33분</small></td><td>510엔</td></tr></table>
 <h2>택시</h2><p>기본요금 상한은 800엔(1.45km)이에요. 지도에 적힌 택시비는 거리로 어림한 값이라 조금 다를 수 있어요. 연말 밤에는 택시가 잘 안 잡히니 식당에 불러달라고 하세요.</p>
 <h2>떠나기 전에</h2><div class="todo">${TODO.map((t,i)=>`<label><input type="checkbox" data-todo="${i}" ${S.todo.has(i)?'checked':''}><span>${t}</span></label>`).join('')}</div>
 <p class="foot">영업시간은 공식 안내와 구글 지도를 12월 24일에 확인한 내용이에요. 연말에는 갑자기 바뀔 수 있으니 가기 전에 한 번 더 보세요. 지도는 보기 좋게 줄인 미니어처라 도시 사이 거리와 방향이 실제와 달라요. 찜과 체크는 이 기기에만 저장돼요.</p>`}
const body=$('#body');
function render(keep){const t=body.scrollTop;body.innerHTML=S.sel?vOne(by[S.sel]):S.tab==='plan'?vPlan():S.tab==='info'?vInfo():vList();body.scrollTop=keep?t:0;
 $$('.tabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===S.tab)));$$('.days button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.day===S.day)));$$('.chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===S.cat)));syncPins();$('#chips').hidden=!chipsOn();if(S.snap==='full')setVis(snapH('full'))}

// 칩
$('#chips').innerHTML=[['all','전체','#17343f','all'],['star','꼭 가기·찜','#d8412a','star'],['meal','식사','#d8412a','meal'],['eve','저녁 6시 이후','#5b3f8c','eve'],...Object.entries(CATS).filter(([k,v])=>k!=='base'&&!v.big).map(([k,v])=>[k,v.n,v.c,k])].map(([k,n,c,i])=>`<button class="chip" data-cat="${k}" style="--c:${c}">${svg(i)}${n}</button>`).join('');

// 핀
const pins=$('#pins'),PE={};for(const p of PLACES){const e=document.createElement('div');e.className='pin'+(p.base?' base':'');e.style.setProperty('--c',CATS[p.cat].c);e.innerHTML=`<button data-pin="${p.id}" aria-label="${p.n}" tabindex="-1">${svg(ico(p))}</button><em>${p.n}</em>`;pins.append(e);PE[p.id]={e,b:$('button',e),w:p.n.length*11+8,k:''}}
let active=new Set(),order=new Map();
function syncPins(){order=new Map();if(S.tab==='plan')PLANS[planKey()].items.forEach((a,i)=>{if(!order.has(a[1]))order.set(a[1],i+1)});const vis=new Set((S.tab==='plan'?PLACES.filter(p=>order.has(p.id)):shown()).map(p=>p.id));active=vis;for(const p of PLACES)if(p.base)vis.add(p.id);if(S.sel)vis.add(S.sel);
 for(const p of PLACES){const q=PE[p.id],n=order.get(p.id);q.e.classList.toggle('gone',!vis.has(p.id));q.e.classList.toggle('off',S.day>=0&&p.d[S.day]==='closed'&&S.sel!==p.id);q.e.classList.toggle('sel',S.sel===p.id);const h=n&&!p.base?`<b>${n}</b>`:svg(ico(p));if(q.k!==h){q.b.innerHTML=h;q.k=h}}
 W?.kick();layoutT=0}
let layoutT=0;const prio=p=>(S.sel===p.id?100:0)+(order.has(p.id)?50:0)+(p.base?80:0)+(S.must.has(p.id)?(S.cat==='star'?90:20):0)+(p.cat==='market'?8:0)+(p.model?7:0)+(S.want.has(p.id)?12:0)-(S.day>=0&&p.d[S.day]==='closed'?15:0);
function placePins(){const now=performance.now(),re=now-layoutT>140,XY=[];const[w,h]=W.size();for(const p of PLACES){if(!active.has(p.id))continue;const[x,y]=W.project(p.id);PE[p.id].at=[x,y];PE[p.id].e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;if(re)XY.push([p,x,y])}
 if(!re)return;layoutT=now;XY.sort((a,b)=>prio(b[0])-prio(a[0]));const box=[],hit=(l,t,r,b)=>box.some(o=>l<o[2]&&r>o[0]&&t<o[3]&&b>o[1]);
 for(const[p,x,y]of XY){const c=PE[p.id].e.classList,sel=S.sel===p.id;if(p.base){const bw=PE[p.id].w/2+6;const lb=sel||!hit(x-bw,y,x+bw,y+20);c.toggle('lab',lb);box.push([x-21,y-48,x+21,y]);if(lb)box.push([x-bw,y,x+bw,y+20]);continue}if(x<-40||x>w+40||y<-20||y>h+60){c.remove('lab');continue}const big=sel||!hit(x-14,y-38,x+14,y-6);c.toggle('dot',!big);if(big)box.push([x-15,y-40,x+15,y]);else box.push([x-6,y-18,x+6,y-6]);const W2=PE[p.id].w/2,lab=big&&!sel&&!hit(x-W2,y+3,x+W2,y+17)&&x-W2>2&&x+W2<w-2;c.toggle('lab',lab);if(lab)box.push([x-W2,y+2,x+W2,y+18])}}

// 핀은 화면에만 그리고 터치는 지도가 받음 → 핀 위에서 끌어도 지도가 움직임
function pinAt(e){let b=null,bd=1e9;for(const p of PLACES){if(!active.has(p.id)||!PE[p.id].at)continue;const[x,y]=PE[p.id].at,dot=PE[p.id].e.classList.contains('dot'),cy=y-(dot?8:p.base?27:23),r=dot?15:p.base?28:24,d=Math.hypot(e.clientX-x,e.clientY-cy);if(d<r&&d-(dot?0:6)<bd){bd=d-(dot?0:6);b=p.id}}return b}

// 시트
const root=document.documentElement,wide=matchMedia('(min-width:900px)');let vis=0;
const chipsOn=()=>!S.sel&&S.tab==='list'||wide.matches;
const H=()=>innerHeight,snapH=k=>k==='peek'?84:k==='half'?Math.round(H()*(H()<620?.5:.46)):H()-Math.round($(chipsOn()?'#chips':'.bar').getBoundingClientRect().bottom+(chipsOn()?0:8));
function setVis(v){vis=v;root.style.setProperty('--vis',v+'px')}
function snap(k,quiet){S.snap=k;document.body.classList.toggle('full',k==='full');setVis(snapH(k));$('#grip').setAttribute('aria-label',k==='full'?'목록 접기':'목록 펼치기');if(!quiet)padMap()}
function padMap(){if(wide.matches)root.style.setProperty('--ptop',Math.round($('#top').getBoundingClientRect().bottom)+'px');W?.pad(wide.matches?{l:450,b:0,t:0}:{l:0,b:Math.min(snapH(S.snap),snapH('half')),t:$('#top').getBoundingClientRect().bottom})}
{const g=$('#grab');let d=null;g.addEventListener('pointerdown',e=>{if(wide.matches)return;d={y:e.clientY,v:vis,t:performance.now(),m:0,ly:e.clientY}});
 addEventListener('pointermove',e=>{if(!d)return;const dy=d.y-e.clientY;if(Math.abs(dy)>5&&!d.m){d.m=1;document.body.classList.add('drag')}if(d.m){d.sp=(d.ly-e.clientY)/(Math.max(1,performance.now()-d.t));d.ly=e.clientY;d.t=performance.now();setVis(Math.max(70,Math.min(snapH('full'),d.v+dy)))}});
 const up=()=>{if(!d)return;const m=d.m,sp=d.sp||0;d=null;document.body.classList.remove('drag');if(!m)return;moved=performance.now();const t=vis+sp*220;snap(['peek','half','full'].reduce((a,b)=>Math.abs(snapH(b)-t)<Math.abs(snapH(a)-t)?b:a))};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
let moved=0;$('#grip').onclick=()=>{if(performance.now()-moved>250)snap(S.snap==='peek'?'half':S.snap==='half'?'full':'half')};

// 동작
let W=null,tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const setView=k=>{$$('#views button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===k)));if(k==='all'&&!wide.matches&&S.snap!=='peek'&&S.cat==='all'&&S.tab==='list')snap('peek');if(k)W?.view(k)};
let keepTop=0;
function select(id){if(!S.sel&&id)keepTop=body.scrollTop;S.sel=id;if(id){if(S.snap!=='half'&&!wide.matches)snap('half');setView('');W?.setRoute(id);W?.focus(id);render()}else{W?.setRoute(null);render();body.scrollTop=keepTop}}
const ZV={all:'city'};
const regionOf=c=>c==='eve'?'eve':c==='star'&&shown().length&&shown().every(p=>p.area==='saka')||c==='market'?'saka':c==='meal'?'city':'all';
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.want){const s=S.want;s.has(d.want)?s.delete(d.want):s.add(d.want);save('want');render(true);const n=$(`[data-want="${d.want}"]`,body);n?.focus({preventScroll:true});return}
 if(d.been){const s=S.been;s.has(d.been)?s.delete(d.been):s.add(d.been);save('been');render(true);return}
 if(d.must){const s=S.must;s.has(d.must)?s.delete(d.must):s.add(d.must);save('must');toast(s.has(d.must)?'꼭 가기에 추가했어요':'꼭 가기에서 뺐어요');render(true);$(`[data-must="${d.must}"]`,body)?.focus({preventScroll:true});return}
 if(d.sub||d.zone){const k=d.sub?'sub':'zone';S[k]=d[k];if(k==='zone')S.sub='all';const L=$$('.subs',body).map(e=>e.scrollLeft);render();$$('.subs',body).forEach((e,i)=>e.scrollLeft=k==='zone'&&i?0:L[i]);$(`[data-${k}="${S[k]}"]`,body)?.focus({preventScroll:true});if(k==='zone')setView(ZV[d.zone]||d.zone);return}if(d.id)return select(d.id);if('back'in d)return select(null);
 if(d.cat){S.cat=d.cat;S.sub=S.zone='all';S.tab='list';if(S.sel){S.sel=null;W?.setRoute(null)}render();if(S.cat!=='all')setView(regionOf(S.cat));return}
 if(d.day){S.day=+d.day;if(S.tab==='plan'&&S.sel){S.sel=null;W?.setRoute(null)}render(!!S.sel);if(S.tab==='plan')planView();return}
 if(d.tab){S.tab=d.tab;if(S.sel){S.sel=null;W?.setRoute(null)}render();if(S.snap==='peek')snap('half');if(S.tab==='plan')planView();return}
 if(d.plan){S.plan=d.plan;store.set('plan',d.plan);render();planView();return}
 if('near'in d){S.near=!S.near;return render()}
 if(d.v){if(S.sel){S.sel=null;W?.setRoute(null);render()}return setView(d.v)}});
const planView=()=>setView(PLANS[planKey()].v||'city');
body.addEventListener('change',e=>{const i=e.target.dataset?.todo;if(i===undefined)return;e.target.checked?S.todo.add(+i):S.todo.delete(+i);save('todo')});
$('#share').onclick=async()=>{const u=location.origin+location.pathname+'#must='+[...S.must].join('.')+(S.want.size?'&pick='+[...S.want].join('.'):'');const data={title:'요나고 2박 3일 여행 지도',text:S.want.size?`내가 찜한 ${S.want.size}곳도 같이 보내요`:'같이 보면서 갈 곳 골라요',url:u};
 try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share(data);else{await navigator.clipboard.writeText(u);toast(S.want.size?`찜한 ${S.want.size}곳이 담긴 링크를 복사했어요`:'링크를 복사했어요')}}catch(e){if(e.name!=='AbortError')prompt('이 링크를 복사하세요',u)}};
function readPick(){const h=location.hash;if(!/^#(must|pick)=/.test(h))return;const get=k=>(h.match(new RegExp('[#&]'+k+'=([\\w.]*)'))?.[1]||'').split('.').filter(i=>by[i]);const f=get('pick'),m=get('must'),mine=store.get('must',null);history.replaceState(null,'',location.pathname);const T=[];
 if(m.length){const nw=m.filter(i=>!S.must.has(i)).length;S.must=mine?new Set([...S.must,...m]):new Set(m);save('must');if(nw)T.push(`꼭 가기 ${nw}곳`)}
 if(f.length){S.friend=new Set(f);save('friend');T.push(`친구가 찜한 ${f.length}곳`)}if(T.length)setTimeout(()=>toast(T.join(', ')+'을 불러왔어요'),900)}
addEventListener('hashchange',()=>{readPick();render(true)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&S.sel)select(null)});

readPick();render();snap('half',true);
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{snap(S.snap)},120)});
try{const{createWorld}=await import('./world.js');const cv=$('#map');W=createWorld(cv,{reduced:matchMedia('(prefers-reduced-motion:reduce)').matches});padMap();W.view('city',0);W.onFrame(placePins);cv.addEventListener('pointerup',e=>{const id=W.pick(e);if(id===null)return;const h=pinAt(e)||(active.has(id)?id:'');if(h)select(h);else if(S.sel)select(null)});cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons)cv.classList.toggle('hit',!!pinAt(e))});cv.addEventListener('pointermove',e=>{if(e.buttons)$$('#views [aria-pressed=true]').forEach(b=>b.setAttribute('aria-pressed','false'))});syncPins();document.fonts?.ready.then(padMap);window.__w=W}
catch(e){console.error(e);$('#map').hidden=true;pins.hidden=true;$('#views').hidden=true;$('#nogl').hidden=false}
