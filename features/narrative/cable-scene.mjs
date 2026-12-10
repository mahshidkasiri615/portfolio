import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export const width = 1440,
  height = 1110;
const routes = [
  {
    color: '#633B62',
    radius: 0.098,
    points: [
      [0.94, 0.32, 0],
      [0.85, 0.32, 0.08],
      [0.72, 0.34, 0.29],
      [0.55, 0.51, 0.56],
      [0.29, 0.6, 0.69],
      [0.13, 0.47, 0.47],
      [0.18, 0.25, 0],
      [0.36, 0.16, -0.51],
      [0.53, 0.27, -0.85],
      [0.52, 0.47, -0.74],
      [0.45, 0.54, -0.54],
      [0.41, 0.62, -0.25],
      [0.28, 0.73, 0.23],
      [0.25, 0.84, 0.35],
    ],
  },
  {
    color: '#B08048',
    radius: 0.096,
    points: [
      [0.94, 0.41, 0],
      [0.84, 0.41, -0.09],
      [0.7, 0.42, -0.36],
      [0.51, 0.33, -0.6],
      [0.33, 0.23, -0.7],
      [0.16, 0.34, -0.32],
      [0.15, 0.58, 0.23],
      [0.36, 0.68, 0.77],
      [0.51, 0.63, 0.94],
      [0.61, 0.54, 0.91],
      [0.63, 0.45, 0.62],
      [0.65, 0.35, 0.48],
      [0.61, 0.2, 0.21],
      [0.54, 0.19, -0.02],
      [0.45, 0.26, -0.09],
    ],
  },
  {
    color: '#A36C80',
    radius: 0.094,
    points: [
      [0.94, 0.5, 0],
      [0.85, 0.5, 0.05],
      [0.74, 0.53, 0.06],
      [0.65, 0.66, -0.32],
      [0.49, 0.83, -0.47],
      [0.31, 0.79, -0.12],
      [0.25, 0.65, -0.48],
      [0.32, 0.54, -0.58],
      [0.37, 0.44, -0.52],
      [0.38, 0.35, -0.18],
      [0.32, 0.29, 0.28],
      [0.26, 0.32, 0.61],
      [0.25, 0.39, 0.83],
      [0.29, 0.44, 0.9],
      [0.38, 0.46, 0.58],
      [0.47, 0.48, -0.18],
      [0.56, 0.49, -0.78],
      [0.66, 0.44, -0.38],
      [0.73, 0.31, -0.07],
      [0.72, 0.2, 0.41],
      [0.62, 0.14, 0.67],
      [0.54, 0.29, 0.93],
      [0.52, 0.44, 1.1],
    ],
  },
  {
    color: '#B99264',
    radius: 0.09,
    points: [
      [0.94, 0.59, 0],
      [0.86, 0.59, 0],
      [0.74, 0.64, 0.27],
      [0.62, 0.73, 0.63],
      [0.44, 0.7, 0.7],
      [0.36, 0.57, 0.89],
      [0.37, 0.44, 0.85],
      [0.43, 0.34, 0.54],
      [0.52, 0.3, 0.18],
      [0.66, 0.43, -0.12],
      [0.67, 0.64, -0.42],
      [0.56, 0.76, -0.1],
      [0.37, 0.72, -0.55],
      [0.2, 0.68, -0.7],
      [0.12, 0.74, -0.45],
    ],
  },
];

