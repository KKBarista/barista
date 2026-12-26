/* Круассан · График смен (показывает и текущую, и следующую смену) */
(function(){
"use strict";
var DOC='1nG8hP3xTNZUofbfEjB06dJ0Iu8aHVPRqWHUZ1lAVn7Q';
var BASE='https://docs.google.com/spreadsheets/d/'+DOC;
var SK='kkshift',CK='kkshiftcfg';
var MON=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
var MONN=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
var DOW=['вс','пн','вт','ср','чт','пт','сб'];
var TIME=/^\d{1,2}[:.]\d{2}$/;
var TR={'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'};

function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function W(k,v){try{localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){return 0}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function norm(s){return String(s==null?'':s).toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function lat(s){s=String(s||'').toLowerCase();var o='',i;for(i=0;i<s.length;i++)o+=(TR[s[i]]!==undefined?TR[s[i]]:s[i]);return o.replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function num(v){if(v==null)return null;var s=String(v).replace(/\s/g,'').replace(',','.');if(s==='')return null;var n=parseFloat(s);return isNaN(n)?null:n}
function nt(s){var m=String(s||'').trim().replace('.',':').match(/^(\d{1,2}):(\d{2})$/);return m?((m[1].length<2?'0':'')+m[1]+':'+m[2]):String(s||'')}
function mins(t){var m=String(t||'').match(/^(\d{1,2}):(\d{2})$/);return m?(+m[1])*60+(+m[2]):null}
function hh(str){var x=5381,i;for(i=0;i<str.length;i++)x=((x*33)^str.charCodeAt(i))>>>0;return x}
function say(t,ms){var x=document.getElementById('tst');if(!x)return;x.innerHTML=t;x.className='on';clearTimeout(say._t);say._t=setTimeout(function(){x.className=''},ms||3500)}
function ago(t){if(!t)return 'ещё не загружалось';var s=(Date.now()-t)/1000;if(s<60)return 'только что';if(s<3600)return Math.floor(s/60)+' мин назад';if(s<86400)return Math.floor(s/3600)+' ч назад';return Math.floor(s/86400)+' д назад'}
function cfg(){var c=J(CK,{});return{iv:c.iv||5,view:c.view||'',loc:c.loc||'все',q:c.q||'',sort:c.sort||'name',fl:c.fl==null?1:c.fl,me:c.me||'',only:c.only||0,newOnly:c.newOnly||0,sheet:c.sheet||'',links:c.links||[]}}
function setCfg(k,v){var c=cfg();c[k]=v;W(CK,c)}
function monthOf(t){t=norm(t);var i;for(i=0;i<12;i++)if(t.indexOf(MON[i])>=0){var y=String(t).match(/(20\d{2}|\b\d{2})\b/);return{m:i,y:y?(y[1].length===4?+y[1]:2000+ +y[1]):(new Date()).getFullYear()}}return null}
function rowsOf(t){t=String(t||'').replace(/\r/g,'');var out=[],row=[],cur='',q=false,i,c;
for(i=0;i<t.length;i++){c=t.charAt(i);
if(q){if(c==='"'){if(t.charAt(i+1)==='"'){cur+='"';i++}else q=false}else cur+=c}
else{if(c==='"')q=true;else if(c===','){row.push(cur);cur=''}else if(c==='\n'){row.push(cur);out.push(row);row=[];cur=''}else cur+=c}}
if(cur!==''||row.length){row.push(cur);out.push(row)}return out}

function parseSheet(rows,title){
var hi=-1,i,j,d;
for(i=0;i<rows.length&&i<15;i++)if(String(rows[i][0]||'').trim().toLowerCase().indexOf('объект')===0){hi=i;break}
if(hi<0)for(i=0;i<rows.length&&i<15;i++){var c=0;for(j=1;j<rows[i].length;j++){var v0=String(rows[i][j]||'').trim();if(/^\d{1,2}$/.test(v0)&&+v0>=1&&+v0<=31)c++}if(c>=12){hi=i;break}}
if(hi<0)return null;
var col={},maxd=0;
for(j=1;j<rows[hi].length;j++){var v=String(rows[hi][j]||'').trim();if(/^\d{1,2}$/.test(v)&&+v>=1&&+v<=31){col[+v]=j;if(+v>maxd)maxd=+v}}
if(!maxd)return null;
var my=monthOf(title),days=[];
for(i=1;i<=maxd;i++){var dt=my?new Date(my.y,my.m,i):null,dw=dt?dt.getDay():-1;days.push({d:i,dow:dw,we:dw===0||dw===6})}
var locs=[],people=[],loc='',cur=null;
for(i=hi+1;i<rows.length;i++){
var r=rows[i],name=String(r[0]||'').trim(),c1=String(r[1]||'').trim(),rest=false;
for(j=1;j<r.length;j++)if(String(r[j]||'').trim()){rest=true;break}
if(!name){if(cur)for(d in col){var hv=num(r[col[d]]);if(hv!=null&&cur.days[d])cur.days[d].h=hv}continue}
if(!rest){loc=name;if(locs.indexOf(loc)<0)locs.push(loc);cur=null;continue}
var p={id:'p'+people.length,name:name,loc:loc||'—',total:num(c1),fl:/фриланс/i.test(name),days:{}};
for(d in col){var sc=col[d],s=String(r[sc]||'').trim(),e=String(r[sc+1]||'').trim();
if(!s&&!e)continue;
if(TIME.test(s))p.days[d]={s:nt(s),e:TIME.test(e)?nt(e):'',h:null};
else p.days[d]={s:'',e:'',h:null,label:(s||e).toUpperCase()}}
people.push(p);cur=p}
for(i=0;i<people.length;i++){var p2=people[i],sum=0,cnt=0;
for(d in p2.days){var x=p2.days[d];
if(x.s){var a=mins(x.s),b=mins(x.e);if(a!=null&&b!=null){if(b<=a)b+=1440;if(x.h==null)x.h=Math.round((b-a)/60*10)/10}cnt++}
if(x.h)sum+=x.h}
p2.sum=Math.round(sum*10)/10;p2.cnt=cnt;if(p2.total==null)p2.total=p2.sum;p2.key=norm(p2.name);p2.lat=lat(p2.name)}
if(!people.length)return null;
return{title:title,my:my,maxd:maxd,days:days,locs:locs,people:people}}

function fetchText(url,cb){var done=false,to=setTimeout(function(){if(!done){done=true;cb(null)}},14000);
function fin(t){if(done)return;done=true;clearTimeout(to);cb(t)}
fetch(url,{cache:'no-store'}).then(function(r){return r.ok?r.text():null}).then(function(t){
if(t&&t.charAt(0)!=='<'&&t.length>60){fin(t);return}throw 0}).catch(function(){
fetch('https://api.allorigins.win/raw?url='+encodeURIComponent(url)).then(function(r){return r.ok?r.text():null}).then(function(t){
if(t&&t.charAt(0)!=='<'){fin(t);return}throw 0}).catch(function(){
fetch('https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(url)).then(function(r){return r.ok?r.text():null}).then(function(t){fin(t&&t.charAt(0)!=='<'?t:null)}).catch(function(){fin(null)})})})}

function urlGid(g){return BASE+'/gviz/tq?tqx=out:csv&gid='+g+'&_='+Date.now()}
function urlName(n){return BASE+'/gviz/tq?tqx=out:csv&sheet='+encodeURIComponent(n)+'&_='+Date.now()}
function urlFirst(){return BASE+'/gviz/tq?tqx=out:csv&_='+Date.now()}
function parseLinks(txt){var out=[],ls=String(txt||'').split('\n'),i;
for(i=0;i<ls.length;i++){var s=ls[i].trim();if(!s)continue;
var g=s.match(/gid=(\d+)/)||s.match(/^(\d{1,12})\b/);if(!g)continue;
var nm=s.replace(/gid=\d+/,'').replace(/^https?:\S+/,'').replace(/^\d{1,12}/,'').replace(/[#&?]/g,' ').trim();
out.push({gid:g[1],name:nm||('Лист '+g[1])})}
var seen={},res=[];for(i=0;i<out.length;i++)if(!seen[out[i].gid]){seen[out[i].gid]=1;res.push(out[i])}
return res}

function discover(cb){
fetchText(BASE+'/htmlview',function(t){
var list=[],seen={},m;
if(t){var pats=[/id="sheet-button-(\d+)"[^>]*>\s*(?:<a[^>]*>)?([^<]{1,40})</g,/gid=(\d+)[^>]{0,40}>([^<]{1,40})</g];
pats.forEach(function(re,idx){while((m=re.exec(t))){
var gid=idx===0?m[1]:m[1],nm=(idx===0?m[2]:m[2]).replace(/&nbsp;/g,' ').trim();
if(gid&&nm&&!seen[gid]){seen[gid]=1;list.push({gid:gid,name:nm})}}})}
if(list.length){cb(list.slice(0,6));return}
cb(null)})}

var DATA=J(SK,{sheets:[],at:0,list:[],disc:0,fresh:[]});
/* Дефолтные листы графика */
if(!DATA.list||!DATA.list.length){
  DATA.list=[
    {name:'Декабрь 26'},
    {name:'Январь 27'}
  ];
  W(SK,DATA);
}
var busy=false,active=false,el=null,note='';

function curSheet(){var c=cfg(),i;if(!DATA.sheets.length)return null;
for(i=0;i<DATA.sheets.length;i++)if(DATA.sheets[i].title===c.sheet)return DATA.sheets[i];
var n=new Date();for(i=0;i<DATA.sheets.length;i++){var my=DATA.sheets[i].my;if(my&&my.m===n.getMonth()&&my.y===n.getFullYear())return DATA.sheets[i]}
return DATA.sheets[DATA.sheets.length-1]||DATA.sheets[0]}

function accept(got,title,hashes,t){
var p=parseSheet(rowsOf(t),title);if(!p)return false;
var h=hh(t.replace(/\s+/g,''));if(hashes[h])return false;hashes[h]=1;got.push(p);return true}

function load(manual){
if(busy)return;busy=true;note='';status();
var c=cfg(),hashes={},got=[];
function finish(){
if(got.length){
got.sort(function(a,b){var x=a.my||{y:0,m:0},y=b.my||{y:0,m:0};return(x.y*12+x.m)-(y.y*12+y.m)});
var old={},i,j,fresh=[];
for(i=0;i<DATA.sheets.length;i++)for(j=0;j<DATA.sheets[i].people.length;j++)old[DATA.sheets[i].people[j].key]=1;
for(i=0;i<got.length;i++)for(j=0;j<got[i].people.length;j++){var pp=got[i].people[j];if(!pp.fl&&!old[pp.key]&&fresh.indexOf(pp.name)<0)fresh.push(pp.name)}
DATA.sheets=got;DATA.at=Date.now();DATA.fresh=Object.keys(old).length?fresh:[];W(SK,DATA);
if(DATA.fresh.length)say('Новые имена: '+DATA.fresh.slice(0,3).join(', '),5000)}
busy=false;if(active)render();status();
if(manual)say(got.length?'Загружено листов: '+got.length:'Не удалось прочитать листы',5000)}

if(c.links&&c.links.length){var left=c.links.length;
c.links.forEach(function(s){fetchText(urlGid(s.gid),function(t){if(t)accept(got,s.name,hashes,t);if(--left===0)finish()})});return}
if(DATA.list&&DATA.list.length&&!manual&&Date.now()-(DATA.disc||0)<216e5){
var l=DATA.list,left2=l.length;
l.forEach(function(s){fetchText(s.gid?urlGid(s.gid):urlName(s.name),function(t){if(t)accept(got,s.name,hashes,t);if(--left2===0)finish()})});return}
discover(function(list){
if(list){DATA.list=list;DATA.disc=Date.now();W(SK,DATA);
var left3=list.length;list.forEach(function(s){fetchText(urlGid(s.gid),function(t){if(t)accept(got,s.name,hashes,t);if(--left3===0)finish()})});return}
fetchText(urlFirst(),function(t0){
var h0=t0?hh(t0.replace(/\s+/g,'')):0,claimed=false,cand=probeList(),left4=cand.length;
if(!t0){finish();return}
cand.forEach(function(s){fetchText(urlName(s.name),function(t){
if(t){var h=hh(t.replace(/\s+/g,''));
if(h===h0){if(!claimed){claimed=true;accept(got,s.name,hashes,t)}}
else accept(got,s.name,hashes,t)}
if(--left4===0){if(!got.length)accept(got,'График',hashes,t0);
DATA.list=got.map(function(g){return{name:g.title}});DATA.disc=Date.now();W(SK,DATA);
note='Имена вкладок не читаются — откройте «Листы».';finish()}})})})})}

function probeList(){var out=[],n=new Date(),order=[0,1,-1,2],i;
for(i=0;i<order.length;i++){var d=new Date(n.getFullYear(),n.getMonth()+order[i],1);
out.push({name:MONN[d.getMonth()]+' '+String(d.getFullYear()).slice(2)});
out.push({name:MONN[d.getMonth()]+' '+d.getFullYear()})}return out}

function status(){var x=document.getElementById('shst');if(x)x.innerHTML=busy?'читаю…':(DATA.at?'обновлено '+ago(DATA.at):'нет данных')}
var CSS='.sh-wrap{display:flex;flex-direction:column;gap:10px}'
+'.sh-ctl{background:linear-gradient(150deg,var(--s2),var(--s1));border:1px solid var(--ln);border-radius:16px;padding:11px}'
+'.sh-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}'
+'.sh-line:last-child{margin-bottom:0}'
+'.sh-meta{font:9.5px var(--mo);color:var(--di);flex:1;min-width:90px}'
+'.sh-grid{overflow:auto;border:1px solid var(--ln);border-radius:14px;background:var(--s1);max-height:70vh;-webkit-overflow-scrolling:touch;scroll-behavior:smooth}'
+'.sh-t{border-collapse:separate;border-spacing:0;font:11px var(--bd);width:max-content;min-width:100%}'
+'.sh-t thead th{position:sticky;top:0;z-index:10;background:var(--s2);border-bottom:2px solid var(--ln2);padding:8px 4px;font:9.5px var(--mo);color:var(--mu);text-align:center;min-width:52px;box-shadow:0 2px 4px -2px rgba(0,0,0,.3)}'
+'.sh-t thead th.we{color:var(--go)}'
+'.sh-t thead th.tod{background:var(--tA16);color:var(--go)}'
+'.sh-t thead th.nm{position:sticky;left:0;top:0;z-index:20;background:var(--s2);border-right:2px solid var(--ln2);text-align:left;padding:8px 9px;min-width:132px;max-width:132px;box-shadow:4px 2px 8px -3px rgba(0,0,0,.4)}'
+'.sh-t .nm{position:sticky;left:0;z-index:15;background:var(--s2);border-right:2px solid var(--ln2);text-align:left;padding:8px 9px;min-width:132px;max-width:132px;box-shadow:4px 0 8px -3px rgba(0,0,0,.35)}'
+'.sh-t .nm b{display:block;font:600 12px var(--bd);color:var(--tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'.sh-t .nm span{display:block;font:9px var(--mo);color:var(--di);margin-top:2px}'
+'.sh-loc td{background:var(--s3);color:var(--go);font:700 10px var(--mo);letter-spacing:.1em;text-transform:uppercase;padding:8px 9px;position:sticky;left:0;z-index:5;box-shadow:4px 0 8px -3px rgba(0,0,0,.3);text-align:left}'
+'.sh-cell{margin:3px;border-radius:8px;padding:4px 3px;text-align:center;border:1px solid var(--ln);background:var(--s2);cursor:pointer}'
+'.sh-cell b{display:block;font:9.5px var(--mo);color:var(--tx)}'
+'.sh-cell i{display:block;font:9.5px var(--mo);color:var(--mu);font-style:normal}'
+'.sh-cell u{display:block;font:8px var(--mo);color:var(--di);text-decoration:none;margin-top:1px}'
+'.sh-cell.long{background:var(--tA12);border-color:var(--ln2)}'
+'.sh-cell.mid{background:var(--oA12);border-color:var(--ok)}'
+'.sh-cell.short{background:rgba(127,169,208,.14);border-color:var(--in)}'
+'.sh-cell.mark{background:var(--bA12);border-color:var(--bad)}'
+'.sh-cell.now{box-shadow:0 0 0 2px var(--go)}'
+'.sh-off{text-align:center;color:var(--di);font:11px var(--mo);padding:9px 0}'
+'.sh-t td.tod{background:var(--tA08)}.sh-t td.we{background:rgba(0,0,0,.12)}'
+'.sh-leg{display:flex;gap:8px;flex-wrap:wrap;font:9.5px var(--mo);color:var(--di);align-items:center}'
+'.sh-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px}'
+'.sh-p{display:flex;gap:10px;align-items:center;padding:10px;border-radius:14px;border:1px solid var(--ln);background:linear-gradient(150deg,var(--s2),var(--s1));cursor:pointer;margin-bottom:7px}'
+'.sh-p .av{width:36px;height:36px;flex:none;border-radius:12px;display:flex;align-items:center;justify-content:center;font:700 12px var(--bd);background:var(--tA12);color:var(--go)}'
+'.sh-p b{display:block;font-size:13.5px}.sh-p span{display:block;font:9.5px var(--mo);color:var(--di);margin-top:2px}'
+'.sh-p .rt{margin-left:auto;text-align:right;flex:none}.sh-p .rt b{font:13px var(--mo);color:var(--go)}'
+'.sh-day{display:flex;gap:9px;align-items:center;padding:8px 0;border-bottom:1px dashed var(--ln);font-size:12.5px}'
+'.sh-day .dd{width:52px;flex:none;font:10px var(--mo);color:var(--go)}'
+'.sh-day .tt{flex:1;font:12px var(--mo);color:var(--tx)}.sh-day .hh{font:10px var(--mo);color:var(--di)}'
+'.sh-now{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--ok);margin-right:5px;animation:shp 1.5s infinite}'
+'@keyframes shp{0%,100%{box-shadow:0 0 0 0 var(--oA14)}50%{box-shadow:0 0 0 6px transparent}}'
+'.sh-hl{background:var(--tA34);border-radius:3px}'
+'.sh-me{background:linear-gradient(120deg,var(--tA16),var(--s1));border:1px solid var(--ln2);border-radius:16px;padding:12px;margin-bottom:12px}'
+'.sh-big{font:26px var(--mo);color:var(--go);line-height:1.1}'
+'.sh-next{margin-top:10px;padding-top:10px;border-top:1px dashed var(--ln)}'
+'.sh-empty{text-align:center;padding:26px 14px;color:var(--di);border:1px dashed var(--ln2);border-radius:14px;font-size:12.5px}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

function ini(n){var p=String(n).split(/\s+/);return((p[0]||'')[0]||'')+((p[1]||'')[0]||'')}
function matchQ(p,q){if(!q)return true;var a=norm(q).split(' ').filter(Boolean),i,hay=p.key+' '+p.lat+' '+norm(p.loc);
for(i=0;i<a.length;i++)if(hay.indexOf(a[i])<0)return false;return true}
function hl(t,q){if(!q)return esc(t);var a=norm(q).split(' ').filter(Boolean),o=esc(t),i;
for(i=0;i<a.length;i++){if(a[i].length<2)continue;o=o.replace(new RegExp('('+a[i].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<span class="sh-hl">$1</span>')}return o}
function filtered(s){var c=cfg(),o=[],i;
for(i=0;i<s.people.length;i++){var p=s.people[i];
if(c.loc!=='все'&&p.loc!==c.loc)continue;if(!c.fl&&p.fl)continue;
if(c.only&&c.me&&norm(p.name)!==norm(c.me))continue;
if(c.newOnly&&DATA.fresh.indexOf(p.name)<0)continue;
if(!matchQ(p,c.q))continue;o.push(p)}
if(c.sort==='name')o.sort(function(a,b){return a.name.localeCompare(b.name,'ru')});
if(c.sort==='hours')o.sort(function(a,b){return(b.total||0)-(a.total||0)});
if(c.sort==='shifts')o.sort(function(a,b){return b.cnt-a.cnt});return o}
function cls(x){if(!x)return'';if(x.label)return'mark';var h=x.h||0;return h>=12?'long':h>=8?'mid':'short'}
function txt(x){if(!x)return'—';return x.label||x.s+(x.e?'–'+x.e:'')}
function defView(){return window.innerWidth<760?'week':'month'}

function controls(s){var c=cfg(),h='',i,v=c.view||defView();
h+='<div class="sh-ctl"><div class="srch" style="margin-bottom:8px"><span class="ic">⌕</span><input id="shq" type="search" placeholder="Имя или фамилия…" value="'+esc(c.q)+'" autocomplete="off">'+(c.q?'<button class="cl" type="button" data-sh="clr">✕</button>':'')+'</div>';
h+='<div class="chips" style="padding-bottom:6px"><button type="button" class="ch'+(c.loc==='все'?' on':'')+'" data-sh="loc" data-v="все">все точки<i>'+s.people.length+'</i></button>';
for(i=0;i<s.locs.length;i++){var n=0,j;for(j=0;j<s.people.length;j++)if(s.people[j].loc===s.locs[i])n++;
h+='<button type="button" class="ch'+(c.loc===s.locs[i]?' on':'')+'" data-sh="loc" data-v="'+esc(s.locs[i])+'">'+esc(s.locs[i].replace(/\s*\(.*?\)\s*/,''))+'<i>'+n+'</i></button>'}
h+='</div><div class="sh-line"><div class="seg" style="flex:1;min-width:210px">';
[['week','Неделя'],['month','Месяц'],['today','Сегодня'],['people','Люди']].forEach(function(x){h+='<button type="button" data-sh="view" data-v="'+x[0]+'"'+(v===x[0]?' class="on"':'')+'>'+x[1]+'</button>'});
h+='</div></div><div class="sh-line"><select id="shsheet" style="flex:1;min-width:120px">';
for(i=0;i<DATA.sheets.length;i++)h+='<option'+(DATA.sheets[i].title===s.title?' selected':'')+'>'+esc(DATA.sheets[i].title)+'</option>';
h+='</select><select id="shsort" style="flex:1;min-width:110px"><option value="name"'+(c.sort==='name'?' selected':'')+'>по имени</option><option value="hours"'+(c.sort==='hours'?' selected':'')+'>по часам</option><option value="shifts"'+(c.sort==='shifts'?' selected':'')+'>по сменам</option></select></div>';
h+='<div class="sh-line"><button type="button" class="btn sm'+(c.only?' go':'')+'" data-sh="only">только я</button><button type="button" class="btn sm'+(c.fl?'':' dg')+'" data-sh="fl">фриланс '+(c.fl?'вкл':'выкл')+'</button>'+(DATA.fresh.length?'<button type="button" class="btn sm'+(c.newOnly?' go':'')+'" data-sh="new">новые '+DATA.fresh.length+'</button>':'')+'<button type="button" class="btn sm" data-sh="links">листы</button><button type="button" class="btn sm" data-sh="refresh">↻</button></div>';
h+='<div class="sh-line"><span class="sh-meta" id="shst">'+(busy?'читаю…':'обновлено '+ago(DATA.at))+'</span><span class="sh-meta" style="text-align:right">авто '+c.iv+' мин</span><select id="shiv" style="max-width:92px"><option value="1"'+(c.iv===1?' selected':'')+'>1 мин</option><option value="5"'+(c.iv===5?' selected':'')+'>5 мин</option><option value="15"'+(c.iv===15?' selected':'')+'>15 мин</option></select></div>';
if(note)h+='<div class="nt" style="margin:8px 0 0">'+esc(note)+'</div>';
return h+'</div>'}

/* ИЩЕМ ДВЕ СМЕНЫ: текущую (если идёт прямо сейчас) и следующую (после неё) */
function meCard(s){
var c=cfg();if(!c.me)return '';
var i,p=null;
for(i=0;i<s.people.length;i++)if(norm(s.people[i].name)===norm(c.me))p=s.people[i];
if(!p)return '';

var now=new Date();
var curY=now.getFullYear(),curM=now.getMonth(),curD=now.getDate();
var curMins=now.getHours()*60+now.getMinutes();
var todayStart=new Date(curY,curM,curD);

/* Собираем все будущие смены по всем листам в порядке дат */
var allShifts=[];
for(var si=0;si<DATA.sheets.length;si++){
  var sheet=DATA.sheets[si];
  if(!sheet||!sheet.my)continue;
  var personInSheet=null;
  for(var pi=0;pi<sheet.people.length;pi++){
    if(norm(sheet.people[pi].name)===norm(c.me)){personInSheet=sheet.people[pi];break}
  }
  if(!personInSheet)continue;
  var y=sheet.my.y,m=sheet.my.m;
  for(var d=1;d<=sheet.maxd;d++){
    var shift=personInSheet.days[d];
    if(!shift||!shift.s)continue;
    var shiftDate=new Date(y,m,d);
    if(shiftDate<todayStart)continue;
    /* Если сегодня — пропускаем только если смена уже закончилась */
    var isToday=(y===curY&&m===curM&&d===curD);
    if(isToday&&shift.e){
      var endM=mins(shift.e);
      if(endM!==null&&curMins>=endM)continue;
    }
    allShifts.push({date:shiftDate,y:y,m:m,d:d,shift:shift,isToday:isToday});
  }
}
/* Сортируем по дате */
allShifts.sort(function(a,b){return a.date-b.date});

var currentShift=null,nextShift=null;
if(allShifts.length>0){
  var first=allShifts[0];
  if(first.isToday){
    /* Проверяем, идёт ли смена прямо сейчас */
    var startM=mins(first.shift.s),endM=mins(first.shift.e);
    if(startM!==null&&endM!==null){
      var e=endM;if(e<startM)e+=1440;
      if(curMins>=startM&&curMins<=e)currentShift=first;
    }
    if(currentShift&&allShifts.length>1)nextShift=allShifts[1];
    else if(!currentShift)nextShift=first;
  }else{
    nextShift=first;
  }
}

function shiftLbl(sh){
  if(!sh)return '';
  var daysDiff=Math.round((sh.date-todayStart)/(1000*60*60*24));
  if(sh.isToday)return 'сегодня';
  if(daysDiff===1)return 'завтра';
  if(daysDiff>1)return 'через '+daysDiff+' дн';
  return sh.d+' '+MONN[sh.m];
}

var h='<div class="sh-me"><div class="sh-line" style="margin:0 0 6px"><b>'+esc(p.name)+'</b><span class="pill go">'+esc(p.loc.replace(/\s*\(.*?\)\s*/,''))+'</span></div>';

if(currentShift){
  h+='<div class="sh-big">'+esc(txt(currentShift.shift))+'</div>';
  h+='<div class="sh-meta"><span class="sh-now"></span>сейчас на смене · '+esc(shiftLbl(currentShift))+'</div>';
}

if(nextShift){
  h+='<div class="sh-next"><div class="sh-meta">следующая смена · '+esc(shiftLbl(nextShift))+'</div>';
  h+='<div style="font:17px var(--mo);color:var(--tx)">'+esc(txt(nextShift.shift))+'</div></div>';
}

if(!currentShift&&!nextShift)h+='<div class="sh-meta">смен не найдено</div>';

h+='<div class="sh-line" style="margin:8px 0 0"><span class="sh-meta">'+p.cnt+' смен · '+(p.total||0)+' ч</span><button type="button" class="btn sm" data-sh="unpin">это не я</button></div></div>';
return h}

function grid(s,week){var c=cfg(),list=filtered(s),td=todayD(),h='',i,d,from=1,to=s.maxd;
if(week){var a=td||1;from=Math.max(1,a-3);to=Math.min(s.maxd,from+6);from=Math.max(1,to-6)}
h+='<div class="sh-grid"><table class="sh-t"><thead><tr><th class="nm">сотрудник</th>';
for(d=from;d<=to;d++){var dy=s.days[d-1];h+='<th class="'+(dy.we?'we ':'')+(d===td?'tod':'')+'">'+d+'<br>'+(dy.dow>=0?DOW[dy.dow]:'')+'</th>'}
h+='</tr></thead><tbody>';
if(!list.length)h+='<tr><td class="nm">никого</td><td colspan="'+(to-from+1)+'"><div class="sh-empty">По фильтру никого нет</div></td></tr>';
var last='';
for(i=0;i<list.length;i++){var p=list[i];
if(c.loc==='все'&&p.loc!==last){last=p.loc;h+='<tr class="sh-loc"><td colspan="'+(to-from+2)+'">'+esc(p.loc)+'</td></tr>'}
h+='<tr><td class="nm" data-sh="person" data-v="'+esc(p.id)+'"><b>'+hl(p.name,c.q)+'</b><span>'+(p.total||0)+' ч · '+p.cnt+' см</span></td>';
for(d=from;d<=to;d++){var x=p.days[d],dy2=s.days[d-1];
h+='<td class="'+(dy2.we?'we ':'')+(d===td?'tod':'')+'">';
h+=x?'<div class="sh-cell '+cls(x)+'" data-sh="person" data-v="'+esc(p.id)+'"><b>'+esc(x.label||x.s)+'</b>'+(x.label?'':'<i>'+esc(x.e||'')+'</i><u>'+(x.h||0)+'ч</u>')+'</div>':'<div class="sh-off">·</div>';
h+='</td>'}h+='</tr>'}
return h+'</tbody></table></div><div class="sh-leg" style="margin-top:8px"><span><i style="background:var(--go)"></i>12ч+</span><span><i style="background:var(--ok)"></i>8–11ч</span><span><i style="background:var(--in)"></i>до 8ч</span><span><i style="background:var(--bad)"></i>отметка</span></div>'}

function todayD(){var s=curSheet(),n=new Date();if(!s||!s.my)return 0;return(s.my.m===n.getMonth()&&s.my.y===n.getFullYear())?n.getDate():0}

function todayView(s){var td=todayD(),list=filtered(s),h='',i;if(!td)return'<div class="sh-empty">В листе «'+esc(s.title)+'» нет сегодняшнего числа.</div>';
var by={},any=0;for(i=0;i<list.length;i++){var p=list[i],x=p.days[td];if(!x||(!x.s&&!x.label))continue;(by[p.loc]=by[p.loc]||[]).push(p);any++}
h+='<div class="cd"><p class="k">сегодня · '+td+' '+esc(s.title)+'</p>';
if(!any)h+='<p class="mu" style="font-size:12.5px;margin:0">По фильтру сегодня никто не работает.</p>';
for(var L in by){h+='<div class="sec" style="margin:12px 0 6px"><h2 style="font-size:14px">'+esc(L.replace(/\s*\(.*?\)\s*/,''))+'</h2><span>'+by[L].length+'</span></div>';
for(i=0;i<by[L].length;i++){var pp=by[L][i],xx=pp.days[td];
h+='<div class="sh-p" data-sh="person" data-v="'+esc(pp.id)+'"><span class="av">'+esc(ini(pp.name))+'</span><span style="flex:1;min-width:0"><b>'+hl(pp.name,cfg().q)+'</b><span>'+(xx.h||0)+' ч</span></span><span class="rt"><b>'+esc(txt(xx))+'</b><span>смена</span></span></div>'}}
return h+'</div>'}

function peopleView(s){var list=filtered(s),c=cfg(),h='<div class="sec" style="margin-top:4px"><h2>Люди</h2><span>'+list.length+' из '+s.people.length+'</span></div>',i;
if(!list.length)return h+'<div class="sh-empty">Никого не нашёл. Попробуй короче: «ром», «зар».</div>';
for(i=0;i<list.length;i++){var p=list[i],td=todayD(),x=td?p.days[td]:null;
h+='<div class="sh-p" data-sh="person" data-v="'+esc(p.id)+'"><span class="av">'+esc(ini(p.name))+'</span><span style="flex:1;min-width:0"><b>'+hl(p.name,c.q)+(DATA.fresh.indexOf(p.name)>=0?' <span class="pill go">new</span>':'')+'</b><span>'+esc(p.loc.replace(/\s*\(.*?\)\s*/,''))+(x&&x.s?' · сегодня '+esc(txt(x)):'')+'</span></span><span class="rt"><b>'+(p.total||0)+'</b><span>ч · '+p.cnt+' см</span></span></div>'}
return h}

function render(){if(!el)return;var s=curSheet();
if(!s){el.innerHTML='<div class="sh-ctl"><p class="k">график смен</p><div class="sh-empty">'+(busy?'Читаю таблицу…':'Листы не прочитались.')+'<br><br><button type="button" class="btn sm go" data-sh="links">Указать листы</button> <button type="button" class="btn sm" data-sh="refresh">↻ ещё раз</button></div></div>';return}
var v=cfg().view||defView(),h='<div class="sh-wrap">'+controls(s)+meCard(s);
if(v==='month')h+=grid(s,false);
else if(v==='week')h+=grid(s,true);
else if(v==='today')h+=todayView(s);
else h+=peopleView(s);
el.innerHTML=h+'</div>';
var q=document.getElementById('shq');if(q)q.oninput=function(){var p=this.selectionStart;setCfg('q',this.value);render();var n=document.getElementById('shq');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}};
var a=document.getElementById('shsheet');if(a)a.onchange=function(){setCfg('sheet',this.value);render()};
var b=document.getElementById('shsort');if(b)b.onchange=function(){setCfg('sort',this.value);render()};
var c=document.getElementById('shiv');if(c)c.onchange=function(){setCfg('iv',+this.value);timer();render()}}

function person(id){var s=curSheet(),p=null,i;if(!s)return;
for(i=0;i<s.people.length;i++)if(s.people[i].id===id)p=s.people[i];if(!p)return;
var td=todayD(),h='<div class="cd"><p class="k">'+esc(p.loc)+'</p><h2 style="font-family:var(--dp);font-size:21px;margin:0 0 7px">'+esc(p.name)+'</h2><span class="pill go">'+(p.total||0)+' ч</span><span class="pill">'+p.cnt+' смен</span>'+(p.fl?'<span class="pill">фриланс</span>':'')+'</div><div class="cd"><p class="k">смены · '+esc(s.title)+'</p>',any=0;
for(i=1;i<=s.maxd;i++){var x=p.days[i];if(!x)continue;any++;var dy=s.days[i-1];
h+='<div class="sh-day"><span class="dd">'+i+' '+(dy.dow>=0?DOW[dy.dow]:'')+'</span><span class="tt">'+esc(txt(x))+'</span><span class="hh">'+(x.h||0)+' ч</span></div>'}
if(!any)h+='<p class="mu" style="font-size:12.5px;margin:0">Смен нет.</p>';
var o=document.getElementById('ov');if(!o)return;
document.getElementById('ovt').innerHTML=p.name;document.getElementById('ovb').innerHTML=h+'</div>';
var F=document.getElementById('ovf');F.innerHTML='<button type="button" class="btn" data-a="back">Закрыть</button><button type="button" class="btn" data-sh="copy" data-v="'+esc(p.id)+'">Копировать</button><button type="button" class="btn go" data-sh="pin" data-v="'+esc(p.name)+'">Это я</button>';
F.style.display='flex';o.className='ov on';document.getElementById('ovb').scrollTop=0}

function linksView(){var c=cfg(),h='<div class="nt">Открой в таблице вкладку, скопируй адрес из браузера и вставь сюда. В адресе есть #gid=число. По одной ссылке на строку.</div>';
h+='<div class="fl"><label class="lb">ссылки вкладок</label><textarea id="shl" style="min-height:130px;font:11px var(--mo)" placeholder="https://docs.google.com/…/edit#gid=123456789 Январь 27">'+esc(c.links.map(function(x){return x.gid+' '+x.name}).join('\n'))+'</textarea></div>';
h+='<div class="nt ok">Сейчас загружено: '+(DATA.sheets.length?DATA.sheets.map(function(s){return esc(s.title)+' ('+s.people.length+')'}).join(', '):'ничего')+'</div>';
var o=document.getElementById('ov');document.getElementById('ovt').innerHTML='Листы графика';
document.getElementById('ovb').innerHTML=h;
var F=document.getElementById('ovf');F.innerHTML='<button type="button" class="btn" data-a="back">Отмена</button><button type="button" class="btn dg" data-sh="lclear">Сбросить</button><button type="button" class="btn go" data-sh="lsave">Сохранить</button>';
F.style.display='flex';o.className='ov on'}

function ensure(){
try{
var vw=document.getElementById('vw'),tb=document.getElementById('tb');if(!vw||!tb)return;
if(!document.getElementById('sc-shift')){var d=document.createElement('div');d.className='sc';d.id='sc-shift';vw.appendChild(d)}
el=document.getElementById('sc-shift');
if(!tb.querySelector('[data-sh="tab"]')){var b=document.createElement('button');b.type='button';b.setAttribute('data-sh','tab');b.innerHTML='<em>📅</em><span>График</span>';tb.appendChild(b)}
if(active){var bs=tb.querySelectorAll('button'),i;for(i=0;i<bs.length;i++)bs[i].className=bs[i].getAttribute('data-sh')==='tab'?'on':'';if(el&&el.className.indexOf('on')<0)el.className='sc on'}
}catch(e){}}

function show(){
active=true;
var ss=document.querySelectorAll('#vw > .sc'),i;
for(i=0;i<ss.length;i++){ss[i].className='sc';ss[i].style.display='none'}
if(el){el.className='sc on';el.style.display='block'}
render();
var bs=document.getElementById('tb').querySelectorAll('button'),j;
for(j=0;j<bs.length;j++)bs[j].className=bs[j].getAttribute('data-sh')==='tab'?'on':'';
var vw=document.getElementById('vw');if(vw)vw.scrollTop=0}

function hide(){
active=false;
if(el){el.className='sc';el.style.display='none'}}

document.addEventListener('click',function(ev){
var t=ev.target;
while(t&&t!==document&&!(t.getAttribute&&(t.getAttribute('data-sh')||t.getAttribute('data-a'))))t=t.parentNode;
if(!t||t===document)return;
var shAction=t.getAttribute('data-sh');
var dataA=t.getAttribute('data-a');
if(dataA==='tab'){hide();return}
if(!shAction)return;
var v=t.getAttribute('data-v'),c=cfg();
if(shAction==='tab'){ev.stopPropagation();ev.preventDefault();show();return}
if(shAction==='view'){ev.stopPropagation();ev.preventDefault();setCfg('view',v);render();return}
if(shAction==='loc'){ev.stopPropagation();ev.preventDefault();setCfg('loc',v);render();return}
if(shAction==='clr'){ev.stopPropagation();ev.preventDefault();setCfg('q','');render();return}
if(shAction==='only'){ev.stopPropagation();ev.preventDefault();if(!c.me){say('Открой человека и нажми «Это я»');setCfg('view','people');render();return}setCfg('only',c.only?0:1);render();return}
if(shAction==='fl'){ev.stopPropagation();ev.preventDefault();setCfg('fl',c.fl?0:1);render();return}
if(shAction==='new'){ev.stopPropagation();ev.preventDefault();setCfg('newOnly',c.newOnly?0:1);render();return}
if(shAction==='refresh'){ev.stopPropagation();ev.preventDefault();load(true);return}
if(shAction==='links'){ev.stopPropagation();ev.preventDefault();linksView();return}
if(shAction==='lsave'){ev.stopPropagation();ev.preventDefault();var L=parseLinks(document.getElementById('shl').value);setCfg('links',L);DATA.disc=0;W(SK,DATA);document.getElementById('ov').className='ov';say(L.length?'Листы сохранены: '+L.length:'Ссылки не распознаны');load(true);return}
if(shAction==='lclear'){ev.stopPropagation();ev.preventDefault();setCfg('links',[]);DATA.disc=0;W(SK,DATA);document.getElementById('ov').className='ov';load(true);return}
if(shAction==='person'){ev.stopPropagation();ev.preventDefault();person(v);return}
if(shAction==='pin'){ev.stopPropagation();ev.preventDefault();setCfg('me',v);document.getElementById('ov').className='ov';render();say('Показываю ваши смены');return}
if(shAction==='unpin'){ev.stopPropagation();ev.preventDefault();setCfg('me','');setCfg('only',0);render();return}
if(shAction==='copy'){ev.stopPropagation();ev.preventDefault();var s=curSheet(),p=null,i;for(i=0;i<s.people.length;i++)if(s.people[i].id===v)p=s.people[i];if(!p)return;
var tx=p.name+' · '+p.loc+' · '+s.title+'\n';for(i=1;i<=s.maxd;i++){var x=p.days[i];if(x)tx+=i+' — '+txt(x)+' ('+(x.h||0)+' ч)\n'}
if(navigator.clipboard)navigator.clipboard.writeText(tx).then(function(){say('Скопировано')},function(){say('Скопируйте вручную')});return}
},true);

document.addEventListener('click',function(ev){var t=ev.target;while(t&&t!==document&&!(t.getAttribute&&t.getAttribute('data-a')))t=t.parentNode;
if(t&&t!==document&&t.getAttribute('data-a')==='tab')hide()},true);

function timer(){if(timer._t)clearInterval(timer._t);timer._t=setInterval(function(){if(!document.hidden)load(false)},(cfg().iv||5)*60000)}

function boot(){
ensure();timer();
try{new MutationObserver(function(){ensure()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(ensure,500);setTimeout(ensure,1800);setInterval(ensure,6000);
setTimeout(function(){load(false)},900);
document.addEventListener('visibilitychange',function(){if(!document.hidden&&Date.now()-DATA.at>60000)load(false)});
window.addEventListener('focus',function(){if(Date.now()-DATA.at>60000)load(false)});
window.addEventListener('online',function(){load(false)});
setInterval(status,30000)}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
