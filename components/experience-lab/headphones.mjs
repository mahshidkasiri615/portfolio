import * as T from 'three';

export function createHeadphones(){
  const product=new T.Group();
  const finish=new T.MeshPhysicalMaterial({color:'#aa7855',metalness:.78,roughness:.27,clearcoat:.32});
  const trim=new T.MeshStandardMaterial({color:'#f1c497',metalness:.82,roughness:.25});
  const leather=new T.MeshStandardMaterial({color:'#2b2028',roughness:.72});
  const fabric=new T.MeshStandardMaterial({color:'#19151d',roughness:.97});
  function add(geometry,material,x=0,y=0,z=0){
    const object=new T.Mesh(geometry,material);
    object.position.set(x,y,z);
    object.castShadow=object.receiveShadow=true;
    product.add(object);
    return object;
  }
  const arch = new T.CatmullRomCurve3([
    [-1.03,.22,0],[-1.03,.69,0],[-.84,1.15,0],[-.47,1.45,0],[0,1.56,0],
    [.47,1.45,0],[.84,1.15,0],[1.03,.69,0],[1.03,.22,0],
  ].map(([x,y,z])=>new T.Vector3(x,y,z)));
  const band=add(new T.TubeGeometry(arch,64,.102,14,false),finish);
  band.scale.z=1.65;
  const lining=add(new T.TubeGeometry(arch,64,.075,14,false),leather,0,-.076,0);
  lining.scale.z=1.86;
  for(const side of [-1,1]){
    add(new T.CapsuleGeometry(.064,.35,6,16),trim,side*1.03,.23);
    add(new T.SphereGeometry(.145,24,16),finish,side*1.04,-.015);
    function cup(geometry,material,x){
      const shape=add(geometry,material,side*x,-.39,.025);
      shape.rotation.z=-Math.PI/2;
      shape.scale.x=1.13;
      return shape;
    }
    cup(new T.CylinderGeometry(.50,.45,.28,64,1,false),finish,1.045);
    cup(new T.CylinderGeometry(.414,.448,.095,64),trim,1.21);
    cup(new T.CylinderGeometry(.323,.36,.065,64),finish,1.267);
    cup(new T.CylinderGeometry(.37,.37,.075,48),fabric,.83);
    const cushion=add(new T.TorusGeometry(.354,.133,16,56),leather,side*.863,-.39,.025);
    cushion.rotation.y=Math.PI/2;
    cushion.scale.y=1.2;
    for(let i=0;i<5;i++){
      add(new T.SphereGeometry(.013,8,6),fabric,side*1.12,-.79,.16+i*.056);
    }
    add(new T.CapsuleGeometry(.033,.07,5,12),trim,side*1.15,-.74,.34);
  }
  product.rotation.y=-.23;
  return {product,finish};
}
