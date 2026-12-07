'use client';

import {useFrame} from '@react-three/fiber';
import {useRef, type JSX} from 'react';
import {Group, MathUtils} from 'three';
import type {ProjectId} from '@/lib/projects';
import {toneHex, type MaterialTone} from './sculpture-configs';

export type ThemeMode = 'light' | 'dark';

function Metal({
  tone,
  theme,
  roughness = 0.26,
}: {
  tone: MaterialTone;
  theme: ThemeMode;
  roughness?: number;
}) {
  return (
    <meshPhysicalMaterial
      color={toneHex[theme][tone]}
      metalness={theme === 'dark' ? 0.92 : 0.84}
      roughness={roughness}
      clearcoat={0.65}
      clearcoatRoughness={0.28}
      envMapIntensity={1.15}
    />
  );
}

function Pedestal({theme}: {theme: ThemeMode}) {
  return (
    <group position={[0, -1.15, 0]}>
      <mesh>
        <cylinderGeometry args={[0.72, 0.86, 0.12, 48]} />
        <Metal tone="dark" theme={theme} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.04, 48]} />
        <Metal tone="champagne" theme={theme} />
      </mesh>
    </group>
  );
}

function LyndomErp({theme}: {theme: ThemeMode}) {
  return (
    <group>
      <mesh position={[-0.35, 0.05, 0.1]}>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <Metal tone="dark" theme={theme} />
      </mesh>
      <mesh position={[0.38, 0.28, -0.15]}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <Metal tone="plum" theme={theme} />
      </mesh>
      <mesh position={[0.1, -0.25, 0.35]}>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <Metal tone="gold" theme={theme} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0.35]}>
        <torusGeometry args={[0.95, 0.035, 16, 80]} />
        <Metal tone="champagne" theme={theme} />
      </mesh>
    </group>
  );
}

function Phocus({theme}: {theme: ThemeMode}) {
  return (
    <group>
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[i * 0.18 - 0.27, i * 0.22 - 0.2, i * 0.12 - 0.18]}
          rotation={[0.15 * i, 0.2, 0.08 * i]}
        >
          <boxGeometry args={[1.1 - i * 0.12, 0.08, 0.85 - i * 0.08]} />
          <Metal tone={i % 2 ? 'gold' : 'plum'} theme={theme} />
        </mesh>
      ))}
      <mesh position={[0.55, 0.55, 0.25]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <Metal tone="champagne" theme={theme} />
      </mesh>
    </group>
  );
}

function ProductMatrix({theme}: {theme: ThemeMode}) {
  const cells = [-0.42, 0, 0.42];
  return (
    <group rotation={[0.35, 0.45, 0]}>
      {cells.flatMap((x, ix) =>
        cells.flatMap((y, iy) =>
          cells.map((z, iz) => (
            <mesh key={`${ix}-${iy}-${iz}`} position={[x, y, z]}>
              <boxGeometry args={[0.28, 0.08, 0.28]} />
              <Metal tone={(ix + iy + iz) % 2 ? 'gold' : 'plum'} theme={theme} />
            </mesh>
          )),
        ),
      )}
    </group>
  );
}

function WebsiteBuilder({theme}: {theme: ThemeMode}) {
  return (
    <group>
      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[1.5, 0.08, 0.95]} />
        <Metal tone="dark" theme={theme} />
      </mesh>
      <mesh position={[-0.35, -0.05, 0.1]}>
        <boxGeometry args={[0.65, 0.12, 0.5]} />
        <Metal tone="plum" theme={theme} />
      </mesh>
      <mesh position={[0.4, 0.2, -0.05]}>
        <boxGeometry args={[0.55, 0.12, 0.45]} />
        <Metal tone="gold" theme={theme} />
      </mesh>
      <mesh position={[0, 0.55, 0.05]}>
        <boxGeometry args={[0.85, 0.12, 0.4]} />
        <Metal tone="champagne" theme={theme} />
      </mesh>
    </group>
  );
}

function GovPortal({theme}: {theme: ThemeMode}) {
  return (
    <group>
      <mesh position={[0, -0.45, 0]}>
        <boxGeometry args={[1.55, 0.18, 0.95]} />
        <Metal tone="dark" theme={theme} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.25, 0.16, 0.78]} />
        <Metal tone="plum" theme={theme} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[0.95, 0.14, 0.6]} />
        <Metal tone="champagne" theme={theme} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 0.35, 6]} />
        <Metal tone="gold" theme={theme} />
      </mesh>
    </group>
  );
}

