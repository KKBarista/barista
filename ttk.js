/* Круассан: редактирование ТТК админом + публикация всем */
(function(){
var KEY='kkbar9',PK='kkpub',TK='kktrash';
var CATS=[['ng','НГ спешл','🎄'],['classic','Кофе классика','☕'],['signature','Кофе авторский','✨'],['cold','Холодный кофе','🧊'],['noncoffee','Какао и матча','🍫'],['lemonade','Лимонады','🍋'],['shake','Милкшейки','🥤'],['tea','Чаи авторские','🍵'],['tealeaf','Чай листовой','🫖'],['warm','Согревающие','🔥'],['alco','Коктейли алко','🍸'],['noalco','Коктейли б/а','🍹'],['pf','П/Ф заготовки','🧪'],['takeout','Вынос','🥡']];
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function W(k,v){try{localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){say('Память браузера переполнена');return 0}}
function ST(){return J(KEY,{})}
function CFG(){return J(PK,{owner:'kkbarista',repo:'barista',path:'kk-data.json',branch:'main',token:'',auto:0})}
function SETCFG(c){W(PK,c)}
function adm(){var l=document.getElementById('lock');return !!l&&l.className.indexOf('on')>=0}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function uid(){return Math.random().toString(36).slice(2,9)}
function num(v){if(v==null)return null;var s=String(v).replace(/\s/g,'').replace(',','.');if(s==='')return null;var n=parseFloat(s);return isNaN(n)?null:n}
function n1(v){return String(Math.round(v*100)/100).replace('.',',')}
function say(t,ms){var x=document.getElementById('tst');if(!x)return;x.innerHTML=t;x.className='on';clearTimeout(say._t);say._t=setTimeout(function(){x.className=''},ms||3200)}
function ov(t,b,f){var o=document.getElementById('ov');if(!o)return;document.getElementById('ovt').innerHTML=t;document.getElementById('ovb').innerHTML=b;var F=document.getElementById('ovf');F.innerHTML=f||'';F.style.display=f?'flex':'none';o.className='ov on';document.getElementById('ovb').scrollTop=0}
function closeOv(){var o=document.getElementById('ov');if(o)o.className='ov'}
function ago(t){if(!t)return 'ещё не публиковал';var s=(Date.now()-t)/1000;if(s<60)return 'только что';if(s<3600)return Math.floor(s/60)+' мин назад';if(s<86400)return Math.floor(s/3600)+' ч назад';return Math.floor(s/86400)+' д назад'}
function hh(str){var x=5381,i;for(i=0;i<str.length;i++)x=((x*33)^str.charCodeAt(i))>>>0;return x}
function sigOf(dr,sh,ph){
var d=(dr||[]).map(function(x){return [x.n,x.c,x.v,x.u,x.o,x.g,x.labs,x.t,x.note||'']});
d.sort(function(a,b){return String(a[0]).localeCompare(String(b[0]),'ru')});
var s=(sh||[]).map(function(x){return [x.n,x.cat,x.cond,x.sealed,x.opened,x.mark,x.d||0,x.h||0]});
s.sort(function(a,b){return String(a[0]).localeCompare(String(b[0]),'ru')});
var p=Object.keys(ph||{}).sort().map(function(k){return [k,String(ph[k]||'').length]});
return hh(JSON.stringify([d,s,p]))}
function localSig(){var s=ST();return sigOf(s.ttk,s.shelf,s.ph)}
function payload(){var s=ST();return JSON.stringify({v:Date.now(),drinks:s.ttk||[],shelf:s.shelf||[],ph:s.ph||{}})}
function reload(ms){setTimeout(function(){location.reload()},ms||650)}
var CSS=''
+'.tkbar{position:absolute;left:10px;right:10px;bottom:calc(var(--tab) + 10px + env(safe-area-inset-bottom));z-index:70;background:linear-gradient(150deg,var(--s2),var(--s1));border:1px solid var(--ln2);border-radius:15px;padding:9px 10px;display:none;box-shadow:0 10px 30px rgba(0,0,0,.45)}'
+'.tkbar.on{display:block}'
+'.tkrow{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
+'.tkst{flex:1;min-width:120px;font:11px var(--mo);color:var(--mu);line-height:1.35}'
+'.tkst b{display:block;font:600 12.5px var(--bd);color:var(--tx)}'
+'.tkdot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--ok);box-shadow:0 0 0 4px rgba(111,191,115,.16)}'
+'.tkdot.dirty{background:var(--go);box-shadow:0 0 0 4px rgba(233,180,76,.18);animation:tkp 1.6s infinite}'
+'@keyframes tkp{0%,100%{box-shadow:0 0 0 3px rgba(233,180,76,.14)}50%{box-shadow:0 0 0 7px rgba(233,180,76,.05)}}'
+'.tkpanel{display:none;margin-top:9px;padding-top:9px;border-top:1px dashed var(--ln);max-height:44vh;overflow-y:auto}'
+'.tkpanel.on{display:block}'
+'.tkpanel::-webkit-scrollbar{width:6px}.tkpanel::-webkit-scrollbar-track{background:var(--s1);border-radius:9px}.tkpanel::-webkit-scrollbar-thumb{background:var(--ca);border-radius:9px}.tkpanel::-webkit-scrollbar-thumb:hover{background:var(--go)}'
+'.tkprev{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 10px}'
+'.tkpill{font:10px var(--mo);padding:5px 9px;border-radius:99px;border:1px solid var(--ln2);color:var(--go);background:rgba(233,180,76,.08)}'
+'.tksec{font:9px var(--mo);letter-spacing:.14em;text-transform:uppercase;color:var(--di);margin:12px 0 6px}'
+'.tksw{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:9px 10px;border:1px solid var(--ln);border-radius:11px;background:var(--s1);color:var(--tx);font:600 12.5px var(--bd);cursor:pointer;text-align:left;margin-bottom:7px}'
+'.tksw i{flex:none;width:38px;height:22px;border-radius:99px;background:var(--s3);position:relative;font-style:normal}'
+'.tksw i:after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--di);transition:.18s}'
+'.tksw[aria-pressed=true] i{background:var(--go)}.tksw[aria-pressed=true] i:after{left:18px;background:#1B1108}'
+'.tktrash{display:flex;align-items:center;gap:8px;padding:8px 9px;border:1px dashed var(--ln2);border-radius:11px;margin-bottom:6px}'
+'.tktrash b{flex:1;font-size:12.5px}'
+'.tkhead{display:grid;grid-template-columns:1fr 42px 42px 42px 46px 28px;gap:5px;font:8.5px var(--mo);color:var(--di);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}'
+'.tkhead span{text-align:center}.tkhead span:first-child{text-align:left}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
var bar=document.createElement('div');bar.className='tkbar';bar.id='tkbar';
bar.innerHTML='<div class="tkrow"><span class="tkdot" id="tkdot"></span><span class="tkst" id="tkst"><b>Проверяю…</b></span>'
+'<button class="btn sm go" data-a="tpub">Опубликовать</button><button class="btn sm" data-a="tmore">⋯</button></div>'
+'<div class="tkpanel" id="tkpanel"></div>';
function mount(){var app=document.getElementById('app');if(app&&!document.getElementById('tkbar'))app.appendChild(bar)}
function remote(cb){fetch('kk-data.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){cb(j)}).catch(function(){cb(null)})}
function publish(cb){var c=CFG();
if(!c.owner||!c.repo||!c.token){say('Нужен токен GitHub: панель ⋯ → Доступ');cb&&cb(0);return}
var api='https://api.github.com/repos/'+c.owner+'/'+c.repo+'/contents/'+(c.path||'kk-data.json');
var body;try{body=btoa(unescape(encodeURIComponent(payload())))}catch(e){say('Не смог собрать данные');cb&&cb(0);return}
say('Публикую…',9000);
fetch(api,{headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'}}).then(function(r){return r.ok?r.json():null}).then(function(j){
var pl={message:'KK: обновление ТТК и сроков',content:body,branch:c.branch||'main'};if(j&&j.sha)pl.sha=j.sha;
return fetch(api,{method:'PUT',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:JSON.stringify(pl)})}).then(function(r){
if(r&&r.ok){c.base=localSig();c.at=Date.now();SETCFG(c);say('Опубликовано ✅ У всех обновится за 10–15 мин');check();cb&&cb(1)}
else{say('GitHub ответил '+(r?r.status:'ошибкой')+' — проверь токен и права Contents: write',5000);cb&&cb(0)}}).catch(function(){say('Сеть не пустила. Скачай файл и залей вручную',5000);cb&&cb(0)})}
function download(){try{var b=new Blob([payload()],{type:'application/json;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='kk-data.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);document.body.removeChild(a)},900);say('Файл сохранён — залей в репозиторий')}catch(e){say('Браузер не дал скачать')}}
function revert(){say('Возвращаю опубликованную версию…');remote(function(j){if(!j){say('Не смог получить kk-data.json');return}
var s=ST();s.ttk=j.drinks||[];s.shelf=j.shelf||[];s.ph=j.ph||{};W(KEY,s);var c=CFG();c.base=sigOf(s.ttk,s.shelf,s.ph);SETCFG(c);say('Правки отменены');reload()})}
function trash(){return J(TK,[])}
function panelHTML(){var c=CFG(),tr=trash(),h='';
h+='<button class="tksw" data-a="tauto" aria-pressed="'+(c.auto?'true':'false')+'"><span>Публиковать сразу после правки</span><i></i></button>';
h+='<div class="tkrow" style="margin-bottom:8px"><button class="btn sm" data-a="tdl">Скачать файл</button><button class="btn sm dg" data-a="trev">Отменить правки</button><button class="btn sm" data-a="tacc">Доступ</button></div>';
h+='<div class="tksec">корзина · '+tr.length+'</div>';
if(!tr.length)h+='<p class="mu" style="font-size:12px;margin:0">Пусто. Удалённые карты попадают сюда — можно вернуть.</p>';
for(var i=0;i<tr.length;i++)h+='<div class="tktrash"><b>'+esc(tr[i].n)+'</b><button class="btn sm" data-a="tback" data-v="'+i+'">Вернуть</button></div>';
h+='<div class="tksec">опубликовано</div><p class="mu" style="font-size:12px;margin:0">'+ago(c.at)+'</p>';
return h}
function check(){
mount();
var vw=document.getElementById('vw'),tst=document.getElementById('tst');
if(!adm()){bar.className='tkbar';if(vw)vw.style.paddingBottom='';if(tst)tst.style.bottom='';return}
var c=CFG(),cur=localSig(),dirty=c.base?cur!==c.base:false;
bar.className='tkbar on';
document.getElementById('tkdot').className='tkdot'+(dirty?' dirty':'');
document.getElementById('tkst').innerHTML=dirty?'<b>Есть неопубликованные правки</b>Видишь только ты · нажми «Опубликовать»':'<b>Всё опубликовано</b>'+(c.at?'Обновлено '+ago(c.at):'Опубликуй первый раз');
var p=document.getElementById('tkpanel');if(p&&p.className.indexOf('on')>=0)p.innerHTML=panelHTML();
if(vw)vw.style.paddingBottom='calc(var(--tab) + 96px + env(safe-area-inset-bottom))';
if(tst)tst.style.bottom='calc(var(--tab) + 92px + env(safe-area-inset-bottom))'}
function rowsHTML(g){var h='',i;g=g&&g.length?g:[{n:'',u:'мл'}];
for(i=0;i<g.length;i++){var x=g[i];
h+='<div class="irow"><input class="t-n" placeholder="ингредиент" value="'+esc(x.n||'')+'"><input class="t-0" value="'+(x.s!=null?n1(x.s):'')+'"><input class="t-1" value="'+(x.m!=null?n1(x.m):'')+'"><input class="t-2" value="'+(x.l!=null?n1(x.l):'')+'"><input class="t-u" value="'+esc(x.u||'мл')+'"><button data-a="trowx">✕</button></div>'}
return h}
function editor(id){
var s=ST(),arr=s.ttk||[],d=null,i;
for(i=0;i<arr.length;i++)if(arr[i].id===id)d=arr[i];
var isNew=!d;
d=d||{id:'',n:'',c:'classic',v:'',u:'мл',o:{},g:[{n:'',u:'мл'}],labs:{},t:'',note:''};
var o=d.o||{},lb=d.labs||{},h='';
h+='<div class="tkprev" id="tkprev"></div>';
h+='<div class="fl"><label class="lb">Название напитка</label><input id="tN" value="'+esc(d.n)+'" placeholder="Раф халва"></div>';
h+='<div class="g2"><div class="fl"><label class="lb">Категория</label><select id="tC">';
for(i=0;i<CATS.length;i++)h+='<option value="'+CATS[i][0]+'"'+(d.c===CATS[i][0]?' selected':'')+'>'+CATS[i][2]+' '+CATS[i][1]+'</option>';
h+='</select></div><div class="fl"><label class="lb">Ед. выхода</label><input id="tU" value="'+esc(d.u||'мл')+'"></div></div>';
h+='<div class="fl"><label class="lb">Посуда</label><input id="tV" value="'+esc(d.v)+'" placeholder="рокс / кружка 300 мл"></div>';
h+='<div class="tksec">объёмы · название и выход</div><div class="g3" style="margin-bottom:6px">';
for(i=0;i<3;i++)h+='<input id="tL'+i+'" placeholder="'+['0,2','0,3','0,6'][i]+'" value="'+esc(lb[['s','m','l'][i]]||'')+'">';
h+='</div><div class="g3">';
for(i=0;i<3;i++)h+='<input id="tO'+i+'" inputmode="decimal" placeholder="'+['180','330','400'][i]+'" value="'+(o[['s','m','l'][i]]!=null?n1(o[['s','m','l'][i]]):'')+'">';
h+='</div>';
h+='<div class="tksec">состав</div><div class="tkhead"><span>ингредиент</span><span>1</span><span>2</span><span>3</span><span>ед</span><span></span></div>';
h+='<div id="tRows">'+rowsHTML(d.g)+'</div>';
h+='<button class="btn sm bl" data-a="trow" style="margin-top:6px">＋ ингредиент</button>';
h+='<div class="tksec">технология · шаг с новой строки</div><textarea id="tT" style="min-height:110px">'+esc(d.t||'')+'</textarea>';
h+='<div class="tksec">нюанс / предупреждение</div><input id="tNote" value="'+esc(d.note||'')+'" placeholder="Меню Зеленоградска · хранение 48 часов">';
h+='<div class="tkrow" style="margin-top:12px"><button class="btn sm" data-a="tdup" data-v="'+esc(d.id)+'">Дублировать</button>'+(isNew?'':'<button class="btn sm dg" data-a="tdel" data-v="'+esc(d.id)+'">Удалить</button>')+'</div>';
var f='<button class="btn" data-a="back">Отмена</button><button class="btn" data-a="tsave" data-v="'+esc(d.id)+'">Сохранить</button><button class="btn go" data-a="tsavepub" data-v="'+esc(d.id)+'">Сохранить + всем</button>';
ov(isNew?'Новая карта ТТК':'Правка ТТК',h,f);preview()}
function preview(){var p=document.getElementById('tkprev');if(!p)return;
var u=(document.getElementById('tU')||{}).value||'мл',h='',i,any=0;
for(i=0;i<3;i++){var l=(document.getElementById('tL'+i)||{}).value||'',o=(document.getElementById('tO'+i)||{}).value||'';
if(o!==''||l!==''){any=1;h+='<span class="tkpill">'+esc(l||('объём '+(i+1)))+' → '+esc(o||'—')+' '+esc(u)+'</span>'}}
var rows=document.querySelectorAll('#tRows .irow'),n=0;
for(i=0;i<rows.length;i++)if(rows[i].querySelector('.t-n').value.trim())n++;
p.innerHTML=(any?h:'<span class="tkpill">объём не задан</span>')+'<span class="tkpill">ингредиентов: '+n+'</span>'}
function collect(id){
var name=(document.getElementById('tN').value||'').trim();
if(!name){say('Введи название напитка');return null}
var rows=document.querySelectorAll('#tRows .irow'),g=[],i,K=['s','m','l'];
for(i=0;i<rows.length;i++){var r=rows[i],nn=r.querySelector('.t-n').value.trim();if(!nn)continue;
var it={n:nn,u:r.querySelector('.t-u').value.trim()||'мл'};
for(var k=0;k<3;k++){var v=num(r.querySelector('.t-'+k).value);if(v!=null)it[K[k]]=v}
g.push(it)}
if(!g.length){say('Добавь хотя бы один ингредиент');return null}
var o={},lb={};
for(i=0;i<3;i++){var ov2=num(document.getElementById('tO'+i).value),lv=(document.getElementById('tL'+i).value||'').trim();
if(ov2!=null)o[K[i]]=ov2;if(lv)lb[K[i]]=lv}
if(!Object.keys(lb).length)lb.s='стандарт';
var lines=(document.getElementById('tT').value||'').split('\n'),t=[];
for(i=0;i<lines.length;i++){var x=lines[i].trim().replace(/^\d+[.)]\s*/,'');if(x)t.push(x)}
return{id:id||uid(),n:name,c:document.getElementById('tC').value,v:(document.getElementById('tV').value||'').trim()||'—',u:(document.getElementById('tU').value||'').trim()||'мл',o:o,g:g,labs:lb,t:t.join('\n'),note:(document.getElementById('tNote').value||'').trim()}}
function commit(obj,pub){var s=ST(),arr=s.ttk||[],i,f=0;
for(i=0;i<arr.length;i++)if(arr[i].id===obj.id){arr[i]=obj;f=1}
if(!f)arr.push(obj);
s.ttk=arr;if(!W(KEY,s))return;
if(pub||CFG().auto){publish(function(ok){say(ok?'Карта «'+obj.n+'» ушла всем ✅':'Сохранено на телефоне. Опубликуй вручную');reload(900)})}
else{say('Сохранено. Нажми «Опубликовать», чтобы увидели все');reload()}}
function removeCard(id){var s=ST(),arr=s.ttk||[],i,d=null;
for(i=0;i<arr.length;i++)if(arr[i].id===id){d=arr[i];arr.splice(i,1);break}
if(!d){say('Карта не найдена');return}
var tr=trash();tr.unshift(d);tr=tr.slice(0,5);W(TK,tr);
s.ttk=arr;if(!W(KEY,s))return;
if(CFG().auto){publish(function(){reload(900)})}else{say('Удалено. Вернуть можно в панели ⋯ → корзина');reload()}}
function restore(i){var tr=trash(),d=tr[i];if(!d)return;tr.splice(i,1);W(TK,tr);
var s=ST(),arr=s.ttk||[];arr.push(d);s.ttk=arr;W(KEY,s);
if(CFG().auto){publish(function(){reload(900)})}else{say('Карта возвращена');reload()}}
function access(){var c=CFG(),h='';
h+='<div class="nt">Токен живёт только в этом телефоне и уходит только на GitHub. Нужны права <b>Contents: Read and write</b> на репозиторий.</div>';
h+='<div class="g2"><div class="fl"><label class="lb">владелец</label><input id="aO" value="'+esc(c.owner||'')+'"></div><div class="fl"><label class="lb">репозиторий</label><input id="aR" value="'+esc(c.repo||'')+'"></div></div>';
h+='<div class="g2"><div class="fl"><label class="lb">файл</label><input id="aP" value="'+esc(c.path||'kk-data.json')+'"></div><div class="fl"><label class="lb">ветка</label><input id="aB" value="'+esc(c.branch||'main')+'"></div></div>';
h+='<div class="fl"><label class="lb">токен GitHub</label><input id="aT" type="password" value="'+esc(c.token||'')+'" placeholder="ghp_… или github_pat_…"></div>';
ov('Доступ к публикации',h,'<button class="btn" data-a="back">Отмена</button><button class="btn go" data-a="taccsave">Сохранить</button>')}
document.addEventListener('input',function(ev){if(ev.target&&ev.target.closest&&(ev.target.closest('#tRows')||/^t[LOU]/.test(ev.target.id||'')))preview()},true);
document.addEventListener('click',function(ev){
var el=ev.target;while(el&&el!==document&&!(el.getAttribute&&el.getAttribute('data-a')))el=el.parentNode;
if(!el||el===document)return;
var a=el.getAttribute('data-a'),v=el.getAttribute('data-v');
if(a==='dedit'||a==='dnew'){if(!adm())return;ev.stopPropagation();ev.preventDefault();editor(a==='dnew'?'':v);return}
if(a==='ddel'){if(!adm())return;ev.stopPropagation();ev.preventDefault();removeCard(v);return}
if(a==='trow'){ev.stopPropagation();ev.preventDefault();var c=document.getElementById('tRows');if(c){var w=document.createElement('div');w.innerHTML=rowsHTML([{n:'',u:'мл'}]);c.appendChild(w.firstChild);preview()}return}
if(a==='trowx'){ev.stopPropagation();ev.preventDefault();var r=el.parentNode;if(r&&r.parentNode&&document.querySelectorAll('#tRows .irow').length>1)r.parentNode.removeChild(r);else{var ins=r.querySelectorAll('input');for(var q=0;q<ins.length;q++)ins[q].value=q===4?'мл':''}preview();return}
if(a==='tsave'||a==='tsavepub'){ev.stopPropagation();ev.preventDefault();if(!adm()){say('Только администратор');return}
var o=collect(v);if(!o)return;commit(o,a==='tsavepub');return}
if(a==='tdup'){ev.stopPropagation();ev.preventDefault();if(!adm())return;var o2=collect(v);if(!o2)return;o2.id=uid();o2.n=o2.n+' (копия)';commit(o2,false);return}
if(a==='tdel'){ev.stopPropagation();ev.preventDefault();if(!adm())return;
var F=document.getElementById('ovf');F.innerHTML='<button class="btn" data-a="back">Не удалять</button><button class="btn dg" data-a="tdely" data-v="'+esc(v)+'">Точно удалить</button>';return}
if(a==='tdely'){ev.stopPropagation();ev.preventDefault();if(!adm())return;removeCard(v);return}
if(a==='tback'){ev.stopPropagation();ev.preventDefault();if(!adm())return;restore(parseInt(v,10));return}
if(a==='tpub'){ev.stopPropagation();ev.preventDefault();if(!adm()){say('Только администратор');return}publish();return}
if(a==='tmore'){ev.stopPropagation();ev.preventDefault();var p=document.getElementById('tkpanel');if(!p)return;
var on=p.className.indexOf('on')>=0;p.className=on?'tkpanel':'tkpanel on';if(!on)p.innerHTML=panelHTML();return}
if(a==='tauto'){ev.stopPropagation();ev.preventDefault();var c2=CFG();c2.auto=c2.auto?0:1;SETCFG(c2);el.setAttribute('aria-pressed',c2.auto?'true':'false');say(c2.auto?'Автопубликация включена':'Автопубликация выключена');return}
if(a==='tdl'){ev.stopPropagation();ev.preventDefault();download();return}
if(a==='trev'){ev.stopPropagation();ev.preventDefault();if(!adm())return;revert();return}
if(a==='tacc'){ev.stopPropagation();ev.preventDefault();if(!adm())return;access();return}
if(a==='taccsave'){ev.stopPropagation();ev.preventDefault();var c3=CFG();
c3.owner=document.getElementById('aO').value.trim();c3.repo=document.getElementById('aR').value.trim();
c3.path=document.getElementById('aP').value.trim()||'kk-data.json';c3.branch=document.getElementById('aB').value.trim()||'main';
c3.token=document.getElementById('aT').value.trim();SETCFG(c3);closeOv();say('Доступ сохранён');check();return}
},true);
mount();
remote(function(j){var c=CFG();if(j){c.base=sigOf(j.drinks,j.shelf,j.ph);SETCFG(c)}check()});
setTimeout(check,600);setTimeout(check,2200);
setInterval(check,4000);
})();
