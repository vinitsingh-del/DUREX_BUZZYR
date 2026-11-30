/* Keep the first product photo fixed; demo vibration and zoom are independent. */
(()=>{
 const buttons=[...document.querySelectorAll('[data-how-step]')];
 const photo=document.getElementById('howUseImage');
 const zoomTrigger=document.querySelector('.bullet-zoom-trigger');
 const zoomLayer=document.querySelector('.bullet-zoom-layer');
 const zoomControls=document.querySelectorAll('[data-bullet-zoom]');
 const status=document.querySelector('.bullet-demo-status');
 const captions=[
  'Unscrew the base, remove the battery contact strip, then close the base securely.',
  'Press the button at the bottom to switch the Bullet on.',
  'Use solo or with a partner. Apply gentle pressure externally; use only water-based lube.',
  'Press the bottom button to switch off. Clean and dry after use.'
 ];
 let current=0;
 let zoom=1;
 const setZoom=value=>{
  zoom=Math.max(1,Math.min(1.5,value));
  zoomLayer.style.setProperty('--bullet-zoom',zoom);
  zoomTrigger.setAttribute('aria-pressed',String(zoom>1));
  zoomTrigger.setAttribute('aria-label',zoom>1?'Reset product image zoom':'Zoom in on the product');
  zoomControls.forEach(button=>{
   const action=button.dataset.bulletZoom;
   button.disabled=(action==='out'&&zoom===1)||(action==='in'&&zoom===1.5);
   if(action==='reset')button.textContent=zoom+'×';
  });
 };
 zoomTrigger.addEventListener('click',()=>setZoom(zoom===1?1.5:1));
 zoomControls.forEach(button=>button.addEventListener('click',()=>setZoom(button.dataset.bulletZoom==='reset'?1:zoom+(button.dataset.bulletZoom==='in'?.25:-.25))));
 document.querySelector('.how-demo-media').addEventListener('keydown',event=>{
  if(!['+','=','-','0','Escape'].includes(event.key))return;
  event.preventDefault();setZoom(['0','Escape'].includes(event.key)?1:zoom+(event.key==='-'?-.25:.25));
 });
 const select=(i)=>{
  current=(i+buttons.length)%buttons.length;
  buttons.forEach((button,n)=>{button.classList.toggle('is-active',n===current);button.setAttribute('aria-pressed',String(n===current));});
  // Only Switch It Up starts motion. Power Down and Power Up stop it;
  // Double Up retains the current on/off state and the same first image.
  if(current===1)photo.classList.add('is-vibrating');
  if(current===0||current===3)photo.classList.remove('is-vibrating');
  status.textContent=photo.classList.contains('is-vibrating')?'Vibration on. Choose Power Down to stop.':'Vibration off.';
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
