// Original procedural illustration: a layered signal field, not a medical scan.
export function mountSignalField(canvas) {
  if (!canvas) return () => {};
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  let frame;
  let width = 0;
  let height = 0;
  let time = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function draw() {
    context.clearRect(0, 0, width, height);
    const scale = Math.min(width / 2.5, height / 2.65);
    const cx = width * .51;
    const cy = height * .48;
    const phase = reducedMotion.matches ? .4 : time * .00014;
    // Fine projected contours create an abstract tomographic volume.
    for (let layer = -36; layer <= 36; layer++) {
      const z = layer / 36;
      const radius = Math.sqrt(1 - z * z);
      if (radius < .05) continue;
      context.beginPath();
      for (let step = 0; step <= 240; step++) {
        const angle = step / 240 * Math.PI * 2;
        const contour = 1 + .055 * Math.sin(5 * angle + z * 5 + phase) + .025 * Math.sin(9 * angle - z * 7);
        const x = radius * Math.cos(angle) * contour;
        const y = radius * Math.sin(angle) * contour;
        const px = cx + scale * (x * .91 + z * .44);
        const py = cy + scale * (y * .49 - z * .85 + x * .28);
        if (step === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
      const highlight = Math.abs(z - Math.sin(phase * 2) * .5) < .045;
      context.strokeStyle = highlight ? 'rgba(213,239,145,.9)' : `rgba(194,207,193,${.17 + (z + 1) * .18})`;
      context.lineWidth = highlight ? 1.15 : .65;
      context.stroke();
    }
    // Measurement axes and registration marks.
    context.strokeStyle = 'rgba(184,198,181,.18)';
    context.lineWidth = .7;
    context.setLineDash([2, 6]);
    context.beginPath();
    context.moveTo(cx - scale * 1.3, cy);
    context.lineTo(cx + scale * 1.3, cy);
    context.moveTo(cx, cy - scale * 1.2);
    context.lineTo(cx, cy + scale * 1.2);
    context.stroke();
    context.setLineDash([]);
    context.strokeStyle = 'rgba(213,239,145,.75)';
    [[cx - scale * 1.1, cy], [cx + scale * 1.1, cy], [cx, cy - scale * 1.1], [cx, cy + scale * 1.1]].forEach(([x, y]) => {
      context.beginPath(); context.moveTo(x - 4, y); context.lineTo(x + 4, y);
      context.moveTo(x, y - 4); context.lineTo(x, y + 4); context.stroke();
    });
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width; height = bounds.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio; canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }
  let last = 0;
  function animate(now) {
    if (now - last > 45 && !document.hidden) { time += Math.min(now - last, 100); last = now; draw(); }
    frame = requestAnimationFrame(animate);
  }
  function motionChanged() {
    cancelAnimationFrame(frame);
    draw();
    if (!reducedMotion.matches) frame = requestAnimationFrame(animate);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  reducedMotion.addEventListener('change', motionChanged);
  resize(); motionChanged();
  return () => { observer.disconnect(); cancelAnimationFrame(frame); reducedMotion.removeEventListener('change', motionChanged); };
}
