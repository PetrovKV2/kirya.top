import { useEffect, useRef } from "react";
import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import {
  WEATHER_MODES,
  WEATHER_PROFILES,
  type WeatherAmounts,
  type WeatherMode,
  createWeatherSystems,
  updateWeatherSystems,
} from "@/components/weather";
import { createSurfaceEffects } from "@/components/surfaceEffects";
import { createLightning } from "@/components/lightning";
import { createAurora } from "@/components/aurora";

const FLASH_SKY_COLOR = new THREE.Color(0x9fc8e8);
const AURORA_LIGHT_COLOR = new THREE.Color(0x3fe8a0);
const AURORA_GLOW_COLOR = new THREE.Color(0x5cffc4);

const FONT_URL = "/fonts/helvetiker_bold.typeface.json";
const WORDS = ["Kirya", "top"] as const;
const ORBIT_RADIUS = 13;
const ORBIT_SPEED = -0.55;
const PULSE_SPEED = 2.4;

type OrbitWord = {
  text: string;
  group: THREE.Group;
  materials: THREE.MeshStandardMaterial[];
  baseColor: THREE.Color;
  currentFaceColor: THREE.Color;
  currentSideColor: THREE.Color;
  floraGroup: THREE.Group;
  floraMaterials: THREE.MeshStandardMaterial[];
  snowGroup: THREE.Group;
  snowMaterials: THREE.MeshStandardMaterial[];
};

type Props = {
  weather: WeatherMode;
};

