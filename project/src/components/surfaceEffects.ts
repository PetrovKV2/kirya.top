import * as THREE from "three";

type SurfaceAnchor = {
  point: THREE.Vector3;
  normal: THREE.Vector3;
};

export type SurfaceEffects = {
  floraGroup: THREE.Group;
  floraMaterials: THREE.MeshStandardMaterial[];
  snowGroup: THREE.Group;
  snowMaterials: THREE.MeshStandardMaterial[];
};

const UP = new THREE.Vector3(0, 1, 0);

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function sampleSurfaceAnchors(mesh: THREE.Mesh, bounds: THREE.Box3, count: number): SurfaceAnchor[] {
  const raycaster = new THREE.Raycaster();
  const anchors: SurfaceAnchor[] = [];
  const width = bounds.max.x - bounds.min.x;
  const depth = bounds.max.z - bounds.min.z;
  mesh.updateMatrixWorld(true);

  for (let attempt = 0; attempt < count * 16 && anchors.length < count; attempt += 1) {
    const originLocal = new THREE.Vector3(
      randomBetween(bounds.min.x, bounds.max.x),
      bounds.max.y + 3,
      randomBetween(bounds.min.z - 0.08, bounds.max.z + 0.08)
    );
    const originWorld = mesh.localToWorld(originLocal.clone());
    const directionWorld = new THREE.Vector3(0, -1, 0).transformDirection(mesh.matrixWorld);
    raycaster.set(originWorld, directionWorld);
    const hit = raycaster.intersectObject(mesh, false).find((intersection) => {
      const normal = intersection.face?.normal;
      return Boolean(normal && normal.y > 0.45);
    });
    if (!hit?.face) continue;

    const point = mesh.worldToLocal(hit.point.clone());
    const normal = hit.face.normal.clone().normalize();
    const tooClose = anchors.some((anchor) => anchor.point.distanceTo(point) < Math.min(width, depth) * 0.18);
    if (!tooClose) anchors.push({ point, normal });
  }

  return anchors;
}

function findSurfacePoint(
  mesh: THREE.Mesh,
  x: number,
  y: number,
  z: number
): SurfaceAnchor | null {
  const raycaster = new THREE.Raycaster();
  const originWorld = mesh.localToWorld(new THREE.Vector3(x, y, z));
  const directionWorld = new THREE.Vector3(0, -1, 0).transformDirection(mesh.matrixWorld);
  raycaster.set(originWorld, directionWorld);
  const hit = raycaster.intersectObject(mesh, false).find((intersection) => {
    const normal = intersection.face?.normal;
    return Boolean(normal && normal.y > 0.35);
  });
  if (!hit?.face) return null;
  return {
    point: mesh.worldToLocal(hit.point.clone()),
    normal: hit.face.normal.clone().normalize(),
  };
}

