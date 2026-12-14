import * as THREE from "three";

export const WEATHER_MODES = ["sun", "rain", "wind", "snow"] as const;
export type WeatherMode = (typeof WEATHER_MODES)[number];

export type WeatherProfile = {
  background: THREE.Color;
  fog: THREE.Color;
  fogNear: number;
  fogFar: number;
  ambientColor: THREE.Color;
  ambientIntensity: number;
  keyColor: THREE.Color;
  keyIntensity: number;
  rimColor: THREE.Color;
  rimIntensity: number;
  fillColor: THREE.Color;
  fillIntensity: number;
  letterTint: THREE.Color;
  letterEmissive: THREE.Color;
  letterRoughness: number;
};

export const WEATHER_PROFILES: Record<WeatherMode, WeatherProfile> = {
  sun: {
    background: new THREE.Color(0x171008),
    fog: new THREE.Color(0x2b1b0c),
    fogNear: 38,
    fogFar: 105,
    ambientColor: new THREE.Color(0x6d4b27),
    ambientIntensity: 1.45,
    keyColor: new THREE.Color(0xffcf86),
    keyIntensity: 3.2,
    rimColor: new THREE.Color(0xff9d4d),
    rimIntensity: 1.8,
    fillColor: new THREE.Color(0xffbb68),
    fillIntensity: 65,
    letterTint: new THREE.Color(0xffe2ad),
    letterEmissive: new THREE.Color(0xff9f45),
    letterRoughness: 0.25,
  },
  rain: {
    background: new THREE.Color(0x050b14),
    fog: new THREE.Color(0x0c1b2d),
    fogNear: 26,
    fogFar: 70,
    ambientColor: new THREE.Color(0x1b3c58),
    ambientIntensity: 1.1,
    keyColor: new THREE.Color(0x9bc9ee),
    keyIntensity: 1.15,
    rimColor: new THREE.Color(0x2e9ad0),
    rimIntensity: 2.8,
    fillColor: new THREE.Color(0x245b84),
    fillIntensity: 52,
    letterTint: new THREE.Color(0x8fb8d0),
    letterEmissive: new THREE.Color(0x298ccb),
    letterRoughness: 0.08,
  },
  wind: {
    background: new THREE.Color(0x081118),
    fog: new THREE.Color(0x112b3b),
    fogNear: 34,
    fogFar: 95,
    ambientColor: new THREE.Color(0x345467),
    ambientIntensity: 1.35,
    keyColor: new THREE.Color(0xd9efff),
    keyIntensity: 1.9,
    rimColor: new THREE.Color(0x78d6ff),
    rimIntensity: 2.6,
    fillColor: new THREE.Color(0x64badb),
    fillIntensity: 56,
    letterTint: new THREE.Color(0xb9e4ee),
    letterEmissive: new THREE.Color(0x4bc7de),
    letterRoughness: 0.2,
  },
  snow: {
    background: new THREE.Color(0x020409),
    fog: new THREE.Color(0x0a1626),
    fogNear: 30,
    fogFar: 92,
    ambientColor: new THREE.Color(0x14324a),
    ambientIntensity: 1.2,
    keyColor: new THREE.Color(0xcfe8ff),
    keyIntensity: 1.6,
    rimColor: new THREE.Color(0x3fe8a0),
    rimIntensity: 2.6,
    fillColor: new THREE.Color(0x2a7d9c),
    fillIntensity: 46,
    letterTint: new THREE.Color(0xbfe4e0),
    letterEmissive: new THREE.Color(0x2fd6a4),
    letterRoughness: 0.4,
  },
};

export type WeatherAmounts = Record<WeatherMode, number>;

export type WeatherCollisionContext = {
  meshes: THREE.Mesh[];
};

type CollisionTarget = {
  mesh: THREE.Mesh;
  bounds: THREE.Box3;
};

type SurfaceHit = {
  point: THREE.Vector3;
  normal: THREE.Vector3;
};

type WeatherUpdateContext = {
  amount: number;
  targets: CollisionTarget[];
  raycaster: THREE.Raycaster;
};

type WeatherSystem = {
  mode: WeatherMode;
  group: THREE.Group;
  materials: THREE.Material[];
  update: (dt: number, reducedMotion: boolean, context: WeatherUpdateContext) => void;
};

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function rememberOpacity(material: THREE.Material, opacity: number): void {
  material.userData.baseOpacity = opacity;
}