export default function KineticScene({ weather }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const weatherRef = useRef(weather);
  weatherRef.current = weather;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const sceneContainer = container;

    let disposed = false;
    let frame = 0;
    let floraGrowth = 0;
    let snowAccumulation = 0;
    const cleanups: Array<() => void> = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const viewport = {
      width: container.clientWidth || window.innerWidth,
      height: container.clientHeight || window.innerHeight,
    };
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(viewport.width, viewport.height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const backgroundColor = new THREE.Color(0x05070b);
    scene.background = backgroundColor;
    scene.fog = new THREE.Fog(0x05070b, 45, 95);

    const camera = new THREE.PerspectiveCamera(
      42,
      viewport.width / viewport.height,
      0.1,
      200
    );
    camera.position.set(0, 0, 36);
    let widestWordWidth = 18;

    function updateCameraFraming(width: number, height: number): void {
      const aspect = width / Math.max(height, 1);
      const isPortrait = aspect < 1 || width < 768;
      camera.aspect = aspect;

      if (isPortrait) {
        const verticalHalfFov = THREE.MathUtils.degToRad(camera.fov / 2);
        const horizontalHalfFov = Math.atan(Math.tan(verticalHalfFov) * aspect);
        const horizontalPadding = widestWordWidth / 2 + 2.6;
        const horizontalDistance = ORBIT_RADIUS + horizontalPadding / Math.tan(horizontalHalfFov);
        const verticalDistance = (ORBIT_RADIUS + 3.2) / Math.tan(verticalHalfFov);
        camera.position.z = Math.max(36, horizontalDistance, verticalDistance);
      } else {
        camera.position.z = 36;
      }

      camera.updateProjectionMatrix();
    }

    updateCameraFraming(viewport.width, viewport.height);

    const ambientLight = new THREE.AmbientLight(0x223344, 1.2);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    const rimLight = new THREE.DirectionalLight(0x3fd8ff, 2);
    const fillLight = new THREE.PointLight(0x7cffe9, 60, 60, 2);
    keyLight.position.set(6, 8, 10);
    rimLight.position.set(-8, 4, -6);
    fillLight.position.set(0, -6, 8);
    scene.add(ambientLight, keyLight, rimLight, fillLight);

    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);
    const words: OrbitWord[] = [];
    const letterMeshes: THREE.Mesh[] = [];
    const weatherSystems = createWeatherSystems(scene);
    const lightningController = createLightning(scene);
    const auroraController = createAurora(scene);
    const weatherAmounts: WeatherAmounts = { sun: 0, rain: 0, wind: 0, snow: 0 };

    const backdropGeometry = new THREE.PlaneGeometry(300, 300);
    const backdropMaterial = new THREE.MeshBasicMaterial({ color: 0x070b12 });
    const backdrop = new THREE.Mesh(backdropGeometry, backdropMaterial);
    backdrop.position.z = -60;
    scene.add(backdrop);

    const auroraLight = new THREE.PointLight(AURORA_LIGHT_COLOR, 0, 90, 2);
    auroraLight.position.set(0, 26, -30);
    scene.add(auroraLight);
    const auroraLightState = { enabled: false, glow: 0 };

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    function buildWord(text: string, index: number): OrbitWord {
      const isA = index === 0;
      const baseColor = new THREE.Color(isA ? 0xd8e4ee : 0xb8ccd8);
      const sideColor = new THREE.Color(0x1a2530);
      const faceMaterial = new THREE.MeshStandardMaterial({
        color: baseColor,
        metalness: 0.92,
        roughness: 0.22,
        emissive: isA ? 0x3fd8ff : 0x7cffe9,
        emissiveIntensity: 0.05,
        transparent: true,
      });
      const sideMaterial = new THREE.MeshStandardMaterial({
        color: sideColor,
        metalness: 0.85,
        roughness: 0.45,
        emissive: isA ? 0x3fd8ff : 0x7cffe9,
        emissiveIntensity: 0.03,
        transparent: true,
      });
      const materials = [faceMaterial, sideMaterial];
      const group = new THREE.Group();
      const word: OrbitWord = {
        text,
        group,
        materials,
        baseColor,
        currentFaceColor: baseColor.clone(),
        currentSideColor: sideColor.clone(),
        floraGroup: new THREE.Group(),
        floraMaterials: [],
        snowGroup: new THREE.Group(),
        snowMaterials: [],
      };

      const loader = new FontLoader();
      loader.load(FONT_URL, (font) => {
        if (disposed) return;

        const geometry = new TextGeometry(text, {
          font,
          size: 4.8,
          depth: 1.2,
          curveSegments: 10,
          bevelEnabled: true,
          bevelThickness: 0.28,
          bevelSize: 0.22,
          bevelSegments: 4,
        });
        geometry.center();
        geometry.computeBoundingBox();
        const bounds = geometry.boundingBox;
        if (!bounds) return;
        widestWordWidth = Math.max(widestWordWidth, bounds.max.x - bounds.min.x);
        updateCameraFraming(sceneContainer.clientWidth || window.innerWidth, sceneContainer.clientHeight || window.innerHeight);

        const textMesh = new THREE.Mesh(geometry, materials);
        group.add(textMesh);
        letterMeshes.push(textMesh);

        const glowCanvas = document.createElement("canvas");
        glowCanvas.width = glowCanvas.height = 128;
        const context = glowCanvas.getContext("2d");
        if (context) {
          const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
          gradient.addColorStop(0, "rgba(63,216,255,0.5)");
          gradient.addColorStop(1, "rgba(63,216,255,0)");
          context.fillStyle = gradient;
          context.fillRect(0, 0, 128, 128);
        }
        const glowTexture = new THREE.CanvasTexture(glowCanvas);
        const glowMaterial = new THREE.SpriteMaterial({
          map: glowTexture,
          color: isA ? 0x3fd8ff : 0x7cffe9,
          transparent: true,
          opacity: 0.02,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const glow = new THREE.Sprite(glowMaterial);
        glow.scale.set(25, 13, 1);
        group.add(glow);

        const effects = createSurfaceEffects(textMesh, bounds, isA);
        word.floraGroup = effects.floraGroup;
        word.floraMaterials = effects.floraMaterials;
        word.snowGroup = effects.snowGroup;
        word.snowMaterials = effects.snowMaterials;
        group.add(word.snowGroup, word.floraGroup);
      });

      const angle = (index / WORDS.length) * Math.PI * 2;
      group.position.set(0, Math.sin(angle) * ORBIT_RADIUS, Math.cos(angle) * ORBIT_RADIUS);
      orbitGroup.add(group);
      return word;
    }

    words.push(buildWord(WORDS[0], 0));
    words.push(buildWord(WORDS[1], 1));

    function onResize() {
      const width = sceneContainer.clientWidth || window.innerWidth;
      const height = sceneContainer.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      updateCameraFraming(width, height);
    }
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    cleanups.push(() => {
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
    });

    function onPointerMove(event: PointerEvent) {
      const width = sceneContainer.clientWidth || window.innerWidth;
      const height = sceneContainer.clientHeight || window.innerHeight;
      pointer.x = (event.clientX / width) * 2 - 1;
      pointer.y = (event.clientY / height) * 2 - 1;
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    cleanups.push(() => window.removeEventListener("pointermove", onPointerMove));

    const clock = new THREE.Clock();
    const worldPosition = new THREE.Vector3();
    let orbitAngle = Math.PI / 2;
    let spinVelocity = ORBIT_SPEED;
    let cruiseVelocity = ORBIT_SPEED;
    const drag = {
      active: false,
      pointerId: null as number | null,
      lastY: 0,
      lastTime: 0,
      velocity: 0,
    };
    const canvas = renderer.domElement;
    canvas.style.touchAction = "none";

    function onCanvasPointerDown(event: PointerEvent): void {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drag.active = true;
      drag.pointerId = event.pointerId;
      drag.lastY = event.clientY;
      drag.lastTime = performance.now();
      drag.velocity = 0;
      spinVelocity = 0;
      canvas.setPointerCapture(event.pointerId);
      event.preventDefault();
    }

    function onCanvasPointerMove(event: PointerEvent): void {
      if (!drag.active || drag.pointerId !== event.pointerId) return;
      const now = performance.now();
      const elapsed = Math.max((now - drag.lastTime) / 1000, 1 / 120);
      const deltaY = event.clientY - drag.lastY;
      orbitAngle += deltaY * 0.009;
      orbitGroup.rotation.x = orbitAngle;
      drag.velocity = THREE.MathUtils.clamp((deltaY / elapsed) * 0.006, -3.5, 3.5);
      drag.lastY = event.clientY;
      drag.lastTime = now;
      event.preventDefault();
    }

    function onCanvasPointerUp(event: PointerEvent): void {
      if (!drag.active || drag.pointerId !== event.pointerId) return;
      drag.active = false;
      drag.pointerId = null;
      const flick = Math.abs(drag.velocity) > 0.12 ? drag.velocity : ORBIT_SPEED;
      cruiseVelocity = Math.sign(flick) * Math.abs(ORBIT_SPEED);
      spinVelocity = THREE.MathUtils.clamp(flick, -3.5, 3.5);
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
      event.preventDefault();
    }

    canvas.addEventListener("pointerdown", onCanvasPointerDown);
    canvas.addEventListener("pointermove", onCanvasPointerMove);
    canvas.addEventListener("pointerup", onCanvasPointerUp);
    canvas.addEventListener("pointercancel", onCanvasPointerUp);
    cleanups.push(() => {
      canvas.removeEventListener("pointerdown", onCanvasPointerDown);
      canvas.removeEventListener("pointermove", onCanvasPointerMove);
      canvas.removeEventListener("pointerup", onCanvasPointerUp);
      canvas.removeEventListener("pointercancel", onCanvasPointerUp);
    });

    function animate() {
      frame = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const activeMode = weatherRef.current;
      const profile = WEATHER_PROFILES[activeMode];
      const colorTransition = 1 - Math.exp(-dt * 3.5);

      for (const mode of WEATHER_MODES) {
        const target = mode === activeMode ? 1 : 0;
        weatherAmounts[mode] = THREE.MathUtils.damp(weatherAmounts[mode], target, 3.2, dt);
      }
      updateWeatherSystems(weatherSystems, weatherAmounts, dt, reducedMotion, {
        meshes: letterMeshes,
      });

      auroraLightState.enabled = true;
      auroraLightState.glow = THREE.MathUtils.damp(auroraLightState.glow, weatherAmounts.snow, 2.8, dt);
      if (auroraLightState.glow < 0.003) {
        auroraLightState.enabled = false;
      }

      const lightningFlash = lightningController.update(dt, weatherAmounts.rain, reducedMotion);
      auroraController.update(dt, weatherAmounts.snow, camera);
      const auroraWave = reducedMotion
        ? 0.5
        : 0.55 + 0.45 * Math.sin(clock.elapsedTime * 0.7) * Math.sin(clock.elapsedTime * 0.23 + 1.7);
      backgroundColor.lerp(profile.background, colorTransition);
      if (lightningFlash > 0.01) {
        const skyFlash = lightningFlash * colorTransition * 4;
        backgroundColor.lerp(FLASH_SKY_COLOR, Math.min(skyFlash, 1));
        backdropMaterial.color.lerp(FLASH_SKY_COLOR, Math.min(skyFlash, 1));
      }
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.lerp(profile.fog, colorTransition);
        scene.fog.near = THREE.MathUtils.damp(scene.fog.near, profile.fogNear, 3.2, dt);
        scene.fog.far = THREE.MathUtils.damp(scene.fog.far, profile.fogFar, 3.2, dt);
      }
      backdropMaterial.color.lerp(profile.background, colorTransition);
      ambientLight.color.lerp(profile.ambientColor, colorTransition);
      ambientLight.intensity =
        THREE.MathUtils.damp(ambientLight.intensity, profile.ambientIntensity, 3.2, dt) + lightningFlash * 2.4;
      keyLight.color.lerp(profile.keyColor, colorTransition);
      rimLight.color.lerp(profile.rimColor, colorTransition);
      fillLight.color.lerp(profile.fillColor, colorTransition);
      rimLight.intensity =
        THREE.MathUtils.damp(rimLight.intensity, profile.rimIntensity, 3.2, dt) + lightningFlash * 3.2;
      fillLight.intensity =
        THREE.MathUtils.damp(fillLight.intensity, profile.fillIntensity, 3.2, dt) + lightningFlash * 130;
      keyLight.intensity =
        THREE.MathUtils.damp(keyLight.intensity, profile.keyIntensity, 3.2, dt) + lightningFlash * 6.5;
      if (auroraLightState.enabled) {
        auroraLight.intensity = 34 * auroraWave * weatherAmounts.snow;
        ambientLight.intensity += auroraWave * 0.7 * weatherAmounts.snow;
        rimLight.intensity += auroraWave * 1.4 * weatherAmounts.snow;
      }

      floraGrowth = THREE.MathUtils.damp(floraGrowth, weatherAmounts.sun, 0.18, dt);
      snowAccumulation = THREE.MathUtils.damp(snowAccumulation, weatherAmounts.snow, 0.38, dt);

      eased.x += (pointer.x - eased.x) * 0.05;
      eased.y += (pointer.y - eased.y) * 0.05;
      camera.position.x = eased.x * 4;
      camera.position.y = -eased.y * 2.5;
      camera.lookAt(0, 0, 0);

      if (!reducedMotion && !drag.active) {
        spinVelocity = THREE.MathUtils.damp(spinVelocity, cruiseVelocity, 1.8, dt);
        orbitAngle += spinVelocity * dt;
        orbitGroup.rotation.x = orbitAngle;
      }

      for (let index = 0; index < words.length; index += 1) {
        const word = words[index];
        word.group.getWorldPosition(worldPosition);
        const frontness = THREE.MathUtils.clamp(
          (worldPosition.z + ORBIT_RADIUS) / (ORBIT_RADIUS * 2),
          0,
          1
        );
        const focus = Math.pow(frontness, 8);
        const visibility = 0.012 + 0.988 * Math.pow(frontness, 5);
        const pulse = 1 + 0.055 * Math.sin(elapsed * PULSE_SPEED) * focus;

        word.group.quaternion
          .copy(orbitGroup.quaternion)
          .invert()
          .multiply(camera.quaternion);
        if (!reducedMotion) {
          word.group.rotateZ(Math.sin(elapsed * 2.1 + index) * weatherAmounts.wind * 0.035);
        }
        word.group.scale.setScalar(pulse);

        word.currentFaceColor.lerp(profile.letterTint, colorTransition);
        word.currentSideColor.lerp(profile.letterTint, colorTransition * 0.5);
        word.materials[0].color.copy(word.currentFaceColor);
        word.materials[1].color.copy(word.currentSideColor);
        word.materials[0].emissive.lerp(profile.letterEmissive, colorTransition);
        word.materials[1].emissive.lerp(profile.letterEmissive, colorTransition);
        if (auroraLightState.glow > 0.003) {
          const shimmer = auroraLightState.glow * (0.55 + 0.45 * auroraWave);
          word.materials[0].emissive.lerp(AURORA_GLOW_COLOR, shimmer * 0.4);
          word.materials[1].emissive.lerp(AURORA_GLOW_COLOR, shimmer * 0.55);
        }
        word.materials[0].roughness = THREE.MathUtils.damp(
          word.materials[0].roughness,
          profile.letterRoughness,
          4,
          dt
        );
        word.materials[1].roughness = THREE.MathUtils.damp(
          word.materials[1].roughness,
          profile.letterRoughness + 0.18,
          4,
          dt
        );
        const flashLift = lightningFlash * (1 - frontness);
        const litVisibility = Math.min(1, visibility + flashLift * 0.45);
        word.materials[0].opacity = litVisibility;
        word.materials[1].opacity = litVisibility;
        const pulseIntensity = 0.04 + 0.7 * focus * (0.5 + 0.5 * Math.sin(elapsed * PULSE_SPEED));
        word.materials[0].emissiveIntensity = pulseIntensity + lightningFlash * 1.5;
        word.materials[1].emissiveIntensity = pulseIntensity * 0.45 + lightningFlash * 1.2;

        const glow = word.group.children.find(
          (child): child is THREE.Sprite => child instanceof THREE.Sprite
        );
        if (glow) {
          glow.material.color.lerp(profile.letterEmissive, colorTransition);
          glow.material.opacity = visibility * (0.02 + 0.8 * focus) + lightningFlash * 0.3;
          if (auroraLightState.glow > 0.003) {
            glow.material.color.lerp(AURORA_GLOW_COLOR, auroraLightState.glow * 0.35);
            glow.material.opacity += auroraLightState.glow * auroraWave * 0.12;
          }
        }

        word.floraGroup.children.forEach((plant) => {
          const delay = (plant.userData.delay as number | undefined) ?? 0;
          const growth = THREE.MathUtils.clamp((floraGrowth - delay) / (1 - delay), 0, 1);
          plant.scale.setScalar(growth);
        });
        word.floraMaterials.forEach((material) => {
          material.opacity = visibility * weatherAmounts.sun * 0.9;
        });

        word.snowGroup.children.forEach((cluster) => {
          const delay = (cluster.userData.delay as number | undefined) ?? 0;
          const clusterGrowth = THREE.MathUtils.clamp(
            (snowAccumulation - delay) / (1 - delay),
            0,
            1
          );
          cluster.children.forEach((snowMound) => {
            const baseScale = snowMound.userData.baseScale as THREE.Vector3;
            snowMound.scale.set(
              baseScale.x * clusterGrowth,
              baseScale.y * clusterGrowth,
              baseScale.z * clusterGrowth
            );
          });
        });
        word.snowMaterials.forEach((material) => {
          material.opacity = visibility * snowAccumulation * 0.94;
        });
      }

      renderer.render(scene, camera);
    }
    animate();

    cleanups.push(() => {
      cancelAnimationFrame(frame);
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Sprite || object instanceof THREE.LineSegments || object instanceof THREE.Points || object instanceof THREE.InstancedMesh) {
          object.geometry?.dispose?.();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            material?.dispose?.();
            if (material && "map" in material && material.map) material.map.dispose();
          });
        }
      });
      if (renderer.domElement.parentElement === sceneContainer) {
        sceneContainer.removeChild(renderer.domElement);
      }
    });

    return () => {
      disposed = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return <div ref={containerRef} className="kinetic-scene" aria-label="3D kinetic typography: Kirya, top" />;
}
