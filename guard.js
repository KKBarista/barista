/* защита: правки только у админа + автоподгрузка данных */
(function(){
var PINHASH=2085884896;
var LOCK={impf:1,exp:1,rst:1,load:1,ldok:1,ldfile:1,src:1,srcok:1,pub:1,dnew:1,dedit:1,dsave:1,ddel:1,snew:1,ssave:1,sdel:1,ph:1,ira:1,ird:1};
function st(){try{return JSON.parse(localStorage.getItem('kkbar9')||'{}')}catch(e){return{}}}
function adm(){var l=document.getElementById('lock');return !!l&&l.className.indexOf('on')>=0}
function say(t){var x=document.getElementById('tst');if(!x)return;x.innerHTML=t;x.className='on';setTimeout(function(){x.className=''},2500)}
if(PINHASH){var s0=st();if(!s0.pin){s0.pin=String(PINHASH);try{localStorage.setItem('kkbar9',JSON.stringify(s0))}catch(e){}}}
document.addEventListener('click',function(ev){
 var el=ev.target;
 while(el&&el!==document&&!(el.getAttribute&&el.getAttribute('data-a')))el=el.parentNode;
 if(!el||el===document)return;
 var a=el.getAttribute('data-a');
 if(a==='pinok'&&PINHASH&&!st().pin){ev.stopPropagation();ev.preventDefault();say('PIN задаёт администратор');return}
 if(a==='lock'&&adm()){ev.stopPropagation();ev.preventDefault();
  document.getElementById('ovt').innerHTML='Администратор';
  document.getElementById('ovb').innerHTML='<div class="nt ok">Режим правок включён.</div><div class="cd"><p class="k">код твоего PIN</p><p class="mu" style="font-size:12px;margin:0 0 8px">Вставь это число вместо null в строке var PINHASH=null; в файле guard.js</p><input readonly value="'+(st().pin||'')+'"><button class="btn sm bl" style="margin-top:9px" data-a="copyhash">Скопировать код</button></div><button class="btn bl" data-a="lockoff">Выйти из режима админа</button>';
  document.getElementById('ovf').innerHTML='<button class="btn go" data-a="back">Закрыть</button>';
  document.getElementById('ovf').style.display='flex';
  document.getElementById('ov').className='ov on';return}
 if(a==='copyhash'){ev.stopPropagation();ev.preventDefault();if(navigator.clipboard)navigator.clipboard.writeText(st().pin||'');say('Код скопирован');return}
 if(!adm()&&LOCK[a]){ev.stopPropagation();ev.preventDefault();say('Только администратор');return}
 if(a==='set'&&!adm()){setTimeout(function(){
  var b=document.querySelectorAll('#ovb [data-a="exp"],#ovb [data-a="impf"]'),i;
  for(i=0;i<b.length;i++)if(b[i].parentNode)b[i].parentNode.removeChild(b[i]);
  var s=document.querySelector('#ovb [data-a="sync"]');if(s)s.innerHTML='Обновить данные';
 },0)}
},true);
var tries=0,t=setInterval(function(){
 tries++;
 var box=document.getElementById('sc-ttk');
 var empty=box&&box.innerHTML.indexOf('Данные не загружены')>=0;
 if(!empty||tries>3){clearInterval(t);return}
 var b=document.getElementById('syn');if(b)b.click();
},2000);
})();