function applySystemOpacity(system: WeatherSystem, amount: number): void {
  system.group.visible = amount > 0.001;
  system.materials.forEach((material) => {
    material.opacity = (material.userData.baseOpacity as number) * amount;
  });
}

function findSurfaceHit(
  x: number,
  y: number,
  z: number,
  context: WeatherUpdateContext
): SurfaceHit | null {
  for (const target of context.targets) {
    if (
      x < target.bounds.min.x ||
      x > target.bounds.max.x ||
      z < target.bounds.min.z ||
      z > target.bounds.max.z ||
      y < target.bounds.min.y - 0.5 ||
      y > target.bounds.max.y + 0.8
    ) {
      continue;
    }

    context.raycaster.set(new THREE.Vector3(x, y + 0.6, z), new THREE.Vector3(0, -1, 0));
    const hit = context.raycaster.intersectObject(target.mesh, false).find((intersection) => {
      const normal = intersection.face?.normal;
      return Boolean(normal && normal.y > 0.25);
    });
    if (!hit?.face || hit.point.y < y - 0.45 || hit.point.y > y + 0.65) continue;

    const normal = hit.face.normal.clone().normalize();
    normal.transformDirection(target.mesh.matrixWorld);
    return { point: hit.point.clone(), normal };
  }
  return null;
}

