(() => {
  const opener = document.getElementById('howZoomOpen');
  const dialog = document.getElementById('howZoomDialog');
  const stage = document.getElementById('howZoomStage');
  const transform = document.getElementById('howZoomTransform');
  const image = document.getElementById('howZoomImage');
  const product = document.getElementById('howUseImage');
  const level = document.getElementById('howZoomLevel');
  const plus = document.getElementById('howZoomIn');
  const minus = document.getElementById('howZoomOut');
  if (!opener || !dialog || !stage || !transform || !image || !product) return;

  let zoom = 1, panX = 0, panY = 0, savedOverflow = '';
  const pointers = new Map();
  let lastPoint = null, lastDistance = null;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const render = () => {
    const bounds = stage.getBoundingClientRect();
    panX = clamp(panX, -bounds.width * (zoom - 1) / 2, bounds.width * (zoom - 1) / 2);
    panY = clamp(panY, -bounds.height * (zoom - 1) / 2, bounds.height * (zoom - 1) / 2);
    transform.style.setProperty('--zoom', String(zoom));
    transform.style.setProperty('--pan-x', `${panX}px`);
    transform.style.setProperty('--pan-y', `${panY}px`);
    level.textContent = `${Math.round(zoom * 100)}%`;
    plus.disabled = zoom >= 3;
    minus.disabled = zoom <= 1;
    stage.classList.toggle('is-zoomed', zoom > 1);
  };
  const setZoom = next => { zoom = clamp(next, 1, 3); render(); };
  const reset = () => { zoom = 1; panX = panY = 0; render(); };
  const close = () => { if (dialog.open) dialog.close(); };

  opener.addEventListener('click', () => {
    image.dataset.step = product.dataset.step || '0';
    savedOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    reset();
    document.getElementById('howZoomClose').focus();
  });
  document.getElementById('howZoomClose').addEventListener('click', close);
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = savedOverflow;
    pointers.clear();
    lastPoint = lastDistance = null;
    image.dataset.step = '0';
    stage.classList.remove('is-dragging');
    opener.focus({preventScroll:true});
  });
  plus.addEventListener('click', () => setZoom(zoom + .25));
  minus.addEventListener('click', () => setZoom(zoom - .25));
  document.getElementById('howZoomReset').addEventListener('click', reset);
  dialog.addEventListener('keydown', event => {
    if (event.key === '+' || event.key === '=') { event.preventDefault(); setZoom(zoom + .25); }
    if (event.key === '-') { event.preventDefault(); setZoom(zoom - .25); }
    if (event.key === '0') reset();
  });
  stage.addEventListener('wheel', event => {
    event.preventDefault();
    setZoom(zoom * Math.exp(-event.deltaY * .002));
  }, {passive:false});
  stage.addEventListener('dblclick', () => setZoom(zoom > 1 ? 1 : 2));
  const distance = () => {
    const [a, b] = [...pointers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : null;
  };
  stage.addEventListener('pointerdown', event => {
    pointers.set(event.pointerId, {x:event.clientX, y:event.clientY});
    stage.setPointerCapture(event.pointerId);
    lastPoint = {x:event.clientX, y:event.clientY};
    lastDistance = distance();
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    const point = {x:event.clientX, y:event.clientY};
    pointers.set(event.pointerId, point);
    if (pointers.size >= 2) {
      const currentDistance = distance();
      if (lastDistance > 0 && currentDistance > 0) setZoom(zoom * currentDistance / lastDistance);
      lastDistance = currentDistance;
    } else if (zoom > 1 && lastPoint) {
      panX += point.x - lastPoint.x;
      panY += point.y - lastPoint.y;
      render();
    }
    lastPoint = point;
  });
  const endPointer = event => {
    pointers.delete(event.pointerId);
    lastDistance = distance();
    lastPoint = pointers.values().next().value || null;
    if (!pointers.size) stage.classList.remove('is-dragging');
  };
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  window.addEventListener('resize', () => { if (dialog.open) render(); });
})();
