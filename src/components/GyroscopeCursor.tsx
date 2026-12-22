import { useEffect, useRef, useState } from 'react';

function normalizeAngleDelta(target: number, current: number): number {
  let delta = (target - current) % 360;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return delta;
}

export function GyroscopeCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    x: -100,
    y: -100,
    lastX: -100,
    lastY: -100,
    angle: -45,
    targetAngle: -45,
    visible: false,
    hovering: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const update = () => {
      setEnabled(Boolean(finePointer?.matches) && !reduceMotion?.matches);
    };
    update();
    finePointer?.addEventListener?.('change', update);
    reduceMotion?.addEventListener?.('change', update);
    return () => {
      finePointer?.removeEventListener?.('change', update);
      reduceMotion?.removeEventListener?.('change', update);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove('custom-cursor-active');
      return;
    }

    root.classList.add('custom-cursor-active');
    const node = cursorRef.current;
    if (!node) {
      return () => {
        root.classList.remove('custom-cursor-active');
      };
    }

    let frame = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const st = stateRef.current;
      if (!st.visible) {
        st.x = e.clientX;
        st.y = e.clientY;
        st.lastX = e.clientX;
        st.lastY = e.clientY;
        st.visible = true;
      } else {
        const dx = e.clientX - st.lastX;
        const dy = e.clientY - st.lastY;
        const dist = Math.hypot(dx, dy);
        if (dist > 2.2) {
          st.targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
          st.lastX = e.clientX;
          st.lastY = e.clientY;
        }
        st.x = e.clientX;
        st.y = e.clientY;
      }
      const target = e.target as HTMLElement | null;
      st.hovering = Boolean(
        target?.closest('a, button, input, textarea, select, label, [role="button"], [role="tab"]')
      );
    };

    const handleLeave = () => {
      stateRef.current.visible = false;
    };

    const render = () => {
      const st = stateRef.current;
      const delta = normalizeAngleDelta(st.targetAngle, st.angle);
      st.angle += delta * 0.22;
      const scale = st.hovering ? 1.2 : 1;
      node.style.opacity = st.visible ? '1' : '0';
      node.style.transform = `translate3d(${st.x}px, ${st.y}px, 0) translate(-50%, -50%) rotate(${st.angle + 90}deg) scale(${scale})`;
      frame = window.requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('blur', handleLeave);
    frame = window.requestAnimationFrame(render);

    return () => {
      root.classList.remove('custom-cursor-active');
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] opacity-0 transition-opacity duration-150 will-change-transform"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]"
      >
        <path
          d="M12 2.5L20 20L12 16.2L4 20L12 2.5Z"
          fill="#C8A45D"
          stroke="#090908"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
