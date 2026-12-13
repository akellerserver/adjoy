
(() => {
 const box=document.getElementById('renew'), trigger=document.getElementById('renewOpen');
 const key='adjoy-renew-v1';
 if(!box.showModal) return;
 trigger.hidden=false;
 function show(){
   if(document.querySelector('dialog[open]')) return;
   box.showModal();
   try{sessionStorage.setItem(key,'1')}catch{}
 }
 trigger.addEventListener('click',show);
 box.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>box.close()));
 try{if(sessionStorage.getItem(key))return}catch{}
 if(!location.hash || location.hash==='#home') setTimeout(()=>{
   if(window.scrollY<60 && document.activeElement===document.body && !location.hash)show();
 },1600);
})();