function Affiliate({theme}: {theme: ThemeMode}) {
  const nodes: [number, number, number][] = [
    [0, 0.15, 0],
    [-0.85, 0.45, 0.2],
    [0.9, 0.35, -0.15],
    [-0.35, -0.55, 0.35],
    [0.5, -0.45, -0.4],
  ];
  return (
    <group>
      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[index === 0 ? 0.22 : 0.11, 24, 24]} />
          <Metal tone={index === 0 ? 'gold' : 'champagne'} theme={theme} />
        </mesh>
      ))}
      {nodes.slice(1).map(([x, y, z], index) => (
        <mesh
          key={`ring-${index}`}
          position={[x * 0.55, y * 0.55, z * 0.55]}
          rotation={[y * 0.4, x * 0.5, 0]}
        >
          <torusGeometry args={[0.16, 0.018, 10, 28]} />
          <Metal tone="plum" theme={theme} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function OsLab({theme}: {theme: ThemeMode}) {
  return (
    <group>
      {[0.85, 0.62, 0.4].map((radius, index) => (
        <mesh
          key={radius}
          position={[0, index * 0.28 - 0.28, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[radius, 0.045, 14, 64]} />
          <Metal
            tone={index === 0 ? 'gold' : index === 1 ? 'plum' : 'champagne'}
            theme={theme}
          />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.22, 28, 28]} />
        <Metal tone="dark" theme={theme} />
      </mesh>
    </group>
  );
}

function MailService({theme}: {theme: ThemeMode}) {
  return (
    <group>
      <mesh position={[0.55, 0, 0]}>
        <sphereGeometry args={[0.32, 28, 28]} />
        <Metal tone="dark" theme={theme} />
      </mesh>
      {[-0.55, 0.05, 0.35].map((y, index) => (
        <mesh
          key={y}
          position={[-0.15, y * 0.4, index * 0.08 - 0.08]}
          rotation={[0, 0, -0.55 + index * 0.15]}
        >
          <torusGeometry args={[0.55, 0.028, 10, 48, Math.PI * 1.05]} />
          <Metal tone={index === 1 ? 'gold' : 'champagne'} theme={theme} />
        </mesh>
      ))}
      <mesh position={[-0.85, 0.45, 0.15]}>
        <sphereGeometry args={[0.09, 18, 18]} />
        <Metal tone="gold" theme={theme} />
      </mesh>
    </group>
  );
}

function SignalKala({theme}: {theme: ThemeMode}) {
  return (
    <group>
      {[0.45, 0.75, 1.05].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, index * 0.2]}>
          <torusGeometry args={[radius, 0.025, 12, 72]} />
          <Metal
            tone={index === 0 ? 'gold' : index === 1 ? 'champagne' : 'plum'}
            theme={theme}
          />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.16, 24, 24]} />
        <Metal tone="rose" theme={theme} roughness={0.32} />
      </mesh>
      <mesh position={[1.15, 0, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <Metal tone="gold" theme={theme} />
      </mesh>
    </group>
  );
}

function BeautyShop({theme}: {theme: ThemeMode}) {
  return (
    <group>
      <mesh rotation={[0.4, 0.3, 0.15]}>
        <torusGeometry args={[0.62, 0.14, 24, 64]} />
        <Metal tone="rose" theme={theme} roughness={0.3} />
      </mesh>
      <mesh position={[0.15, 0.2, 0.1]}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <Metal tone="champagne" theme={theme} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.5, 0]}>
        <torusGeometry args={[0.95, 0.03, 12, 80]} />
        <Metal tone="gold" theme={theme} />
      </mesh>
    </group>
  );
}

const exhibits: Record<ProjectId, (props: {theme: ThemeMode}) => JSX.Element> = {
  lyndom: LyndomErp,
  phocus: Phocus,
  'product-matrix': ProductMatrix,
  'website-builder': WebsiteBuilder,
  'gov-portal': GovPortal,
  affiliate: Affiliate,
  'os-lab': OsLab,
  'mail-service': MailService,
  'signal-kala': SignalKala,
  'beauty-shop': BeautyShop,
};

export function Exhibit({
  id,
  theme,
  slotIndex,
  smoothCursor,
  count,
}: {
  id: ProjectId;
  theme: ThemeMode;
  slotIndex: number;
  smoothCursor: {current: number};
  count: number;
}) {
  const root = useRef<Group>(null);
  const sculpture = useRef<Group>(null);
  const Sculpture = exhibits[id];
  const focus = useRef(slotIndex === 0 ? 1 : 0.05);

  useFrame((state, delta) => {
    const group = root.current;
    const art = sculpture.current;
    if (!group || !art) return;

    let slot = slotIndex - smoothCursor.current;
    while (slot > count / 2) slot -= count;
    while (slot <= -count / 2) slot += count;
    const abs = Math.abs(slot);
    let target = 0.04;
    if (abs < 0.45) target = 1;
    else if (abs < 1.45) target = 0.55;
    else if (abs < 2.45) target = 0.12;

    focus.current = MathUtils.damp(focus.current, target, 6, delta);
    const t = focus.current;
    const targetScale = 0.2 + t * t * 0.8;
    group.scale.setScalar(MathUtils.damp(group.scale.x, targetScale, 6, delta));
    group.position.y = MathUtils.damp(group.position.y, t > 0.85 ? 0.1 : 0, 4, delta);
    group.visible = t > 0.035;
    group.traverse((obj) => {
      const mesh = obj as {
        material?: {opacity?: number; transparent?: boolean; depthWrite?: boolean};
      };
      if (!mesh.material || mesh.material.opacity === undefined) return;
      mesh.material.transparent = true;
      mesh.material.depthWrite = t > 0.35;
      mesh.material.opacity = MathUtils.damp(
        mesh.material.opacity,
        0.05 + t * 0.95,
        8,
        delta,
      );
    });
    if (t > 0.82) {
      art.rotation.y = MathUtils.damp(
        art.rotation.y,
        state.clock.elapsedTime * 0.2,
        2.2,
        delta,
      );
    } else {
      art.rotation.y = MathUtils.damp(art.rotation.y, 0, 3, delta);
    }
  });

  return (
    <group ref={root}>
      <Pedestal theme={theme} />
      <group ref={sculpture} position={[0, -0.15, 0]}>
        <Sculpture theme={theme} />
      </group>
    </group>
  );
}
