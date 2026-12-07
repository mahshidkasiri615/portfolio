'use client';

import {Environment, Lightformer} from '@react-three/drei';
import {useFrame, useThree} from '@react-three/fiber';
import {useEffect, useRef, useState} from 'react';
import {Group, MathUtils} from 'three';
import {portfolioProjects} from '@/lib/projects';
import {Exhibit, type ThemeMode} from './exhibits';
import {RING_RADIUS} from './sculpture-configs';

function readTheme(): ThemeMode {
  const forced = document.documentElement.dataset.theme;
  if (forced === 'light' || forced === 'dark') return forced;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

type Props = {
  /** Continuous carousel cursor for seamless looping. */
  cursor: number;
  reducedMotion: boolean;
  rtl: boolean;
};

const COUNT = portfolioProjects.length;
const STEP = (Math.PI * 2) / COUNT;

function CameraRig({reducedMotion}: {reducedMotion: boolean}) {
  const {camera} = useThree();
  const pointer = useRef({x: 0, y: 0});

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, {passive: true});
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    const swayX = reducedMotion ? 0 : pointer.current.x * 0.14;
    const swayY = reducedMotion ? 0 : pointer.current.y * -0.06;
    camera.position.x = MathUtils.damp(camera.position.x, swayX, 5, delta);
    camera.position.y = MathUtils.damp(camera.position.y, 0.55 + swayY, 4.5, delta);
    camera.position.z = MathUtils.damp(camera.position.z, 6.35, 4.5, delta);
    camera.lookAt(0, 0.05, 0.35);
  });

  return null;
}

function RingExhibits({
  cursor,
  theme,
  reducedMotion,
  rtl,
}: {
  cursor: number;
  theme: ThemeMode;
  reducedMotion: boolean;
  rtl: boolean;
}) {
  const ring = useRef<Group>(null);
  const smoothCursor = useRef(cursor);

  useFrame((_, delta) => {
    smoothCursor.current = reducedMotion
      ? cursor
      : MathUtils.damp(smoothCursor.current, cursor, 4.8, delta);
    const dir = rtl ? -1 : 1;
    if (ring.current) {
      ring.current.rotation.y = -smoothCursor.current * STEP * dir;
    }
  });

  return (
    <group ref={ring} position={[0, 0.2, 0]}>
      {portfolioProjects.map((project, index) => {
        const angle = index * STEP;
        return (
          <group
            key={`${project.id}-${theme}`}
            position={[Math.sin(angle) * RING_RADIUS, 0, Math.cos(angle) * RING_RADIUS]}
            rotation={[0, angle, 0]}
          >
            <Exhibit
              id={project.id}
              theme={theme}
              slotIndex={index}
              smoothCursor={smoothCursor}
              count={COUNT}
            />
          </group>
        );
      })}
    </group>
  );
}

export function GalleryScene({cursor, reducedMotion, rtl}: Props) {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    const apply = () => setTheme(readTheme());
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });
    const media = matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', apply);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', apply);
    };
  }, []);

  return (
    <>
      <fog
        attach="fog"
        args={[theme === 'dark' ? '#1A141F' : '#F4EEF6', 5.8, 13.5]}
      />
      <hemisphereLight
        intensity={theme === 'dark' ? 0.55 : 0.75}
        color={theme === 'dark' ? '#E8D5E0' : '#FFF8F0'}
        groundColor={theme === 'dark' ? '#241A2A' : '#D8CBD4'}
      />
      <directionalLight position={[3.5, 5, 4]} intensity={1.4} color="#F7F1E8" />
      <directionalLight position={[-2.5, 2, 1]} intensity={0.35} color="#E3BF91" />
      <Environment resolution={128} frames={1}>
        <Lightformer
          intensity={1.45}
          position={[0, 5, 3]}
          scale={[10, 2, 1]}
          form="ring"
          color="#F4E4C8"
        />
        <Lightformer
          intensity={0.55}
          position={[-4, 1, -2]}
          scale={[5, 5, 1]}
          color="#B889A8"
        />
        <Lightformer
          intensity={0.4}
          position={[4, -1, 1]}
          scale={[4, 4, 1]}
          color="#E3BF91"
        />
      </Environment>

      <CameraRig reducedMotion={reducedMotion} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0.2]}>
        <circleGeometry args={[RING_RADIUS + 0.85, 64]} />
        <meshPhysicalMaterial
          color={theme === 'dark' ? '#241A28' : '#EDE6F2'}
          metalness={0.12}
          roughness={0.94}
          transparent
          opacity={0.22}
        />
      </mesh>

      <RingExhibits
        cursor={cursor}
        theme={theme}
        reducedMotion={reducedMotion}
        rtl={rtl}
      />
    </>
  );
}
