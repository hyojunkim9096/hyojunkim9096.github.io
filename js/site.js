/* 이메일 주소 복사 ＋ 프로그램 화면 크게 보기 */
(function(){
  var b=document.getElementById('copy-mail'),m=document.querySelector('.email'),s=document.getElementById('copy-status');
  if(b&&m&&navigator.clipboard&&navigator.clipboard.writeText){
    b.hidden=false;
    b.addEventListener('click',function(){
      navigator.clipboard.writeText(m.textContent).then(function(){s.textContent='이메일 주소를 복사했습니다.'},function(){s.textContent='이메일 주소를 선택해 복사해 주세요.'});
    });
  }
  var links=document.querySelectorAll('.shots3 a');
  if(!links.length||typeof HTMLDialogElement==='undefined')return;
  var d=document.createElement('dialog');d.className='lb';d.setAttribute('aria-label','화면 크게 보기');
  d.innerHTML='<form method="dialog"><button type="submit">닫기 ✕</button></form><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(d);
  var im=d.querySelector('img'),cap=d.querySelector('figcaption');
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  [].forEach.call(links,function(a){
    var th=a.querySelector('img');
    a.addEventListener('click',function(e){e.preventDefault();im.src=a.getAttribute('href');im.alt=th.alt;cap.textContent=th.alt;d.showModal()});
  });
})();
