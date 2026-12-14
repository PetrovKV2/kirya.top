import * as THREE from "three";

export type AuroraController = {
  update: (dt: number, snowAmount: number, camera: THREE.PerspectiveCamera) => void;
  dispose: () => void;
};

const AURORA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Hash-based value noise: no function overloading, compiles on all GLSL ES 1.0 drivers.
const AURORA_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uIntensity;
  uniform float uSeed;

  float hashNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
    float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
    float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
    float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int k = 0; k < 4; k += 1) {
      value += amplitude * hashNoise(p);
      p = p * 2.1 + vec2(17.3, 9.1);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    float t = uTime * 0.11 + uSeed * 37.0;

    // Slow horizontal drift plus large-scale warping of the curtain.
    float drift = t * 0.14;
    float fold = fbm(vec2(vUv.x * 1.6 + drift, uSeed * 5.0 + t * 0.2));
    float warp = fbm(vec2(vUv.x * 3.2 - drift * 1.8, uSeed * 3.0 + t * 0.27));
    float sway = fbm(vec2(vUv.x * 0.8 + drift * 0.6, uSeed * 9.0 + t * 0.15));

    // Undulating ribbon spine: layered low-frequency waves over multi-octave
    // noise, continuous across the whole width (no column spacing).
    float spine = 0.62
      + 0.045 * sin(vUv.x * 2.1 + uSeed * 3.1 + t * 0.4)
      + 0.03 * sin(vUv.x * 3.7 - t * 0.31 + uSeed * 1.7)
      + (fold - 0.5) * 0.18 + (warp - 0.5) * 0.09 + (sway - 0.5) * 0.07;

    // Curtain coordinates relative to the spine: emission hangs below the
    // spine, feathering upward and fading with depth.
    float d = spine - vUv.y;
    float band = exp(-pow(d * 5.5, 2.0)) * smoothstep(-0.3, -0.02, d);

    // Fine, dense vertical striations. Their floor stays well above zero so
    // the curtain reads as one seamless sheet, never discrete pillars.
    float rayPhase = vUv.x * 150.0 + fold * 18.0 + warp * 9.0
      + d * 9.0 * (warp - 0.5) * 2.0 + t * 1.6 + uSeed;
    float rays = 0.5 + 0.5 * sin(rayPhase);
    rays = 0.62 + 0.38 * pow(rays, 1.6);
    rays *= 0.7 + 0.3 * (0.5 + 0.5 * sin(vUv.x * 61.0 - fold * 12.0 + t * 1.05));

    // Vertical decay: emission fades with distance below the spine.
    float depth = max(d, 0.0);
    float stretch = exp(-depth * 5.2);

    // Long-form evolution: gentle brightening and dimming across the sky,
    // low-frequency only so the sheet never breaks into blobs.
    float envelope = fbm(vec2(vUv.x * 0.9 + uSeed * 7.0, t * 0.3));
    envelope = 0.45 + 0.55 * smoothstep(0.15, 0.75, envelope);

    // Gentle horizontal falloff only at the far left/right edges of the sky.
    float edge = smoothstep(0.0, 0.09, vUv.x) * smoothstep(1.0, 0.91, vUv.x);

    float glow = band * rays * stretch * envelope * edge * 2.1;
    glow = max(glow, 0.0);

    // Palette: emerald/teal at the lower edge rising into violet/lavender fringes.
    vec3 emerald = vec3(0.176, 0.831, 0.749); // #2dd4bf
    vec3 green = vec3(0.063, 0.725, 0.506);   // #10b981
    vec3 violet = vec3(0.545, 0.361, 0.965);  // #8b5cf6
    vec3 magenta = vec3(0.659, 0.333, 0.968); // #a855f7

    float h = clamp(vUv.y + fold * 0.2, 0.0, 1.0);
    vec3 color = mix(green, emerald, smoothstep(0.3, 0.55, h));
    color = mix(color, violet, smoothstep(0.5, 0.8, h));
    color = mix(color, magenta, smoothstep(0.75, 0.98, h) * 0.7);

    vec3 aurora = color * glow;
    // Faint hot core, kept subtle for a translucent feel.
    aurora += vec3(0.85, 1.0, 0.95) * pow(clamp(glow - 0.5, 0.0, 1.0), 1.8) * 0.28;

    float alpha = clamp(glow * 0.8, 0.0, 0.6);
    gl_FragColor = vec4(aurora, alpha);
  }
`;

const STAR_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute float aTint;
  varying float vAlpha;
  varying float vTint;

  void main() {
    vTint = aTint;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase * 1.4) + aPhase * 40.0);
    vAlpha = twinkle;
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (34.0 / -mvPosition.z) * (0.7 + 0.3 * twinkle);
  }
`;

