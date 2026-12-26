/* Аварийный сброс: ?reset=1 в адресе чистит тему и память приложения */
(function(){
try{
var q=location.search||'';
if(q.indexOf('reset=1')<0)return;
['kktheme','kkbar9','kkpub','kktrash','kklearn'].forEach(function(k){localStorage.removeItem(k)});
document.documentElement.removeAttribute('style');
document.documentElement.classList.remove('th-tex');
alert('Сброс выполнено. Приложение перезапустится с темой кафе и заново подтянет данные.');
location.href=location.pathname;
}catch(e){alert('Сброс не удался: '+e.message)}
})();
