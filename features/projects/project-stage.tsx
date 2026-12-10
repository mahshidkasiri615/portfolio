'use client';

import {Canvas} from '@react-three/fiber';
import {Suspense, useEffect, useState} from 'react';
import {GalleryScene} from './gallery-scene';

type Props = {
  cursor: number;
  reducedMotion: boolean;
  visible: boolean;
  rtl: boolean;
};

export function ProjectStage({cursor, reducedMotion, visible, rtl}: Props) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
        context?.getExtension('WEBGL_lose_context')?.loseContext();
        setSupported(Boolean(context));
      } catch {
        setSupported(false);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!supported) {
    return (
      <div className="project-stage-fallback" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    );
  }

  return (
    <div className="project-stage-canvas" data-ready={ready}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
        camera={{position: [0, 0.55, 6.35], fov: 34}}
        gl={{alpha: true, antialias: true, powerPreference: 'low-power'}}
        onCreated={({gl}) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMappingExposure = 1.18;
          setReady(true);
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            setSupported(false);
          });
        }}
      >
        <Suspense fallback={null}>
          <GalleryScene cursor={cursor} reducedMotion={reducedMotion} rtl={rtl} />
        </Suspense>
      </Canvas>
    </div>
  );
}
