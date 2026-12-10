import {useEffect, useRef} from 'react';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createHeadphones} from './headphones.mjs';
import type {StudioSettings} from './configurator';
import {lab as styles} from './lab-styles';

export default function Studio({
  settings,
  camera,
  label,
  onUnavailable,
}: {
  settings: StudioSettings;
  camera: number;
  label: string;
  onUnavailable: () => void;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const live = useRef<{apply: (settings: StudioSettings, reset: boolean) => void} | null>(null);
  const latest = useRef({settings, camera, onUnavailable});
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({alpha: true, antialias: true, powerPreference: 'low-power'});
    } catch {
      latest.current.onUnavailable();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setClearColor(0, 0);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.27;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    const scene = new T.Scene();
    const view = new T.PerspectiveCamera(36, 1, 0.1, 30);
    const starting = new T.Vector3(3.35, 1.65, 4.35).normalize();
    const controls = new OrbitControls(view, renderer.domElement);
    controls.target.set(0, 0.27, 0);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.14;
    controls.maxPolarAngle = Math.PI * 0.76;
    controls.autoRotateSpeed = 0.9;
    const pmrem = new T.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.05);
    room.dispose();
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.62;
    scene.add(new T.HemisphereLight('#faf1ff', '#412c44', 1.25));
    const key = new T.DirectionalLight('#fff0dd', 3);
    key.castShadow = true;
    key.shadow.mapSize.set(512, 512);
    key.shadow.normalBias = 0.018;
    key.shadow.radius = 3;
    scene.add(key);
    const rim = new T.PointLight('#d9b7fa', 26);
    rim.position.set(1, 2, -3);
    scene.add(rim);
    const {product, finish} = createHeadphones();
    scene.add(product);
    const floor = new T.Mesh(new T.PlaneGeometry(24, 24), new T.ShadowMaterial({opacity: 0.34}));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.05;
    floor.receiveShadow = true;
    scene.add(floor);

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const target = new T.Color();
    const cameraDirection = new T.Vector3();
    let frame = 0,
      visible = true,
      previousZoom = 0,
      targetRoughness = 0.27,
      targetMetalness = 0.78,
      lastTime = 0;
    function wake() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    function draw(time: number) {
      frame = 0;
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = time;
      controls.update(dt);
      const blend = motion.matches ? 1 : 1 - Math.exp(-14 * dt);
      finish.color.lerp(target, blend);
      finish.roughness = T.MathUtils.lerp(finish.roughness, targetRoughness, blend);
      finish.metalness = T.MathUtils.lerp(finish.metalness, targetMetalness, blend);
      renderer.render(scene, view);
      if (
        controls.autoRotate ||
        Math.abs(finish.roughness - targetRoughness) > 0.003 ||
        Math.abs(finish.metalness - targetMetalness) > 0.003 ||
        Math.max(
          Math.abs(finish.color.r - target.r),
          Math.abs(finish.color.g - target.g),
          Math.abs(finish.color.b - target.b),
        ) > 0.003
      )
        wake();
      else lastTime = 0;
    }
    const resize = new ResizeObserver(([entry]) => {
      const {width, height} = entry.contentRect;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      view.aspect = width / height;
      view.updateProjectionMatrix();
      wake();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
      }
    });
    const apply = (value: StudioSettings, reset: boolean) => {
      if (reset || previousZoom !== value.zoom) {
        if (reset) cameraDirection.copy(starting);
        else cameraDirection.subVectors(view.position, controls.target).normalize();
        view.position.copy(controls.target).addScaledVector(cameraDirection, value.zoom);
        controls.update();
        previousZoom = value.zoom;
      }
      const theta = T.MathUtils.degToRad(value.angle);
      key.position.set(Math.sin(theta) * 3.2, 3.8, Math.cos(theta) * 3.2);
      key.intensity = value.intensity;
      target.set(value.color);
      targetRoughness = value.matte ? 0.69 : 0.27;
      targetMetalness = value.matte ? 0.08 : 0.78;
      controls.autoRotate = value.rotate;
      wake();
    };
    const lost = () => latest.current.onUnavailable();
    const orbit = new T.Spherical();
    const onKey = (event: KeyboardEvent) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      orbit.setFromVector3(cameraDirection.subVectors(view.position, controls.target));
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
        orbit.theta += event.key === 'ArrowLeft' ? -0.14 : 0.14;
      else
        orbit.phi = T.MathUtils.clamp(
          orbit.phi + (event.key === 'ArrowUp' ? -0.14 : 0.14),
          controls.minPolarAngle,
          controls.maxPolarAngle,
        );
      view.position.copy(cameraDirection.setFromSpherical(orbit)).add(controls.target);
      controls.update();
      wake();
    };
    controls.addEventListener('change', wake);
    renderer.domElement.addEventListener('webglcontextlost', lost);
    host.append(renderer.domElement);
    host.addEventListener('keydown', onKey);
    resize.observe(host);
    intersection.observe(host);
    live.current = {apply};
    apply(latest.current.settings, true);
    return () => {
      live.current = null;
      resize.disconnect();
      intersection.disconnect();
      cancelAnimationFrame(frame);
      controls.removeEventListener('change', wake);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', lost);
      renderer.domElement.remove();
      host.removeEventListener('keydown', onKey);
      const materials = new Set<T.Material>();
      scene.traverse((object) => {
        if (object instanceof T.Mesh) {
          object.geometry.dispose();
          for (const material of [object.material].flat()) materials.add(material);
        }
      });
      materials.forEach((material) => material.dispose());
      key.shadow.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);
  const lastCamera = useRef(camera);
  useEffect(() => {
    latest.current = {settings, camera, onUnavailable};
    live.current?.apply(settings, lastCamera.current !== camera);
    lastCamera.current = camera;
  }, [settings, camera, onUnavailable]);
  return <div className={styles.studioCanvas} ref={mount} role="group" aria-label={label} tabIndex={0} />;
}
