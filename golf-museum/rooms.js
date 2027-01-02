'use strict';
function val(key,fallback=0){return Number.isFinite(data.x[key])?data.x[key]:fallback}
function btn(key,v,label,pushed=false){return `<button class="choice${pushed?' selected':''}" data-action="${key}" data-value="${v}" aria-pressed="${!!pushed}">${label}</button>`}
function tabs(key,labels){return `<div class="tabs">${labels.map((l,i)=>btn(key,i,l,val(key)===i)).join('')}</div>`}
function draw(){
const section=active<=3||active>=13&&active<=15?culture:active>=16?market:active>=7&&active<=9?course:practice;
$('#stage').innerHTML=`<h2>${rooms[active][3]}</h2>`+section(active);
if(active===8)plotFlight();
}
function act(k,v,el){
const y=el.getBoundingClientRect().top, fromList=!!el.closest('.roster'), fromKey=el.matches(':focus-visible');
const findAll=()=>Array.from(document.querySelectorAll('#stage [data-action]')).filter(b=>b.dataset.action===k&&!b.closest('.roster'));
const idx=findAll().indexOf(el);
data.x[k]=Number(v);persist();draw();
let opts=findAll(),target=opts[idx]||opts.find(b=>b.dataset.value===v)||opts[0];
const isDay=k==='day',place=$('#stage'),reading=place.getBoundingClientRect().top;
if(isDay&&fromList||isDay&&reading<0||!target&&reading< -200){
 const a=isDay?$('.day-steps'):place;
 a.scrollIntoView({block:'start',behavior:'instant'});
}else if(target&&reading<-80&&Math.abs(target.getBoundingClientRect().top-y)>30){window.scrollBy(0,target.getBoundingClientRect().top-y)}
if(fromKey){if(!target||isDay)target=place.querySelector(isDay?'.scene-heading':'h2');target.tabIndex=-1;target.focus({preventScroll:true});if(target.matches('button'))target.removeAttribute('tabindex')}
}
const routeAdvice=[
'「一度だけ打ちっぱなしに行った。コースは初めて」と伝えよう。経験者と一緒なら、球を見失ったときに誰を頼るかも決めておける。',
'8時は最初の球を打つ時刻。集合時刻はずっと早い。予約した人にスタート表の画面を送ってもらうと安心だ。',
'ここでは友人から一式を借りて車で行く。コースで借りるなら、玄関でクラブを預ける場面を飛ばし、受け取りのための時間を取る。',
'ポケットには球や小物を入れられる余裕を。風が強い日や雨が降りそうな日は、着脱できる上着も手元に。',
'玄関に並べたのはクラブのバッグと、着替えのバッグ。もう一度、靴と手袋を確かめる。',
'「車の後ろ、開けるよ」。人数分の長いバッグを積めるか、前日のうちに確かめておこう。',
'ゴルフ場の玄関で、荷物だけ先に降ろす。クラブは係の人がカートに載せてくれる想定だ。',
'コースが「東・西・南」と分かれている施設もある。予約画面で出発コースを見ておく。',
'受付で伝えるのは「8時、○○さんの組です」。番号札で買った物を最後にまとめて払う施設もある。',
'大きい荷物はロッカーへ。帽子、手袋、日焼け止め、タオル、飲み物は小さなバッグに移す。',
'看板に「キャディマスター室」とあれば、そこが進行の相談先。練習場の場所と、何時までに戻るかを聞く。',
'遠くに飛ばす競争はまだ先。体をほぐし、短い振り幅から、今日の球の出方を確かめる。',
'最初は穴に入らなくていい。まず1メートル、その次は3メートル。どのくらいの力でどこまで転がるかを知る。',
'「白の3番、青い点が二つです」。他の人と球が同じなら油性ペンの印が役に立つ。急いで別の球を打たないための準備だ。',
'前の人が打つ間は、クラブの届く範囲を避け、打つ人より前に出ず、視界も遮らない場所で待つ。',
'ティーを地面に挿して球を載せる。打った瞬間は緊張で球を見失いやすい。人に当たりそうなら「フォアー！」と大声で知らせる。',
'ここはもしもの話。実際の一球は木のそばの芝で見つかった。罰打なしでその球を使う続きを見よう。',
'カート道と球の間には、思ったより距離がある。球の近くまで来ると、長い芝に少し沈んでいた。',
'この一打では旗の左の広い芝を狙う。無理に池を越えようとしなければ、次の一打を打てる場所が増える。',
'短い距離を狙うウェッジで、穴の手前に落として転がす。使い終えたクラブは次の移動で目に入る、邪魔にならない場所に。',
'芝を短く刈ったグリーンまで来た。位置を印してから球を拾い、汚れを拭き、同じ場所に球を戻したら印を取る。',
'カップまで3メートル。最初の球は30センチ手前で止まった。最後のひと押しも1打。これで5打だ。',
'打った数を思い出す。「最初の一打、木の脇、寄せ、パット、パット」。記録と同時に、隣の人とも確認する。',
'短いパー3では最初からアイアンを使い、砂に入れば打った跡をならす。次の組の進み具合は同伴者と一緒に気にかけておく。',
'ここまで9ホールを2時間15分で回った想定。後半のスタートは11時10分。休憩は移動込みで55分だ。',
'「昼食付き」でもメニューにより差額が出ることがある。次の集合は11時。トイレと移動も考えておく。',
'「このカートで合ってる？」。番号と自分のバッグを確かめ、使い切った球やティーがあれば補う。',
'後半の最初の一打。午前の反省から、飛距離より狙った方向へ出しやすいクラブを選ぶ。',
'記録する項目が多すぎると面倒になる。まず打数を残し、余裕があれば「右に曲がった」などの短いメモを添える。',
'「お疲れさまでした」。借りたクラブを出発時の本数と照合。引換札がある場合は、なくさないよう財布へ。',
'着替えを入れたバッグを開ける。入浴しない場合も、靴、濡れた服、忘れがちな充電器まで指差し確認。',
'予約料金と実際の支払額を見比べる。レンタル品はここまでに返却し、車に載せる前に名札で自分のバッグを確認する。',
'「何打だった？」の次に、「どこが楽しかった？」。同じ組でも、もう一度打ちたいと思う場面はそれぞれだ。',
'次の展示で、曲がった球を見直す。家でもできる練習を探す。習いに行く場合を調べる。今日の宿題は三つから一つだけ。'
];
const dilemmas={
0:['友人にどう返す？',['貸してもらえる？','打ちっぱなしに行きたい'],['「一式あるよ。靴のサイズだけ教えて」。この日は友人から借りることにした。','「金曜に一緒に行こう」。先に打席を体験しても、ここから再開できる。']],
3:['当日の手元に残すのは？',['着替えのバッグ','クラブのバッグ'],['着替えを持ってロッカーへ。球やティーはカートで取り出せる。','クラブを預けた後に着替えまでなくなると、ロッカーで困る。二つに分けよう。']],
8:['予約者は友人。どの名前を伝える？',['自分の名前だけ','予約者名と自分の名前'],['予約の代表者で記録されていると、組を探すのに時間がかかる。','「○○さんの組の△△です」。時刻も添えると伝わりやすい。']],
15:['仲間の球が林へ。どこを覚える？',['最後に見えた木','打った音の大きさ'],['「あの二股の木の左側」。着地点の見当がつけば、球探しの助けになる。','音だけで方向を決めるのは難しい。目印も一緒に探してみよう。']],
16:['球はどこに消えた？',['場外かもしれない','池に入ったのがほぼ確実'],['場外か、ペナルティーエリア外で紛失した可能性があれば、打つ前に「暫定球を打ちます」と伝えられる。元の球の状況で、どちらを使うかが決まる。','紛失の可能性がその池の中だけなら、通常の暫定球の対象外。ペナルティーエリアの救済と、そのコース独自の規則を確認しよう。']],
17:['どれを持ってカートを降りる？',['1本だけ','候補を3本'],['芝が予想より深い。違うクラブが欲しくなって、カートまで一往復。','近くで芝の深さを見て、手元から短いアイアンを選べた。戻らずに済んだ。']],
21:['基準はパー4。5打は？',['バーディー','ボギー'],['バーディーは基準より1打少ないとき。このホールなら3打で入れた場合だ。','基準より1打多いのでボギー。スコアの横には「＋1」と書ける。']],
24:['もし予約が違ったら？',['スループレー','ハーフプレー'],['前半と後半の間に長い昼休みを取らずに続けて回る。待ち時間が生じる場合もある。','9ホールで終了するプラン。精算までの流れへ進む。']],
31:['予約時に見た金額と違う。何を見る？',['明細の内訳','同伴者の合計額'],['練習球やロッカー、昼食の差額などを確認。二重に数えていないかも見る。','同じ組でも飲食や貸し出しで差がつく。自分の明細に戻ってみよう。']]};
const dayStops=[0,4,6,11,15,24,29,32];
const dayNames=['予約','出発','受付','練習','第1打','昼と後半','精算','帰宅'];
function day(){
const s=DB.scenes.slice(0,34),i=Math.max(0,Math.min(33,val('day'))),r=s[i],part=dayStops.filter(v=>i>=v).length-1,card=dilemmas[i],a=val('pick'+i,-1);
const choices=card?`<div class="moment"><b>${card[0]}</b><div class="buttongroup">${card[1].map((t,j)=>btn('pick'+i,j,t,a===j)).join('')}</div>${a>=0?`<div class="outcome">${card[2][a]}${i===0&&a===1?` <a href="${url(7)}">打席へ寄り道</a>`:i===24&&a===1?` <button class="jump" data-action="day" data-value="29">終了後へ進む</button>`:''}</div>`:''}</div>`:'';
const img=[5,9,6,6,'dawn',5,9,9,16,6,9,7,'dawn',9,4,4,4,6,10,4,'dawn','dawn',9,4,16,16,9,4,6,9,6,16,5,11][i];
return `<div class="day-steps" aria-label="時間帯を選択">${dayNames.map((l,j)=>btn('day',dayStops[j],l,part===j)).join('')}</div>
<div class="clock-frame">${pic(img)}<div class="clock-over"><span>${r[2]}</span><span>SCENE &nbsp;${pad(i+1)} / 34</span></div><i style="width:${(i+1)*100/34}%"></i></div>
<div class="day-story" aria-live="polite"><h3 class="scene-heading">${r[3]}</h3><p>${emphasize(r[4],[sceneEmphasis[i]])}</p><p class="caption">${routeAdvice[i]}</p>${choices}</div>
<div class="navigation">${i?`<button data-action="day" data-value="${i-1}">ひとつ戻る</button>`:'<span class="note">土曜日の一例</span>'}${i<33?`<button class="choice strong" data-action="day" data-value="${i+1}">次の場面　${s[i+1][2]}</button>`:`<a class="choice strong" href="${url(10)}">ミスを振り返る</a>`}</div>
${i===33?`<div class="hint"><strong>次は何を試す？</strong><div class="tabs"><a href="${url(11)}">家で練習</a><a href="${url(12)}">レッスンを調べる</a></div></div>`:''}
<details class="roster"><summary>34場面をまとめて読む</summary>${s.map((v,j)=>`<button data-action="day" data-value="${j}"><time>${v[2]}</time><span><strong>${v[3]}</strong>${v[4]}</span></button>`).join('')}</details><p class="note">車で来場し、昼休憩を挟む想定です。時刻、受付、休憩、精算の手順は施設・プランによって異なります。</p>`
}

