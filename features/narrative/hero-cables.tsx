'use client';

import {useEffect, useRef} from 'react';
import {observeCableMotion} from './cable-motion';

export function HeroCables() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = root.current;
    if (!stage) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function start() {
      try {
        const [{WebGLRenderer}, {createCableScene, width, height}] = await Promise.all([
          import('three'),
          import('./cable-scene.mjs'),
        ]);
        if (disposed || !stage) return;
        const renderer = new WebGLRenderer({alpha: true, antialias: true, powerPreference: 'low-power'});
        let scene: ReturnType<typeof createCableScene>;
        try {
          scene = createCableScene(renderer, true);
        } catch (error) {
          renderer.dispose();
          throw error;
        }
        const canvas = renderer.domElement;
        const surface = document.createElement('div');
        surface.className = 'hero-wire-surface';
        const svgNamespace = 'http://www.w3.org/2000/svg';
        const hitLayer = document.createElementNS(svgNamespace, 'svg');
        const hitPaths: SVGPathElement[] = [];
        surface.append(canvas, hitLayer);
        const direction = getComputedStyle(stage).direction === 'rtl' ? -1 : 1;
        const listeners = new AbortController();
        const options = {signal: listeners.signal};
        let holdHover = false;
        let gesture:
          | {
              pointerId: number;
              x: number;
              y: number;
              grab: ReturnType<typeof scene.pickCable>;
              moved: boolean;
            }
          | undefined;
        let lastTap: {time: number; x: number; y: number} | undefined;
        let frame = 0;
        let artWidth = 0,
          artHeight = 0,
          viewWidth = 0,
          viewHeight = 0;

        function syncHitPaths() {
          scene.hitPaths(viewWidth, viewHeight).forEach((path, index) => {
            if (!hitPaths[index]) {
              hitPaths[index] = document.createElementNS(svgNamespace, 'path');
              hitLayer.append(hitPaths[index]);
            }
            hitPaths[index].setAttribute('d', path);
          });
        }

        const resize = () => {
          frame = 0;
          const bounds = stage.getBoundingClientRect();
          const {clientWidth, clientHeight} = document.documentElement;
          const available = Math.min(bounds.width, (bounds.height * width) / height);
          if (!available) return;
          surface.hidden = bounds.bottom < -clientHeight || bounds.top > clientHeight * 2;
          if (surface.hidden) return;
          artWidth = available;
          artHeight = (available * height) / width;
          if (viewWidth !== clientWidth || viewHeight !== clientHeight) {
            viewWidth = clientWidth;
            viewHeight = clientHeight;
            const scale = Math.min(1, 1440 / viewWidth, 1080 / viewHeight);
            renderer.setSize(viewWidth * scale, viewHeight * scale, false);
            surface.style.width = `${viewWidth}px`;
            surface.style.height = `${viewHeight}px`;
            hitLayer.setAttribute('viewBox', `0 0 ${viewWidth} ${viewHeight}`);
          }
          // Extend the camera to the viewport while keeping the original artwork centered in the stage.
          const left = direction === -1 ? bounds.right - viewWidth : -bounds.left;
          const top = -bounds.top;
          surface.style.left = `${left}px`;
          surface.style.top = `${top}px`;
          scene.setView(
            artWidth,
            artHeight,
            left - (bounds.width - artWidth) / 2,
            top - (bounds.height - artHeight) / 2,
            viewWidth,
            viewHeight,
          );
          scene.redraw();
          syncHitPaths();
        };
        function scheduleResize() {
          if (!frame) frame = requestAnimationFrame(resize);
        }
        const observer = new ResizeObserver(scheduleResize);
        const stopMotion = observeCableMotion(stage, (x, y) => {
          if (holdHover || gesture || surface.hidden) return;
          scene.draw(x * 0.17 * direction, y * 0.18);
          syncHitPaths();
        });

        function pick(event: PointerEvent) {
          const bounds = canvas.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
          const y = 1 - ((event.clientY - bounds.top) / bounds.height) * 2;
          if (Math.abs(x) > 1 || Math.abs(y) > 1) return;
          return scene.pickCable(x * direction, y);
        }

        function reset() {
          holdHover = true;
          lastTap = undefined;
          scene.resetCables();
          syncHitPaths();
        }

        function onPointerDown(event: PointerEvent) {
          if (gesture || !event.isPrimary || event.button !== 0) return;
          const grab = pick(event);
          if (!grab && event.pointerType !== 'touch') return;
          gesture = {pointerId: event.pointerId, x: event.clientX, y: event.clientY, grab, moved: false};
          if (grab) {
            stage?.setPointerCapture(event.pointerId);
            if (stage) stage.dataset.dragging = 'true';
          }
        }

        function onPointerMove(event: PointerEvent) {
          if (gesture?.pointerId !== event.pointerId) return;
          const dx = event.clientX - gesture.x;
          const dy = event.clientY - gesture.y;
          if (!gesture.moved && Math.hypot(dx, dy) < 4) return;
          gesture.moved = true;
          if (!gesture.grab || !artWidth || !artHeight) return;
          holdHover = true;
          scene.moveCable(gesture.grab, (dx / artWidth) * direction, -dy / artHeight);
          syncHitPaths();
        }

        function finish(event: PointerEvent) {
          if (gesture?.pointerId !== event.pointerId) return;
          const {moved} = gesture;
          gesture = undefined;
          if (stage) delete stage.dataset.dragging;
          if (event.pointerType !== 'touch') return;

          if (event.type !== 'pointerup' || moved) {
            lastTap = undefined;
            return;
          }
          const now = event.timeStamp;
          if (
            lastTap &&
            now - lastTap.time <= 350 &&
            Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) <= 24
          ) {
            reset();
          } else {
            lastTap = {time: now, x: event.clientX, y: event.clientY};
          }
        }

        cleanup = () => {
          delete stage.dataset.live;
          delete stage.dataset.dragging;
          listeners.abort();
          stopMotion();
          observer.disconnect();
          cancelAnimationFrame(frame);
          surface.remove();
          scene.dispose();
          renderer.dispose();
        };
        canvas.addEventListener('webglcontextlost', stop, options);
        stage.addEventListener('pointerdown', onPointerDown, options);
        stage.addEventListener('pointermove', onPointerMove, options);
        stage.addEventListener('pointerup', finish, options);
        stage.addEventListener('pointercancel', finish, options);
        stage.addEventListener('lostpointercapture', finish, options);
        stage.addEventListener(
          'pointerleave',
          () => {
            if (!gesture) holdHover = false;
          },
          options,
        );
        stage.addEventListener(
          'dblclick',
          (event) => {
            if (!gesture && event.button === 0) reset();
          },
          options,
        );
        addEventListener('scroll', scheduleResize, {...options, passive: true});
        addEventListener('resize', scheduleResize, options);
        reduced.addEventListener(
          'change',
          () => {
            if (!reduced.matches || holdHover || gesture) return;
            scene.draw();
            syncHitPaths();
          },
          options,
        );
        stage.append(surface);
        resize();
        observer.observe(stage);
        stage.dataset.live = 'true';
      } catch {
        stop();
      }
    }

    function stop() {
      cleanup?.();
      cleanup = undefined;
    }

    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function scheduleStart() {
      if (typeof requestIdleCallback === 'function') {
        idle = requestIdleCallback(() => void start(), {timeout: 1000});
      } else {
        timer = setTimeout(() => void start(), 0);
      }
    }

    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      visibility.disconnect();
      if (document.readyState === 'complete') scheduleStart();
      else window.addEventListener('load', scheduleStart, {once: true});
    });
    visibility.observe(stage);
    return () => {
      disposed = true;
      visibility.disconnect();
      window.removeEventListener('load', scheduleStart);
      if (idle !== undefined) cancelIdleCallback(idle);
      clearTimeout(timer);
      stop();
    };
  }, []);

  return <div ref={root} className="hero-wire-stage" aria-hidden="true" />;
}
