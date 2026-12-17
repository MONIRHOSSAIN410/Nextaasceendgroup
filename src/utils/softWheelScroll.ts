function hasNestedScroll(event: WheelEvent) {
  return event.composedPath().some((element) => {
    if (!(element instanceof HTMLElement) || element === document.body || element === document.documentElement) {
      return false;
    }

    return element.matches('select, input[type="number"], [role="dialog"]') ||
      (element.scrollHeight > element.clientHeight && /^(auto|scroll|overlay)$/.test(getComputedStyle(element).overflowY));
  });
}

const wheelEasingTimeMs = 115;

export function enableSoftWheelScroll() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let target = 0;
  let previousY = window.scrollY;
  let previousFrame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const clampY = (y: number) => Math.min(
    Math.max(0, (document.scrollingElement?.scrollHeight ?? 0) - window.innerHeight),
    Math.max(0, y)
  );

  const step = (time: number) => {
    const currentY = window.scrollY;
    if (reducedMotion.matches || Math.abs(currentY - previousY) > 2) {
      stop();
      return;
    }

    target = clampY(target);
    const elapsed = Math.max(1, Math.min(32, time - previousFrame || 16));
    const remaining = target - currentY;
    const next = Math.abs(remaining) <= 1
      ? target
      : currentY + Math.sign(remaining) * Math.max(1, Math.abs(remaining) * (1 - Math.exp(-elapsed / wheelEasingTimeMs)));

    window.scrollTo({ top: next, behavior: 'instant' });
    previousY = window.scrollY;
    previousFrame = time;
    frame = Math.abs(target - previousY) > 1 ? requestAnimationFrame(step) : 0;
  };

  const handleWheel = (event: WheelEvent) => {
    // Small and fractional pixel deltas usually come from an already-smooth trackpad.
    const preciseInput = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL &&
      (Math.abs(event.deltaY) < 40 || !Number.isInteger(event.deltaY));

    if (reducedMotion.matches || preciseInput || event.defaultPrevented || !event.cancelable ||
        event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.body.style.overflow === 'hidden' || hasNestedScroll(event)) {
      stop();
      return;
    }

    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1;
    const currentY = window.scrollY;
    const canContinue = frame && Math.abs(currentY - previousY) <= 2;
    const baseY = canContinue && Math.sign(target - currentY) === Math.sign(event.deltaY)
      ? target : currentY;
    target = clampY(baseY + event.deltaY * unit);
    if (target === currentY) {
      stop();
      return;
    }

    event.preventDefault();
    if (!canContinue) {
      stop();
      previousY = currentY;
      previousFrame = 0;
      frame = requestAnimationFrame(step);
    }
  };

  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('pointerdown', stop, { passive: true });
  window.addEventListener('keydown', stop);
  reducedMotion.addEventListener('change', stop);

  return () => {
    stop();
    window.removeEventListener('wheel', handleWheel);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('keydown', stop);
    reducedMotion.removeEventListener('change', stop);
  };
}