export function createCableScene(renderer, live = false) {
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = !live;
  renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene();
  const cameraDistance = 13;
  const fov = T.MathUtils.radToDeg(2 * Math.atan(3.7 / cameraDistance));
  const camera = new T.PerspectiveCamera(fov, width / height, 0.1, 40);
  camera.position.z = cameraDistance;
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.045);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.48;
  room.dispose();
  // Sample a broad key so the upper strands cast soft shadows at the crossings.
  const keyPositions = live
    ? [[-3, 5]]
    : [
        [-3, 5],
        [-4.3, 4],
        [-3.9, 6.1],
        [-1.7, 4.2],
        [-1.8, 5.9],
      ];
  for (const [x, y] of keyPositions) {
    const key = new T.DirectionalLight('#fff1d9', 3.3 / keyPositions.length);
    key.position.set(x, y, 7);
    key.castShadow = true;
    key.shadow.mapSize.setScalar(live ? 512 : 1024);
    key.shadow.normalBias = 0.012;
    key.shadow.bias = -0.00015;
    scene.add(key);
  }
  scene.add(new T.HemisphereLight('#efe3ff', '#33213b', 0.72));
  const rim = new T.DirectionalLight('#dec4ff', 2.2);
  rim.position.set(4, -2, -5);
  scene.add(rim);

  const strands = [];
  const brass = new T.MeshPhysicalMaterial({
    color: '#bd8f54',
    metalness: 0.76,
    roughness: 0.28,
    clearcoat: 0.48,
  });
  const dark = new T.MeshPhysicalMaterial({color: '#302338', metalness: 0.35, roughness: 0.42});
  const pin = new T.MeshPhysicalMaterial({color: '#e8c890', metalness: 0.78, roughness: 0.21});
  for (const {color, radius, points} of routes) {
    // Project the anchors back onto the same screen coordinates at each depth.
    const path = new T.CatmullRomCurve3(
      points.map(([x, y, z]) => {
        const scale = (cameraDistance - z) / cameraDistance;
        return new T.Vector3((((x - 0.5) * 7.4 * width) / height) * scale, (0.5 - y) * 7.4 * scale, z);
      }),
    );
    const segments = live ? 150 : 230,
      sides = live ? 16 : 28;
    const tube = new T.TubeGeometry(path, segments, radius, sides, false);
    const vertices = tube.attributes.position;
    const centers = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const center = path.getPointAt(t);
      centers.push(center);
      // Match the projected diameter used by the SVG at the four ports.
      const portScale = 0.038 / radius;
      const scale = portScale + (1 - portScale) * T.MathUtils.smoothstep(t, 0, 0.13);
      for (let j = 0; j <= sides; j++) {
        const k = i * (sides + 1) + j;
        vertices.setXYZ(
          k,
          center.x + (vertices.getX(k) - center.x) * scale,
          center.y + (vertices.getY(k) - center.y) * scale,
          center.z + (vertices.getZ(k) - center.z) * scale,
        );
      }
    }
    tube.computeVertexNormals();
    const jacket = new T.MeshPhysicalMaterial({
      color,
      metalness: 0.19,
      roughness: 0.35,
      clearcoat: 0.68,
      clearcoatRoughness: 0.23,
    });
    const mesh = new T.Mesh(tube, jacket);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);

    const terminal = new T.Group();
    terminal.position.copy(path.getPointAt(1));
    terminal.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), path.getTangentAt(1));
    const bands = [
      [-0.105, 0.148, 0.105, 0.092, dark],
      [0.017, 0.115, 0.124, 0.121, brass],
      [0.09, 0.031, 0.12, 0.12, dark],
      [0.137, 0.066, 0.12, 0.107, brass],
      [0.204, 0.07, 0.068, 0.068, pin],
    ];
    for (const [at, length, base, tip, material] of bands) {
      const collar = new T.Mesh(new T.CylinderGeometry(tip, base, length, 24), material);
      collar.position.y = at;
      collar.castShadow = collar.receiveShadow = true;
      terminal.add(collar);
    }
    scene.add(terminal);
    if (live) {
      vertices.setUsage(T.DynamicDrawUsage);
      tube.attributes.normal.setUsage(T.DynamicDrawUsage);
      strands.push({
        mesh,
        tube,
        vertices,
        rest: vertices.array.slice(),
        centers,
        shape: centers.map((center) => center.clone()),
        offsets: new Float32Array(2 * centers.length),
        segments,
        sides,
        terminal,
        restRotation: terminal.quaternion.clone(),
        edited: false,
        dirty: false,
      });
    }
  }

  const vertical = new T.Vector3(0, 1, 0);
  const tangent = new T.Vector3();
  const previousTangent = new T.Vector3();
  const normal = new T.Vector3();
  const binormal = new T.Vector3();
  const radial = new T.Vector3();
  const rotation = new T.Quaternion();
  const raycaster = new T.Raycaster();
  const pointer = new T.Vector2();
  const projected = new T.Vector3();
  const targets = strands.flatMap(({mesh, terminal}) => [mesh, terminal]);
  let hoverX = 0,
    hoverY = 0;
  function flexAt(t) {
    // Hold the first section still at the port. The free length takes up the pull.
    return T.MathUtils.smoothstep(t, 0.07, 0.45) * (0.68 + 0.32 * t);
  }

  function pickCable(x, y) {
    raycaster.setFromCamera(pointer.set(x, y), camera);
    const [hit] = raycaster.intersectObjects(targets);
    if (!hit) return;
    const strand = strands.findIndex(
      ({mesh, terminal}) => hit.object === mesh || hit.object.parent === terminal,
    );
    const t = hit.object === strands[strand].mesh ? (hit.uv?.x ?? 1) : 1;
    const scale = ((cameraDistance - hit.point.z) / cameraDistance) * 7.4;
    return {strand, t, scale, initial: /** @type {Float32Array|undefined} */ (undefined)};
  }

  /** @param {NonNullable<ReturnType<typeof pickCable>>} grab */
  function moveCable(grab, x, y) {
    const strand = strands[grab.strand];
    const {offsets, segments} = strand;
    grab.initial ??= offsets.slice();
    const dx = (x * grab.scale * width) / height;
    const dy = y * grab.scale;
    const t = Math.max(1 / segments, grab.t);
    // Let long pulls carry more of the wire while keeping earlier bends in place.
    const reach = 0.17 + 0.24 * T.MathUtils.smoothstep(Math.hypot(dx, dy), 1, 9);
    for (let ring = 1; ring <= segments; ring++) {
      const progress = ring / segments;
      const weight =
        T.MathUtils.smoothstep(progress, 0, Math.min(t, 0.13)) *
        (1 - T.MathUtils.smoothstep(Math.abs(progress - t), 0, reach));
      offsets[ring * 2] = grab.initial[ring * 2] + dx * weight;
      offsets[ring * 2 + 1] = grab.initial[ring * 2 + 1] + dy * weight;
    }
    strand.edited = strand.dirty = true;
    renderer.shadowMap.needsUpdate = true;
    redraw();
  }

  function resetCables() {
    for (const strand of strands) {
      if (!strand.edited) continue;
      strand.offsets.fill(0);
      strand.edited = false;
      strand.dirty = true;
    }
    renderer.shadowMap.needsUpdate = true;
    draw();
  }

  function redraw() {
    draw(hoverX, hoverY);
  }

  function setView(fullWidth, fullHeight, left, top, viewWidth, viewHeight) {
    camera.setViewOffset(fullWidth, fullHeight, left, top, viewWidth, viewHeight);
  }

  function hitPaths(viewWidth, viewHeight) {
    function point(position) {
      projected.copy(position).project(camera);
      return `${(((projected.x + 1) * viewWidth) / 2).toFixed(1)} ${(((1 - projected.y) * viewHeight) / 2).toFixed(1)}`;
    }
    return strands.map(({shape, terminal}) => {
      radial.set(0, 0.239, 0).applyQuaternion(terminal.quaternion).add(terminal.position);
      return `M${shape.map(point).join('L')}L${point(radial)}`;
    });
  }

  function draw(horizontal = 0, verticalPull = 0) {
    const hoverChanged = hoverX !== horizontal || hoverY !== verticalPull;
    hoverX = horizontal;
    hoverY = verticalPull;
    if (live) {
      for (const [index, strand] of strands.entries()) {
        if (!hoverChanged && !strand.dirty) continue;
        strand.dirty = false;
        const {tube, vertices, rest, centers, shape, segments, sides, terminal, restRotation, offsets} =
          strand;
        const response = 1 - index * 0.08;
        const x = horizontal * response;
        const y = verticalPull * response;
        const z = horizontal * 0.35 - verticalPull * 0.24;
        for (let ring = 0; ring <= segments; ring++) {
          const flex = flexAt(ring / segments);
          const center = centers[ring];
          shape[ring].set(
            center.x + x * flex + offsets[ring * 2],
            center.y + y * flex + offsets[ring * 2 + 1],
            center.z + z * flex,
          );
        }
        if (!strand.edited && !x && !y && !z) {
          vertices.array.set(rest);
          terminal.quaternion.copy(restRotation);
        } else {
          // Transport each tube cross-section along the new centerline.
          previousTangent.copy(tube.tangents[0]);
          normal.copy(tube.normals[0]);
          for (let ring = 0; ring <= segments; ring++) {
            tangent.subVectors(shape[Math.min(ring + 1, segments)], shape[Math.max(0, ring - 1)]);
            if (tangent.lengthSq() < 1e-10) tangent.copy(previousTangent);
            tangent.normalize();
            normal.applyQuaternion(rotation.setFromUnitVectors(previousTangent, tangent));
            binormal.crossVectors(tangent, normal);
            previousTangent.copy(tangent);
            const center = centers[ring];
            const position = shape[ring];
            for (let side = 0; side <= sides; side++) {
              const vertex = ring * (sides + 1) + side;
              const offset = vertex * 3;
              radial.set(rest[offset] - center.x, rest[offset + 1] - center.y, rest[offset + 2] - center.z);
              const u = radial.dot(tube.normals[ring]);
              const v = radial.dot(tube.binormals[ring]);
              radial.copy(position).addScaledVector(normal, u).addScaledVector(binormal, v);
              vertices.setXYZ(vertex, radial.x, radial.y, radial.z);
            }
          }
          terminal.quaternion.setFromUnitVectors(vertical, tangent);
        }
        vertices.needsUpdate = true;
        tube.computeVertexNormals();
        tube.computeBoundingSphere();
        terminal.position.copy(shape[segments]);
      }
    }
    renderer.render(scene, camera);
  }

  return {
    draw,
    redraw,
    setView,
    hitPaths,
    pickCable,
    moveCable,
    resetCables,
    dispose() {
      scene.traverse((object) => {
        object.geometry?.dispose();
        object.material?.dispose();
        object.shadow?.dispose();
      });
      environment.dispose();
      pmrem.dispose();
    },
  };
}
