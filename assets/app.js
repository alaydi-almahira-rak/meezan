document.addEventListener('DOMContentLoaded',function(){
  var hdr=document.getElementById('hdr'),b=document.getElementById('burger'),nav=document.getElementById('nav');
  if(b&&nav){b.addEventListener('click',function(){nav.classList.toggle('open')});}
  window.addEventListener('scroll',function(){ if(hdr){hdr.classList.toggle('on',window.scrollY>8);} },{passive:true});
});
