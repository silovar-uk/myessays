'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pad=i=>String(i).padStart(2,'0');
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const main=$('#main'),sheet=$('#drawer'),air=$('#air');
const icons={
book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
map:'M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22',
search:'M15.7 15.7L21 21M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5',
mute:'M12 3L6 8H2V16H6L12 21ZM16 9L22 15M22 9L16 15',
sound:'M12 3L6 8H2V16H6L12 21ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
close:'M5 5L19 19M19 5L5 19',save:'M5 3H19V21L12 16L5 21Z',
flag:'M7 20V3L20 7L7 11M4 21H10',list:'M3 6H5M9 6H21M3 12H5M9 12H21M3 18H5M9 18H21',
play:'M7 4L20 12L7 20Z',check:'M3 12L9 18L21 5',clock:'M12 2A10 10 0 1 0 12.01 2M12 6V12L16 14',library:'M3 3H7V21H3ZM10 3H13V21H10ZM15 5L18 4L22 20L19 21Z',restart:'M3 4V10H9M4 9A9 9 0 1 1 4 16'};
function icon(k){return `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`}
const mark=`<svg viewBox="0 0 52 52" height="46" width="46" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M24 36V9M6 31Q19 22 36 32T47 29M8 36Q17 30 23 31M11 41Q23 36 41 42"/><path fill="currentColor" stroke="none" d="M24 9L40 14L24 20Z"/><ellipse cx="24" cy="36" rx="4" ry="1.2" fill="currentColor" stroke="none"/></svg>`;
let data={visited:[],saved:[],last:0,x:{}},active=0,filter='',view='map',timer;
try{Object.assign(data,JSON.parse(localStorage.getItem('the-golf-museum-jp-1')||'{}'))}catch{}
function persist(){try{localStorage.setItem('the-golf-museum-jp-1',JSON.stringify(data))}catch{}}
function tell(s){$('#status').textContent=s;$('#status').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#status').classList.remove('show'),2300)}
function header(){
$('#bar').innerHTML=`<a href="#home" class="brand" aria-label="ゴルフの正体　入口">${mark}<span>GOLF MUSEUM</span></a><nav aria-label="展示の案内">${[['map','map','館内図'],['lex','book','用語集'],['study','library','資料室']].map(([k,i,t])=>`<button data-panel="${k}" aria-label="${t}">${icon(i)}<span>${t}</span></button>`).join('')}<button id="volume" class="volume" aria-label="環境音を再生" title="環境音を再生">${icon('mute')}</button></nav>`;soundState()
}
air.volume=.34;
function soundState(){let v=$('#volume');if(!v)return;v.setAttribute('aria-pressed',String(!air.paused));v.innerHTML=icon(air.paused?'mute':'sound');v.title=air.paused?'環境音を再生':'環境音を止める';v.setAttribute('aria-label',v.title)}
air.onplay=air.onpause=soundState;
const url=(n,q)=>`#room/${pad(n)}${q?'/'+q:''}`;
const pic=(n,cl='',extra='')=>`<img class="${cl}" src="media/${n}.webp" alt="" ${extra}>`;
function home(){
document.title='ゴルフの正体｜GOLF MUSEUM';
main.innerHTML=`<div class="home-content">
<div class="scenery">${pic('dawn','sky','fetchpriority="high"')}</div>
<div class="intro">
<div class="tagline"><i></i>THE STORY OF GOLF</div>
<h1>ゴルフの正体</h1>
<p>一球から、世界の市場まで。</p>
<div class="actions"><a class="primary" href="${url(data.last||1)}">${icon('flag')}${data.last?'第'+pad(data.last)+'室から再開':'見学を始める'}</a>
<a class="secondary" href="${url(9)}"><b>${icon('play')}</b>初ラウンドを体験</a></div>
</div>
<section class="chapters"><div class="strip-title"><h2>展示を巡る</h2><span>全6章・18室</span><hr><button data-panel="map" aria-label="訪れた展示室を館内図で見る"><span class="visited">${data.visited.length?pad(data.visited.length)+' / 18 室を見学':'館内図を開く'}</span>${icon('map')}</button></div>
<div class="rail">${CH.map(([t,en,n],i)=>`<a href="${url(n)}" class="chapter">${pic([2,6,9,11,14,18][i])}<span class="ch-no">CHAPTER &nbsp;${pad(i+1)}</span><strong>${t}</strong>${[n,n+1,n+2].every(n=>data.visited.includes(n))?`<em>${icon('check')}</em>`:''}</a>`).join('')}</div></section></div>`;
}
function source(s){ if(Array.isArray(s))return s;let row=DB.sources[s];return row?[row[0]+'「'+row[1]+'」',row[3]]:[s,'']}
function citations(refs){let known=new Set;return `<div class="citations">${refs.map(source).filter(x=>x[1]&&!known.has(x[1])&&known.add(x[1])).map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`).join('')}</div>`}
// 数字と単位が別の行に分かれないようにする。
function readingText(text){
  return esc(text).replace(/(?:[0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?)(?:億円|万円|万人|千人|ホール|ヤード|大会|ポイント|時間|[年月日時分人円歳代回打位倍本球勝組個場％])/g,'<span class="qty">$&</span>');
}
// 検索用の原文には触れず、表示するときだけ一致箇所を強調する。
function emphasize(text,phrases=[]){
  let html='',offset=0;
  for(const phrase of phrases){
    if(!phrase)continue;
    const start=text.indexOf(phrase,offset);
    if(start<0)continue;
    html+=readingText(text.slice(offset,start))+'<strong>'+readingText(phrase)+'</strong>';
    offset=start+phrase.length;
  }
  return html+readingText(text.slice(offset));
}
function article(r){
let {id,ask,head,body,state,refs,method,check}=r;
return `<details class="paper" id="q${id}"><summary><span class="qnum">${id}</span><span>${readingText(ask)}<small>${readingText(head)}</small></span><i></i></summary><div class="essay">
<span class="stamp">${state==='確認'?'公開資料で確認':state}</span>${emphasize(body,noteEmphasis[id]).split(/\n+/).filter(Boolean).map(p=>`<p>${p}</p>`).join('')}
<h4>出典・関連資料</h4>${citations(refs)}
<details class="method"><summary>調査の続け方</summary><p>${esc(method)}<br>${esc(check)}</p></details>
</div></details>`
}
function room(n,q){
if(!data.visited.includes(n))data.visited.push(n);data.last=n;persist();
const ch=Math.floor((n-1)/3),r=rooms[n],list=DB.q.filter(x=>x.id.startsWith(pad(n)+'.'));
document.title=r[0]+'｜ゴルフの正体';
main.innerHTML=`<div class="inside theme${ch}"><aside class="portrait">${pic(n,'scene','fetchpriority="high"')}<div class="place"><button data-panel="map" class="chapter-name">第${ch+1}章　${CH[ch][0]}</button><div class="big-number">${pad(n)}<small> / 18</small></div><h1>${r[0]}</h1><div class="eng">${r[1]}</div></div></aside>
<div class="page"><div class="page-intro"><span>第${pad(n)}室</span><button id="bookmark">${icon('save')}</button></div>
<p class="lead">${r[2]}</p><section id="stage" aria-label="${r[3]}"></section>
<details class="refs"><summary>この展示の出典</summary>${citations([...r[4].split(' '),...list.flatMap(x=>x.refs)])}<p>写真・復元風景はイメージです。史料や実在の人物の写真ではありません。</p></details>
<section id="papers"><div class="section-title"><h2>もう一歩、深く。</h2><span>FIELD NOTES</span></div>${list.map(article).join('')}</section>
<div class="page-foot">${n>1?`<a href="${url(n-1)}">前の展示</a>`:'<a href="#home">入口へ</a>'}<button data-panel="map">館内図</button><a class="primary" href="${n<18?url(n+1):'#home'}">${n<18?'次の展示へ':'入口へ戻る'}</a></div>
${n<18?`<a class="next-strip" href="${url(n+1)}">${pic(n+1,'','loading="lazy"')}<div><span>NEXT　/　第${pad(n+1)}室</span><strong>${rooms[n+1][0]}</strong></div></a>`:`<div class="finish">これまでに${data.visited.length}室を見学しました。<button data-panel="map">館内図を見る</button></div>`}
</div></div>`;
bookmark();draw();if(q){const item=document.getElementById('q'+q);if(item){item.open=true;requestAnimationFrame(()=>item.scrollIntoView({block:'start',behavior:'instant'}))}}
}
function bookmark(){let saved=data.saved.includes(active);$('#bookmark').setAttribute('aria-pressed',String(saved));$('#bookmark').innerHTML=icon('save')+(saved?'保存済み':'この展示を保存')}
function route(){
if(sheet.open)sheet.close();
let single=location.hash.match(/^#room\/09\/scene\/(\d{2})$/);
if(single&&+single[1]>=1&&+single[1]<=34)data.x.day=+single[1]-1;
let [,id,q]=single?['','09','']:location.hash.match(/^#room\/(\d{1,2})(?:\/(\d\d\.\d+))?$/)||[];active=id&&rooms[+id]?+id:0;
document.body.className=active?'reading':'landing';header();window.scrollTo({top:0,behavior:'instant'});if(active)room(active,q);else home();if(single)requestAnimationFrame(()=>$(".day-steps").scrollIntoView({block:"start",behavior:"instant"}));
}
function display(section){
view=section;filter='';let hasFind=!['map','saved'].includes(view);
sheet.innerHTML=`<div class="dialoghead"><div><div class="en-small">GOLF MUSEUM</div><h2 id="drawerTitle">${({map:'館内図',lex:'用語集',study:'資料室',saved:'保存した展示',refs:'出典一覧'})[view]}</h2></div><button data-close aria-label="閉じる">${icon('close')}</button></div>
<div class="shelf">${[['map','全18室'],['saved','保存 '+data.saved.length],['lex','用語'],['study','全73問'],['refs','出典']].map(([k,v])=>`<button data-panel="${k}" class="${view===k?'current':''}">${v}</button>`).join('')}</div>
${hasFind?`<div class="find">${icon('search')}<input type="search" autocomplete="off" id="find" placeholder="${view==='study'?'問い・本文を検索':view==='lex'?'例　OB、パー、ツアー':'発行者・資料を検索'}" aria-label="キーワード検索"></div>`:''}
<div id="drawerbody"></div>`;
if(!sheet.open)sheet.showModal();panelBody();sheet.scrollTop=0;document.body.classList.add('modal');if(hasFind)$('#find').oninput=e=>{filter=e.target.value.trim().toLowerCase();panelBody()};
}
function panelBody(){
const norm=x=>x.toLowerCase().normalize('NFKC').replace(/[\s‐‑–—ー-]/g,'');const found=t=>norm(t).includes(norm(filter));
let html='',rows=[];
if(view==='map'||view==='saved'){
 html=`<div class="track"><span>訪れた展示　${data.visited.length} / 18</span><div>${Array.from({length:18},(_,i)=>`<i class="${data.visited.includes(i+1)?'seen':''}"></i>`).join('')}</div></div>`;
 CH.forEach(([t,e,start],j)=>{
 let list=[start,start+1,start+2].filter(n=>view==='map'||data.saved.includes(n));if(!list.length)return;
 html+=`<div class="directory"><h3><small>${pad(j+1)}</small>${t}</h3>${list.map(n=>`<a href="${url(n)}">${pic(n)}<span>${pad(n)}</span><strong>${rooms[n][0]}</strong>${n===active?'<em>現在地</em>':data.visited.includes(n)?icon('check'):''}</a>`).join('')}</div>`});
 if(!data.saved.length&&view==='saved')html+='<p>各室の「この展示を保存」で、気になる展示をここに残せます。</p>';
 html+='<p class="note">見学履歴と保存した展示は、このブラウザに記録します。展示画像には生成したイメージを使用しています。</p><a class="home-link" href="#home">入口に戻る</a>';
}else{
 if(view==='lex')rows=words.filter(r=>found(r.join(' '))).map(([a,b,c,n])=>`<div class="term"><h3>${a}<small>${b}</small></h3><p>${c}</p><a href="${url(+n)}">第${pad(n)}室　${rooms[+n][0]}</a></div>`);
 if(view==='study')rows=DB.q.filter(r=>found([r.id,r.ask,r.body,r.head,r.state].join(' '))).map(r=>`<a class="result" href="${url(+r.id.slice(0,2),r.id)}"><small>${r.id}　${r.state}</small><strong>${esc(r.ask)}</strong><span>${esc(r.head)}</span></a>`);
 if(view==='refs'){
 let known=new Set;rows=[...Object.keys(DB.sources),...DB.q.flatMap(q=>q.refs)].map(source).filter(([t,u])=>u&&!known.has(u)&&known.add(u)&&found(t+' '+u)).map(([t,u])=>`<a class="result" target="_blank" rel="noopener noreferrer" href="${esc(u)}"><small>${esc(new URL(u).hostname)}</small><strong>${esc(t)}</strong></a>`)
 }
 html=`<p class="note">${rows.length}件　${({lex:'用語から展示に移動できます。',study:'公開資料で確認した範囲と、実査が必要な点を区別しています。',refs:'2026年12月30日調査。一部の外部ページは更新や移転により閲覧できない場合があります。'})[view]}</p>${rows.join('')||'<p>別の言葉で検索してください。</p>'}`
}$('#drawerbody').innerHTML=html;
}
sheet.onclose=()=>document.body.classList.remove('modal');
document.addEventListener('click',e=>{
let b=e.target.closest('button,a');if(e.target===sheet&&(e.clientX<sheet.getBoundingClientRect().left||e.clientX>sheet.getBoundingClientRect().right))sheet.close();
if(!b)return;
if(b.dataset.panel)return display(b.dataset.panel);
if(b.hasAttribute('data-close'))return sheet.close();
if(b.matches('a[href^="#"]')){if(sheet.open)sheet.close();if(b.hash===location.hash){e.preventDefault();route()}return}
if(b.id==='volume'){if(air.paused)air.play().catch(()=>tell('環境音を再生できませんでした'));else air.pause();return}
if(b.id==='bookmark'){const set=new Set(data.saved);if(set.has(active))set.delete(active);else set.add(active);data.saved=[...set];persist();bookmark();tell(set.has(active)?'展示を保存しました':'保存を解除しました');return}
if(b.dataset.action==='day'&&location.hash.includes('/scene/'))history.replaceState(null,'',url(9));
if(b.dataset.action)act(b.dataset.action,b.dataset.value,b);
});
window.addEventListener('hashchange',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';
route();
