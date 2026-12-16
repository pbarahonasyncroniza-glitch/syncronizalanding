// Visor 3D simple de una obra para la landing (16-dic-2026, Pedro: «que puedan
// ver nuestras obras en un visor simple, sin herramientas»). Carga el .glb que
// exporta el 4D (aligerado con scripts/obras-3d), y solo deja girar, acercar y
// mover la cámara. Gira solo hasta que la persona lo toca.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export function montarVisor(lienzo, url, { alAvance, alListo, alError } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const escena = new THREE.Scene();
  const cielo = new THREE.Color('#cfdbe6');
  escena.background = cielo;
  escena.fog = new THREE.Fog(cielo, 260, 700);
  escena.add(new THREE.HemisphereLight('#eef4ff', '#8a7d68', 1.6));
  const sol = new THREE.DirectionalLight('#fff3e0', 2.4);
  sol.position.set(-120, 180, 90);
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -160, right: 160, top: 160, bottom: -160, near: 10, far: 600 });
  sol.shadow.bias = -0.0005;
  escena.add(sol);

  const camara = new THREE.PerspectiveCamera(40, 1, 1, 3000);
  const controles = new OrbitControls(camara, lienzo);
  controles.enableDamping = true;
  controles.maxPolarAngle = Math.PI * 0.47;
  controles.autoRotate = true;
  controles.autoRotateSpeed = 0.6;
  const parar = () => { controles.autoRotate = false; };
  lienzo.addEventListener('pointerdown', parar, { once: true });
  lienzo.addEventListener('wheel', parar, { once: true, passive: true });

  const cargador = new GLTFLoader();
  cargador.setMeshoptDecoder(MeshoptDecoder);
  let modelo = null;
  cargador.load(url, (g) => {
    modelo = g.scene;
    modelo.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = o.receiveShadow = true;
    });
    escena.add(modelo);
    // La cámara a la obra: lo que tiene «S0…» (las semanas del programa) es el edificio.
    const caja = new THREE.Box3();
    modelo.traverse((o) => { if (o.isMesh && /^S\d{3}|Sin programa/.test(o.name)) caja.expandByObject(o); });
    if (caja.isEmpty()) caja.setFromObject(modelo);
    const centro = caja.getCenter(new THREE.Vector3());
    const r = Math.max(caja.getSize(new THREE.Vector3()).length() / 2, 20);
    controles.target.copy(centro);
    camara.position.set(centro.x + r * 1.3, centro.y + r * 0.9, centro.z + r * 1.3);
    controles.minDistance = r * 0.3;
    controles.maxDistance = r * 4;
    sol.target.position.copy(centro);
    escena.add(sol.target);
    controles.update();
    alListo?.();
  }, (e) => { if (e.total) alAvance?.(e.loaded / e.total); }, (err) => alError?.(err));

  const ajustar = () => {
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(ajustar);
  ro.observe(lienzo);
  ajustar();
  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(lienzo);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    controles.update();
    renderer.render(escena, camara);
  });

  return () => {
    renderer.setAnimationLoop(null);
    ro.disconnect(); io.disconnect(); controles.dispose();
    modelo?.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach((m) => m?.dispose()); } });
    renderer.dispose();
  };
}