const extraSteps=[
'受付で「初心者です。クラブを1本借りて、初めは50球だけ打てますか」と伝えてみる。打席を予約できるかは施設次第だ。','一球ずつ払う方式なら途中で終了しやすい。打ち放題なら休憩や準備の時間も含めて何球打つかを見積もろう。','打つ人の近くを横切らない。後ろの通路や打席の外で素振りせず、球はネット側へ出す。','打席の前に転がった球は取りに行かない。機器のトラブルは係の人に知らせる。','まず短い振りで5球。「当たったか」と「狙った方向へ行ったか」を分けて振り返る。','飛んだ先が見えなかったら、目標をもっと近い旗に変えてみる。対応機では平均や左右の分布も見られる。','「ここがコースなら、今の球の続きはどう打つ？」と考える。繰り返し練習と一球勝負の違いを味わおう。','次回試すことを一つだけ記録。貸しクラブを返し、忘れ物と課金の終了をチェックする。',
'「クラブが借りられる」と「コーチがいる」は別の条件。体験予約の画面で、レッスンの有無と追加料金を調べる。','無人の店舗なら、入室用のアプリや解錠方法を先に確かめる。交代時間に次の人が待っていることもある。','指定の位置から打つ。映像がない打席では、構えやクラブの当たり方など今回の目的を一つにしぼる。','正面と後方、違う角度を混ぜない。同じ位置から撮った2球なら、自分の動きの差を比べやすい。','月会費は実際に来られた回数で割ってみる。通勤後の時間帯に空きがあるかも大事だ。',
'会員の記録が混ざらないよう、最初に打つ人の名前を画面で確認。打つ人以外は安全な位置で待つ。','初めてなら短いコースを数ホールだけ。終了時刻が決まっている打席では途中で終了することもある。','「球を置いてください」の表示が消えるかを確かめる。狙いを画面側で変えたら、指定位置から正面に向けて打つ機種もある。','回転や打ち出した角度などを手がかりに、その先を推定する。見えた曲線の全てを実際に飛んだわけではない。','一歩も歩いていないのに、画面では次の打球地点へ進む。打席の傾きやマットが変わるかは機種次第。','短いパットを自動的に入ったものとして扱う設定もある。二つの記録を比べるなら設定も残す。','オンライン対戦や交代プレーは機種による。人が打席に残っていないことを確認してから交代する。','思い出にしたい一打を選ぶ。施設の共有機からログアウトして、貸し出し品を返却しよう。'];
function practiceWalk(start,end,key){
let slice=DB.scenes.slice(start,end),i=Math.max(0,Math.min(slice.length-1,val(key))),r=slice[i];
return `<div class="walk"><div class="walk-heading"><span>${r[1]}</span><span>${pad(i+1)} / ${pad(slice.length)}</span></div><div class="walk-body"><div class="timeline">${slice.map((v,j)=>btn(key,j,`<span>${pad(j+1)}</span>${v[2]}`,i===j)).join('')}</div><div class="stepCopy" aria-live="polite"><h3>${r[3]}</h3><p>${emphasize(r[4],[sceneEmphasis[start+i]])}</p><p class="caption">${extraSteps[i+start-34]}</p>
<div class="keyline">${r[5]}</div><button class="choice" data-action="${key}" data-value="${(i+1)%slice.length}">${i===slice.length-1?'最初に戻る':'次の場面'}</button></div></div></div>`}
function course(n){
if(n===9)return day();
if(n===7)return `${tabs('indoor',['屋外の打ちっぱなし','屋内の練習打席'])}
${val('indoor')?practiceWalk(42,47,'indoorStep'):practiceWalk(34,42,'fieldStep')}
<div class="hint"><strong>場所と機能を分けて考えよう。</strong><p>屋外でも計測器付きの打席はある。室内でもネットに向かって打つだけの打席がある。画面上のコースを進む機能があるかは、予約前にもう一つ確認する。</p><a href="${url(8)}">仮想コースを回ってみる</a></div>`;
return `<div class="flight"><div><span>SIMULATOR　/　PAR 3</span><strong>向こう岸まで 145 yd</strong></div>
<svg role="img" aria-label="池を越えるためのキャリーを選ぶ模式図" viewBox="0 0 360 145">
<defs><linearGradient id="horizon" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#214e48"/><stop offset="1" stop-color="#478679"/></linearGradient></defs>
<rect width="360" height="145" fill="url(#horizon)"/><path d="M0 102Q40 38 87 85T157 75T204 91T255 58T320 76L360 42V120H0" fill="#254e41" opacity=".55"/><path d="M0 114Q20 102 73 111T193 105T283 98T360 85V130H0" fill="#2c664b"/>
<path d="M0 113H152L176 129L270 128L286 113H360V145H0Z" fill="#93b866"/><path d="M152 113H286L270 129H176Z" fill="#70d1e0"/><path d="M172 119H190M228 123H248M234 117H265" stroke="#d2e7e8"/>
<path d="M286 113V62" stroke="#e7efd6" stroke-dasharray="3 4"/><path d="M326 111V72" stroke="#fff" stroke-width="1.5"/><path d="M326 72L346 78L326 85Z" fill="#ff7752"/><path id="launch" stroke="#fff" stroke-width="2" fill="none"/><circle cx="25" cy="111" r="3" fill="white"/><circle id="impact" cy="111" r="4.5" fill="#ffce70"/><text x="216" y="140" font-size="11" text-anchor="middle" fill="#0b3a29">池</text>
</svg><div><label for="carry">キャリー（空中）</label><output id="yards" for="carry"></output></div><input type="range" min="120" max="165" value="${val('carry',140)}" step="1" id="carry"><div><span>平地でのトータル</span><output for="carry" id="sum"></output></div></div>
<p id="verdict" class="hint" aria-live="polite"></p><p class="note">距離の単位はヤード。1 yd は約91 cm。平地で着地後に10 yd転がると仮定し、空中の距離だけを変える模式図です。池に落ちた球はその分転がりません。</p>
<h3>その場でコースを回る</h3>${practiceWalk(47,55,'simStep')}`
}
function plotFlight(){
let input=$('#carry');input.oninput=()=>{
let v=+input.value,x=25+v*1.8;data.x.carry=v;persist();$('#launch').setAttribute('d',`M25 111 Q${(25+x)/2} ${42-v*.47} ${x} 111`);$('#impact').setAttribute('cx',x);
$('#yards').textContent=v+' yd';$('#sum').textContent=v+10+' yd';
$('#verdict').textContent=v<145?`池に落ちた。平地なら合計${v+10} ydでも、向こう岸の${145-v} yd手前で着地。キャリーを伸ばしてみよう。`:v===145?'ちょうど岸の境目。わずかな向かい風やミスで届かなくなる。':`池を越えた。着地点は岸から${v-145} yd先。池を越えるには、転がる分を引いた距離が大事だ。`;
};input.oninput();
}

