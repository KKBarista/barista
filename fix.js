/* Круассан · защита поиска от автозаполнения браузером */
(function(){
"use strict";
var WORDS=['barista'];
try{location.pathname.split('/').forEach(function(s){if(s)WORDS.push(s)});
WORDS.push(location.hostname.split('.')[0])}catch(e){}
function bad(v){v=String(v||'').trim().toLowerCase();if(!v)return false;
var i;for(i=0;i<WORDS.length;i++)if(v===String(WORDS[i]).toLowerCase())return true;
return /^https?:\/\//.test(v)}
function cleanStore(){
try{var a=JSON.parse(localStorage.getItem('kkbar9')||'null');
if(a){var ch=false;if(bad(a.q)){a.q='';ch=true}if(bad(a.sq)){a.sq='';ch=true}
if(ch)localStorage.setItem('kkbar9',JSON.stringify(a))}}catch(e){}
try{var b=JSON.parse(localStorage.getItem('kkshiftcfg')||'null');
if(b&&bad(b.q)){b.q='';localStorage.setItem('kkshiftcfg',JSON.stringify(b))}}catch(e){}}
cleanStore();
var UID=0;
function setVal(el,v,st){st.guard=1;el.value=v;st.exp=v;
try{el.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}st.guard=0}
function prep(el){
if(!el||el.__kkfix)return;el.__kkfix=1;
try{
if(el.type==='search'){el.type='text';el.setAttribute('inputmode','search')}
el.setAttribute('autocomplete','off');
el.setAttribute('autocorrect','off');
el.setAttribute('autocapitalize','off');
el.setAttribute('spellcheck','false');
el.setAttribute('data-form-type','other');
el.setAttribute('data-lpignore','true');
el.setAttribute('data-1p-ignore','true');
el.setAttribute('name','kkf'+(++UID));
}catch(e){}
var st={exp:el.value||'',user:0,guard:0};
el.__kkst=st;
if(bad(st.exp)&&document.activeElement!==el)setVal(el,'',st);
function mark(){st.user=Date.now()}
['keydown','beforeinput','paste','cut','compositionstart','pointerdown','touchstart','mousedown'].forEach(function(ev){
el.addEventListener(ev,mark,true)});
el.addEventListener('focus',mark);
el.addEventListener('input',function(){
if(st.guard)return;
var recent=Date.now()-st.user<1200;
if(!recent&&(bad(el.value)||document.activeElement!==el)){setVal(el,st.exp,st);return}
st.exp=el.value},false)}
function sweep(){
var list=document.querySelectorAll('input[type=search],#tq,#sq2,#shq'),i;
for(i=0;i<list.length;i++){var el=list[i];prep(el);var st=el.__kkst;if(!st)continue;
if(document.activeElement===el)continue;
if(el.value!==st.exp&&(bad(el.value)||Date.now()-st.user>1200))setVal(el,st.exp,st)}}
function start(){sweep();
try{new MutationObserver(function(){sweep()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setInterval(sweep,700);
window.addEventListener('pageshow',function(){setTimeout(sweep,60);setTimeout(sweep,700)});
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(sweep,120)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/*ONE-SHOT-START*/
(function(){
var FILES=null,BK='kkclean_bk',busy=false;
function cfg(){try{return JSON.parse(localStorage.getItem('kkpub')||'{}')}catch(e){return{}}}
function emo(){try{return new RegExp('(\\p{Extended_Pictographic}|\\p{Emoji_Presentation}|[\\u{1F1E6}-\\u{1F1FF}]|[\\uFE0F\\u200D\\u20E3])+\\s?','gu')}catch(e){return /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u20E3]\s?/g}}
var MARK='/*no-emoji*/';
var RULE=MARK+'.li .em,.tb em,.acc>button em,.mod .ic,.srch .ic,.sh-leg i{display:none}'
+'.tb button{font-size:11.5px;gap:0}.tb button.on{color:var(--go)}'
+'.tb button.on:after{content:"";position:absolute;left:16%;right:16%;bottom:7px;height:2px;border-radius:2px;background:var(--go)}'
+'.srch input{padding-left:13px}.li{padding-left:13px}.acc>button,.mod{gap:0}'
+'.hd .ib{width:auto;min-width:44px;padding:0 10px;font:600 11.5px var(--bd)}';
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function dec(s){return decodeURIComponent(escape(atob(String(s).replace(/\s/g,''))))}
function enc(s){return btoa(unescape(encodeURIComponent(s)))}
function api(c,p){return 'https://api.github.com/repos/'+c.owner+'/'+c.repo+'/contents/'+p}
function H(c){return{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'}}
function tidy(src,name){
var n=(src.match(emo())||[]).length;
var s=src.replace(emo(),'');
s=s.replace(/id="lock" data-a="lock"><\/button>/g,'id="lock" data-a="lock">Админ</button>');
s=s.replace(/data-a="set"><\/button>/g,'data-a="set">Меню</button>');
s=s.replace(/ADM\?'':''/g,"ADM?'Выйти':'Админ'");
s=s.replace(/b\.innerHTML='';/g,"b.innerHTML='Тема';");
s=s.replace(/↻\s*обновить/gi,'Обновить').replace(/>↻<\/button>/g,'>Обновить</button>');
s=s.replace(/<script src="noemoji\.js"><\/script>\s*/g,'');
if(name==='index.html'&&s.indexOf(MARK)<0&&s.indexOf('</style>')>=0)s=s.replace('</style>',RULE+'</style>');
return{s:s,n:n}}
var css=''
+'#ecBtn{position:fixed;right:12px;bottom:calc(var(--tab,60px) + 78px);z-index:95;border:0;border-radius:99px;padding:11px 15px;background:linear-gradient(120deg,#E9A13B,#C4622D);color:#1B1108;font:700 12.5px -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45);cursor:pointer}'
+'#ecOv{position:fixed;inset:0;z-index:96;display:none;flex-direction:column;background:#140D08;color:#F6E9D8;font:14px/1.5 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}'
+'#ecOv.on{display:flex}'
+'#ecOv .h{display:flex;align-items:center;gap:10px;padding:calc(12px + env(safe-area-inset-top)) 14px 12px;border-bottom:1px solid rgba(233,161,59,.22);background:linear-gradient(100deg,#2E1F16,#140D08)}'
+'#ecOv .h b{flex:1;font:600 17px Georgia,serif}'
+'#ecOv .b{flex:1;overflow-y:auto;padding:14px}'
+'#ecOv .c{background:linear-gradient(155deg,#2E1F16,#1E1410);border:1px solid rgba(233,161,59,.22);border-radius:16px;padding:13px;margin-bottom:11px}'
+'#ecOv .k{font:9.5px Courier New,monospace;letter-spacing:.18em;text-transform:uppercase;color:#E9A13B;margin:0 0 9px}'
+'#ecOv input{width:100%;box-sizing:border-box;background:#271A13;border:1px solid rgba(233,161,59,.25);border-radius:11px;padding:10px;color:#F6E9D8;font-size:14px}'
+'#ecOv .btn{width:100%;border:1px solid rgba(233,161,59,.42);background:#3A281C;color:#F6E9D8;font:700 13px inherit;padding:12px;border-radius:12px;cursor:pointer;margin-top:8px}'
+'#ecOv .btn.go{background:linear-gradient(120deg,#E9A13B,#C4622D);color:#1B1108;border-color:transparent}'
+'#ecOv .btn.dg{color:#D9455F;border-color:rgba(217,69,95,.45)}'
+'#ecOv .bar{height:6px;border-radius:99px;background:#3A281C;overflow:hidden;margin-top:10px}'
+'#ecOv .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#A8D24A,#E9A13B,#C4622D);transition:width .3s}'
+'#ecLog{font:11.5px/1.7 Courier New,monospace;white-space:pre-wrap;color:#CDB69C;max-height:44vh;overflow:auto;background:#100A06;border:1px solid rgba(233,161,59,.18);border-radius:12px;padding:10px}'
+'#ecLog .ok{color:#A8D24A}#ecLog .er{color:#D9455F}#ecLog .wa{color:#F2C14E}'
+'#ecOv ::-webkit-scrollbar{width:9px}#ecOv ::-webkit-scrollbar-track{background:#1E1410;border-radius:99px}'
+'#ecOv ::-webkit-scrollbar-thumb{background:linear-gradient(#E9A13B,#C4622D);border-radius:99px;border:2px solid #1E1410}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.createElement('button');btn.id='ecBtn';btn.textContent='Убрать эмодзи';
var ov=document.createElement('div');ov.id='ecOv';
ov.innerHTML='<div class="h"><b>Чистка эмодзи</b><button class="btn" style="width:auto;margin:0;padding:8px 12px" id="ecX">Закрыть</button></div>'
+'<div class="b"><div class="c"><p class="k">доступ</p><input id="ecTok" type="password" placeholder="токен GitHub · Contents write">'
+'<p style="font-size:11.5px;color:#96806B;margin:9px 0 0">Токен берётся из приложения. Владелец и репозиторий — тоже.</p></div>'
+'<div class="c"><p class="k">действие</p><button class="btn go" id="ecGo">Вырезать эмодзи из всех файлов</button>'
+'<div class="bar"><i id="ecProg"></i></div>'
+'<button class="btn" id="ecUndo">Откатить как было</button>'
+'<button class="btn" id="ecReload">Обновить приложение</button>'
+'<button class="btn dg" id="ecSelf">Удалить эту кнопку навсегда</button></div>'
+'<div class="c"><p class="k">журнал</p><div id="ecLog">Готов.</div></div></div>';
function mount(){if(!document.getElementById('ecBtn'))document.body.appendChild(btn);if(!document.getElementById('ecOv'))document.body.appendChild(ov);
var c=cfg();if(c.token)document.getElementById('ecTok').value=c.token}
function L(t,c){var e=document.getElementById('ecLog');if(!e)return;e.innerHTML+='<span class="'+(c||'')+'">'+esc(t)+'</span>\n';e.scrollTop=e.scrollHeight}
function C(){var c=cfg();c.token=document.getElementById('ecTok').value.trim();
if(!c.owner)c.owner='kkbarista';if(!c.repo)c.repo='barista';if(!c.branch)c.branch='main';return c}
function list(c){return fetch(api(c,'')+'?ref='+c.branch,{headers:H(c)}).then(function(r){if(!r.ok)throw new Error('GitHub '+r.status);return r.json()})
.then(function(a){return a.filter(function(x){return x.type==='file'&&/\.(html|js|css)$/i.test(x.name)&&x.name!=='fix.js'&&x.size<900000}).map(function(x){return x.name})})}
function run(){
if(busy)return;var c=C();if(!c.token){L('Нужен токен GitHub','er');return}
busy=true;document.getElementById('ecGo').disabled=true;L('Читаю репозиторий…');
var bk={};try{bk=JSON.parse(localStorage.getItem(BK)||'{}')}catch(e){}
list(c).then(function(names){FILES=names;L('Файлов: '+names.length);var i=0,total=0,done=0;
function step(){
if(i>=names.length){busy=false;document.getElementById('ecGo').disabled=false;
document.getElementById('ecProg').style.width='100%';
try{localStorage.setItem(BK,JSON.stringify(bk))}catch(e){}
L('Готово. Изменено файлов: '+done+', вырезано символов: '+total,'ok');
L('Нажми «Обновить приложение» и проверь. Если всё нравится — «Удалить эту кнопку навсегда».','wa');return}
var f=names[i++];
fetch(api(c,f)+'?ref='+c.branch+'&t='+Date.now(),{headers:H(c)}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j||!j.content){L('— '+f+' пропуск');step();return}
var src;try{src=dec(j.content)}catch(e){L('— '+f+' не читается','er');step();return}
var r=tidy(src,f);
document.getElementById('ecProg').style.width=Math.round(i/names.length*100)+'%';
if(r.s===src){L('· '+f+' уже чистый');step();return}
bk[f]={text:src};
return fetch(api(c,f),{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},H(c)),
body:JSON.stringify({message:'Чистка эмодзи: '+f,content:enc(r.s),sha:j.sha,branch:c.branch})})
.then(function(res){if(res.ok){done++;total+=r.n;L('+ '+f+' — убрано '+r.n,'ok')}else L('! '+f+' — GitHub '+res.status,'er');step()})
}).catch(function(e){L('! '+f+' — '+e.message,'er');step()})}
step()}).catch(function(e){busy=false;document.getElementById('ecGo').disabled=false;L('Ошибка: '+e.message,'er')})}
function undo(){
var c=C();if(!c.token){L('Нужен токен','er');return}
var bk;try{bk=JSON.parse(localStorage.getItem(BK)||'{}')}catch(e){bk={}}
var p=Object.keys(bk);if(!p.length){L('Нет сохранённой копии','wa');return}
L('Откатываю…');var i=0,ok=0;
function step(){if(i>=p.length){L('Возвращено: '+ok,'ok');localStorage.removeItem(BK);return}
var f=p[i++];
fetch(api(c,f)+'?ref='+c.branch,{headers:H(c)}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j){step();return}
return fetch(api(c,f),{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},H(c)),
body:JSON.stringify({message:'Откат чистки: '+f,content:enc(bk[f].text),sha:j.sha,branch:c.branch})}).then(function(r){if(r.ok)ok++;step()})}).catch(function(){step()})}
step()}
function self(){
var c=C();if(!c.token){L('Нужен токен','er');return}
L('Удаляю себя из fix.js…');
fetch(api(c,'fix.js')+'?ref='+c.branch,{headers:H(c)}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j||!j.content){L('fix.js не найден','er');return}
var s=dec(j.content).replace(/\/\*ONE-SHOT-START\*\/[\s\S]*?\/\*ONE-SHOT-END\*\//,'');
return fetch(api(c,'fix.js'),{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},H(c)),
body:JSON.stringify({message:'Удалена разовая чистка эмодзи',content:enc(s),sha:j.sha,branch:c.branch})})
.then(function(r){if(r.ok){L('Кнопка удалена. Обнови приложение — код чистый.','ok');btn.style.display='none'}else L('GitHub '+r.status,'er')})}).catch(function(e){L('Ошибка: '+e.message,'er')})}
btn.addEventListener('click',function(){mount();ov.className='on'});
setTimeout(function(){mount();
document.getElementById('ecX').onclick=function(){ov.className=''};
document.getElementById('ecGo').onclick=run;
document.getElementById('ecUndo').onclick=undo;
document.getElementById('ecSelf').onclick=self;
document.getElementById('ecReload').onclick=function(){location.reload(true)};
},1200);
setInterval(mount,4000);
})();
/*ONE-SHOT-END*/
