/* The same four controls, adapted to the Bullet's single button and AAA battery. */
(()=>{
 const buttons=[...document.querySelectorAll('[data-how-step]')];
 const photo=document.getElementById('howUseImage');
 const images=['product.webp','vibration.webp','silicone.webp','waterproof.webp'];
 const alts=['Intense Vibe Bullet and packaging','Intense Vibe Bullet vibration feature','Body-safe silicone for external massage','Waterproof Intense Vibe Bullet'];
 const captions=[
  'Unscrew the base, remove the battery contact strip, then close the base securely.',
  'Press the button at the bottom to switch the Bullet on.',
  'Use solo or with a partner. Apply gentle pressure externally; use only water-based lube.',
  'Press the bottom button to switch off. Clean and dry after use.'
 ];
 let current=0;
 const select=(i)=>{
  current=(i+buttons.length)%buttons.length;
  buttons.forEach((button,n)=>{button.classList.toggle('is-active',n===current);button.setAttribute('aria-pressed',String(n===current));});
  photo.src='assets/bullet/'+images[current];photo.alt=alts[current];
  document.getElementById('howDemoCaption').textContent=captions[current];
  document.querySelector('.bullet-step-indicator').textContent=String(current+1).padStart(2,'0');
  const rail=document.getElementById('howDemoOptions');
  if(rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:buttons[current].offsetLeft-buttons[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 };
 buttons.forEach((button,i)=>{
  button.addEventListener('click',()=>select(i));
  button.addEventListener('keydown',event=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
   event.preventDefault();select(event.key==='Home'?0:event.key==='End'?buttons.length-1:current+(event.key==='ArrowRight'?1:-1));buttons[current].focus({preventScroll:true});
  });
 });
 document.querySelectorAll('[data-how-direction]').forEach(button=>button.addEventListener('click',()=>select(current+Number(button.dataset.howDirection))));
 document.querySelectorAll('.thumb').forEach(button=>button.addEventListener('click',()=>document.querySelectorAll('.thumb').forEach(other=>other.setAttribute('aria-pressed',String(other===button)))));
 // Do not show a fictitious local cart count: purchases take place at Durex.
 document.querySelector('.cart-count')?.remove();
})();
