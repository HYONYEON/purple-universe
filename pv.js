/* 방문 통계 — 페이지마다 <script src="/pv.js" data-page="이름" defer></script> 한 줄로 부른다.
   하루에 같은 브라우저는 페이지마다 한 번만 '방문자'로 세고, 그날 처음 온 한 번만 '어디서 왔는지 · 기기'를 같이 보낸다.
   구글 시트 '방문통계' · '방문유입' 탭에 숫자만 쌓인다(개인정보 없음). 대표님 브라우저 · 검색 로봇 · 끼워 넣은 화면은 세지 않는다.
   data-page 이름은 앱스 스크립트 Webinar.gs 의 PV_NAME 에 있어야 한다. */
(function(){
  try{
    var sc = document.currentScript, page = sc && sc.getAttribute('data-page');
    if(!page) return;
    if(window.top !== window.self) return;
    if(!/(^|\.)purpleuniverse\.net$/.test(location.hostname)) return;
    if(localStorage.getItem('pu_apply_key') || localStorage.getItem('pu_admin')) return;
    var ua = navigator.userAgent || '';
    if(/bot|crawl|spider|scrap|preview|facebookexternalhit|headless|lighthouse/i.test(ua)) return;

    var d = new Date(), day = d.getFullYear() + '-' + ('0'+(d.getMonth()+1)).slice(-2) + '-' + ('0'+d.getDate()).slice(-2);
    for(var i = localStorage.length - 1; i >= 0; i--){
      var key = localStorage.key(i);
      if(key && key.indexOf('pu_pv_') === 0 && key.slice(-10) !== day) localStorage.removeItem(key);
    }
    var k = 'pu_pv_' + page + '_' + day, u = localStorage.getItem(k) ? 0 : 1;
    localStorage.setItem(k, '1');
    var ks = 'pu_pv_site_' + day, s = localStorage.getItem(ks) ? 0 : 1;
    localStorage.setItem(ks, '1');

    var msg = { action:'pv', page:page, u:u, s:s };
    if(s){
      var q = '', h = '';
      try{ q = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase(); }catch(e){}
      try{ h = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; }catch(e){}
      if(/purpleuniverse\.net$/.test(h)) h = '';
      var t = q + ' ' + h, src;
      if(/kakao/.test(t) || /KAKAOTALK/i.test(ua)) src = 'kakao';
      else if(/instagram/.test(t) || /Instagram/.test(ua)) src = 'insta';
      else if(/threads/.test(t) || /Barcelona/.test(ua)) src = 'threads';
      else if(/naver/.test(t) || /NAVER\(inapp/.test(ua)) src = 'naver';
      else if(/youtube|youtu\.be/.test(t)) src = 'youtube';
      else if(/facebook|(^| )fb\b|\.fb\./.test(t) || /FBAN|FBAV/.test(ua)) src = 'facebook';
      else if(/google/.test(t)) src = 'google';
      else if(/daum/.test(t)) src = 'daum';
      else src = (q || h) ? 'etc' : 'direct';
      msg.src = src;
      msg.dev = /Mobi|Android|iPhone|iPad|iPod/i.test(ua) ? 'm' : 'p';
    }
    var body = JSON.stringify(msg);
    var url = 'https://script.google.com/macros/s/AKfycbwDzbGSI5X9JnZUXxdXcoDb7UVJRm4jUJ73qzACFs2hzzZDsNqGTtyiD9vEzhxB_-EP/exec';
    if(!(navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type:'text/plain;charset=utf-8' }))))
      fetch(url, { method:'POST', mode:'no-cors', keepalive:true, headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body: body });
  }catch(e){}
})();
