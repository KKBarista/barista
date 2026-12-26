/* Круассан · Студия темы: живой цвет интерфейса, пресеты, контраст, публикация */
(function(){
"use strict";
var TK='kktheme',PK='kkpub';
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function W(k,v){try{localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){return 0}}
function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
function adm(){var l=document.getElementById('lock');return !!l&&l.className.indexOf('on')>=0}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function say(t,ms){var x=document.getElementById('tst');if(!x)return;x.innerHTML=t;x.className='on';clearTimeout(say._t);say._t=setTimeout(function(){x.className=''},ms||3000)}
function h2r(h){h=String(h||'').replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];var n=parseInt(h,16);if(isNaN(n))return[0,0,0];return[(n>>16)&255,(n>>8)&255,n&255]}
function r2h(r){function p(x){var s=Math.round(clamp(x,0,255)).toString(16);return s.length<2?'0'+s:s}return '#'+p(r[0])+p(r[1])+p(r[2])}
function hsl(h,s,l){h=((h%360)+360)%360;s=clamp(s,0,100)/100;l=clamp(l,0,100)/100;
var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0;
if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}
return[(r+m)*255,(g+m)*255,(b+m)*255]}
function rgba(r,a){return 'rgba('+Math.round(r[0])+','+Math.round(r[1])+','+Math.round(r[2])+','+a+')'}
function lum(r){var a=r.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function ratio(a,b){var l1=lum(a),l2=lum(b),hi=Math.max(l1,l2),lo=Math.min(l1,l2);return (hi+.05)/(lo+.05)}
function on(c){return lum(c)>.45?'#14100C':'#FFFFFF'}
var DEF={mode:'dark',hue:26,sat:38,light:8,acc:38,accSat:78,accL:58,rad:14,glow:18,dens:1,fs:'m',tex:1,ov:{}};
var PRESETS=[
{n:'Круассан',p:{mode:'dark',hue:26,sat:38,light:8,acc:38,accSat:78,accL:58,rad:14,glow:18,dens:1,fs:'m',tex:1}},
{n:'Эспрессо',p:{mode:'dark',hue:14,sat:44,light:6,acc:22,accSat:70,accL:52,rad:10,glow:10,dens:1,fs:'m',tex:1}},
{n:'Матча',p:{mode:'dark',hue:150,sat:22,light:8,acc:142,accSat:62,accL:56,rad:18,glow:22,dens:1,fs:'m',tex:1}},
{n:'Полночь',p:{mode:'dark',hue:222,sat:34,light:8,acc:206,accSat:88,accL:60,rad:12,glow:26,dens:1,fs:'m',tex:0}},
{n:'Ультрафиолет',p:{mode:'dark',hue:268,sat:32,light:9,acc:286,accSat:82,accL:64,rad:20,glow:30,dens:1,fs:'m',tex:1}},
{n:'Вино',p:{mode:'dark',hue:348,sat:30,light:7,acc:352,accSat:74,accL:56,rad:8,glow:14,dens:1,fs:'m',tex:1}},
{n:'Карамель',p:{mode:'light',hue:34,sat:40,light:8,acc:30,accSat:86,accL:42,rad:16,glow:12,dens:1,fs:'m',tex:1}},
{n:'Латте',p:{mode:'light',hue:36,sat:26,light:10,acc:24,accSat:64,accL:38,rad:20,glow:8,dens:1,fs:'m',tex:0}},
{n:'Контраст',p:{mode:'dark',hue:220,sat:8,light:4,acc:48,accSat:96,accL:62,rad:6,glow:0,dens:1,fs:'l',tex:0}}];
var SWATCH=[['--bg','фон'],['--s1','пов-ть'],['--s2','карточка'],['--go','акцент'],['--ca','акцент 2'],['--tx','текст'],['--ok','успех'],['--bad','ошибка']];
var STRIP=[['--bg','фон'],['--s1','surface'],['--s2','card'],['--s3','overlay'],['--go','accent'],['--ca','accent 2'],['--ok','success'],['--bad','danger']];
var root=document.documentElement,S=J(TK,null),ORIG={},busy=false,el=null;
['--bg','--s1','--s2','--s3','--tx','--mu','--di','--ln','--ln2','--go','--ca','--ok','--bad'].forEach(function(k){ORIG[k]=getComputedStyle(root).getPropertyValue(k).trim()});
function P(){var p={},k;for(k in DEF)p[k]=(S&&S[k]!==undefined)?S[k]:DEF[k];p.ov=(S&&S.ov)||{};return p}
function pal(p){
var dark=p.mode==='dark',ns=p.sat*.42,L=p.light;
var bg=hsl(p.hue,ns,dark?L:96-(10-L)*.35),s1=hsl(p.hue,ns*.9,dark?L+5:100),s2=hsl(p.hue,ns,dark?L+9:93),s3=hsl(p.hue,ns*1.1,dark?L+16:86);
var tx=hsl(p.hue,ns*.35,dark?95:14),mu=hsl(p.hue,ns*.45,dark?73:38),di=hsl(p.hue,ns*.4,dark?56:54);
var go=hsl(p.acc,p.accSat,dark?p.accL:clamp(p.accL-16,22,52)),ca=hsl(p.acc+12,p.accSat*.9,dark?p.accL-13:clamp(p.accL-26,16,44));
var ok=hsl(146,clamp(p.accSat*.7,40,70),dark?54:31),bad=hsl(6,clamp(p.accSat*.9,55,85),dark?58:42);
var v={'--bg':r2h(bg),'--s1':r2h(s1),'--s2':r2h(s2),'--s3':r2h(s3),'--tx':r2h(tx),'--mu':r2h(mu),'--di':r2h(di),
'--go':r2h(go),'--ca':r2h(ca),'--ok':r2h(ok),'--bad':r2h(bad),'--warn':r2h(hsl(36,90,dark?60:40)),'--in':r2h(hsl(208,80,dark?62:42)),
'--ln':rgba(go,.18),'--ln2':rgba(go,.38),'--onGo':on(go),'--onOk':on(ok),'--onBad':on(bad),
'--tA08':rgba(go,.08),'--tA10':rgba(go,.10),'--tA12':rgba(go,.12),'--tA16':rgba(go,.16),'--tA34':rgba(go,.34),
'--oA12':rgba(ok,.12),'--oA14':rgba(ok,.14),'--bA12':rgba(bad,.12),'--bA14':rgba(bad,.14),
'--rad':p.rad,'--glow':p.glow,'--dens':p.dens};
for(var k in p.ov)if(p.ov[k])v[k]=p.ov[k];
return v}
var OV='.nt{background:var(--tA08);border-left-color:var(--go)}'
+'.nt.bad{background:var(--bA12);border-left-color:var(--bad)}'
+'.nt.ok{background:var(--oA12);border-left-color:var(--ok)}'
+'.rb{background:var(--tA10);border-color:var(--ln2)}'
+'.li .em,.acc>button em,.mod .ic{background:var(--tA12)}'
+'.st li:before{background:var(--tA16);color:var(--go)}'
+'.hl{background:var(--tA34)}'
+'.tb i{background:var(--bad);color:var(--onBad)}'
+'.qo.rt{border-color:var(--ok);background:var(--oA14)}'
+'.qo.wr{border-color:var(--bad);background:var(--bA14)}'
+'.tk.on{background:var(--ok);color:var(--onOk)}'
+'.btn.go,.ch.on,.seg button.on,.mb.on{color:var(--onGo)}'
+'.cd{border-radius:calc(var(--rad) * 1px + 4px);padding:calc(13px * var(--dens));box-shadow:0 calc(var(--glow) * .4px) calc(var(--glow) * 1.4px) var(--tA08)}'
+'.li{border-radius:calc(var(--rad) * 1px + 2px);padding:calc(11px * var(--dens))}'
+'.btn{border-radius:calc(var(--rad) * .8px)}'
+'.btn.go{box-shadow:0 calc(var(--glow) * .3px) calc(var(--glow) * 1px) var(--tA34)}'
+'.tkdot{background:var(--ok);box-shadow:0 0 0 4px var(--oA12)}'
+'.tkdot.dirty{background:var(--go);box-shadow:0 0 0 4px var(--tA16)}'
+'.hd{background:linear-gradient(120deg,var(--s2),var(--bg) 62%)}'
+'.tb{background:linear-gradient(0deg,var(--s1),transparent)}'
+'html.th-tex body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:2;opacity:.05;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'140\' height=\'140\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'.85\' numOctaves=\'3\'/></filter><rect width=\'140\' height=\'140\' filter=\'url(%23n)\'/></svg>")}';
var CSS='.th{position:absolute;inset:0;z-index:80;display:none;flex-direction:column;background:radial-gradient(120% 70% at 12% -10%,var(--s2),transparent 60%),var(--bg)}'
+'.th.on{display:flex}'
+'.th-h{flex:none;display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px;border-bottom:1px solid var(--ln);background:linear-gradient(100deg,var(--tA12),transparent 70%)}'
+'.th-h b{font-family:var(--dp);font-size:17px;flex:1;min-width:0}'
+'.th-h small{display:block;font:9px var(--mo);letter-spacing:.16em;text-transform:uppercase;color:var(--di)}'
+'.th-b{flex:1;overflow-y:auto;overflow-x:hidden;padding:12px 12px calc(26px + env(safe-area-inset-bottom));display:grid;gap:12px;grid-template-columns:1fr;align-items:start}'
+'@media(min-width:900px){.th-b{grid-template-columns:minmax(320px,400px) 1fr}.th-stage{position:sticky;top:0}}'
+'.th-b::-webkit-scrollbar{width:10px}'
+'.th-b::-webkit-scrollbar-track{background:var(--s1);border-radius:99px}'
+'.th-b::-webkit-scrollbar-thumb{background:linear-gradient(var(--go),var(--ca));border-radius:99px;border:2px solid var(--s1)}'
+'.th-b::-webkit-scrollbar-thumb:hover{background:var(--go)}'
+'.th-b{scrollbar-color:var(--go) var(--s1);scrollbar-width:thin}'
+'.th-card{background:linear-gradient(155deg,var(--s2),var(--s1));border:1px solid var(--ln);border-radius:18px;padding:13px;margin-bottom:12px}'
+'.th-t{font:9px var(--mo);letter-spacing:.16em;text-transform:uppercase;color:var(--go);margin:0 0 9px}'
+'.th-row{display:flex;align-items:center;gap:9px;margin-bottom:4px}'
+'.th-row label{flex:1;font-size:12.5px;color:var(--mu)}'
+'.th-val{font:11px var(--mo);color:var(--go);min-width:46px;text-align:right}'
+'.th input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:26px;background:transparent;outline:none;margin:0 0 8px}'
+'.th input[type=range]::-webkit-slider-runnable-track{height:7px;border-radius:99px;background:linear-gradient(90deg,var(--s3),var(--go));border:1px solid var(--ln)}'
+'.th input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:var(--go);border:2px solid var(--bg);box-shadow:0 0 0 4px var(--tA16);cursor:pointer;transition:transform .15s}'
+'.th input[type=range]::-webkit-slider-thumb:hover{transform:scale(1.14)}'
+'.th input[type=range]::-moz-range-track{height:7px;border-radius:99px;background:linear-gradient(90deg,var(--s3),var(--go))}'
+'.th input[type=range]::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--go);border:2px solid var(--bg);cursor:pointer}'
+'.th input[type=range]:focus-visible{outline:2px solid var(--go);outline-offset:4px;border-radius:99px}'
+'.th-sw{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}'
+'.th-c{position:relative;border:1px solid var(--ln);border-radius:12px;padding:7px 7px 6px;background:var(--s1);cursor:pointer;overflow:hidden}'
+'.th-c i{display:block;height:26px;border-radius:8px;margin-bottom:5px;border:1px solid var(--ln)}'
+'.th-c span{display:block;font:8.5px var(--mo);color:var(--di);text-transform:uppercase;letter-spacing:.06em}'
+'.th-c b{display:block;font:10px var(--mo);color:var(--mu)}'
+'.th-c input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;border:0;padding:0}'
+'.th-pre{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}'
+'.th-p{border:1px solid var(--ln);border-radius:12px;padding:8px;background:var(--s1);cursor:pointer;text-align:left;color:var(--tx);font:600 11.5px var(--bd)}'
+'.th-p i{display:block;height:22px;border-radius:7px;margin-bottom:6px}'
+'.th-p:hover{border-color:var(--ln2)}'
+'.th-seg{display:flex;gap:3px;background:var(--s1);border:1px solid var(--ln);border-radius:12px;padding:3px}'
+'.th-seg button{flex:1;border:0;background:none;color:var(--mu);font:700 12px var(--bd);padding:8px 4px;border-radius:9px;cursor:pointer}'
+'.th-seg button.on{background:var(--go);color:var(--onGo)}'
+'.th-ck{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px dashed var(--ln);font-size:12.5px}'
+'.th-ck:last-child{border:0}'
+'.th-ck span{flex:1;color:var(--mu)}'
+'.th-ck b{font:12px var(--mo);color:var(--tx)}'
+'.th-badge{font:9px var(--mo);padding:3px 7px;border-radius:99px;border:1px solid;flex:none}'
+'.th-ok{color:var(--ok);border-color:var(--ok);background:var(--oA12)}'
+'.th-no{color:var(--bad);border-color:var(--bad);background:var(--bA12)}'
+'.th-acts{display:flex;gap:7px;flex-wrap:wrap}'
+'.th-note{font-size:11.5px;color:var(--di);line-height:1.5;margin:9px 0 0}'
+'.th-mini{display:flex;border:1px solid var(--ln);border-radius:12px;overflow:hidden;margin-top:9px}'
+'.th-mini div{flex:1;text-align:center;padding:7px 2px;font:9px var(--bd);color:var(--di)}'
+'.th-mini div.on{color:var(--tx);background:var(--tA10)}'
+'.th-mini em{display:block;font-style:normal;font-size:15px}'
+'.th-bar{height:7px;border-radius:99px;background:var(--s3);overflow:hidden;margin-top:9px}'
+'.th-bar i{display:block;height:100%;width:64%;background:linear-gradient(90deg,var(--ok),var(--go),var(--bad))}'
+'.th-hex{font:9.5px var(--mo);color:var(--di);text-align:center;margin-top:4px;overflow:hidden;text-overflow:ellipsis}'
+'.th-strip i{display:block;height:30px;border-radius:9px;border:1px solid var(--ln)}'
+'.thbtn{width:36px;height:36px;flex:none;border-radius:11px;border:1px solid var(--ln);background:var(--s1);color:var(--go);font-size:15px;cursor:pointer}'
+'.thbtn:hover{border-color:var(--ln2)}'
+'#thbtn{color:var(--go)}';
function inject(){var a=document.createElement('style');a.textContent=OV;document.head.appendChild(a);
var b=document.createElement('style');b.textContent=CSS;document.head.appendChild(b)}
function apply(save){
if(busy)return pal(P());
busy=true;
var p=P(),v=pal(p),k;
for(k in v)root.style.setProperty(k,String(v[k]));
if(root.getAttribute('data-fs')!==p.fs)root.setAttribute('data-fs',p.fs);
var want=!!p.tex,has=root.classList.contains('th-tex');
if(want!==has)root.classList.toggle('th-tex',want);
var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',v['--bg']);
if(save!==false){S=p;W(TK,p)}
busy=false;
return v}
function rng(k,label,val,min,max,unit){return '<div class="th-row"><label for="r_'+k+'">'+label+'</label><span class="th-val" id="v_'+k+'">'+Math.round(val)+unit+'</span></div>'
+'<input id="r_'+k+'" type="range" data-th="rng" data-k="'+k+'" data-u="'+unit+'" min="'+min+'" max="'+max+'" step="1" value="'+val+'">'}
function ckRow(id,name){return '<div class="th-ck"><span>'+name+'</span><b id="ck_'+id+'">—</b><span class="th-badge th-ok" id="cb_'+id+'">AA</span></div>'}
function stage(){
return '<div class="th-stage"><div class="th-card"><p class="th-t">живой предпросмотр</p>'
+'<div class="chips" style="padding-bottom:8px"><button class="ch on" type="button">☕ Кофе классика<i>7</i></button><button class="ch" type="button">🍵 Чаи</button><button class="ch" type="button">🧪 П/Ф</button></div>'
+'<div class="li"><span class="em">☕</span><span style="flex:1;min-width:0"><b>Капучино</b><span class="mt">чашка 180/330 мл · 2 объёма</span></span><span class="rt"><b>180</b><span>мл</span></span></div>'
+'<div class="cd" style="margin:0 0 9px"><div class="ing"><span>молоко</span><b>140 мл</b></div><div class="ing"><span>эспрессо</span><b>0,5 прц (15 г)</b></div></div>'
+'<div class="row" style="margin-bottom:9px"><button class="btn sm go" type="button">Опубликовать</button><button class="btn sm" type="button">Копировать</button><button class="btn sm dg" type="button">Удалить</button></div>'
+'<div><span class="pill ok">свежий</span><span class="pill go">осталось 12 ч</span><span class="pill bad">просрочено</span></div>'
+'<div class="th-bar"><i></i></div>'
+'<div class="th-mini"><div class="on"><em>☕</em>ТТК</div><div><em>⏳</em>Сроки</div><div><em>🥂</em>Посуда</div><div><em>📚</em>Обучение</div></div>'
+'</div><div class="th-card th-strip"><p class="th-t">палитра · 8 оттенков</p><div class="th-sw" id="thsw"></div></div></div>'}
function controls(p){
var h='<div><div class="th-card"><p class="th-t">основа</p><div class="th-seg" style="margin-bottom:10px">'
+'<button type="button" data-th="mode" data-v="dark"'+(p.mode==='dark'?' class="on"':'')+'>Тёмная</button>'
+'<button type="button" data-th="mode" data-v="light"'+(p.mode==='light'?' class="on"':'')+'>Светлая</button></div>'
+rng('hue','Оттенок фона',p.hue,0,360,'°')+rng('sat','Насыщенность фона',p.sat,0,70,'%')+rng('light','Глубина фона',p.light,3,18,'%')+'</div>';
h+='<div class="th-card"><p class="th-t">акцент</p>'+rng('acc','Оттенок акцента',p.acc,0,360,'°')+rng('accSat','Хрома',p.accSat,20,100,'%')+rng('accL','Яркость акцента',p.accL,30,72,'%')+'</div>';
h+='<div class="th-card"><p class="th-t">форма и подача</p>'+rng('rad','Скругление',p.rad,0,24,'px')+rng('glow','Свечение',p.glow,0,40,'')+rng('dens','Плотность',p.dens*100,80,130,'%')
+'<div class="th-row"><label>Зерно / текстура</label><button type="button" class="btn sm'+(p.tex?' go':'')+'" data-th="tex">'+(p.tex?'вкл':'выкл')+'</button></div>'
+'<div class="th-row"><label>Размер текста</label><div class="th-seg" style="flex:1;max-width:190px">'
+'<button type="button" data-th="fs" data-v="s"'+(p.fs==='s'?' class="on"':'')+'>S</button>'
+'<button type="button" data-th="fs" data-v="m"'+(p.fs==='m'?' class="on"':'')+'>M</button>'
+'<button type="button" data-th="fs" data-v="l"'+(p.fs==='l'?' class="on"':'')+'>L</button></div></div></div>';
h+='<div class="th-card"><p class="th-t">точные цвета · нажми квадрат</p><div class="th-sw" id="thpick"></div><div id="thov"></div></div>';
h+='<div class="th-card"><p class="th-t">пресеты кафе</p><div class="th-pre">';
PRESETS.forEach(function(x,i){var pv=pal(x.p);h+='<button type="button" class="th-p" data-th="pre" data-v="'+i+'"><i style="background:linear-gradient(120deg,'+pv['--bg']+','+pv['--s2']+' 45%,'+pv['--go']+')"></i>'+x.n+'</button>'});
h+='</div></div>';
h+='<div class="th-card"><p class="th-t">контраст · читаемость</p>'+ckRow('tx','Текст на фоне')+ckRow('mu','Подписи на фоне')+ckRow('go','Акцент на фоне')+ckRow('on','Текст на кнопке')+'</div>';
h+='<div class="th-card"><p class="th-t">действия</p><div class="th-acts">'
+'<button type="button" class="btn sm" data-th="rand">🎲 Случайно</button>'
+'<button type="button" class="btn sm" data-th="reset">↺ Сброс</button>'
+'<button type="button" class="btn sm" data-th="css">Скопировать CSS</button>'
+'<button type="button" class="btn sm" data-th="dl">Скачать JSON</button>'
+'<button type="button" class="btn sm" data-th="imp">Импорт</button>'
+(adm()?'<button type="button" class="btn sm go" data-th="pub">Сделать темой для всех</button>':'')
+'<button type="button" class="btn sm" data-th="cafe">Вернуть тему кафе</button></div>'
+'<p class="th-note">Тема применяется мгновенно и хранится на этом устройстве. '+(adm()?'«Сделать темой для всех» пишет её в kk-data.json — у остальных подтянется при обновлении, и она поедет вместе с любой публикацией ТТК или сроков.':'Тему для всего кафе задаёт администратор.')+'</p></div></div>';
return h}
function build(){
if(el)return;
el=document.createElement('div');el.className='th';el.id='th';
el.innerHTML='<div class="th-h"><button class="ib" type="button" data-th="close" aria-label="Закрыть">‹</button>'
+'<b>Тема оформления<small>живая настройка интерфейса</small></b>'
+'<button class="thbtn" type="button" data-th="rand" title="Случайная тема">🎲</button>'
+'<button class="thbtn" type="button" data-th="reset" title="Сбросить">↺</button></div>'
+'<div class="th-b" id="thb"></div>';
var app=document.getElementById('app')||document.body;
app.appendChild(el);
el.addEventListener('input',onInput);
el.addEventListener('change',onChange);
el.addEventListener('click',onClick)}
function render(){build();var p=P();document.getElementById('thb').innerHTML=stage()+controls(p);sync()}
function sync(){
var p=P(),v=pal(p),i;
var sw=document.getElementById('thsw');
if(sw){var h='';for(i=0;i<STRIP.length;i++)h+='<div><i style="background:'+v[STRIP[i][0]]+'"></i><div class="th-hex">'+v[STRIP[i][0]]+'</div></div>';sw.innerHTML=h}
var pk=document.getElementById('thpick');
if(pk){var g='';for(i=0;i<SWATCH.length;i++){var c=SWATCH[i];
g+='<label class="th-c"><i style="background:'+v[c[0]]+'"></i><span>'+c[1]+'</span><b>'+v[c[0]]+'</b><input type="color" data-th="pick" data-k="'+c[0]+'" value="'+v[c[0]]+'" aria-label="'+c[1]+'"></label>'}
pk.innerHTML=g}
var ovb=document.getElementById('thov'),n=Object.keys(p.ov).length;
if(ovb)ovb.innerHTML=n?'<button type="button" class="btn sm bl" style="margin-top:9px" data-th="clearov">Убрать ручные цвета ('+n+')</button>':'';
[['hue',p.hue,'°'],['sat',p.sat,'%'],['light',p.light,'%'],['acc',p.acc,'°'],['accSat',p.accSat,'%'],['accL',p.accL,'%'],['rad',p.rad,'px'],['glow',p.glow,''],['dens',p.dens*100,'%']].forEach(function(x){
var lab=document.getElementById('v_'+x[0]);if(lab)lab.textContent=Math.round(x[1])+x[2];
var r=document.getElementById('r_'+x[0]);if(r&&document.activeElement!==r)r.value=x[0]==='dens'?p.dens*100:p[x[0]]});
ckSet('tx',v['--tx'],v['--bg']);ckSet('mu',v['--mu'],v['--bg']);ckSet('go',v['--go'],v['--bg']);ckSet('on',v['--onGo'],v['--go'])}
function ckSet(id,a,b){var r=ratio(h2r(a),h2r(b)),e1=document.getElementById('ck_'+id),e2=document.getElementById('cb_'+id);
if(e1)e1.textContent=r.toFixed(2)+':1';
if(e2){e2.className='th-badge '+(r>=4.5?'th-ok':'th-no');e2.textContent=r>=7?'AAA':r>=4.5?'AA':'мало'}}
function open(){build();el.className='th on';render()}
function close(){if(el)el.className='th'}
function setP(k,v){var p=P();p[k]=v;S=p;W(TK,p);apply();render()}
function onInput(ev){var t=ev.target;if(!t||!t.getAttribute)return;
var a=t.getAttribute('data-th');
if(a==='rng'){var k=t.getAttribute('data-k'),val=parseFloat(t.value),p=P();
p[k]=k==='dens'?val/100:val;S=p;W(TK,p);apply();
var lab=document.getElementById('v_'+k);if(lab)lab.textContent=Math.round(val)+(t.getAttribute('data-u')||'');
var v=pal(p),sw=document.getElementById('thsw');
if(sw){var is=sw.querySelectorAll('i'),hx=sw.querySelectorAll('.th-hex');
for(var i=0;i<is.length&&i<STRIP.length;i++){is[i].style.background=v[STRIP[i][0]];if(hx[i])hx[i].textContent=v[STRIP[i][0]]}}
ckSet('tx',v['--tx'],v['--bg']);ckSet('mu',v['--mu'],v['--bg']);ckSet('go',v['--go'],v['--bg']);ckSet('on',v['--onGo'],v['--go'])}
if(a==='pick'){var p2=P();p2.ov=p2.ov||{};p2.ov[t.getAttribute('data-k')]=t.value;S=p2;W(TK,p2);apply();
var box=t.parentNode;if(box){var ic=box.querySelector('i'),bb=box.querySelector('b');if(ic)ic.style.background=t.value;if(bb)bb.textContent=t.value}
var v2=pal(p2);ckSet('tx',v2['--tx'],v2['--bg']);ckSet('mu',v2['--mu'],v2['--bg']);ckSet('go',v2['--go'],v2['--bg']);ckSet('on',v2['--onGo'],v2['--go'])}}
function onChange(ev){var t=ev.target;if(t&&t.getAttribute&&(t.getAttribute('data-th')==='rng'||t.getAttribute('data-th')==='pick'))sync()}
function exportObj(){var p=P();return{v:1,mode:p.mode,hue:p.hue,sat:p.sat,light:p.light,acc:p.acc,accSat:p.accSat,accL:p.accL,rad:p.rad,glow:p.glow,dens:p.dens,fs:p.fs,tex:p.tex,ov:p.ov}}
function cssText(){var v=pal(P()),h=':root{\n',k;for(k in v)h+='  '+k+':'+v[k]+';\n';return h+'}'}
function cfg(){return J(PK,{owner:'kkbarista',repo:'barista',path:'kk-data.json',branch:'main',token:''})}
function publish(){var c=cfg();if(!c.token){say('Нужен токен GitHub — панель ⋯ или вкладка Обучение');return}
say('Публикую тему…',9000);
var api='https://api.github.com/repos/'+c.owner+'/'+c.repo+'/contents/'+(c.path||'kk-data.json');
fetch(api,{headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'}}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j||!j.content){say('Не нашёл kk-data.json в репозитории');return}
var obj;try{obj=JSON.parse(decodeURIComponent(escape(atob(String(j.content).replace(/\n/g,'')))))}catch(e){say('Файл данных не читается');return}
obj.theme=exportObj();obj.v=Date.now();
var body={message:'KK: тема оформления',content:btoa(unescape(encodeURIComponent(JSON.stringify(obj)))),sha:j.sha,branch:c.branch||'main'};
return fetch(api,{method:'PUT',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:JSON.stringify(body)})}).then(function(r){
if(r&&r.ok)say('Тема ушла всем ✅ Обновится за 10–15 мин');else if(r)say('GitHub ответил '+r.status+' — проверь токен')}).catch(function(){say('Сеть не пустила')})}
function cafe(){localStorage.removeItem(TK);S=null;apply(false);
fetch('kk-data.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(j&&j.theme){S=j.theme;W(TK,S)}apply(false);render();say('Вернул тему кафе')}).catch(function(){
busy=true;for(var k in ORIG)root.style.setProperty(k,ORIG[k]);busy=false;render();say('Вернул стандартные цвета')})}
function onClick(ev){var t=ev.target;while(t&&t!==el&&!(t.getAttribute&&t.getAttribute('data-th')))t=t.parentNode;
if(!t||t===el)return;
var a=t.getAttribute('data-th'),v=t.getAttribute('data-v');
if(a==='close')close();
else if(a==='mode')setP('mode',v);
else if(a==='fs')setP('fs',v);
else if(a==='tex')setP('tex',P().tex?0:1);
else if(a==='pre'){var pr=PRESETS[+v];if(pr){S=JSON.parse(JSON.stringify(pr.p));S.ov={};W(TK,S);apply();render();say('Пресет «'+pr.n+'»')}}
else if(a==='rand'){var p=P(),base=Math.floor(Math.random()*360);
p.hue=base;p.sat=18+Math.floor(Math.random()*36);p.light=5+Math.floor(Math.random()*8);
p.acc=(base+(Math.random()<.5?150+Math.random()*70:20+Math.random()*40))%360;
p.accSat=62+Math.floor(Math.random()*34);p.accL=50+Math.floor(Math.random()*16);
p.rad=Math.floor(Math.random()*22);p.glow=Math.floor(Math.random()*32);p.ov={};S=p;W(TK,p);apply();render();say('Случайная тема 🎲')}
else if(a==='reset'){S=JSON.parse(JSON.stringify(DEF));S.ov={};W(TK,S);apply();render();say('Вернул «Круассан»')}
else if(a==='clearov'){var p3=P();p3.ov={};S=p3;W(TK,p3);apply();render()}
else if(a==='css'){var txt=cssText();if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){say('CSS скопирован')},function(){say('Скопируй вручную')});else say('Копирование недоступно')}
else if(a==='dl'){try{var b=new Blob([JSON.stringify(exportObj(),null,2)],{type:'application/json'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='kk-theme.json';document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(u);l.remove()},900);say('Файл темы сохранён')}catch(e){say('Браузер не дал скачать')}}
else if(a==='imp'){var ip=document.createElement('input');ip.type='file';ip.accept='.json';ip.onchange=function(){var f=ip.files&&ip.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){try{var j=JSON.parse(String(rd.result));if(j&&j.mode){S=j;W(TK,S);apply();render();say('Тема загружена')}else say('Это не файл темы')}catch(e){say('Не читается')}};rd.readAsText(f)};ip.click()}
else if(a==='pub'){if(!adm()){say('Только администратор');return}publish()}
else if(a==='cafe')cafe()}
function hook(){var hd=document.querySelector('.hd');if(!hd||document.getElementById('thbtn'))return;
var b=document.createElement('button');b.className='ib';b.id='thbtn';b.type='button';b.title='Тема оформления';b.setAttribute('aria-label','Тема оформления');b.innerHTML='🎨';
b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open()},false);
var gear=hd.querySelector('[data-a="set"]');hd.insertBefore(b,gear||null)}
function patchFetch(){
if(window.__kkFetchPatched)return;window.__kkFetchPatched=1;
var of=window.fetch;
window.fetch=function(u,o){
try{if(o&&o.method==='PUT'&&String(u).indexOf('api.github.com')>=0&&String(u).indexOf('/contents/')>=0&&o.body){
var b=JSON.parse(o.body);
if(b&&b.content){var j=JSON.parse(decodeURIComponent(escape(atob(String(b.content).replace(/\n/g,'')))));
if(j&&j.drinks){j.theme=exportObj();b.content=btoa(unescape(encodeURIComponent(JSON.stringify(j))));
var no={};for(var k in o)no[k]=o[k];no.body=JSON.stringify(b);o=no}}}}catch(e){}
return of.call(window,u,o)}}
function boot(){
inject();build();apply(false);hook();patchFetch();
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&el&&el.className.indexOf('on')>=0)close()},false);
try{new MutationObserver(function(){if(busy)return;hook();if(S)apply(false)}).observe(root,{attributes:true,attributeFilter:['data-theme']})}catch(e){}
setTimeout(hook,600);setInterval(hook,5000);
if(!S)fetch('kk-data.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(j&&j.theme&&!S){S=j.theme;W(TK,S);apply(false)}}).catch(function(){});
setInterval(function(){if(document.hidden)return;
fetch('kk-data.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(j&&j.theme&&JSON.stringify(j.theme)!==JSON.stringify(S)){S=j.theme;W(TK,S);apply(false);
if(el&&el.className.indexOf('on')>=0)render();say('Пришла новая тема кафе 🎨')}}).catch(function(){})},300000)}
ready(boot);
})();
