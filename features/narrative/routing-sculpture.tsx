'use client';

import {Environment, Lightformer} from '@react-three/drei';
import {useFrame, useThree} from '@react-three/fiber';
import {useEffect, useMemo, useRef, useSyncExternalStore} from 'react';
import {
  CatmullRomCurve3,
  Color,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  Path,
  Shape,
  TubeGeometry,
  Vector3,
} from 'three';

import {readTheme, watchTheme} from '@/features/theme/theme';

const lightLook = {
  gates: ['#9B4FC4', '#7A2F9E', '#8E45B5', '#5A1F7A', '#C4892E'],
  inner: ['#D4A8EA', '#9B4FC4', '#B45FE0', '#7A2F9E', '#E0B15A'],
  strands: ['#B45FE0', '#8E45B5', '#E0B15A', '#A855D4', '#C4892E', '#9B4FC4', '#7A2F9E', '#D4A44A'],
  pulse: '#F6E2B0',
  exit: '#EED9F8',
  rail: '#C4892E',
  hemi: ['#FFF8F0', '#E5D4F0'] as [string, string],
  key: '#FFF4E6',
  fill: '#E0B15A',
};
const darkLook = {
  gates: ['#8E6A88', '#B889A8', '#C9A06E', '#E3BF91', '#EED4A8'],
  inner: ['#6B4F68', '#8E5F86', '#A67C6A', '#C9A06E', '#E3BF91'],
  strands: ['#C9A8C0', '#E3BF91', '#D4B4C8', '#B889A8', '#EED4A8', '#C4A3B8', '#E8D5E0', '#B889A8'],
  pulse: '#FFF1CD',
  exit: '#D9C4E0',
  rail: '#E3BF91',
  hemi: ['#E8D5E0', '#2A2030'] as [string, string],
  key: '#F7F1E8',
  fill: '#E3BF91',
};

/** Five hexagonal apertures: Understand (wide/open) → Simplify → Build (tight/precise) */
const gateSpecs = [
  {x: -1.48, radius: 1.18, rim: 0.16, depth: 0.14, twist: -0.18},
  {x: -0.78, radius: 1.02, rim: 0.14, depth: 0.16, twist: 0.1},
  {x: -0.08, radius: 0.86, rim: 0.12, depth: 0.17, twist: 0.04},
  {x: 0.58, radius: 0.7, rim: 0.1, depth: 0.15, twist: -0.03},
  {x: 1.18, radius: 0.54, rim: 0.085, depth: 0.12, twist: 0},
];

const strandSeeds = [
  {y: 1.18, z: -1.05, mid: 0.62, end: 0.06},
  {y: 0.78, z: 0.92, mid: -0.48, end: -0.1},
  {y: 0.38, z: -1.12, mid: 0.22, end: 0.03},
  {y: 0.02, z: 0.98, mid: -0.32, end: -0.05},
  {y: -0.36, z: -0.88, mid: 0.4, end: 0.08},
  {y: -0.74, z: 0.7, mid: -0.18, end: -0.03},
  {y: -1.08, z: -0.52, mid: 0.28, end: 0.04},
  {y: -1.28, z: 0.34, mid: -0.1, end: -0.02},
];

