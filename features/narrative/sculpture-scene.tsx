'use client';

import {Canvas, useFrame} from '@react-three/fiber';
import {useRef} from 'react';
import {RoutingSculpture} from './routing-sculpture';

type SceneProps = {
  alternate: boolean;
  visible: boolean;
  onReady: (didRender: boolean) => void;
};

function SignalFirstFrame({onReady}: Pick<SceneProps, 'onReady'>) {
  const rendered = useRef(false);
  useFrame(() => {
    if (rendered.current) return;
    rendered.current = true;
    onReady(true);
  });
  return null;
}

export function Scene({alternate, onReady, visible}: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.65]}
      frameloop={visible ? 'always' : 'never'}
      camera={{position: [0, 0, 7.5], fov: 37}}
      gl={{alpha: true, powerPreference: 'low-power', antialias: true}}
      onCreated={({gl}) => {
        gl.toneMappingExposure = 1.08;
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
          onReady(false);
        });
        gl.domElement.addEventListener('webglcontextrestored', () => onReady(true));
      }}
    >
      <RoutingSculpture alternate={alternate} />
      <SignalFirstFrame onReady={onReady} />
    </Canvas>
  );
}