export function createWeatherSystems(scene: THREE.Scene): WeatherSystem[] {
  const systems: WeatherSystem[] = [];

  const sunGroup = new THREE.Group();
  const sunCount = 110;
  const sunPositions = new Float32Array(sunCount * 3);
  const sunSpeeds: number[] = [];
  for (let i = 0; i < sunCount; i += 1) {
    sunPositions[i * 3] = randomBetween(-24, 24);
    sunPositions[i * 3 + 1] = randomBetween(-14, 16);
    sunPositions[i * 3 + 2] = randomBetween(-12, 28);
    sunSpeeds.push(randomBetween(0.04, 0.12));
  }
  const sunGeometry = new THREE.BufferGeometry();
  sunGeometry.setAttribute("position", new THREE.BufferAttribute(sunPositions, 3));
  const sunMaterial = new THREE.PointsMaterial({
    color: 0xffd68e,
    size: 0.14,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  rememberOpacity(sunMaterial, 0.72);
  sunGroup.add(new THREE.Points(sunGeometry, sunMaterial));
  scene.add(sunGroup);
  systems.push({
    mode: "sun",
    group: sunGroup,
    materials: [sunMaterial],
    update: (_, reducedMotion) => {
      if (reducedMotion) return;
      for (let i = 0; i < sunCount; i += 1) {
        const yIndex = i * 3 + 1;
        sunPositions[yIndex] += sunSpeeds[i];
        if (sunPositions[yIndex] > 18) sunPositions[yIndex] = -14;
      }
      sunGeometry.attributes.position.needsUpdate = true;
    },
  });

  const rainGroup = new THREE.Group();
  const rainCount = 260;
  const rainPositions = new Float32Array(rainCount * 6);
  const rainSpeeds: number[] = [];
  for (let i = 0; i < rainCount; i += 1) {
    const x = randomBetween(-25, 25);
    const y = randomBetween(-15, 18);
    const z = randomBetween(-12, 26);
    const offset = i * 6;
    rainPositions[offset] = x;
    rainPositions[offset + 1] = y;
    rainPositions[offset + 2] = z;
    rainPositions[offset + 3] = x - 0.12;
    rainPositions[offset + 4] = y - randomBetween(0.75, 1.5);
    rainPositions[offset + 5] = z;
    rainSpeeds.push(randomBetween(12, 21));
  }
  const rainGeometry = new THREE.BufferGeometry();
  rainGeometry.setAttribute("position", new THREE.BufferAttribute(rainPositions, 3));
  const rainMaterial = new THREE.LineBasicMaterial({
    color: 0x77c7ef,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  rememberOpacity(rainMaterial, 0.5);
  rainGroup.add(new THREE.LineSegments(rainGeometry, rainMaterial));

  scene.add(rainGroup);
  systems.push({
    mode: "rain",
    group: rainGroup,
    materials: [rainMaterial],
    update: (dt, reducedMotion) => {
      if (reducedMotion) return;
      for (let i = 0; i < rainCount; i += 1) {
        const offset = i * 6;
        const distance = rainSpeeds[i] * dt;
        rainPositions[offset + 1] -= distance;
        rainPositions[offset + 4] -= distance;

        if (rainPositions[offset + 1] < -18) {
          const resetY = randomBetween(16, 24);
          rainPositions[offset + 1] = resetY;
          rainPositions[offset + 4] = resetY - 1;
        }
      }
      rainGeometry.attributes.position.needsUpdate = true;
    },
  });

  const windGroup = new THREE.Group();
  const trailCount = 75;
  const trailPositions = new Float32Array(trailCount * 6);
  const trailSpeeds: number[] = [];
  for (let i = 0; i < trailCount; i += 1) {
    const offset = i * 6;
    const x = randomBetween(-28, 24);
    const y = randomBetween(-15, 16);
    const z = randomBetween(-10, 24);
    trailPositions[offset] = x;
    trailPositions[offset + 1] = y;
    trailPositions[offset + 2] = z;
    trailPositions[offset + 3] = x + randomBetween(1.5, 4.5);
    trailPositions[offset + 4] = y + randomBetween(-0.15, 0.15);
    trailPositions[offset + 5] = z;
    trailSpeeds.push(randomBetween(3, 7));
  }
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3));
  const trailMaterial = new THREE.LineBasicMaterial({
    color: 0x8bd8f2,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  rememberOpacity(trailMaterial, 0.28);
  windGroup.add(new THREE.LineSegments(trailGeometry, trailMaterial));

  const dustCount = 95;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    dustPositions[i * 3] = randomBetween(-25, 25);
    dustPositions[i * 3 + 1] = randomBetween(-16, 16);
    dustPositions[i * 3 + 2] = randomBetween(-10, 25);
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    color: 0xd9f3f4,
    size: 0.06,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  rememberOpacity(dustMaterial, 0.34);
  windGroup.add(new THREE.Points(dustGeometry, dustMaterial));
  scene.add(windGroup);
  systems.push({
    mode: "wind",
    group: windGroup,
    materials: [trailMaterial, dustMaterial],
    update: (dt, reducedMotion, context) => {
      if (reducedMotion) return;
      for (let i = 0; i < trailCount; i += 1) {
        const offset = i * 6;
        const distance = trailSpeeds[i] * dt;
        trailPositions[offset] += distance;
        trailPositions[offset + 3] += distance;
        if (trailPositions[offset] > 28) {
          const resetX = -28;
          trailPositions[offset] = resetX;
          trailPositions[offset + 3] = resetX + randomBetween(1.5, 4.5);
        }
      }
      trailGeometry.attributes.position.needsUpdate = true;
      for (let i = 0; i < dustCount; i += 1) {
        const xIndex = i * 3;
        dustPositions[xIndex] += dt * 3.4;
        if (dustPositions[xIndex] > 27) dustPositions[xIndex] = -27;
        const dustHit = findSurfaceHit(
          dustPositions[xIndex],
          dustPositions[xIndex + 1],
          dustPositions[xIndex + 2],
          context
        );
        if (dustHit) {
          dustPositions[xIndex] += 0.35 + dustHit.normal.x * 0.2;
          dustPositions[xIndex + 1] += 0.35 + Math.abs(dustHit.normal.y) * 0.2;
          dustPositions[xIndex + 2] += dustHit.normal.z * 0.35;
        }
      }
      dustGeometry.attributes.position.needsUpdate = true;
    },
  });

  const leafGroup = new THREE.Group();
  const leafCount = 28;
  const leafGeometry = new THREE.PlaneGeometry(0.48, 0.25);
  const leafMaterial = new THREE.MeshBasicMaterial({
    color: 0xd18b48,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  rememberOpacity(leafMaterial, 0.82);
  const leaves = new THREE.InstancedMesh(leafGeometry, leafMaterial, leafCount);
  const leafPositions: Array<{
    x: number;
    y: number;
    z: number;
    speed: number;
    phase: number;
    verticalVelocity: number;
    depthVelocity: number;
  }> = [];
  const leafDummy = new THREE.Object3D();
  for (let i = 0; i < leafCount; i += 1) {
    leafPositions.push({
      x: randomBetween(-27, 27),
      y: randomBetween(-15, 16),
      z: randomBetween(-8, 22),
      speed: randomBetween(2, 5),
      phase: randomBetween(0, Math.PI * 2),
      verticalVelocity: 0,
      depthVelocity: 0,
    });
    leafDummy.position.set(leafPositions[i].x, leafPositions[i].y, leafPositions[i].z);
    leafDummy.rotation.z = leafPositions[i].phase;
    leafDummy.updateMatrix();
    leaves.setMatrixAt(i, leafDummy.matrix);
  }
  leaves.instanceMatrix.needsUpdate = true;
  leafGroup.add(leaves);
  windGroup.add(leafGroup);
  systems.push({
    mode: "wind",
    group: leafGroup,
    materials: [leafMaterial],
    update: (dt, reducedMotion, context) => {
      if (reducedMotion) return;
      for (let i = 0; i < leafCount; i += 1) {
        const leaf = leafPositions[i];
        leaf.x += leaf.speed * dt;
        leaf.y += (Math.sin(leaf.phase + leaf.x * 0.18) * 0.7 + leaf.verticalVelocity) * dt;
        leaf.z += leaf.depthVelocity * dt;
        leaf.verticalVelocity *= Math.exp(-dt * 2.8);
        leaf.depthVelocity *= Math.exp(-dt * 2.8);
        if (leaf.x > 29) leaf.x = -29;
        const leafHit = findSurfaceHit(leaf.x, leaf.y, leaf.z, context);
        if (leafHit) {
          leaf.verticalVelocity = 1.1 + Math.abs(leafHit.normal.y) * 0.8;
          leaf.depthVelocity = leafHit.normal.z * 1.8 + randomBetween(-0.5, 0.5);
          leaf.x += 0.25 + leafHit.normal.x * 0.3;
          leaf.y += 0.25;
        }
        leafDummy.position.set(leaf.x, leaf.y, leaf.z);
        leafDummy.rotation.set(0, 0, leaf.phase + leaf.x * 0.12);
        leafDummy.updateMatrix();
        leaves.setMatrixAt(i, leafDummy.matrix);
      }
      leaves.instanceMatrix.needsUpdate = true;
    },
  });

  const snowGroup = new THREE.Group();
  const snowCount = 180;
  const snowPositions = new Float32Array(snowCount * 3);
  const snowSpeeds: number[] = [];
  for (let i = 0; i < snowCount; i += 1) {
    snowPositions[i * 3] = randomBetween(-25, 25);
    snowPositions[i * 3 + 1] = randomBetween(-16, 18);
    snowPositions[i * 3 + 2] = randomBetween(-10, 24);
    snowSpeeds.push(randomBetween(0.7, 2.1));
  }
  const snowGeometry = new THREE.BufferGeometry();
  snowGeometry.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));
  const snowMaterial = new THREE.PointsMaterial({
    color: 0xe8f8ff,
    size: 0.22,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
  });
  rememberOpacity(snowMaterial, 0.88);

  snowGroup.add(new THREE.Points(snowGeometry, snowMaterial));
  scene.add(snowGroup);
  systems.push({
    mode: "snow",
    group: snowGroup,
    materials: [snowMaterial],
    update: (dt, reducedMotion) => {
      if (reducedMotion) return;
      for (let i = 0; i < snowCount; i += 1) {
        const yIndex = i * 3 + 1;
        const xIndex = i * 3;
        snowPositions[yIndex] -= snowSpeeds[i] * dt;
        snowPositions[xIndex] += Math.sin(i + snowPositions[yIndex]) * dt * 0.12;

        if (snowPositions[yIndex] < -18) {
          snowPositions[yIndex] = 18;
          snowPositions[xIndex] = randomBetween(-25, 25);
        }
      }
      snowGeometry.attributes.position.needsUpdate = true;
    },
  });

  return systems;
}

export function updateWeatherSystems(
  systems: WeatherSystem[],
  amounts: WeatherAmounts,
  dt: number,
  reducedMotion: boolean,
  collisionContext: WeatherCollisionContext
): void {
  const targets = collisionContext.meshes.map((mesh) => ({
    mesh,
    bounds: new THREE.Box3().setFromObject(mesh),
  }));
  const raycaster = new THREE.Raycaster();

  systems.forEach((system) => {
    const amount = amounts[system.mode];
    applySystemOpacity(system, amount);
    system.update(dt, reducedMotion, { amount, targets, raycaster });
  });
}
