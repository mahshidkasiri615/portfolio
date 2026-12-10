const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const scrollQuietTime = 160;
const minimumFrameTime = 1000 / 30;

export function observeCableMotion(element: Element, draw: (x: number, y: number) => void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = [0, 0];
  const position = [0, 0];
  const velocity = [0, 0];
  let frame = 0;
  let lastTime = 0;
  let lastScroll = -Infinity;
  let visible = false;

  function tick(now: number) {
    frame = 0;
    if (lastTime && now - lastTime < minimumFrameTime) {
      wake();
      return;
    }
    const dt = lastTime ? clamp((now - lastTime) / 1000, 0.016, 0.045) : 1 / 30;
    lastTime = now;
    for (let i = 0; i < 2; i++) {
      velocity[i] += (pointer[i] - position[i]) * 64 * dt;
      velocity[i] *= Math.exp(-11 * dt);
      position[i] += velocity[i] * dt;
    }
    const moving = pointer.some(
      (target, i) => Math.abs(target - position[i]) > 0.004 || Math.abs(velocity[i]) > 0.012,
    );
    draw(moving ? position[0] : pointer[0], moving ? position[1] : pointer[1]);
    if (moving) wake();
    else {
      position[0] = pointer[0];
      position[1] = pointer[1];
      velocity.fill(0);
      lastTime = 0;
    }
  }

  function wake() {
    if (
      !frame &&
      visible &&
      !reduced.matches &&
      !document.hidden &&
      performance.now() - lastScroll > scrollQuietTime
    ) {
      frame = requestAnimationFrame(tick);
    }
  }

  function onPointer(event: PointerEvent) {
    if (
      !visible ||
      reduced.matches ||
      event.pointerType === 'touch' ||
      performance.now() - lastScroll <= scrollQuietTime
    )
      return;
    const bounds = element.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const nx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const ny = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    const reach = clamp(1.35 - Math.abs(nx), 0, 1) * clamp(1.35 - Math.abs(ny), 0, 1);
    const x = clamp(nx, -1, 1) * reach;
    const y = clamp(ny, -1, 1) * reach * 0.55;
    if (
      Math.abs(x - pointer[0]) < 0.009 &&
      Math.abs(y - pointer[1]) < 0.009 &&
      !position.some((value, i) => Math.abs(value - pointer[i]) > 0.009)
    )
      return;
    pointer[0] = x;
    pointer[1] = y;
    wake();
  }

  function release() {
    pointer.fill(0);
    if (position.some((value) => Math.abs(value) > 0.004)) wake();
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    velocity.fill(0);
  }

  function onScroll() {
    lastScroll = performance.now();
    if (frame) pause();
  }

  function reset() {
    pause();
    const displaced = position.some((value) => value !== 0);
    position.fill(0);
    pointer.fill(0);
    if (displaced) draw(0, 0);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) pause();
  });
  observer.observe(element);
  addEventListener('pointermove', onPointer, {passive: true});
  addEventListener('pointerleave', release);
  addEventListener('scroll', onScroll, {passive: true});
  document.addEventListener('visibilitychange', reset);
  reduced.addEventListener('change', reset);
  return () => {
    observer.disconnect();
    removeEventListener('pointermove', onPointer);
    removeEventListener('pointerleave', release);
    removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', reset);
    reduced.removeEventListener('change', reset);
    reset();
  };
}