/* Golf Museum · History / Professional golf */
function culture(n) {
  const read = (k,max) => {const v=Number(val(k,0));return Number.isInteger(v)&&v>=0&&v<=max?v:0};
  const row = (k,labels) => '<div class="cu-switch">'+labels.map((s,i)=>btn(k,i,s,read(k,labels.length-1)===i)).join('')+'</div>';
  const info = (title,copy) => '<div class="cu-explain" aria-live="polite"><h3>'+title+'</h3><p>'+copy+'</p></div>';
  const frame = (title,content,h=223) => `<svg class="cu-print" viewBox="0 0 400 ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
  const seq = (count,make) => Array.from({length:count},(_,i)=>make(i)).join('');
  const format = v=>v.toLocaleString('ja-JP');
  const bars = (values,max,unit) => values.map(([label,v,number],i)=>`<div class="cu-bar" style="--cu-ratio:${100*v/max}%"><div><span>${label}</span><strong>${number||format(v)}<small>${unit}</small></strong></div><div class="cu-rail"><i></i></div></div>`).join('');
  switch (+n) {
    case 1: {
      const s=read('cuLinks',2), spread=s===2;
      const points=[25,47,69,91,113,150,187,224,261,298,335,374].filter((_,i)=>!s||!(i===1||i===3));
      const out=points.length-1, shared=spread?0:out-1;
      const route=(near)=> {
        const d=near?1:-1, xs=near?[...points].reverse():points;
        const py=i=>spread&&i&&i<out?110+d*15:110;
        return xs.map((x,i)=>i?`Q${(x+xs[i-1])/2} ${110+d*(spread?42:43)} ${x} ${py(i)}`:'M'+x+' 110').join('');
      };
      const count=points.map((x,i)=>{
        const last=i===0||i===out;
        const hole=(y,dir)=>`<circle cx="${x}" cy="${y}" r="6.7" fill="#f8f2da" stroke="#38533b" stroke-width="1.35"/><circle cx="${x}" cy="${y}" r="3.1" fill="${dir===1?'#a5432d':'#243e34'}"/>`;
        return last?hole(110,-1):spread?hole(95,-1)+hole(125,1):`<circle cx="${x}" cy="110" r="9.3" fill="none" stroke="#406442" stroke-width="1.2"/>`+hole(110,-1);
      }).join('');
      const map=frame('セント・アンドリュースの往路と復路。穴は'+(spread?18:points.length)+'個、往復で'+2*out+'ホール。',`
        <rect width="400" height="223" fill="#efe8cb"/>
        <path fill="#7dafa9" d="M0 0H400V64C345 93 334 26 242 48S125 46 76 52Q31 61 0 34Z"/>
        ${seq(5,i=>`<path transform="translate(0 ${-4-i*8})" fill="none" stroke="#e7f5e4" stroke-opacity=".5" d="M-4 34Q32 61 76 52C125 46 150 70 242 48S345 93 405 63"/>`)}
        <path fill="#c2cd91" d="M0 56C49 100 64 60 141 71S298 35 345 72Q370 98 400 85V163C351 146 276 205 197 174S50 171 0 158Z"/>
        <path fill="#dae0ac" d="M9 97Q118 80 156 85T272 84T392 97V128Q296 140 204 133T10 129Z"/>
        <text x="200" y="24" text-anchor="middle" fill="#153d3e" font-size="11" letter-spacing="3" font-family="Georgia,serif">ST ANDREWS</text>
        <g font-size="12" font-weight="700" fill="#294739" text-anchor="middle"><text x="187" y="77">往路　${out}ホール</text><path d="M244 73h37m-6 -5 6 5-6 5" fill="none" stroke="#294739" stroke-width="1.4"/></g>
        <g font-size="12" font-weight="700" fill="#85351f" text-anchor="middle"><text x="216" y="157">復路　${out}ホール</text><path d="M159 153h-37m6 -5-6 5 6 5" fill="none" stroke="#85351f" stroke-width="1.4"/></g>
        <path d="${route(false)}" fill="none" stroke="#244f3e" stroke-width="2.1" class="cu-path"/>
        <path d="${route(true)}" fill="none" stroke="#a5432d" stroke-width="2.1" class="cu-path cu-back"/>
        ${count}
        <path d="M25 171v8h88v-8" fill="none" stroke="#785a32"/>
        <g fill="#4d4930" font-size="12"><text x="17" y="199">${s?'2区間に統合':'町側の短い4区間'}</text><text x="380" y="199" text-anchor="end">${spread?'行きと帰りに別の穴':'二重丸は往復で使う穴'}</text></g>`);
      const story=[
        ['同じ10個の穴に、もう一度。','左が町、右が折り返しです。<strong>中間の10個は往復で使います</strong>。「1764年」に進み、町に近い短い4区間をまとめてみましょう。'],
        ['往路で2つ、復路でも2つ減った。','1764年、<strong>町側の短い4区間を2区間に統合</strong>しました。地面の穴は10個。中間の8個を往復で使うので、回るのは18ホールです。'],
        ['18ホールになってから約1世紀後。','1857年には同じ芝の上に往路用と復路用の穴が並び、<strong>白と赤の旗で見分けた</strong>記録があります。同じグリーンを使っても、狙う穴は分かれました。']
      ][s];
      return `<div class="cu-root">${tabs('cuLinks',['統合前','1764年','1857年'])}<div class="cu-plate">${map}
        <div class="cu-equation"><span>地面の穴<b>${spread?18:points.length}</b></span><i>＋</i><span>帰りに再使用<b>${shared}</b></span><i>＝</i><span>総ホール数<b>${2*out}</b></span></div></div>
        <div class="cu-foot">往復のしくみを示す模式図です。地形や距離は実測と異なります。</div>${info(...story)}</div>`;
    }
    case 2: {
      const s=read('cuRokko',3);
      const [year,count,title,body]=[
        [1895,0,'まず山荘を建てた。','<strong>英国人貿易商グルーム</strong>は、夏を涼しく過ごすため六甲山に仲間を誘います。山荘の名は、神戸の商館の番号から取った「101」。'],
        [1901,4,'3年かけて、仲間の遊び場ができた。','1898年に作業を始め、岩を起こし、鎌で笹の根を刈りました。1901年秋、グルームと友人たちが<strong>最初の4ホール</strong>でプレーを始めます。'],
        [1903,9,'5月24日、9ホールで開場。','訪れる人が増え、コースの<strong>管理や会計を担う組織</strong>が必要になりました。神戸ゴルフ倶楽部は2月27日に創立総会を開き、5月の開場時には会員120人を数えます。'],
        [1904,18,'最後の9ホールが加わった。','全長3,576ヤード。打ち出す場所も、カップの周りも、砂を固めて造りました。<strong>初プレーから3年</strong>たって、ようやく18ホールがそろいます。']
      ][s];
      const flags=[[162,113],[218,101],[281,112],[340,103],[101,149],[157,161],[214,142],[272,153],[343,144],[37,176],[76,201],[122,189],[163,211],[199,183],[239,204],[286,188],[330,211],[368,180]];
      const map=frame(year+'年の六甲山。'+count+'ホール。',`
        <rect width="400" height="240" fill="#e7e8d6"/>
        <circle cx="336" cy="46" r="29" fill="#e6ac67"/>
        <path d="M0 74 72 34 133 72 213 19 286 65 346 40 400 74V171H0Z" fill="#a9b8a8"/>
        <path d="M0 88 79 56 144 74 226 43 271 65 310 52 400 75V206H0Z" fill="#5b8875"/>
        <path d="M0 86Q123 102 241 76T400 94V240H0Z" fill="#8fa76d"/>
        <path d="M0 176Q105 127 187 145T400 120V240H0Z" fill="#b8bf80"/>
        <path d="M0 196Q82 218 196 182T400 182V240H0Z" fill="#80985c"/>
        ${seq(16,i=>`<path d="M-5 ${88+i*9.4} C140 ${146+i*8} 220 ${41+i*10} 415 ${100+i*9}" fill="none" stroke="#f6eabc" opacity=".26"/>`)}
        <g fill="#1d493b">${seq(21,i=>`<path transform="translate(${i%2?i*4-5:388-i*3} ${64+i*.9}) scale(${.8+(i%3)*.15})" d="M0 -24 -10 -6H-6L-13 6H-2V12H2V6H13L6 -6H11Z"/>`)}</g>
        <path d="M-9 221Q80 220 51 166T93 125" fill="none" stroke="#ead9aa" stroke-width="5"/>
        <path d="M31 101 56 78H101L125 101 110 102 97 89H67L47 105Z" fill="#963c27"/><path d="M43 102 58 86 74 102V127H43Z" fill="#f8e5b9"/><path d="M74 102H116V127H74Z" fill="#cc9f65"/><path d="M53 109H62V127H53ZM83 108H93V118H83ZM100 108H110V118H100Z" fill="#343f33"/>
        <text x="54" y="37" font-family="Georgia,serif" fill="#20392f" font-size="30" text-anchor="middle">${year}</text>
        ${flags.map(([x,y],i)=>i<count?`<g transform="translate(${x} ${y})"><g class="cu-pin" style="animation-delay:${i*29}ms"><ellipse rx="16" ry="6" fill="#d6dc9e" transform="rotate(-10)"/><ellipse rx="3.8" ry="1.65" fill="#384b29"/><path d="M0 0V-29" stroke="#2d4833" stroke-width="1.7"/><path d="M0 -30 20 -24 0 -18Z" fill="#a3321c" stroke="#ffedd1" stroke-width=".7"/></g></g>`:'').join('')}`,234);
      return `<div class="cu-root">${tabs('cuRokko',['1895年','1901年','1903年','1904年'])}
      <div class="cu-plate">${map}<div class="cu-ledger"><span>六甲山上　神戸</span><strong>${count}<small> ホール</small></strong></div></div><div class="cu-foot">旗はその年までに完成したホール数を表します。配置はイメージです。</div>${info(title,body)}</div>`;
    }
    case 3: {
      const s=read('cuStation',3);
      const [year,tag,line,sub,title,body]=[
        [1957,'カナダカップ','日本が団体優勝','中村寅吉　小野光一','自宅から世界一のプレーを見る。','10月の霞ヶ関カンツリー倶楽部。中村寅吉は個人戦でも優勝しました。日本ゴルフ協会によれば、<strong>国内で初めてゴルフ競技がテレビ中継された</strong>大会です。'],
        [1961,'プレー人口','59万人強','1957年は18万人余り','4年間で3倍を超えた。','日本ゴルフ協会が紹介する当時の記録です。<strong>コースも1961年には263に</strong>増えました。勝利の話題性、テレビの普及、プレーできる場所の増加。それぞれがどう響いたのでしょう。'],
        [1992,'ゴルフ場の延べ利用','1億232万人','全国のゴルフ場利用税から集計','この1億人には、同じ人が何度もいる。','1992年度の延べ利用者数は過去最多。同じ人が月に1回、毎月コースに出れば、<strong>ここでは年12人分</strong>です。1961年のプレー人口とは直接比べられません。'],
        [2024,'年1回以上プレー','912万人','20歳以上　コース・練習場','練習場にしか行かない人も入る。','笹川スポーツ財団による推計です。この調査では<strong>何度打っても1人</strong>。年間の利用回数、プレーする人の数、テレビで観る人の数は別々に調べます。']
      ][s];
      return `<div class="cu-root">${tabs('cuStation',['1957年','1961年','1992年度','2024年'])}
      <div class="cu-tv"><div class="cu-glass" aria-live="polite"><div class="cu-year">${year}${s===2?'年度':''}</div><div class="cu-signal">${tag}</div><b>${line}</b><small>${sub}</small></div>
      <div class="cu-panel" aria-hidden="true"><i style="transform:rotate(${-45+s*60}deg)"></i><span>CH 0${s+1}</span><em></em><u></u></div></div>
      <div class="cu-foot">資料の数字をもとに再構成した画面です。当時の放送映像は使っていません。</div>${info(title,body)}</div>`;
    }
    case 13: {
      const s=read('cuRound',4);
      const [title,body]=[
        ['18番のバーディー。これで優勝。','バーディーは、ホールの<strong>基準打数より1打少なく</strong>入れること。2026年の日本ゴルフツアー選手権で、岩田寛がプレーオフの1ホール目をこうして制しました。'],
        ['1日で18のホールを回る。','この大会では1日に18ホールを回り、それぞれ何打かかったかを足します。このひとまとまりが1ラウンド。<strong>打数の合計が少ない人が上位</strong>です。'],
        ['132人の出場枠から、週末へ進んだのは67人。','2026年6月の森ビルカップでは、予選2日間を終えた時点で<strong>60位と同じ打数の選手まで</strong>が決勝へ。最終日には通算8アンダーで3人が並び、延長戦になりました。'],
        ['大会が替われば、打数はゼロに戻る。','年間を通じて追うのは、<strong>各大会での成績に応じたポイント</strong>です。2026年の国内男子ではシード争いにもポイント制を導入。女子はメルセデス・ランキングで年間の活躍を比べます。'],
        ['J-TOURは、国内男子の運営会社の名でもある。','2026年3月17日に株式会社ジャパン・プロゴルフツアーが設立されました。<strong>2027年シーズンからの役割分担</strong>と、女子や日本全体の組織を区別してみましょう。']
      ][s];
      let board='';
      if(s===0)board=frame('パットが決まるイメージ。18番の延長戦で岩田寛が優勝。',`
       <path fill="#32634f" d="M-20 123Q0 -15 236 20T448 150V180H-20Z"/><path fill="#48835f" d="M10 176C32 62 177 46 301 57S390 133 374 177Z"/>
       ${seq(9,i=>`<path fill="none" stroke="#bcd29b" opacity=".29" d="M${-90+i*30} 164 Q${60+i*30} 74 ${198+i*25} 52"/>`)}
       <ellipse cx="299" cy="101" rx="14" ry="5.2" fill="#162c22" stroke="#bbcb96"/>
       <path d="M299 100V16" stroke="#f6eec9" stroke-width="2"/><path d="M299 14 352 27 299 40Z" fill="#e4764f"/><text x="307" y="31" fill="#202317" font-size="12" font-weight="bold">18</text>
       <path d="M63 141Q146 90 295 101" fill="none" stroke="#fff7d9" stroke-dasharray="4 5" stroke-width="1.8"/>
       <circle cx="0" cy="0" r="6.5" fill="#fffdf2" class="cu-putt"/>
       <text x="23" y="49" fill="#fff8d4" font-size="23" font-family="Georgia,serif">BIRDIE</text>`,166);
      else if(s===1)board=`<div class="cu-boardtext"><div class="cu-numgrid">${seq(18,i=>'<span>'+(i+1)+'</span>')}</div><div class="cu-legend">前半 9ホール ＋ 後半 9ホール</div></div>`;
      else if(s===2)board=`<div class="cu-boardtext"><div class="cu-days">${['木','金','土','日'].map((d,i)=>`<span>6/${4+i} ${d}<b>${i<2?'予選':'決勝'}</b></span>`).join('')}</div><div class="cu-legend">18ホール × 4日間 ＋ プレーオフ</div></div>`;
      else if(s===3)board=`<div class="cu-boardtext">${[['国内男子','ジャパンゴルフツアー','ACNツアー'],['国内女子','JLPGAツアー','ステップ・アップ・ツアー']].map(a=>`<div class="cu-org"><span>${a[0]}</span><b>${a[1]}<small>下部　${a[2]}</small></b></div>`).join('')}</div>`;
      else board=`<div class="cu-boardtext">${[['JGTO','男子の選手管理・競技管理'],['J-TOUR','男子ツアーの企画・運営・事業'],['JLPGA','日本女子プロゴルフ協会'],['JGA','日本のゴルフ全体を統括']].map(a=>`<div class="cu-org"><span>${a[0]}</span><b>${a[1]}</b></div>`).join('')}</div>`;
      return `<div class="cu-root">${row('cuRound',['一打','一日','一大会','年間','組織'])}<div class="cu-board"><div class="cu-strap"><span>${['PLAYOFF','ROUND','TOURNAMENT','SEASON','ORGANIZATIONS'][s]}</span><span>${s===4?'2027年の体制':s===3?'2026年':'2026年6月　宍戸ヒルズ'}</span></div>${board}</div>${info(title,body)}</div>`;
    }
    case 14: {
      const s=read('cuStars',3);
      let inner;
      if(!s) {
        const j=read('cuPupils',1);
        inner=`<div class="cu-tree"><small>通算113勝　賞金王12回</small><strong>ジャンボ尾崎</strong><span>尾崎将司</span><div class="cu-fork"></div>${row('cuPupils',['原 英莉花','西郷 真央'])}</div>`+
          (j?info('西郷真央に示した、次の挑戦。','優勝の報告に出向くと、師匠は祝福に続けて、海外に近づくため<strong>メジャーを目指すよう励ましました</strong>。次の目標の選び方までが、指導の一部でした。'):
          info('原英莉花に伝えた、振り抜きの課題。','2024年5月、予選落ちの後に師匠を訪ねた原。<strong>振り抜きについて助言</strong>を受けた次の試合で、初日に69をマーク。本人が復調のきっかけに挙げました。'));
      } else if(s===1) {
        const i=read('cuEra',2);
        const eras=[
          [['1957','中村寅吉・小野光一','カナダカップで日本が団体優勝'],['1977','樋口久子','全米女子プロ優勝。日本人初のメジャー制覇'],['1982','中嶋常幸','青木功の連続賞金王を4年で止める'],['1983','青木功','日本男子初の米ツアー優勝'],['1987','岡本綾子','米国出身者以外で初の米女子賞金女王']],
          [['2003','宮里藍','高校3年で国内女子ツアー優勝'],['2007','石川遼','15歳で国内男子ツアー優勝'],['2019','渋野日向子','全英女子オープン優勝'],['2021','松山英樹','マスターズ優勝'],['2021・24','笹生優花','全米女子オープンで2度優勝'],['2025','山下美夢有','全英女子オープン優勝']],
          [['2001','ソレンスタムと朴セリ','日本で決勝を戦い、ソレンスタムが勝利'],['2001–05','ソレンスタム','ミズノクラシックを5連覇'],['2019','ウッズとマキロイ','千葉のZOZOでウッズが米ツアー82勝目。マキロイは3位タイ'],['2026','申ジエ','日本女子ツアーで通算30勝に到達']]
        ];
        inner=row('cuEra',['日本の先駆者','2000年代から','海外の選手'])+`<div class="cu-chron">${eras[i].map(r=>`<div><time>${r[0]}</time><span><b>${r[1]}</b>${r[2]}</span></div>`).join('')}</div><div class="cu-foot">記録に残る転機を抜粋。人気投票の順位とは異なります。</div>`;
      } else if(s===2) {
        const i=read('cuPoll',1);
        inner=row('cuPoll',['石川遼　2012年','松山英樹　2022年'])+
          `<div class="cu-poll"><div class="cu-kicker">全競技から好きな選手を1人、自由回答</div>${bars(i?[['40代',3,'3.0'],['50代',1.3],['60代',4,'4.0'],['70歳以上',2.9]]:[['40代',4.8],['50代',4.5],['60代',3.8],['70歳以上',6.6]],7,'％')}</div><div class="cu-foot">笹川スポーツ財団の各年調査。棒の上限は7％。年代は回答時点です。</div>`+
          (i?info('松山英樹は全体5位、2.2％。','マスターズ制覇の翌年、回答者2,237人の集計。<strong>60代の372人では4.0％</strong>、当時の40代434人では3.0％が松山を挙げました。'):info('石川遼は全体3位、4.2％。','全体の回答者は1,527人。当時の70歳以上では6.6％でした。2012年の40代は2022年には50代。2回の調査は<strong>同じ人を追跡したものではありません</strong>。'));
      } else {
        const i=read('cuPartner',1);
        const top=i?[['渋野日向子',69],['宮里藍',35],['小祝さくら',27],['原英莉花',21],['イ・ボミ／横峯さくら',17]]:[['松山英樹',128],['石川遼',97],['尾崎将司',22],['丸山茂樹',21],['タイガー・ウッズ',20]];
        inner=row('cuPartner',['男子プロ','女子プロ'])+`<div class="cu-poll"><div class="cu-kicker">一緒にラウンドしたいプロ　上位5位まで</div>${bars(top,130,'人')}</div><div class="cu-foot">グラファイトデザイン調べ、2026年。年1回以上コースに出る20～69歳1,000人の自由回答。引退した選手・故人を含みます。${i?'5位の2人はそれぞれ17人です。':''}</div>`+info('好きな人、会いたい人、教わりたい人。','<strong>質問が変わると、選ぶ理由も変わります</strong>。この調査だけで、誰の中継を見たいか、レッスンにいくら払うかまでは分かりません。');
      }
      return `<div class="cu-root">${tabs('cuStars',['師弟','時代の顔','年代別','一緒に回る'])}${inner}</div>`;
    }
    case 15: {
      const s=read('cuDesk',3), i=read('cuWhy',2), audience=s>1;
      const [label,maximum,unit,a,b,title,desc]=[
        ['年間の延べ入場者',500000,'人',450815,216548,'確かに、年間の合計では約2倍。','<strong>女子は37大会、男子は20大会</strong>の公表分です。土曜と日曜に同じ人が来れば2人と数えます。大会数の違いを取り除くとどうなるでしょう。'],
        ['1大会の平均入場者',15000,'人',450815/37,216548/20,'観戦の機会は1.85倍。1大会の差は約13％。','年間の差は、<strong>大会数の差と1大会あたりの差</strong>がかけ合わさった結果です。さらに3日間と4日間の大会を分けたり、有料入場だけに絞ったりすると、どこまで差が残るでしょう。'],
        ['番組の平均視聴人数',250,'万人',218,195,'放送中の平均は、国内女子のほうが多い。','番組の<strong>放送中、平均して何人が見ていたか</strong>を示します。朝5時のマスターズと午後3時のスタジオアリス女子オープン。少しでも見た人数に切り替えてみてください。'],
        ['1分以上見た人数',1500,'万人',826,1285,'ここではマスターズが逆転。','番組の途中に<strong>1分だけ見た人も1人</strong>です。放送時間が85分と210分で異なり、時間帯も違います。この2本で男女ツアー全体の支持は判定できません。']
      ][s];
      const values=[[audience?'スタジオアリス女子':'女子ツアー　37大会',a,format(Math.round(a))],[audience?'マスターズ':'男子ツアー　20大会',b,format(Math.round(b))]];
      const why=['2026年の女子3日間大会で集客上位の2大会には渋野日向子が出場。ともに予選落ちでしたが、土曜には各7,800人以上が来場しました。同じ大会で<strong>本人が出なかった年</strong>を比べたいところです。','2026年の女子ツアーは<strong>37大会中35大会を公式配信</strong>。初日から追えることが新しいファンを増やすのか、すでに人気があるから配信が増えたのか。配信開始の前後が手がかりです。','男子の森ビルカップでは2026年の土曜、<strong>午後1時から入場無料</strong>でした。チケット代、駅からの距離、天気、観戦できた日数をそろえて比べると、選手への関心を切り分けやすくなります。'];
      return `<div class="cu-root">${row('cuDesk',['年間合計','大会平均','平均視聴','到達人数'])}<div class="cu-monitor"><div class="cu-strap"><span><i></i> ${audience?'テレビ':'会場'}</span><span>${audience?'2026.04.12':'2026年シーズン'}</span></div>
        <div class="cu-display"><div class="cu-scale"><b>${label}</b><strong>${(a/b).toFixed(2)}<small> 倍</small></strong></div>
        ${bars(values,maximum,unit)}<div class="cu-foot">上の値 ÷ 下の値　｜　棒の上限 ${format(maximum)}${unit}</div></div></div>
        <div class="cu-foot">${audience?'ビデオリサーチの4歳以上の推計。日本テレビ系列15時から85分間とTBS系列5時から210分間。':'主催者公表分。女子は台湾開催を含み、男子は海外2大会と非公表1大会を除きます。倍率は丸める前の値で計算。'}</div>${info(title,desc)}
        <div class="cu-investigate"><div class="cu-kicker">人気の差を説明する仮説を選ぶ</div>${row('cuWhy',['スター','配信の機会','会場と料金'])}<p>${why[i]}</p></div></div>`;
    }
    default: return '';
  }
}

// The industry galleries share only the site's persisted button state.
function market(n){
  const num=x=>x.toLocaleString('ja-JP',{maximumFractionDigits:1});
  const read=(k,max,d=0)=>{const x=Number(val(k,d));return Number.isInteger(x)&&x>=0&&x<=max?x:d};
  const group=(key,items,label)=>`<div class="mk-tabs" role="group" aria-label="${label}">${tabs(key,items)}</div>`;
  const lead=(a,b)=>`<div class="mk-rule"><span>${a}</span><span>${b}</span></div>`;
  if(+n===16){
    const counts=[
      [520,'プロの試合をテレビで見た','テレビ観戦の質問に答えた2,992人の17.4％。放送中の<strong>平均視聴率とは別の数字</strong>。'],
      [207,'コースでプレーした','<strong>年に一度でも、毎週でも一人</strong>。練習場にも行く人が含まれる。'],
      [205,'練習場で打った','コースと練習場の両方を選べる。207人と205人を足すと、<strong>一部を二度数える可能性がある</strong>。'],
      [43,'プロの試合をネットで見た','ネット観戦の質問に答えた2,923人の約1.5％。<strong>テレビと両方で見た人の数は不明</strong>。'],
      [17,'プロの試合を現地で見た','<strong>何日通っても一人</strong>。大会ごとに発表される入場者の延べ人数とは区別しよう。']
    ];
    const weekly=read('mkweekly',1),i=read('mkcount',4),[hits,title,memo]=counts[i],full=Math.floor(hits/100),rest=hits%100;
    const people=[
      ['紬','23歳・学生。自転車で10分の練習場へ。','練習場のみ。コースは未経験。','プレーと観戦。友人とネットで中継を見る。','屋内打席に年6回。','コース未経験。平均スコアは空欄。','春に初打席。初ラウンドはまだ先。','友人と遊ぶ。雨の日にも集まれる。','空振りが続いて、隣の友人に聞いた。','撮ってもらった動画をその場で見返す。','1時間3,000円の部屋を友人と折半。'],
      ['航','38歳・会社員。電車で退勤後に練習。','コースと練習場の両方。','プレーだけ。プロの試合は見ない。','コース年4回、屋外打席年24回。','直近5回の18ホール平均105、ベスト98。','入社後に始めて、今も毎月練習。','次の社内コンペで100を切りたい。','右に曲がるので、打席で弾道を計った。','打席モニターで曲がり幅を毎回確認。','練習は1回1,500円を自分で払う。'],
      ['光','63歳・自営業。休日に家族と車で移動。','この1年はどちらも利用せず。','観戦だけ。日曜の中継と春の現地観戦。','コースも打席も年0回。','休む前の18ホール平均は105。直近は記録なし。','2年前に最後のラウンド。誘いを待っている。','家族とお気に入りの選手を追う。','久々に回れるか不安で友人に相談中。','以前のスコアカードを時々読み返す。','観戦券は自分で購入。プレー代は0円。']
    ];
    const axes=[4,3,2,1,0,5,6,7,8,9],ax=read('mkaxis',9),q=DB.segments[axes[ax]];
    const compact=['年齢と生活','スコア','頻度','観戦','利用場所','継続','目的','悩み','記録','支出'];
    const accents=['#006857','#9b4e22','#394f79'];
    return `<div class="mk-base">
      ${lead('日本の3,000人に聞いた','2024年・18歳以上')}
      ${group('mkcount',['テレビ','コース','練習場','ネット','現地'],'過去1年に経験したこと')}
      <div class="mk-poll" aria-live="polite">
        <div class="mk-stat"><strong>${num(hits)}<small> 人</small></strong><span>${title}</span></div>
        <svg aria-hidden="true" viewBox="0 0 500 150" class="mk-dots">
          <defs><pattern id="mk-seats" patternUnits="userSpaceOnUse" width="5" height="5"><circle cx="2.5" cy="2.5" r="1.7" fill="white"/></pattern><mask id="mk-mask"><rect width="500" height="150" fill="url(#mk-seats)"/></mask></defs>
          <g mask="url(#mk-mask)"><rect width="500" height="150" fill="#42685d"/><path class="mk-light" d="M0 0H500V${full*5}H${rest*5}v5H0Z" fill="#ffdd8c"/></g>
        </svg>
        <div class="mk-dim">1点が1人。選ぶたびに該当者を左上から詰めて表示。</div>
      </div>
      <p class="note">${memo}</p>
      <h3>何回プレーした人を数える？</h3>
      ${group('mkweekly',['年1回以上','週1回以上'],'プレーする人の頻度')}
      <div class="mk-duo" aria-live="polite"><div>${weekly?'週':'年'}1回以上プレー<b>${weekly?'約287':'912'}万人</b><small>20歳以上・${weekly?'2.8':'8.9'}％</small></div><div>年1回以上テレビ観戦<b>約1,820万人</b><small>18歳以上・17.4％</small></div></div>
      <p class="caption">笹川スポーツ財団の2024年調査。コースか練習場でのプレーとプロの試合のテレビ観戦。週1回以上のプレー人数とテレビ観戦人数は公表率からの概算。</p>
      ${btn('mkproof',1-read('mkproof',1),read('mkproof',1)?'計算を閉じる':'「見るだけ」は何人？',!!read('mkproof',1))}
      ${read('mkproof',1)?`<div class="hint"><strong>全国の人数は未確定。</strong><br>年齢の条件が違い、両方に入る人もいる。3,000人の回答だけで考えよう。<div class="mk-sum">520 − 207 − 205 ＝ 108</div>コースと練習場の全員が別人で、全員がテレビを見たとしても、少なくとも108人はテレビを選び、プレーの二つを選んでいない。</div>`:''}
      <h3>同じ三人を、別の角度から見る</h3>
      <div class="mk-gridbtn" role="group" aria-label="三人を比べる項目">${compact.map((t,j)=>btn('mkaxis',j,t,j===ax)).join('')}</div>
      <div class="mk-files" aria-live="polite">
        <div class="mk-ask">${esc(q[2])}</div>
        ${people.map(([name,...facts],j)=>`<div class="mk-person" style="--mk-color:${accents[j]}"><b>${name}</b><span>${facts[ax]}</span></div>`).join('')}
        <p class="caption">三人は架空の例。調べるときの注意点　${esc(q[4])}</p>
      </div>
    </div>`;
  }
  if(+n===17){
    const mode=read('mkmeasure',2),usa=read('mkusa',1);
    // population in millions, unique 9/18-hole golfers in thousands; per-course values as rounded by The R&A.
    const countries=[['日本','JPN',124,10929,2163,5050],['韓国','KOR',51.8,6967,524,13300],['豪州','AUS',27.2,2400,1407,1710]];
    const explain=[
      '<strong>人数では日本が最多</strong>。人口の多い国が有利なので、次は各国を100人ずつにそろえよう。',
      '総人口100人あたりでは<strong>韓国が約13人で最多</strong>。日本と豪州はどちらも約9人。点は整数に丸めた人数。',
      '<strong>韓国は日本の約2.6倍</strong>。参加者をコース数で割った目安。年間の利用回数や予約の取りにくさまでは分からない。'
    ];
    const co=countries.map(([t,code,pop,count,courses,per])=>{
      const share=count/(pop*10),value=[count/10,share,per][mode];
      const top=[1092.9,100,13300][mode];
      const bars=mode===1?Array.from({length:100},(_,j)=>`<circle cx="${5+j%10*10}" cy="${95-Math.floor(j/10)*10}" r="3.4" fill="${j<Math.round(share)?'#ffe29a':'#53766c'}"/>`).join(''):`
        <path d="M0 25H100M0 50H100M0 75H100M0 99H100" stroke="#58766c" stroke-dasharray="2 3"/>
        <rect x="24" y="${100-100*value/top}" width="52" height="${100*value/top}" fill="#ffdb8d" class="mk-rise"/>
        <path d="M24 ${100-100*value/top}h52" fill="none" stroke="#fffbd7" stroke-width="2"/>`;
      return `<div class="mk-nation"><span>${code}</span><b>${t}</b><svg aria-hidden="true" viewBox="-1 -2 102 104">${bars}</svg><strong>${num(value)}</strong><small>${['万人','人 / 100人','人 / コース'][mode]}</small><div>${mode===1?'人口 '+num(pop*100)+'万':num(courses)+'コース'}</div></div>`;
    }).join('');
    let lens=read('mklens',2);
    const field=[
      ['韓国の夜、誰と打つ？','スクリーンゴルフ利用者1,501人の主な同行者は<strong>友人43.9％、職場の同僚21.4％</strong>。一人で使う人は4.6％。大韓ゴルフ協会の2025年調査。','17.3'],
      ['シドニーで9ホール回ると？','ボタニー・ゴルフコースの大人料金は25.50豪ドル。<strong>クラブを借りると計49豪ドル</strong>。2026〜27年度の料金例。','17.4'],
      ['日曜の中継を誰が見た？','2025年4月13日の日本。<strong>平均視聴人数は国内女子</strong>の中継、途中だけ見た人も含む<strong>到達人数は米男子のマスターズ</strong>が上回った。','17.5']
    ][lens];
    return `<div class="mk-base">
      ${lead('9・18ホールのコース参加者','2025年')}
      ${group('mkmeasure',['人数','人口比','1コースあたり'],'比較の基準')}
      <div class="mk-board" aria-live="polite">
        <div class="mk-nations">${co}</div>
        <div class="mk-boardkey">${['棒の高さは日本を最大に表示','明るい点が年に1回以上プレーした人','棒の高さは韓国を最大に表示'][mode]}</div>
      </div>
      <p>${explain[mode]}</p>
      <p class="caption">R&amp;Aの国別推計。通常の長さのコースで過去1年にプレーした人。ジュニアを含む場合があり、第16室の日本国内調査と対象が異なる。</p>
      <h3>米国の練習場まで照らすと？</h3>
      ${group('mkusa',['コースを回った人','コース外のみの人も加える'],'米国の集計範囲')}
      <div class="mk-america" aria-live="polite">
        <svg viewBox="0 0 110 110" aria-hidden="true">
          <g transform="rotate(-90 55 55)" fill="none" stroke-width="15">
            <circle cx="55" cy="55" r="45" stroke="#dedbd1"/>
            <circle cx="55" cy="55" r="45" pathLength="4810" stroke="#185d4a" stroke-dasharray="2910 4810"/>
            ${usa?'<circle class="mk-light" cx="55" cy="55" r="45" pathLength="4810" stroke="#c38630" stroke-dasharray="1900 4810" stroke-dashoffset="-2910"/>':''}
          </g>
          <text x="55" y="56" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">${usa?'4,810':'2,910'}</text>
          <text x="55" y="72" text-anchor="middle" font-size="11" fill="currentColor">万人</text>
        </svg>
        <div><span>コースでプレー</span><b>2,910万人</b><span class="mk-else">コース外のみ</span><b>${usa?'＋1,900万人':'集計から除外'}</b></div>
      </div>
      <div class="hint">${usa?'<strong>全体の約4割がコース外のみ</strong>。練習場、屋内のシミュレーターや娯楽施設で打った人が含まれる。':'練習場も使う人は、<strong>コースを一度でも回っていれば</strong>、すでにこの中にいる。'}</div>
      <p class="caption">米国ゴルフ財団（NGF）による2025年の6歳以上の推計。日韓豪と調査条件が異なるため、米国は別に表示。</p>
      <h3>数字の向こうの一日</h3>
      ${group('mklens',['韓国の夜','豪州の9ホール','日本のテレビ'],'国別のエピソード')}
      <div class="mk-post" aria-live="polite"><b>${field[0]}</b><p>${field[1]}</p><a href="#room/17/${field[2]}">資料 ${field[2]} を読む →</a></div>
    </div>`;
  }
  if(+n===18){
    // Prices in this ticket are fictional. Historical values below use the market research in 18.2–18.4.
    const items=[
      ['mkround','コース',10000,1,'回',8,'ゴルフ場','プレー料を受け取る。売上からコースの整備費や人件費をまかなう。'],
      ['mkrange','打ちっぱなし',2000,3,'回',30,'練習場','打席や球の利用料。練習場が別途仕入れる球は、あなたの支出には含めない。'],
      ['mkballs','ボール',3000,0,'箱',9,'用品店','店に3,000円払えば、店がメーカーから仕入れた分はもう一度足さない。'],
      ['mkcoach','個別レッスン',5000,0,'回',12,'スクール','指導料のみと仮定。打席代込みなら、練習場の明細との二重計上に注意。']
    ];
    const amounts=items.map(([k,,price,d,,limit])=>read(k,limit,d)*price);
    const total=amounts.reduce((a,b)=>a+b,0),row=read('mkwho',3),product=read('mkproduct',2),task=read('mktask',2);
    const mode=read('mkways',2);
    const counts=items.map(([k,,,d,,limit])=>read(k,limit,d));
    const visits=counts[0]+counts[1],sales=amounts[0]+amounts[1];
    const [figure,unit,how]=[
      [visits?1:0,'人',visits?'同じ人が何度通っても、ひと月の実人数は1人。':'今月は、練習場にもコースにも行っていない。'],
      [visits,'回',`練習場${counts[1]}回とゴルフ場${counts[0]}回。訪れた回数をすべて足す。`],
      [sales,'円',`練習場${num(amounts[1])}円とゴルフ場${num(amounts[0])}円。両施設がこの人から受け取った額。`]
    ][mode];
    const conifers=[[13,100,1],[31,73,.8],[94,83,.7],[149,43,1.1],[173,69,.8],[197,31,.6],[214,43,.85],[241,39,.65],[262,31,.8],[289,47,.7],[453,36,1.1],[466,100,1],[446,110,.8],[432,140,1.2],[470,151,.65],[375,145,.76],[62,151,.8],[25,180,1],[15,196,.8],[149,196,.8],[170,167,1],[186,153,.7],[202,210,.65],[240,197,1],[263,160,.75],[292,143,1],[436,215,1],[452,238,.8],[61,255,.7],[40,243,.9],[175,261,.7],[240,247,1],[257,233,.67],[272,267,.8],[290,247,1],[396,251,.9],[418,242,.7]];
    const point=[[23,10],[75,10],[24,56],[75,56]];
    const town=`<div class="mk-town" role="group" aria-label="架空の街。施設を選んで支払先を確認">
      <svg viewBox="0 0 480 280" aria-hidden="true">
        <defs>
          <linearGradient id="mk-grass" x2="0.4" y2="1"><stop stop-color="#a5c089"/><stop offset="1" stop-color="#d6d5a7"/></linearGradient>
          <pattern id="mk-cut" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="18" height="18" fill="#74a762"/><rect width="9" height="18" fill="#83b56a"/></pattern>
          <g id="mk-pine"><ellipse rx="10" ry="3.4" cx="5" cy="1" fill="#183e2a" opacity=".2"/><path d="M0 -1v-11" stroke="#805c3b" stroke-width="2"/><path d="M-9 -5L0 -33L9 -5Q0 0 -9 -5" fill="#285d47"/><path d="M-9 -5L0 -33L-1 -3" fill="#508151"/></g>
          <g id="mk-box"><path d="M0 0l64 -31 59 28v37L60 66 0 37Z" fill="#275442" opacity=".21" transform="translate(8 4)"/><path d="M0 0l60 29v37L0 37" fill="#fff0c8"/><path d="M60 29l64 -31v36L60 66" fill="#caac82"/><path d="M0 0l64 -31 60 29 -64 31Z" fill="currentColor"/><path d="M9 14l10 5v18l-10 -5zm17 8l10 5v18l-10 -5zm18 9l10 5v27l-10 -5zM69 35l46 -22v17L69 52Z" fill="#30605c"/><path d="M91 23v21M103 16v21M79 29v20" stroke="#f2dba7" stroke-width="2"/></g>
        </defs>
        <rect width="480" height="280" fill="url(#mk-grass)"/>
        <path d="M-20 165C49 143 84 193 109 148S240 78 129 51S68 69 -8 57" fill="#618d54"/>
        <path d="M-9 135C28 124 70 157 90 130S180 108 148 79S85 78 46 79S8 106 -5 108Z" fill="url(#mk-cut)"/>
        <path d="M43 97Q29 83 57 72T96 81Q91 100 43 97M130 94Q159 87 146 103Q121 117 118 112Z" fill="#f5db9d"/>
        <ellipse cx="107" cy="91" rx="27" ry="13" fill="#b8cf77"/><ellipse cx="107" cy="91" rx="4" ry="1.7" fill="#253729"/>
        <path d="M107 91V46" stroke="#fff8d6" stroke-width="2.5"/><path d="M108 46l25 6 -25 9Z" fill="#bd4724"/>
        <path d="M480 -6Q390 12 261 1C163 -11 293 46 286 74S212 93 176 117" fill="none" stroke="#79b5b4" stroke-width="16"/>
        <path id="mk-lane" d="M-10 252L215 131L489 182 M220 305L215 131L189 -22 M215 131L490 1" fill="none" stroke-linejoin="round" />
        <use href="#mk-lane" stroke="#f4dfb7" stroke-width="26"/><use href="#mk-lane" stroke="#9b9480" stroke-width="18"/><use href="#mk-lane" stroke="#fff3c9" stroke-dasharray="8 7" stroke-width="1.7"/>
        ${conifers.map(([x,y,s])=>`<use href="#mk-pine" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}
        <g transform="translate(279 80)">
          <path d="M0 14L112 -16 152 10 47 40Z" fill="url(#mk-cut)"/>
          <path d="M0 14V-19L112 -49V-16ZM112 -49l40 26v33l-40 -26Z" fill="#49755e" opacity=".45"/>
          <path d="M0 14V-19L112 -49V-16M28 6V-27M56 -1V-34M84 -8V-42M112 -49l40 26v33" fill="none" stroke="#365851" stroke-width="1.8"/>
          <path d="M29 24l99 -26 31 15v19l-100 29 -30 -17Z" fill="#ecdfb5"/><path d="M59 40l100 -27v19L59 61Z" fill="#47655a"/><path d="M29 24l99 -26 31 15 -100 27Z" fill="#38675f"/>
          <path d="M75 35v21M91 31v21M108 27v19M124 22v20M141 18v19" stroke="#f5d6a1" stroke-width="3"/>
        </g>
        <g transform="translate(56 199) scale(.89)" color="#a04c35"><use href="#mk-box"/><path d="M-1 6L60 35L54 46L-9 16Z" fill="#e08653"/><path d="M5 9l-7 11M18 15l-7 11M31 21l-7 11M44 27l-7 11M57 33l-7 11" stroke="#ffe8c4" stroke-width="6"/></g>
        <g transform="translate(302 194) scale(.86)" color="#4d6d81"><use href="#mk-box"/><path d="M23 2L62 -17 100 1 62 20Z" fill="#7798a5"/><path d="M23 2L62 -17 100 1 62 20Z M42 -7l39 18M44 12l37 -20" stroke="#e6ede4" stroke-width="1.5" fill="none"/></g>
        <g transform="translate(215 131)"><circle r="14" fill="#184d3f" stroke="#fff7df" stroke-width="2"/><circle cy="-4" r="3.6" fill="#fff7df"/><path d="M-6 7q0-8 6-8t6 8" fill="#fff7df"/></g>
        <path class="mk-track" d="M215 131L${['132 116','301 91','143 171','298 148'][row]}" stroke="#fff9cd" stroke-width="4" stroke-linecap="round" fill="none" stroke-dasharray="1 9"/>
      </svg>
      ${items.map((it,j)=>`<div class="mk-pin" style="left:${point[j][0]}%;top:${point[j][1]}%">${btn('mkwho',j,it[6],row===j)}</div>`).join('')}
    </div>`;
    const ticket=items.map(([k,t,price,d,unit,limit],j)=>{
      const qty=read(k,limit,d);
      function step(sign){
        const end=sign>0?qty>=limit:qty<=0;
        const attr=` aria-label="${t}を1${unit}${sign>0?'増やす':'減らす'}"${end?' disabled':''}`;
        return btn(k,end?qty:qty+sign,sign>0?'＋':'−').replace('<button','<button'+attr);
      }
      return `<div class="mk-item${row===j?' mk-focus':''}"><div>${t}<small>1${unit} ${num(price)}円</small></div><div class="mk-step">${step(-1)}<b>${qty}</b>${step(1)}</div><strong>${num(amounts[j])}円</strong></div>`;
    }).join('');
    const productVals=[[93.8,104.7],[98.2,108.3]],comparison=product===2?`
       <div class="mk-growth"><span>5年間の年平均<br><small>2020年から</small><b>＋5.02％</b></span><span>3年間の年平均<br><small>2022年から</small><b>−1.49％</b></span></div>
       <p>2020年の2,314.2億円から、2022年には3,092億円へ。2025年は2,956億円。<strong>比べ始める年で、成長率の符号まで変わる</strong>。</p>`:(()=>{
      const [q,v]=productVals[product],avg=v/q*100;
      return `<div class="mk-chart"><div class="mk-scale">前年を100とした指数</div>${[q,v,avg].map((x,j)=>`
        <div class="mk-line"><span>${['数量','売上','平均単価'][j]}</span><div><i style="width:${x/1.2}%"></i></div><b>${x.toFixed(1)}</b></div>`).join('')}</div>
        <p>${product===0?'コース用の球は販売個数が6.2％減り、売上は4.7％増えた。':'パターは販売本数が1.8％減っても、売上は8.3％増えた。'}<strong>平均単価は約${(avg-100).toFixed(1)}％上昇</strong>。高価格帯の比率が増えても起きる変化だ。</p>`;
    })();
    const problem=[
      ['習うつもりが、今月も一人。','楽天GORAの利用者1万人で、指導を最も有効と考えた人は53.9％。<strong>実際に習う人は12.8％</strong>。','最後に申し込みを迷った日は？　時間、場所、価格のどれが変われば予約した？','18.7'],
      ['昼は空いて、夜は満席。','仮に4打席で、平日20日間の夜3時間に使えるのは月240打席時間。180人が毎月2時間ずつその枠を望めば、<strong>120時間足りない</strong>。','希望時間に予約できなかった会員は、別の時間に来た？　それとも退会した？','18.5'],
      ['利用が減っても、1場平均は上がる。','2025年度の延べ利用は8,736万4千人で前年度比0.2％減。調査上のゴルフ場数も減り、<strong>1場平均は4万446人と0.4％増</strong>。','猛暑の日の予約はどこへ行った？　早朝、屋内、別の日、それとも取りやめ？','18.4']
    ][task];
    return `<div class="mk-base">
      <p class="note">街の施設をタップして、一人のひと月の支払いを追おう。</p>
      ${town}
      <div aria-live="polite" class="mk-detail"><div><strong>${items[row][6]}へ</strong><span>${num(items[row][2])}円 × ${counts[row]}${items[row][4]}</span><b>${num(amounts[row])}円</b></div><div>${items[row][7]}</div></div>
      <h3>同じひと月、三つの数え方</h3>
      ${group('mkways',['人','利用回数','売上'],'練習場とゴルフ場の集計')}
      <div class="mk-visit" aria-live="polite"><b>${num(figure)}<small>${unit}</small></b><span>${how}</span></div>
      <p class="caption">架空の例。ここでは練習場とゴルフ場の2施設だけを集計。下の明細で回数を変えると、この数字も変わる。</p>
      <h3>回数と箱数を変えてみよう</h3>
      <div class="mk-slip">
        <div class="mk-sliph"><strong>今月のゴルフ代</strong><span>架空の料金例</span></div>
        ${ticket}
        <div class="mk-total" aria-live="polite"><span>合計</span><strong>${num(total)}<small> 円</small></strong></div>
        <div class="mk-mix" aria-hidden="true">${amounts.map((a,j)=>`<i style="flex:${a} 0 0"></i>`).join('')}</div>
        <div class="mk-receipt-note">上の2施設に、用品・指導を加えた合計</div>
      </div>
      <div class="mk-shop">${pic(20)}<div>国内ゴルフ用品市場<strong>2,956<small> 億円</small></strong><span>2025年・前年比0.8％増</span></div></div>
      <p class="caption">矢野経済研究所のメーカー売上高推計。個人がレジで払う金額やゴルフ場の利用料とは集計の段階が違う。</p>
      <h3>売上が伸びると、たくさん売れた？</h3>
      ${group('mkproduct',['ボール','パター','用品全体'],'前年比較の対象')}
      <div aria-live="polite">${comparison}</div>
      <h3>最後に、あなたなら何を調べる？</h3>
      ${group('mktask',['教わる人','屋内の打席','ゴルフ場'],'次に調べる経営課題')}
      <div class="mk-post" aria-live="polite"><b>${problem[0]}</b><p>${problem[1]}</p><div class="mk-next">取材で聞きたいこと</div><p>${problem[2]}</p><a href="#room/18/${problem[3]}">資料 ${problem[3]} を読む →</a></div>
    </div>`;
  }
  return '';
}

function practice(n){
  const wrap=(s,cl='')=>`<div class="pr-exhibit ${cl}">${s}</div>`;
  const valIn=(k,max)=>Math.max(0,Math.min(max,Math.trunc(Number(val(k,0))||0)));
  const svg=(box,label,inside)=>`<svg class="pr-drawing" role="img" aria-label="${label}" viewBox="${box}" xmlns="http://www.w3.org/2000/svg">${inside}</svg>`;
  const stamp=(a,b)=>`<div class="pr-label"><span>${a}</span><span>${b}</span></div>`;
  const row=body=>`<div class="pr-row">${body}</div>`;
  const switcher=(key,items,cols=3)=>`<div class="pr-pick" style="--pr-cols:${cols}">${items.map((name,i)=>btn(key,i,name,i===valIn(key,50))).join('')}</div>`;
  const canMove=typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(+n===4){
    const key='prshot', k=valIn(key,5);
    const shots=[
      ['ティーで構える','目標は右奥の赤い旗。基準は4打。まず、<strong>池の左に見える短い芝</strong>を狙おう。','ドライバー'],
      ['短い芝に着地','ここがフェアウェイ。次の一打は、球を台に載せず、<strong>止まった場所から打つ</strong>。','アイアン'],
      ['グリーンの手前','少し足りなかった。次はウェッジでふわりと上げて、<strong>旗のそばに寄せよう</strong>。','ウェッジ'],
      ['グリーンに乗った','旗まであと少し。次からは<strong>パターで転がす</strong>。ここで入れば基準どおりのパーだ。','パター'],
      ['あと、ほんの少し！','4打目は穴のふちで止まった。手で動かさず、<strong>最後のひと転がしも打数に数えよう</strong>。','パター'],
      ['カップイン！　5打でボギー','<strong>基準の4打より1打多い「＋1」</strong>。遠くまで飛ばした最初の一打も、最後の短いパットも同じ1打だ。勝敗は相手の成績と競技方法で決まる。','']
    ];
    const dots=[[34,147],[142,79],[239,104],[284,85],[307,61],[314,57]];
    const tracks=['M34 147Q69 87 142 79','M142 79Q196 73 239 104','M239 104Q255 85 284 85','M284 85Q300 79 307 61','M307 61L314 57'];
    const [x,y]=dots[k], [head,body,club]=shots[k];
    const trees=[[65,29,17],[36,40,23],[7,63,18],[33,75,15],[104,18,14],[190,11,17],[217,20,13],[237,2,16],[356,112,21],[329,141,23],[289,146,14],[312,167,21],[353,168,19],[126,180,20],[99,161,17],[92,138,12],[75,171,16],[111,125,10],[10,100,11],[255,18,9],[34,7,11]];
    const art=svg('0 0 360 184',`パー4の模式図。${k}打。${head}`,`
      <defs><pattern id="pr-grass" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(26)"><rect width="26" height="26" fill="#91b46f"/><rect width="13" height="26" fill="#a1be77"/></pattern></defs>
      <rect width="360" height="184" fill="#436c49"/>
      <path d="M-10 147Q29 76 79 51T194 48Q247 61 284 25T370 1V100Q327 104 277 127T172 128Q119 105 80 150T-10 177Z" fill="#72955c"/>
      <path d="M62 127C54 90 120 55 159 56C198 56 219 81 256 69Q268 110 232 119C194 124 150 92 123 104C95 115 66 149 62 127" fill="url(#pr-grass)" stroke="#668854" stroke-width="3"/>
      <path d="M148 185C134 157 169 126 202 145S277 146 271 185Z" fill="#6da2a3" stroke="#b4c698" stroke-width="3"/>
      <g fill="none" stroke="#b1d6cd" stroke-width="1"><path d="M155 168q18-25 47-11t58 8"/><path d="M159 178q15-23 44-13t44 8"/></g>
      ${trees.map(([a,b,r])=>`<g transform="translate(${a} ${b})"><circle cx="3" cy="4" r="${r}" fill="#203c2d" opacity=".5"/><circle r="${r}" fill="#2c543b"/><circle cx="-2" cy="-3" r="${r*.83}" fill="#386545"/><path d="M${-r*.79},0Q${-r*.8} ${-r*.9} 0 ${-r*.9}" fill="none" stroke="#608057" stroke-width="2"/></g>`).join('')}
      <path d="M260 45C246 63 269 73 286 65C305 56 317 16 291 19Q274 18 260 45ZM291 109C310 120 352 106 340 94C327 82 308 108 295 101Q281 101 291 109" fill="#e7d5a5" stroke="#9f9257" stroke-width="2"/>
      <ellipse cx="302" cy="65" rx="48" ry="30" transform="rotate(-25 302 65)" fill="#c8d990" stroke="#8eb165" stroke-width="5"/>
      <rect x="20" y="139" width="28" height="16" rx="3" transform="rotate(-42 34 147)" fill="#b7cf8c"/>
      <g fill="#fffef2" stroke="#385b40" stroke-width="2" paint-order="stroke" font-size="12"><text x="16" y="174">ティー</text><text x="105" y="45">フェアウェイ</text><text x="211" y="174">池</text><text x="218" y="33">バンカー</text><text x="285" y="125">グリーン</text></g>
      <ellipse cx="314" cy="57" rx="4" ry="2.4" fill="#142a1b"/><path stroke="#fff" stroke-width="2.2" d="M314 57V17"/><path fill="#bb432e" d="M314 17L342 23 314 31Z"/>
      ${tracks.slice(0,k).map((d,i)=>`<path d="${d}" class="${i===k-1?'pr-flight':''}" fill="none" pathLength="1" stroke="#fffdf1" opacity="${i===k-1?1:.86}" stroke-width="2.7" stroke-linecap="round"/><circle cx="${dots[i][0]}" cy="${dots[i][1]}" r="3" fill="#143927" stroke="#fffef2" stroke-width="1.3"/>`).join('')}
      <g transform="translate(${x} ${y})" class="${k?'pr-land':''}"><circle r="${k===5?8:10}" stroke="#143927" stroke-opacity=".65" stroke-width="1" fill="none"/><circle r="${k===5?2.4:5.3}" fill="#fff" stroke="#304330" stroke-width="1.1"/></g>
      ${k&&canMove?`<circle r="5.4" fill="#fff" stroke="#244233" stroke-width=".8" class="pr-glide"><animateMotion dur=".55s" path="${tracks[k-1]}" fill="freeze"/></circle>`:''}`);
    return wrap(`${stamp('HOLE 01　／　PAR 4',k===5?'5打　＋1':k+' 打')}
      <div class="pr-map">${art}</div>
      <div class="pr-controls"><div class="pr-main">${btn(key,k===5?0:k+1,k===5?'最初からもう一度':`第${k+1}打　${club}で打つ`)}</div>${k>0&&k<5?btn(key,k-1,'戻る'):''}</div>
      <div aria-live="polite" class="pr-copy"><h3>${head}</h3><p>${body}</p></div>
      <p class="caption">架空のホール。グリーンと最後の一打を拡大して表示。</p>`,'pr-round');
  }
  if(+n===5){
    const key='prreply', k=valIn(key,3);
    const threads=[
      null,
      ['行きたい。クラブを持ってないんだけど。','近くの練習場で1本借りられるよ。まずは土曜に50球だけ打ってみよう。','初めて打つ','打席で球を打った日を記録。練習場だけを利用する人は、<strong>コース経験者の集計には入らない</strong>。'],
      ['コースって、結局いくらかかるの？','プレー代のほかに靴とクラブのレンタル、昼食、車代もあるね。全部でいくらになるか、見てみるよ。','費用を確かめる','料金を知ってから検討する段階。<strong>「予算を超える」と「総額が見えない」</strong>では、次に知りたいことが違う。'],
      ['今月は厳しいな。来月の土曜ならどう？','いいね。午前中だけ9ホールならどうかな。二人の予定を先に合わせよう。','自分から誘う','日程を提案した日と、予約した日、初めてコースに出た日は別々。<strong>ひとつの日付だけでは経緯が見えない</strong>。']
    ];
    const t=threads[k];
    return wrap(`<div class="pr-chat">${stamp('友人からのメッセージ','金曜　19:42')}<div class="pr-speech">今月、みんなでゴルフ行かない？<br>初めてでも大丈夫だよ。</div>
      ${t?`<div class="pr-speech pr-me">${t[0]}</div><div class="pr-speech pr-friend">${t[1]}</div>`:`<div class="pr-options">${threads.slice(1).map((r,i)=>btn(key,i+1,r[0])).join('')}</div>`}</div>
      ${t?`<div class="pr-copy" aria-live="polite"><h3>${t[2]}</h3><p>${t[3]}</p></div>${row(btn(key,0,'別の返信を試す')+'<a class="choice strong" href="'+[null,url(7),url(6,'06.3'),url(9)][k]+'">'+[null,'打ちっぱなしへ','費用の例を見る','初ラウンドへ'][k]+'</a>')}`:'<p class="caption">架空の会話。返信を一つ選ぶと、友人の返事が届きます。</p>'}
      <div class="pr-figure"><strong>42.2<small>％</small></strong><span>友人・知人・同僚に誘われて<br>コースで開始、または再開</span></div>
      <p class="caption">スポーツ庁 2025年度調査・308人、複数回答。初めての人と久しぶりの人を含む。</p>`);
  }
  if(+n===6){
    const clubs=[
      ['ドライバー','1W','遠くへ飛ばす','球をティーに載せ、長いホールの一打目を打つ。<strong>大きなヘッドと長い柄</strong>が特徴。','M20 115Q147 -5 322 115','M11 21Q11 11 30 12L53 15Q68 20 66 38Q59 55 19 47Q4 43 11 21Z',322],
      ['フェアウェイウッド','FW','芝から長く運ぶ','旗まではまだ遠い。<strong>地面にある球を遠くへ運ぶ</strong>。最初の一打で使うこともある。','M20 115Q142 1 276 115','M12 27Q39 16 59 25Q69 29 60 42Q44 52 13 44Z',276],
      ['ユーティリティー','UT','長いアイアンの代わりに','<strong>ウッドとアイアンの中間</strong>。遠くへ飛ばしたいが長いアイアンでは球が上がらない、というときの候補。','M20 115Q126 -1 238 115','M13 27Q37 16 58 28L56 41Q40 50 14 44Z',238],
      ['アイアン','7I','距離を選んで狙う','7番、9番と番号を使い分ける。同じシリーズなら一般に<strong>数字が大きいほど高く上がり</strong>、飛ぶ距離は短くなる。','M20 115Q115 -9 207 115','M14 14L53 32 58 43 14 43Z',207],
      ['ウェッジ','SW','高く上げて寄せる','短い距離でグリーンに乗せたいときに。サンドウェッジは<strong>バンカーの砂から打ち出す</strong>ときにも使う。','M20 115Q64 -17 119 115','M12 14Q22 4 37 25L57 42H15Z',119],
      ['パター','PT','地面を転がす','グリーンに着いたら球を転がす。小さな振り幅で、<strong>打ち出す向きと転がる距離</strong>を合わせる。','M20 114Q37 112 59 114','M9 34H58V44H9Z',59]
    ];
    const i=valIn('prclub',5),[name,abbr,action,explain,arc,shape,land]=clubs[i];
    const mode=valIn('prpacking',1), key=mode?'prcoursebag':'prrangebag';
    const items=mode?['クラブとバッグ','靴と指定の服装','球と予備球','ティーとマーカー','手袋とタオル','雨具・帽子・飲み物']:['動きやすい服と靴','クラブ1本か貸出確認','タオルと飲み物','支払い方法の確認'];
    const mask=valIn(key,(1<<items.length)-1),count=items.filter((_,j)=>mask&(1<<j)).length;
    return wrap(`${switcher('prclub',['ドライバー','ウッド','ユーティリティー','アイアン','ウェッジ','パター'])}
      <div class="pr-club">${stamp(abbr,name)}
        ${svg('0 0 350 140',name+'のヘッドと弾道の模式図',`<path d="M11 119H339" stroke="currentColor" opacity=".42"/>
          <g transform="translate(264 11)" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.5" stroke-linejoin="round">
          <path d="M50 38L65 0" stroke-width="4"/><path d="${shape}"/>
          ${i>=3&&i<5?'<path d="M18 30H33M18 34H41M18 38H49" stroke="#fff" opacity=".6"/>':''}</g>
          ${clubs.map((v,j)=>j===i?'':`<path d="${v[4]}" fill="none" stroke="currentColor" stroke-dasharray="2 4" opacity=".19"/>`).join('')}
          <path d="${arc}" class="pr-flight" pathLength="1" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round"/>
          <circle cx="20" cy="114" r="4" fill="currentColor"/><circle cx="${land}" cy="115" r="4.5" fill="var(--accent)"/>`)}
        <h3>${action}</h3><p>${explain}</p></div>
      <p class="caption">線は飛び方のイメージ。飛距離や高さは人や製品で変わります。</p>
      <div class="pr-list">${stamp('初日の持ち物',count+' / '+items.length+' 確認')}
      ${tabs('prpacking',['初めての打席','初めてのコース'])}
      <div class="pr-checks">${items.map((item,j)=>{let checked=!!(mask&(1<<j));return btn(key,mask^(1<<j),(checked?'✓　':'□　')+item,checked)}).join('')}</div>
      <p class="caption">${mode?'貸出は左右・サイズ・予約の有無も確認。':'練習用の球は施設で用意。貸し靴のない練習場もあります。'}${count===items.length?'全項目を確認しました。':''}</p>
      ${count?row(btn(key,0,'チェックを外す')):''}</div>`);
  }
  if(+n===10) {
    const cases=[
      ['右へ直進','プッシュ','M175 144L280 25',280,25,'<strong>右へ出て、そのまま直線的に進んだ</strong>。最初に狙った向きと、構えた向きは同じだった？','構えた向き','マットの正面、左、右と、目標を一球ずつ替える。毎回、<strong>狙った方向と出だしを比べる</strong>。'],
      ['右へ曲がる','スライス','M175 144C170 68 198 28 280 25',280,25,'同じ右の着地点でも、<strong>最初の方向はほぼ正面</strong>。芯に当たれば、打球面がクラブの通り道に対して右向きだった可能性がある。','曲がる方向','正面の目標を一つ決め、<strong>球の出だしと曲がりを分けて記録</strong>する。打点と打球面の向きもコーチに確認してもらおう。'],
      ['左へ曲がる','フック','M175 144C180 68 152 28 70 25',70,25,'正面に出た球が、<strong>途中から強く左へ</strong>。芯に当たったなら、打球面がクラブの通り道より左を向いた可能性がある。','打点と向き','一打だけで握り方を変えず、同じクラブで何球か、<strong>芯に当たった感触と曲がった向きを照合</strong>する。'],
      ['手前を打つ','ダフリ','M68 120Q103 74 138 120',138,120,'ゴツッと鈍い音。<strong>球に届く前に地面をたたいた</strong>。芝に残った跡の始まりを見てみよう。','地面に触れた位置','同じクラブで、構えたときの<strong>球と両足の位置を確認</strong>する。毎回少しずつ球の位置が変わっていないか、正面から見比べよう。'],
      ['上を打つ','トップ','M68 120Q123 101 182 120Q207 108 230 120Q245 114 259 120',259,120,'<strong>球の上側に当たり</strong>、低く出て地面を転がった。低い球が全部トップとは限らない。どこに当たったかも確かめよう。','クラブの高さ','フェアウェイウッドなら、坂口悠菜プロは両手を少し離して握り、<strong>クラブの底で地面をこする感覚</strong>を確かめる練習を紹介している。']
    ];
    const k=valIn('prmiss',4), side=k>=3, [label,name,d,x,y,explain,review,next]=cases[k];
    const draw=svg('0 0 350 166',label+'球の軌道。'+(side?'横から見る':'上から見る'),`
      <defs><pattern id="pr-grid" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M0 17V0H17" stroke="currentColor" fill="none" opacity=".11"/></pattern></defs>
      <rect x="0" y="0" width="350" height="166" fill="url(#pr-grid)"/>
      ${side?`<path d="M8 125H342" stroke="currentColor" stroke-width="1.5"/>
        <path d="M68 120Q173 -52 291 120" fill="none" stroke="currentColor" stroke-dasharray="4 5" opacity=".5"/>
        <circle cx="68" cy="118" r="7" fill="#fff" stroke="currentColor"/>
        <path d="M19 ${k===3?60:42}L43 ${k===3?119:101}L64 ${k===3?122:108}" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M${k===3?42:63} 140V${k===3?126:111}" stroke="var(--accent)" stroke-width="2"/>
        <text x="19" y="155" font-size="12">${k===3?'地面が先':'球の上側'}</text>`:
        `<path d="M175 144V25" stroke="currentColor" stroke-dasharray="4 4" opacity=".55"/>
        <ellipse cx="175" cy="25" rx="17" ry="10" fill="var(--accent)" opacity=".17"/>
        <circle cx="175" cy="25" r="3" fill="currentColor"/><text x="149" y="11" font-size="11">目標</text>
        <path d="${cases[k===1?0:1][2]}" fill="none" stroke="currentColor" stroke-dasharray="2 4" opacity=".22"/>
        <circle cx="175" cy="144" r="5" fill="currentColor"/>
        <text x="178" y="160" font-size="11" text-anchor="middle">打った位置</text>`}
      <g fill="var(--accent)"><path d="${d}" class="pr-flight" stroke="var(--accent)" fill="none" stroke-width="3.5" stroke-linecap="round" pathLength="1"/><circle cx="${x}" cy="${y}" r="4.6"/><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--accent)" opacity=".65"/></g>`);
    const key=['prpush','prslice','prhook','prfat','prtop'][k],shown=valIn(key,1);
    return wrap(`${switcher('prmiss',cases.slice(0,3).map(v=>v[0]))}
      <div class="pr-pick pr-pair">${cases.slice(3).map((v,i)=>btn('prmiss',i+3,v[0],k===i+3)).join('')}</div>
      <div class="pr-lab">${stamp(name,(side?'横から':'上から')+'　／　右打ち')}${draw}</div>
      <p>${explain}</p>
      ${row(btn(key,shown?0:1,shown?'練習例を閉じる':'次の一球で確かめること',!!shown))}
      ${shown?`<div class="hint pr-answer"><b>${review}</b><p>${next}</p></div>`:''}
      <p class="caption">実線が選んだ球筋。模式図から原因を一つに断定することはできません。</p>`);
  }
  if(+n===11) {
    const objects=[
      ['ハンガー','手の中の三角形は、ぶれる？','両手で持ち、小さなパットのつもりでゆっくり往復。<strong>三角形がねじれたり上下したりするか</strong>を見る。腕と胴体を一緒に動かすため、両腕を通す別の指導例もある。','体に合わない物に腕を通さない。球やクラブは不要。','M35 22v-4a6 6 0 1 0-6-6M35 22L7 39Q3 44 11 44H59Q67 44 63 39Z'],
      ['トイレットペーパー','細長い白い道から、どこで外れる？','ロールから紙を約3メートル伸ばす。マイケル・ブリードの練習例では、パターでそっと球を転がし、<strong>どこから紙の外に出るか</strong>を見る。','平らで十分に広く、人の通らない床だけで。紙には乗らず、すぐに片付ける。','M14 11V34C14 43 46 43 46 34V11M14 11C14 3 46 3 46 11S14 19 14 11ZM24 11A6 2 0 1 0 36 11A6 2 0 1 0 24 11M46 25Q48 31 62 32V47Q46 46 45 37'],
      ['紙の芯','紙の芯が手首から離れたら？','右打ちの例では、パターの握りと左手首の間に空の紙筒をそっと当てる。<strong>前腕と紙筒の間が開く瞬間</strong>に注目。手首を使って急に加速していないか確かめる。','球は使わず、周囲を空けて小さな動きだけに。長いクラブは室内で振らない。','M8 24L44 6Q54 2 61 15Q66 26 59 30L22 48M8 24C-2 29 11 52 22 48C33 43 19 19 8 24ZM11 29C6 32 14 44 19 42C24 39 17 27 11 29Z'],
      ['1円玉','ゆっくり動かしても、落ちる？','硬貨を置ける平らな面があるパターなら、ヘッドに1円玉を載せ、マット上で小さく往復させる。<strong>落ちるタイミング</strong>を見れば、急に引いた瞬間や切り返しに気づける。','コインを打ち飛ばさない。子どもやペットがいない場所で、終わったら回収。','M55 26A20 20 0 1 0 15 26A20 20 0 1 0 55 26M29 20L36 15V37M29 37H43M19 26A16 16 0 1 1 51 26A16 16 0 1 1 19 26'],
      ['タオル','先端と手。先に動くのは？','短いタオルの端を持ち、体をゆっくり回す。手が先に動き、<strong>柔らかい先端が少し遅れてついてくる</strong>様子を観察。鏡があれば肩の向きも見比べられる。','周囲を空け、強く振らない。鏡や照明との距離をとる。','M6 13H64M16 13Q16 7 22 7H49Q55 7 55 14V44H22V13M16 13V38H22M22 36H55M22 39H55M27 44V47M34 44V47M41 44V47M49 44V47']
    ];
    const i=valIn('prhome',4), [label,title,tip,care]=objects[i];
    return wrap(`<div class="pr-shelf" role="group" aria-label="道具を選ぶ">${objects.map(([item,,,,path],j)=>`<div class="pr-item ${j===i?'pr-found':''}"><svg aria-hidden="true" viewBox="0 0 70 52" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>${btn('prhome',j,item,i===j)}</div>`).join('')}</div>
      <div class="pr-card" aria-live="polite">${stamp('家の道具　0'+(i+1)+' / 05',label)}<h3>${title}</h3><p>${tip}</p>
      <div class="pr-warn"><b>安全に試すには</b>${care}</div></div>
      <p class="caption">指導者が紹介した練習例です。上達の程度や日数を保証するものではありません。</p>`);
  }
  if(+n===12) {
    const key='prsurvey', picked=valIn(key,99), a=Math.floor(picked/10),b=picked%10;
    const groups=[
      ['一番効くと思う方法に「指導を受ける」を選んだのは？',['約1割','約3割','約5割'],53.9,3,'単一回答'],
      ['実際に「指導を受けている」と答えたのは？',['約1割','約3割','約5割'],12.8,1,'複数回答']
    ];
    const done=a>0&&b>0,answers=[a,b];
    return wrap(`${stamp('あなたの予想','楽天GORA　回答1万件')}
      <p>スクールなどで<strong>先生に習う人の割合</strong>を、二つの質問から予想してみよう。</p>
      ${groups.map(([q,opts],i)=>`<div class="pr-question"><b><i>0${i+1}</i>${q}</b>
        <div class="pr-pick">${opts.map((o,j)=>btn(key,i?a*10+j+1:10*(j+1)+b,o,answers[i]===j+1)).join('')}</div></div>`).join('')}
      ${done?`<div class="pr-results" aria-live="polite">
        ${groups.map(([,opts,pct,correct,mode],i)=>`<div class="pr-bar"><div><b>${i?'習っている':'最も効きそう'}</b><small>${mode}</small><strong>${pct}<small>％</small></strong></div>
        <div class="pr-track"><i style="width:${pct}%"></i><b style="left:${answers[i]*20-10}%"></b></div>
        <span>予想　${opts[answers[i]-1]}${answers[i]===correct?'　✓ いちばん近い答え':''}</span></div>`).join('')}
        <h3>差は41.1ポイント。何が壁になる？</h3>
        <p>一度も習ったことのない人に理由を聞くと、<strong>価格や費用対効果への不安が54.0％</strong>、<strong>定期的に通う時間の不足が38.3％</strong>。どちらも選んだ人がいてもいい質問だ。</p>
        <p class="caption">棒は調査結果、縦線はあなたの予想。「最も効果的」と「現在している」は設問が違います。差をそのまま入会希望者の割合にはできません。</p>
        ${row(btn(key,0,'もう一度予想する'))}</div>`:`<div class="hint">${a||b?'もう一つ答えると':'二つとも選ぶと'}、実際の回答と比較できます。</div>`}
      <p class="caption">楽天GORA利用者にメールで調査。2026年2月、先着1万回答。回答はこの端末だけに保存されます。</p>`);
  }
  return '';
}

