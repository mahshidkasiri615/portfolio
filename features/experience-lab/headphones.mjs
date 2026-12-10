import * as T from 'three';

export function createHeadphones() {
  const product = new T.Group();
  const finish = new T.MeshPhysicalMaterial({
    color: '#aa7855',
    metalness: 0.78,
    roughness: 0.27,
    clearcoat: 0.32,
  });
  const trim = new T.MeshStandardMaterial({color: '#f1c497', metalness: 0.82, roughness: 0.25});
  const leather = new T.MeshStandardMaterial({color: '#2b2028', roughness: 0.72});
  const fabric = new T.MeshStandardMaterial({color: '#19151d', roughness: 0.97});
  function add(geometry, material, x = 0, y = 0, z = 0) {
    const object = new T.Mesh(geometry, material);
    object.position.set(x, y, z);
    object.castShadow = object.receiveShadow = true;
    product.add(object);
    return object;
  }
  const arch = new T.CatmullRomCurve3(
    [
      [-1.03, 0.22, 0],
      [-1.03, 0.69, 0],
      [-0.84, 1.15, 0],
      [-0.47, 1.45, 0],
      [0, 1.56, 0],
      [0.47, 1.45, 0],
      [0.84, 1.15, 0],
      [1.03, 0.69, 0],
      [1.03, 0.22, 0],
    ].map(([x, y, z]) => new T.Vector3(x, y, z)),
  );
  const band = add(new T.TubeGeometry(arch, 64, 0.102, 14, false), finish);
  band.scale.z = 1.65;
  const lining = add(new T.TubeGeometry(arch, 64, 0.075, 14, false), leather, 0, -0.076, 0);
  lining.scale.z = 1.86;
  for (const side of [-1, 1]) {
    add(new T.CapsuleGeometry(0.064, 0.35, 6, 16), trim, side * 1.03, 0.23);
    add(new T.SphereGeometry(0.145, 24, 16), finish, side * 1.04, -0.015);
    function cup(geometry, material, x) {
      const shape = add(geometry, material, side * x, -0.39, 0.025);
      shape.rotation.z = -Math.PI / 2;
      shape.scale.x = 1.13;
      return shape;
    }
    cup(new T.CylinderGeometry(0.5, 0.45, 0.28, 64, 1, false), finish, 1.045);
    cup(new T.CylinderGeometry(0.414, 0.448, 0.095, 64), trim, 1.21);
    cup(new T.CylinderGeometry(0.323, 0.36, 0.065, 64), finish, 1.267);
    cup(new T.CylinderGeometry(0.37, 0.37, 0.075, 48), fabric, 0.83);
    const cushion = add(new T.TorusGeometry(0.354, 0.133, 16, 56), leather, side * 0.863, -0.39, 0.025);
    cushion.rotation.y = Math.PI / 2;
    cushion.scale.y = 1.2;
    for (let i = 0; i < 5; i++) {
      add(new T.SphereGeometry(0.013, 8, 6), fabric, side * 1.12, -0.79, 0.16 + i * 0.056);
    }
    add(new T.CapsuleGeometry(0.033, 0.07, 5, 12), trim, side * 1.15, -0.74, 0.34);
  }
  product.rotation.y = -0.23;
  return {product, finish};
}