const STAR_FRAGMENT = /* glsl */ `
  precision mediump float;
  uniform float uIntensity;
  varying float vAlpha;
  varying float vTint;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float core = smoothstep(0.5, 0.0, d);
    float glow = core * core;
    vec3 cool = vec3(0.72, 0.84, 1.0);
    vec3 warm = vec3(1.0, 0.93, 0.8);
    vec3 color = mix(cool, warm, vTint);
    gl_FragColor = vec4(color, glow * vAlpha * uIntensity);
  }
`;

function createAuroraMaterial(seed: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: AURORA_VERTEX,
    fragmentShader: AURORA_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uSeed: { value: seed },
    },
    transparent: true,
    depthWrite: false,
    depthTest: false,
    fog: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

export function createAurora(scene: THREE.Scene): AuroraController {
  const group = new THREE.Group();
  group.visible = false;

  const curtains: THREE.Mesh[] = [];
  const curtainHeights: number[] = [];
  const materials: THREE.ShaderMaterial[] = [];
  const COUNT = 4;
  for (let i = 0; i < COUNT; i += 1) {
    const material = createAuroraMaterial(i * 0.37 + 0.11);
    const height = 48 + i * 6;
    const geometry = new THREE.PlaneGeometry(190 + i * 24, height, 1, 1);
    const curtain = new THREE.Mesh(geometry, material);
    curtain.position.set(
      Math.sin(i * 2.1) * 12,
      14 + i * 3,
      -22 - i * 2.6
    );
    curtain.rotation.z = (i - 1.5) * 0.04;
    curtain.renderOrder = -20 + i;
    group.add(curtain);
    curtains.push(curtain);
    curtainHeights.push(height);
    materials.push(material);
  }

  const starCount = 420;
  const starPositions = new Float32Array(starCount * 3);
  const starScales = new Float32Array(starCount);
  const starPhases = new Float32Array(starCount);
  const starTints = new Float32Array(starCount);
  for (let i = 0; i < starCount; i += 1) {
    starPositions[i * 3] = (Math.random() - 0.5) * 200;
    starPositions[i * 3 + 1] = Math.random() * 100 - 14;
    starPositions[i * 3 + 2] = -30 - Math.random() * 10;
    starScales[i] = 0.5 + Math.pow(Math.random(), 2.4) * 2.1;
    starPhases[i] = Math.random();
    starTints[i] = Math.random();
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute("aScale", new THREE.BufferAttribute(starScales, 1));
  starGeometry.setAttribute("aPhase", new THREE.BufferAttribute(starPhases, 1));
  starGeometry.setAttribute("aTint", new THREE.BufferAttribute(starTints, 1));
  const starMaterial = new THREE.ShaderMaterial({
    vertexShader: STAR_VERTEX,
    fragmentShader: STAR_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uIntensity: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    depthTest: false,
    fog: false,
    blending: THREE.AdditiveBlending,
  });
  materials.push(starMaterial);
  group.add(new THREE.Points(starGeometry, starMaterial));

  scene.add(group);

  // Spine sits at uv.y = 0.62 in the shader; offset the plane so that line
  // lands at the requested fraction of the camera's visible height at its depth.
  const SPINE_UV = 0.62;

  return {
    update: (dt: number, snowAmount: number, camera: THREE.PerspectiveCamera) => {
      const time = performance.now() / 1000;
      materials.forEach((material) => {
        material.uniforms.uTime.value = time;
        material.uniforms.uIntensity.value = THREE.MathUtils.damp(
          material.uniforms.uIntensity.value,
          snowAmount,
          3.2,
          dt
        );
      });
      group.visible = materials[0].uniforms.uIntensity.value > 0.001;

      const halfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      curtains.forEach((curtain, index) => {
        const distance = Math.max(camera.position.z - curtain.position.z, 10);
        const visibleHalf = halfFov * distance;
        // Stack ribbons across the top 45% of the viewport: spines at 55-76%
        // of the visible half-height, glow feathering down toward the word tops.
        const spineY = visibleHalf * (0.55 + index * 0.07);
        curtain.position.y = spineY - (SPINE_UV - 0.5) * curtainHeights[index];
        curtain.position.x = Math.sin(time * 0.032 + index * 2.1) * (14 + index * 3);
        curtain.rotation.z = (index - 1.5) * 0.04 + Math.sin(time * 0.04 + index) * 0.03;
      });
    },
    dispose: () => {
      curtains.forEach((curtain) => curtain.geometry.dispose());
      starGeometry.dispose();
      materials.forEach((material) => material.dispose());
    },
  };
}
