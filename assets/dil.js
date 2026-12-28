// Sayfa dili: ?lang=, sonra kayıtlı seçim, sonra tarayıcı dili.
(function(){
  const kok=document.documentElement; let d=new URLSearchParams(location.search).get('lang');
  try{d=d||localStorage.getItem('lang')}catch(e){}
  if(d!=='tr'&&d!=='en') d=(navigator.language||'tr').toLowerCase().startsWith('tr')?'tr':'en';
  function kur(d){
    kok.lang=d; document.title=kok.dataset[d]||document.title;
    document.querySelectorAll('[data-src]').forEach(i=>{i.src='assets/'+i.dataset.src+'-'+d+'.webp';i.alt=i.dataset[d]});
    document.querySelectorAll('[data-dil]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dil===d));
  }
  kok.lang=d;
  addEventListener('DOMContentLoaded',()=>{kur(d);document.querySelectorAll('[data-dil]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('lang',b.dataset.dil)}catch(e){}kur(b.dataset.dil)})});
})();
