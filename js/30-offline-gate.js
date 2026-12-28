/* Jib El BAC — بوابة الاتصال بالإنترنت (offline gate) */

/* 🌐 الموقع (والتطبيق المثبّت) يتطلب إنترنت: كل فتح يمرّ على الخادم ليُحسب في الزيارات */
(function(){
  if(!/^https?:$/.test(location.protocol)) return;
  var g=document.getElementById('offGate'),busy=false;
  function show(on){ g.style.display=on?'flex':'none'; document.documentElement.style.overflow=on?'hidden':''; }
  function check(){
    if(busy) return; busy=true;
    if(navigator.onLine===false){ busy=false; show(true); return; }
    var c=new AbortController(),t=setTimeout(function(){c.abort();},6000);
    fetch(location.pathname+'?_p='+Date.now(),{method:'HEAD',cache:'no-store',signal:c.signal})
      .then(function(){ show(false); })
      .catch(function(){ show(true); })
      .finally(function(){ clearTimeout(t); busy=false; });
  }
  addEventListener('online',check); addEventListener('offline',function(){ show(true); });
  document.addEventListener('visibilitychange',function(){ if(!document.hidden) check(); });
  document.getElementById('offRetry').onclick=check;
  check(); setInterval(check,60000);
})();
