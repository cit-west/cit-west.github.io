'use strict';
const dialog=document.getElementById('photo-dialog');
if(dialog&&typeof dialog.showModal==='function'){
  let images=[], index=0;
  const image=dialog.querySelector('img'), caption=dialog.querySelector('p');
  function show(){ const a=images[index]; image.src=a.href; image.alt=a.querySelector('img').alt; caption.textContent=(index+1)+' / '+images.length+' · '+image.alt; }
  document.querySelectorAll('.archive-gallery a').forEach(anchor=>{
    anchor.addEventListener('click', event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      images=Array.from(anchor.parentElement.querySelectorAll('a'));
      index=images.indexOf(anchor);show();dialog.showModal();
    });
  });
  const advance=(n)=>{index=(index+n+images.length)%images.length;show()};
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.querySelector('.prev').addEventListener('click',()=>advance(-1));
  dialog.querySelector('.next').addEventListener('click',()=>advance(1));
  dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft')advance(-1);if(event.key==='ArrowRight')advance(1);});
}
const signup=document.querySelector('section[aria-labelledby="gospel-signup-title"]');
if(signup){
 const button=signup.querySelector('button'), fields=signup.querySelectorAll('input,textarea');
 if(button&&fields.length===3)button.addEventListener('click',async()=>{
   const en=document.documentElement.lang==='en';
   const x=Array.from(fields,f=>f.value);
   const content=en?'Campus Gospel Tract Distribution Sign-up\nName: '+x[0]+'\nAvailable date and time: '+x[1]+'\nNotes: '+x[2]:'校园福音单张分发报名\n姓名：'+x[0]+'\n可以分别的日期和时段：'+x[1]+'\n备注：'+x[2];
   try{await navigator.clipboard.writeText(content);button.textContent=en?'Copied — paste it into WeChat':'已复制，请粘贴到微信';}
   catch{window.prompt(en?'Copy these details:':'请复制以下报名内容：',content);}
 });
}
