import * as THREE from "three";

export type LightningController = {
  update: (dt: number, rainAmount: number, reducedMotion: boolean) => number;
};

const MAX_SEGMENTS = 240;

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(224,240,255,0.9)");
    gradient.addColorStop(0.35, "rgba(130,195,255,0.34)");
    gradient.addColorStop(1, "rgba(90,155,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

export function createLightning(scene: THREE.Scene): LightningController {
  const group = new THREE.Group();
  group.visible = false;

  const positions = new Float32Array(MAX_SEGMENTS * 6);
  const indices = new Uint16Array(MAX_SEGMENTS * 2);
  for (let i = 0; i < MAX_SEGMENTS; i += 1) {
    indices[i * 2] = i * 2;
    indices[i * 2 + 1] = i * 2 + 1;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.setDrawRange(0, 0);

  const coreMaterial = new THREE.LineBasicMaterial({
    color: 0xf2faff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const haloLineMaterial = new THREE.LineBasicMaterial({
    color: 0x6fb6ff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const core = new THREE.LineSegments(geometry, coreMaterial);
  const haloLine = new THREE.LineSegments(geometry, haloLineMaterial);
  haloLine.scale.set(1.015, 1.015, 1.015);
  group.add(haloLine, core);

  const glowTexture = createGlowTexture();
  const glowSprites: THREE.Sprite[] = [];
  for (let i = 0; i < 7; i += 1) {
    const material = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0x9fd0ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    group.add(sprite);
    glowSprites.push(sprite);
  }

  const flashLight = new THREE.PointLight(0xbfe0ff, 0, 200, 2);
  group.add(flashLight);
  scene.add(group);

  let segmentCount = 0;
  let reveal = 0;
  let strikeTime = -1;
  let nextStrike = 2.2;
  let flash = 0;
  const mainPoints: THREE.Vector3[] = [];

  function appendSegment(a: THREE.Vector3, b: THREE.Vector3): void {
    if (segmentCount >= MAX_SEGMENTS) return;
    const offset = segmentCount * 6;
    positions[offset] = a.x;
    positions[offset + 1] = a.y;
    positions[offset + 2] = a.z;
    positions[offset + 3] = b.x;
    positions[offset + 4] = b.y;
    positions[offset + 5] = b.z;
    segmentCount += 1;
  }

  function addBranch(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    length: number,
    depth: number
  ): void {
    let point = origin.clone();
    const dir = direction.clone().normalize();
    const steps = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < steps && length > 0.4; i += 1) {
      const next = point.clone().addScaledVector(dir, length / steps);
      next.x += randomBetween(-0.9, 0.9);
      next.y += randomBetween(-0.6, 0.3);
      next.z += randomBetween(-0.7, 0.7);
      appendSegment(point, next);
      if (depth < 2 && Math.random() < 0.45) {
        const branchDir = new THREE.Vector3(
          dir.x + randomBetween(-0.9, 0.9),
          dir.y * 0.5 + randomBetween(-0.2, 0.4),
          dir.z + randomBetween(-0.9, 0.9)
        );
        addBranch(next, branchDir, length * randomBetween(0.35, 0.6), depth + 1);
      }
      dir.x += randomBetween(-0.3, 0.3);
      dir.y += randomBetween(-0.1, 0.2);
      dir.z += randomBetween(-0.3, 0.3);
      dir.normalize();
      point = next;
    }
  }

  function buildStrike(): void {
    segmentCount = 0;
    mainPoints.length = 0;

    const point = new THREE.Vector3(
      randomBetween(-19, 19),
      randomBetween(17, 23),
      randomBetween(-40, -26)
    );
    const endY = randomBetween(-17, -11);
    const steps = 13 + Math.floor(Math.random() * 5);
    const stepY = (endY - point.y) / steps;
    mainPoints.push(point.clone());

    for (let i = 0; i < steps; i += 1) {
      const next = point.clone();
      next.y += stepY * randomBetween(0.7, 1.3);
      next.x += randomBetween(-2.4, 2.4);
      next.z += randomBetween(-1.5, 1.5);
      appendSegment(point, next);
      if (Math.random() < 0.65) {
        const branchDir = new THREE.Vector3(
          randomBetween(-1, 1),
          randomBetween(-0.7, 0.1),
          randomBetween(-0.6, 0.6)
        );
        addBranch(next, branchDir, randomBetween(2.5, 5.5), 1);
      }
      mainPoints.push(next.clone());
      point.copy(next);
    }

    geometry.attributes.position.needsUpdate = true;
    reveal = 0;

    glowSprites.forEach((sprite, index) => {
      const t = (index + 0.5) / glowSprites.length;
      const anchor = mainPoints[Math.min(mainPoints.length - 1, Math.floor(t * mainPoints.length))];
      sprite.position.copy(anchor);
      const scale = 3.2 + 3.6 * Math.sin(Math.PI * t);
      sprite.scale.set(scale, scale * randomBetween(1.4, 2.2), 1);
      sprite.visible = true;
    });

    const mid = mainPoints[Math.floor(mainPoints.length / 2)];
    flashLight.position.set(mid.x * 0.7, mid.y, mid.z + 9);
  }

  function resetStrike(): void {
    strikeTime = -1;
    flash = 0;
    geometry.setDrawRange(0, 0);
    glowSprites.forEach((sprite) => {
      sprite.visible = false;
      sprite.material.opacity = 0;
    });
    flashLight.intensity = 0;
    nextStrike = randomBetween(3.5, 9) / Math.max(rainAmountAtReset, 0.5);
  }

  let rainAmountAtReset = 1;

  return {
    update: (dt: number, rainAmount: number, reducedMotion: boolean): number => {
      if (reducedMotion || rainAmount <= 0.5) {
        if (flash > 0 || group.visible) {
          flash = 0;
          group.visible = false;
          resetStrike();
        }
        return 0;
      }

      group.visible = true;
      rainAmountAtReset = rainAmount;
      nextStrike -= dt;
      if (nextStrike <= 0 && strikeTime < 0) {
        buildStrike();
        strikeTime = 0;
      }

      if (strikeTime >= 0) {
        strikeTime += dt;
        reveal = Math.min(1, reveal + dt / 0.09);
        geometry.setDrawRange(0, Math.floor(segmentCount * reveal) * 2);

        const t = strikeTime;
        if (t < 0.06) {
          flash = t / 0.06;
        } else if (t < 0.13) {
          flash = 1 - ((t - 0.06) / 0.07) * 0.5;
        } else if (t < 0.19) {
          flash = 0.5 + ((t - 0.13) / 0.06) * 0.45;
        } else {
          flash = 0.95 * Math.exp(-(t - 0.19) * 5.2);
        }

        if (t > 1.5) {
          resetStrike();
        }
      } else {
        flash *= Math.exp(-dt * 20);
      }

      coreMaterial.opacity = flash * 0.95;
      haloLineMaterial.opacity = flash * 0.4;
      glowSprites.forEach((sprite) => {
        sprite.material.opacity = flash * 0.5;
      });
      flashLight.intensity = flash * 2600;

      return flash;
    },
  };
}
