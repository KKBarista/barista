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
