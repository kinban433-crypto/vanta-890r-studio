import * as THREE from "three";

export interface NormalizedTransform {
  scale: number;
  position: [number, number, number];
  dimensions: [number, number, number];
}

/**
 * Normalises a loaded glTF scene so its longest axis equals `targetLength`
 * metres, its X/Z footprint is centred on the origin, and the lowest point
 * (the tyre contact patch) rests exactly on `y = 0`.
 */
export function computeNormalizedTransform(
  object: THREE.Object3D,
  targetLength = 2.1,
  logAudit = process.env.NODE_ENV === "development"
): NormalizedTransform {
  const box = new THREE.Box3().setFromObject(object);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxAxis = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetLength / maxAxis;

  if (logAudit) {
    const meshes: string[] = [];
    const materials = new Set<string>();

    object.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      meshes.push(mesh.name || "(unnamed mesh)");
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((material) => materials.add(material.name || material.type));
    });

    console.info("[GLB audit] raw size (m):", size.toArray().map((n) => Number(n.toFixed(3))));
    console.info("[GLB audit] meshes:", meshes);
    console.info("[GLB audit] materials:", Array.from(materials));
  }

  return {
    scale,
    position: [-center.x * scale, -box.min.y * scale, -center.z * scale],
    dimensions: [size.x * scale, size.y * scale, size.z * scale],
  };
}

/** Converts a point authored in raw model space into the normalised world space. */
export function toNormalizedPoint(
  point: [number, number, number],
  transform: NormalizedTransform
): [number, number, number] {
  return [
    point[0] * transform.scale + transform.position[0],
    point[1] * transform.scale + transform.position[1],
    point[2] * transform.scale + transform.position[2],
  ];
}
