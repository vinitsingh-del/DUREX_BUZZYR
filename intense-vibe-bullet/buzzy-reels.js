(()=>{
 const root=document.querySelector('#loved .buzzy-reels-stage');if(!root)return;
 const cards=[...root.querySelectorAll('.buzzy-reel')];let active=0,startX=0,startY=0;
 const prev=root.querySelector('.prev'),next=root.querySelector('.next');prev.hidden=next.hidden=cards.length<2;
 const render=()=>cards.forEach((card,i)=>{let d=(i-active+cards.length)%cards.length;if(d>cards.length/2)d-=cards.length;card.dataset.pos=Math.abs(d)>2?'hidden':String(d);card.inert=d!==0;card.setAttribute('aria-hidden',String(d!==0));});
 const move=step=>{active=(active+step+cards.length)%cards.length;render()};
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}});
 root.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
 root.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1)},{passive:true});
 cards.forEach(card=>card.querySelector('button.buzzy-reel-add').addEventListener('click',()=>document.querySelector('#addToCart').click()));render();
})();