function addMoss(
  floraGroup: THREE.Group,
  materials: THREE.MeshStandardMaterial[],
  anchors: SurfaceAnchor[]
): void {
  const mossMaterial = new THREE.MeshStandardMaterial({
    color: 0x4c9a5c,
    roughness: 0.92,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  const mossHighlight = new THREE.MeshStandardMaterial({
    color: 0x9acb67,
    roughness: 0.86,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  materials.push(mossMaterial, mossHighlight);

  const mossGeometry = new THREE.SphereGeometry(0.13, 6, 4);
  anchors.forEach((anchor, anchorIndex) => {
    const patch = new THREE.Group();
    patch.position.copy(anchor.point).addScaledVector(anchor.normal, 0.045);
    patch.quaternion.setFromUnitVectors(UP, anchor.normal);
    patch.userData.delay = 0.08 + (anchorIndex % 6) * 0.055;

    const tuftCount = 4 + (anchorIndex % 3);
    for (let i = 0; i < tuftCount; i += 1) {
      const tuft = new THREE.Mesh(mossGeometry, i % 3 === 0 ? mossHighlight : mossMaterial);
      tuft.position.set(randomBetween(-0.23, 0.23), randomBetween(0.01, 0.07), randomBetween(-0.18, 0.18));
      tuft.scale.set(randomBetween(0.65, 1.35), randomBetween(0.45, 0.8), randomBetween(0.65, 1.2));
      tuft.userData.baseScale = tuft.scale.clone();
      patch.add(tuft);
    }
    floraGroup.add(patch);
  });
}

function addVines(
  mesh: THREE.Mesh,
  bounds: THREE.Box3,
  floraGroup: THREE.Group,
  materials: THREE.MeshStandardMaterial[],
  anchors: SurfaceAnchor[]
): void {
  const vineMaterial = new THREE.MeshStandardMaterial({
    color: 0x3d7e48,
    roughness: 0.8,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  materials.push(vineMaterial);

  anchors.slice(0, 7).forEach((anchor, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    const points: THREE.Vector3[] = [anchor.point.clone().addScaledVector(anchor.normal, 0.06)];
    const step = Math.max(0.45, (bounds.max.x - bounds.min.x) / 12);
    for (let segment = 1; segment < 5; segment += 1) {
      const x = anchor.point.x + direction * step * segment;
      const next = findSurfacePoint(mesh, x, bounds.max.y + 3, anchor.point.z + randomBetween(-0.04, 0.04));
      if (!next) break;
      points.push(next.point.clone().addScaledVector(next.normal, 0.06));
    }
    if (points.length < 2) return;

    const curve = new THREE.CatmullRomCurve3(points);
    const vine = new THREE.Mesh(new THREE.TubeGeometry(curve, points.length * 5, 0.045, 5, false), vineMaterial);
    vine.userData.delay = 0.2 + index * 0.045;
    vine.userData.baseScale = new THREE.Vector3(1, 1, 1);
    floraGroup.add(vine);
  });
}

function addFlower(
  anchor: SurfaceAnchor,
  index: number,
  width: number,
  flowerGroup: THREE.Group,
  materials: THREE.MeshStandardMaterial[]
): void {
  const stemMaterial = new THREE.MeshStandardMaterial({
    color: 0x5d9f5b,
    roughness: 0.55,
    transparent: true,
    opacity: 0,
  });
  const palette = [0xffcb6b, 0xfffaf0, 0xd3a6ff, 0xff8f83, 0x83ccf4];
  const bloomMaterial = new THREE.MeshStandardMaterial({
    color: palette[index % palette.length],
    roughness: 0.38,
    emissive: palette[index % palette.length],
    emissiveIntensity: 0.08,
    transparent: true,
    opacity: 0,
  });
  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x75b96e,
    roughness: 0.62,
    transparent: true,
    opacity: 0,
  });
  materials.push(stemMaterial, bloomMaterial, leafMaterial);

  const flower = new THREE.Group();
  flower.position.copy(anchor.point).addScaledVector(anchor.normal, 0.06);
  flower.quaternion.setFromUnitVectors(UP, anchor.normal);
  flower.userData.delay = 0.25 + (index / Math.max(width, 1)) * 0.16;

  const height = randomBetween(0.65, 1.15);
  const bend = randomBetween(-0.14, 0.14);
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(bend * 0.35, height * 0.42, 0),
    new THREE.Vector3(bend, height, 0),
  ]);
  flower.add(new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 8, 0.035, 5, false), stemMaterial));

  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.13, 7, 5), leafMaterial);
  leaf.position.set(-0.13, height * 0.45, 0);
  leaf.scale.set(0.55, 1.2, 0.28);
  leaf.rotation.z = -0.7;
  flower.add(leaf);

  const petalCount = 4 + (index % 3);
  const bloomRadius = index % 3 === 0 ? 0.24 : 0.19;
  for (let petalIndex = 0; petalIndex < petalCount; petalIndex += 1) {
    const angle = (petalIndex / petalCount) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 5), bloomMaterial);
    petal.position.set(
      Math.cos(angle) * bloomRadius,
      height + Math.sin(angle) * 0.06,
      Math.sin(angle) * bloomRadius
    );
    petal.scale.set(0.72, 1.28, 0.3);
    petal.rotation.y = -angle;
    flower.add(petal);
  }
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 5), bloomMaterial);
  center.position.y = height;
  flower.add(center);
  flowerGroup.add(flower);
}

function addSnow(
  snowGroup: THREE.Group,
  materials: THREE.MeshStandardMaterial[],
  anchors: SurfaceAnchor[]
): void {
  const snowMaterial = new THREE.MeshStandardMaterial({
    color: 0xeaf8ff,
    roughness: 0.72,
    metalness: 0.03,
    emissive: 0x88b8d2,
    emissiveIntensity: 0.08,
    transparent: true,
    opacity: 0,
  });
  materials.push(snowMaterial);
  const moundGeometry = new THREE.SphereGeometry(0.34, 8, 6);

  anchors.forEach((anchor, anchorIndex) => {
    const cluster = new THREE.Group();
    cluster.position.copy(anchor.point).addScaledVector(anchor.normal, 0.04);
    cluster.quaternion.setFromUnitVectors(UP, anchor.normal);
    cluster.userData.delay = (anchorIndex % 8) * 0.035;

    const moundCount = 3 + (anchorIndex % 3);
    for (let moundIndex = 0; moundIndex < moundCount; moundIndex += 1) {
      const mound = new THREE.Mesh(moundGeometry, snowMaterial);
      mound.position.set(
        randomBetween(-0.28, 0.28),
        randomBetween(0.05, 0.17),
        randomBetween(-0.22, 0.22)
      );
      mound.scale.set(
        randomBetween(0.72, 1.35),
        randomBetween(0.32, 0.7),
        randomBetween(0.65, 1.15)
      );
      mound.userData.baseScale = mound.scale.clone();
      cluster.add(mound);
    }
    snowGroup.add(cluster);
  });
}

export function createSurfaceEffects(mesh: THREE.Mesh, bounds: THREE.Box3, isA: boolean): SurfaceEffects {
  const floraGroup = new THREE.Group();
  const floraMaterials: THREE.MeshStandardMaterial[] = [];
  const snowGroup = new THREE.Group();
  const snowMaterials: THREE.MeshStandardMaterial[] = [];
  const anchors = sampleSurfaceAnchors(mesh, bounds, 36);
  const snowAnchors = sampleSurfaceAnchors(mesh, bounds, 72);

  addMoss(floraGroup, floraMaterials, anchors);
  addVines(mesh, bounds, floraGroup, floraMaterials, anchors);
  const flowerAnchors = anchors.filter((_, index) => index % 3 === (isA ? 0 : 1));
  flowerAnchors.slice(0, 7).forEach((anchor, index) => {
    addFlower(anchor, index, bounds.max.x - bounds.min.x, floraGroup, floraMaterials);
  });
  addSnow(snowGroup, snowMaterials, snowAnchors);

  return { floraGroup, floraMaterials, snowGroup, snowMaterials };
}