function hexPath(path: Path, radius: number, cut = 0) {
  for (let i = 0; i < 6; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 3;
    const r = radius - cut;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  path.closePath();
}

function gateGeometry({radius, rim, depth}: (typeof gateSpecs)[number]) {
  const face = new Shape();
  hexPath(face, radius);
  const aperture = new Path();
  hexPath(aperture, radius - rim, 0.02);
  face.holes.push(aperture);
  const mesh = new ExtrudeGeometry(face, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  return mesh.translate(0, 0, -depth / 2);
}

function makeStrand(seed: (typeof strandSeeds)[number], index: number) {
  const chaos = 1.25 - index * 0.07;
  const sway = (n: number) => Math.sin(index * 1.7 + n) * (0.28 - index * 0.02);
  const start = new Vector3(-2.65 + index * 0.04, seed.y * 1.08, seed.z * chaos);
  const curve = new CatmullRomCurve3([
    start,
    new Vector3(-2.2, seed.y + sway(0), seed.z * 0.95 + sway(1) * 0.4),
    new Vector3(-1.7, seed.y * 0.75 + sway(2) * 0.5, seed.z * 0.6 + sway(3) * 0.55),
    new Vector3(-1.15, seed.y * 0.42 + seed.mid * 0.4 + sway(4) * 0.35, seed.z * 0.28 + sway(5) * 0.3),
    new Vector3(-0.45, seed.y * 0.18 + seed.mid * 0.55, seed.z * 0.1),
    new Vector3(0.25, seed.end * 0.55 + seed.mid * 0.18, seed.z * 0.03),
    new Vector3(0.9, seed.end * 0.3, 0),
    new Vector3(1.45, seed.end * 0.12, 0),
    new Vector3(2.28, 0, 0),
  ]);
  return {curve, start, tube: new TubeGeometry(curve, 128, 0.016 + index * 0.001, 7, false)};
}

function heroProgress() {
  const hero = document.querySelector('.hero');
  if (!hero) return 0;
  const rect = hero.getBoundingClientRect();
  const span = rect.height + window.innerHeight * 0.35;
  return MathUtils.clamp((-rect.top + 40) / span, 0, 1);
}

export function RoutingSculpture({alternate}: {alternate: boolean}) {
  const model = useRef<Group>(null);
  const gateGroup = useRef<Group>(null);
  const routeGroup = useRef<Group>(null);
  const exitGroup = useRef<Group>(null);
  const pulses = useRef<(Mesh | null)[]>([]);
  const time = useRef(0);
  const intro = useRef(0);
  const scroll = useRef(0);
  const target = useMemo(() => new Vector3(), []);
  const colorA = useMemo(() => new Color(), []);
  const colorB = useMemo(() => new Color(), []);
  const getScene = useThree((state) => state.get);
  const theme = useSyncExternalStore(watchTheme, readTheme, () => 'light' as const);
  const palette = theme === 'light' ? lightLook : darkLook;
  const frames = useMemo(() => gateSpecs.map(gateGeometry), []);
  const routes = useMemo(() => strandSeeds.map(makeStrand), []);

  useEffect(() => {
    const {gl} = getScene();
    gl.toneMappingExposure = theme === 'light' ? 1.16 : 1.06;
  }, [getScene, theme]);

  useEffect(
    () => () => {
      frames.forEach((frame) => frame.dispose());
      routes.forEach(({tube}) => tube.dispose());
    },
    [frames, routes],
  );

  useFrame(({pointer, size: {width, height}}, delta) => {
    if (!model.current || !gateGroup.current || !routeGroup.current || !exitGroup.current) return;
    const dt = Math.min(delta, 0.05);
    time.current += dt;
    intro.current = MathUtils.damp(intro.current, 1, 1.2, dt);
    scroll.current = MathUtils.damp(scroll.current, heroProgress(), 3.1, dt);
    const t = time.current;
    const assemble = intro.current;
    const clarify = scroll.current;

    model.current.rotation.x = MathUtils.damp(model.current.rotation.x, 0.16 - pointer.y * 0.14, 4.4, dt);
    model.current.rotation.y = MathUtils.damp(
      model.current.rotation.y,
      -0.55 + pointer.x * 0.22 + Math.sin(t * 0.4) * 0.04,
      4.4,
      dt,
    );
    model.current.rotation.z = 0.36 + Math.sin(t * 0.25) * 0.015;
    model.current.position.y = Math.sin(t * 0.5) * 0.03;
    model.current.scale.setScalar(Math.min(1, width / height) * (0.84 + 0.16 * assemble));

    gateGroup.current.children.forEach((child, index) => {
      const gate = child as Group;
      const settle = 1 - clarify;
      gate.position.y = Math.sin(t * 0.38 + index) * 0.025 * settle;
      gate.rotation.z = gateSpecs[index].twist * settle + settle * (index % 2 ? 0.03 : -0.03);
      gate.scale.setScalar(0.9 + assemble * 0.1 - index * 0.012 * clarify);
    });

    routeGroup.current.children.forEach((child, index) => {
      const bundle = child as Group;
      const spread = (1 - clarify * 0.9) * (1 - index * 0.04);
      bundle.position.y = Math.sin(t * 0.48 + index * 0.65) * 0.035 * spread;
      bundle.position.z = Math.cos(t * 0.32 + index) * 0.025 * spread;
      const tube = bundle.children[0] as Mesh;
      const material = tube.material as unknown as {color: Color; emissive: Color; emissiveIntensity: number};
      colorA.set(palette.strands[index % palette.strands.length]);
      colorB.set(palette.rail);
      material.color.copy(colorA).lerp(colorB, clarify * 0.6);
      material.emissive.copy(material.color);
      material.emissiveIntensity = alternate ? 0.22 : 0.06 + clarify * 0.1;
    });

    exitGroup.current.scale.setScalar(0.88 + assemble * 0.12 + clarify * 0.1);
    exitGroup.current.position.x = 1.88 - clarify * 0.05;

    pulses.current.forEach((pulse, index) => {
      if (!pulse) return;
      const progress = (t * 0.12 + index * 0.12) % 1;
      pulse.position.copy(routes[index].curve.getPointAt(progress, target));
      const visible = assemble * 0.95;
      pulse.scale.setScalar(
        Math.min(1, progress * 16, (1 - progress) * 16) * visible * (0.65 + clarify * 0.35),
      );
      const mat = pulse.material as unknown as {color: Color};
      mat.color.set(palette.pulse);
    });
  });

  return (
    <>
      <Environment resolution={128} frames={1}>
        <Lightformer
          intensity={5}
          color="#FFF6EA"
          position={[-3.1, 4.1, 4]}
          rotation={[0.25, -0.35, 0.2]}
          scale={[5.2, 3, 1]}
        />
        <Lightformer
          intensity={3.4}
          color="#E8D5E0"
          position={[3.8, 1.2, 2]}
          rotation={[0, 1.35, 0]}
          scale={[2.1, 5, 1]}
        />
        <Lightformer
          intensity={2.6}
          color="#E3BF91"
          position={[0, -3.1, 3]}
          rotation={[0.85, 0, 0]}
          scale={[5, 1, 1]}
        />
        <Lightformer
          intensity={2.4}
          color="#F2EAF3"
          position={[0, 1.2, -4]}
          rotation={[0, Math.PI, 0]}
          scale={[5, 3, 1]}
        />
      </Environment>
      <hemisphereLight args={[palette.hemi[0], palette.hemi[1], 1.1]} />
      <directionalLight position={[-2.1, 4.1, 5]} intensity={2.25} color={palette.key} />
      <directionalLight position={[3.8, -1.1, -2]} intensity={1.35} color={palette.fill} />

      <group ref={model} rotation={[0.16, -0.55, 0.36]}>
        <group ref={gateGroup}>
          {gateSpecs.map((gate, index) => (
            <group key={gate.x} position-x={gate.x} rotation={[0, Math.PI / 2, gate.twist]}>
              <mesh geometry={frames[index]}>
                <meshPhysicalMaterial
                  attach="material-0"
                  color={palette.gates[index]}
                  metalness={0.58}
                  roughness={0.32}
                  clearcoat={0.68}
                />
                <meshPhysicalMaterial
                  attach="material-1"
                  color={palette.inner[index]}
                  metalness={0.66}
                  roughness={0.24}
                  clearcoat={0.8}
                />
              </mesh>
            </group>
          ))}
        </group>

        <group ref={routeGroup}>
          {routes.map(({tube, start}, index) => (
            <group key={index}>
              <mesh geometry={tube}>
                <meshPhysicalMaterial
                  color={palette.strands[index % palette.strands.length]}
                  metalness={0.38}
                  roughness={0.3}
                  clearcoat={0.62}
                  emissive={palette.strands[index % palette.strands.length]}
                  emissiveIntensity={0.08}
                />
              </mesh>
              <mesh position={start} rotation-z={Math.PI / 2}>
                <cylinderGeometry args={[0.036, 0.026, 0.065, 8]} />
                <meshStandardMaterial color={palette.rail} metalness={0.64} roughness={0.28} />
              </mesh>
              <mesh
                ref={(node) => {
                  pulses.current[index] = node;
                }}
              >
                <sphereGeometry args={[0.022, 8, 6]} />
                <meshBasicMaterial color={palette.pulse} toneMapped={false} />
              </mesh>
            </group>
          ))}
        </group>

        <group ref={exitGroup} position={[1.88, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.82, 0.34, 0.09]} />
            <meshPhysicalMaterial
              color={palette.exit}
              transmission={0.78}
              thickness={0.12}
              ior={1.35}
              roughness={0.18}
              attenuationColor={palette.strands[1]}
              attenuationDistance={0.7}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[0.82, 0.01, 0.016]} />
            <meshPhysicalMaterial color={palette.rail} metalness={0.74} roughness={0.22} />
          </mesh>
          <mesh position={[0.48, 0, 0]}>
            <boxGeometry args={[0.14, 0.22, 0.07]} />
            <meshPhysicalMaterial
              color={palette.gates[4]}
              metalness={0.52}
              roughness={0.26}
              clearcoat={0.72}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}
