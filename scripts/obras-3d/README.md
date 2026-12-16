# Obras en 3D de la landing

1. En el 4D, con la obra abierta: Aspecto → «Exportar a Twinmotion / Unreal» (baja un .glb).
2. Aligerar: `npm i @gltf-transform/core@4.1.1 @gltf-transform/functions@4.1.1 @gltf-transform/extensions@4.1.1 meshoptimizer@0.22.0`
   y `node liviano.mjs <export.glb> ../../public/obras/<obra>.glb 260` (260 = radio en metros del entorno que se deja).
3. Agregar la obra a `OBRAS` en src/nueva/ObrasEn3D.jsx.
