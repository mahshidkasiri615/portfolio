'use client';
import {Component, useEffect, useRef, useState, type ReactNode} from 'react';
import dynamic from 'next/dynamic';

const Scene = dynamic(() => import('./sculpture-scene').then((module) => module.Scene), {ssr: false});
class VisualBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = {failed: false};
  static getDerivedStateFromError() {
    return {failed: true};
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function LiveScene({variant, alternate = false}: {variant: 'hero' | 'shader'; alternate?: boolean}) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const current = root.current;
    if (!current) return;
    let idle: number | undefined;
    let timer: number | undefined;
    let attempted = false;
    const cancelStart = () => {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) clearTimeout(timer);
      idle = undefined;
      timer = undefined;
    };
    const observer = new IntersectionObserver((entries) => {
      const inView = entries.some((entry) => entry.isIntersecting);
      setVisible(inView);
      if (!inView) {
        cancelStart();
        return;
      }
      if (attempted || motion.matches) return;
      const start = () => {
        attempted = true;
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('webgl2');
        if (!context) return;
        context.getExtension('WEBGL_lose_context')?.loseContext();
        setActive(true);
      };
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(start, {timeout: 1400});
      else timer = globalThis.setTimeout(start, 350) as unknown as number;
    });
    const sync = () => {
      observer.disconnect();
      cancelStart();
      if (motion.matches) {
        attempted = false;
        setActive(false);
        setReady(false);
        setVisible(false);
      } else observer.observe(current);
    };
    sync();
    motion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      cancelStart();
      motion.removeEventListener('change', sync);
    };
  }, []);
  return (
    <div
      ref={root}
      className={variant === 'hero' ? 'hero-visual' : 'shader-visual'}
      aria-hidden="true"
      data-ready={ready}
      data-alternate={alternate}
    >
      <div className="sculpture-still" />
      {active && (
        <div className="scene-layer">

          <VisualBoundary>
            <Scene alternate={alternate} visible={visible} onReady={setReady} />
          </VisualBoundary>
        </div>
      )}
    </div>
  );
}
export const Sculpture = () => <LiveScene variant="hero" />;
export const ShaderLight = ({alternate}: {alternate: boolean}) => (
  <LiveScene variant="shader" alternate={alternate} />
);
