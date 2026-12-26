/* Круассан · аварийный ремонт: один раз чистит битый кэш и перезагружает */
(function(){
try{
if(sessionStorage.getItem('kkrepair')==='1')return;
sessionStorage.setItem('kkrepair','1');
localStorage.removeItem('kkshift');
var a=JSON.parse(localStorage.getItem('kkbar9')||'null');
if(a){a.q='';a.sq='';localStorage.setItem('kkbar9',JSON.stringify(a))}
var b=JSON.parse(localStorage.getItem('kkshiftcfg')||'null');
if(b){b.q='';localStorage.setItem('kkshiftcfg',JSON.stringify(b))}
location.reload();
}catch(e){}
})();
