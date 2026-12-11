import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface ThreeSceneProps {
  wireframe: boolean;
  paused: boolean;
  resetToken: number;
  reducedMotion: boolean;
}

const _vec3 = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);
const _mat4 = new THREE.Matrix4();

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export default function ThreeScene({
  wireframe,
  paused,
  resetToken,
  reducedMotion,
}: ThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const stateRef = useRef({
    wireframe,
    paused,
    reducedMotion,
    pointerX: 0,
    pointerY: 0,
    dragYaw: 0,
    dragPitch: 0,
    isDragging: false,
    lastClientX: 0,
    lastClientY: 0,
  });

  stateRef.current.wireframe = wireframe;
  stateRef.current.paused = paused;
  stateRef.current.reducedMotion = reducedMotion;

  const resetCallbackRef = useRef<(() => void) | null>(null);
  const applyWireframeRef = useRef<((enabled: boolean) => void) | null>(null);
  const triggerRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    applyWireframeRef.current?.(wireframe);
    triggerRenderRef.current?.();
  }, [wireframe]);

  useEffect(() => {
    if (resetToken > 0) {
      resetCallbackRef.current?.();
      triggerRenderRef.current?.();
    }
  }, [resetToken]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      setWebglUnavailable(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Neural Core visualization');

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.032);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0.25, 7.6);
    renderer.setSize(width, height, false);

    // Warm/Cool Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 1.8);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x06b6d4, 5.5, 18, 1.5);
    cyanRim.position.set(-4, 2.2, 3.5);
    scene.add(cyanRim);

    const indigoRim = new THREE.PointLight(0x6366f1, 4.8, 18, 1.5);
    indigoRim.position.set(4.2, -2.5, -2.5);
    scene.add(indigoRim);

    // ---------------------------------------------------------
    // Composite 9-Part Procedural Assembly: Autonomous Neural Core
    // ---------------------------------------------------------
    const rigGroup = new THREE.Group();
    scene.add(rigGroup);

    const wireframeMaterials: THREE.MeshStandardMaterial[] = [];

    // 1. Primary Silhouette: Faceted Obsidian Core Hull
    const coreHullGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreHullMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.86,
      roughness: 0.24,
      flatShading: true,
    });
    wireframeMaterials.push(coreHullMat);
    const coreHull = new THREE.Mesh(coreHullGeo, coreHullMat);
    rigGroup.add(coreHull);

    // 2. Inner Optical Crystal Core
    const crystalGeo = new THREE.OctahedronGeometry(0.68, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      metalness: 0.1,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 0.92,
      emissive: 0x0891b2,
      emissiveIntensity: 0.45,
      ior: 1.65,
      thickness: 1.2,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    rigGroup.add(crystalMesh);

    // 3. Machined Titanium Equatorial Collar (Lathe profile)
    const collarPoints = [
      new THREE.Vector2(1.22, -0.14),
      new THREE.Vector2(1.42, -0.09),
      new THREE.Vector2(1.48, 0.0),
      new THREE.Vector2(1.42, 0.09),
      new THREE.Vector2(1.22, 0.14),
    ];
    const collarGeo = new THREE.LatheGeometry(collarPoints, 32);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.92,
      roughness: 0.22,
    });
    wireframeMaterials.push(collarMat);
    const collarMesh = new THREE.Mesh(collarGeo, collarMat);
    collarMesh.rotation.z = 0.28;
    rigGroup.add(collarMesh);

    // 4-6. Three Concentric Orbital Gyro Rings
    const ringGeo1 = new THREE.TorusGeometry(1.88, 0.036, 12, 64);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.65,
      metalness: 0.6,
      roughness: 0.25,
    });
    wireframeMaterials.push(ringMat1);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3.2, 0.3, 0);
    rigGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.26, 0.028, 12, 72);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 0.55,
      metalness: 0.65,
      roughness: 0.3,
    });
    wireframeMaterials.push(ringMat2);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 4, Math.PI / 3, 0.2);
    rigGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.65, 0.022, 10, 76);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.45,
      metalness: 0.7,
      roughness: 0.35,
    });
    wireframeMaterials.push(ringMat3);
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI / 2.2, -0.45, 0.4);
    rigGroup.add(ring3);

    // 7. Four Extruded Sensor Struts around the Equatorial Axis
    const finShape = new THREE.Shape();
    finShape.moveTo(0, -0.1);
    finShape.lineTo(0.42, -0.05);
    finShape.lineTo(0.48, 0.0);
    finShape.lineTo(0.42, 0.05);
    finShape.lineTo(0, 0.1);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    finGeo.center();
    const finMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.85,
      roughness: 0.48,
    });
    wireframeMaterials.push(finMat);

    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(finGeo, finMat);
      const angle = (i * Math.PI) / 2;
      fin.position.set(Math.cos(angle) * 1.56, 0, Math.sin(angle) * 1.56);
      fin.rotation.y = -angle;
      rigGroup.add(fin);
    }

    // 8. Instanced Orbital Micro-Nodes + Neural Constellation Connections
    const nodeCount = 28;
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.5,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    instancedNodes.frustumCulled = false;

    const nodeSeeds = Array.from({ length: nodeCount }, (_, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const radius = 2.0 + (idx % 3) * 0.34;
      const scaleFactor = 0.85 + (idx % 4) * 0.12;
      return { phi, theta, radius, scaleFactor, speed: 0.18 + (idx % 5) * 0.04 };
    });

    const linePointsCount = nodeCount * 2;
    const linePositions = new Float32Array(linePointsCount * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
    });
    const constellationLines = new THREE.LineSegments(lineGeo, lineMat);
    rigGroup.add(instancedNodes);
    rigGroup.add(constellationLines);

    // 9. Ambient Starfield / Particle Halo
    const particleCount = 140;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + (i % 9) * 0.42;
      const a = i * 2.39996;
      const y = ((i % 17) - 8) * 0.48;
      particlePositions[i * 3] = Math.cos(a) * r;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = Math.sin(a) * r - 1.2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.045,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const updateNodesAndLines = (elapsed: number) => {
      const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < nodeCount; i++) {
        const seed = nodeSeeds[i];
        const t = elapsed * seed.speed;
        const x = seed.radius * Math.sin(seed.phi) * Math.cos(seed.theta + t);
        const y = seed.radius * Math.cos(seed.phi + Math.sin(t * 0.7) * 0.12);
        const z = seed.radius * Math.sin(seed.phi) * Math.sin(seed.theta + t);

        _vec3.set(x, y, z);
        _quat.setFromEuler(new THREE.Euler(t, t * 0.6, 0));
        _scale.setScalar(seed.scaleFactor);
        _mat4.compose(_vec3, _quat, _scale);
        instancedNodes.setMatrixAt(i, _mat4);

        const nextIdx = (i + 3) % nodeCount;
        const nextSeed = nodeSeeds[nextIdx];
        const nt = elapsed * nextSeed.speed;
        const nx = nextSeed.radius * Math.sin(nextSeed.phi) * Math.cos(nextSeed.theta + nt);
        const ny = nextSeed.radius * Math.cos(nextSeed.phi + Math.sin(nt * 0.7) * 0.12);
        const nz = nextSeed.radius * Math.sin(nextSeed.phi) * Math.sin(nextSeed.theta + nt);

        const base = i * 6;
        linePositions[base] = x;
        linePositions[base + 1] = y;
        linePositions[base + 2] = z;
        linePositions[base + 3] = nx;
        linePositions[base + 4] = ny;
        linePositions[base + 5] = nz;
      }
      instancedNodes.instanceMatrix.needsUpdate = true;
      instancedNodes.computeBoundingSphere();
      posAttr.needsUpdate = true;
    };

    updateNodesAndLines(0);

    applyWireframeRef.current = (enabled: boolean) => {
      for (const mat of wireframeMaterials) {
        mat.wireframe = enabled;
      }
    };
    applyWireframeRef.current(stateRef.current.wireframe);

    resetCallbackRef.current = () => {
      stateRef.current.dragYaw = 0;
      stateRef.current.dragPitch = 0;
      stateRef.current.pointerX = 0;
      stateRef.current.pointerY = 0;
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interaction (parallax + drag rotate)
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        stateRef.current.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
        stateRef.current.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
      }
      if (stateRef.current.isDragging) {
        const dx = e.clientX - stateRef.current.lastClientX;
        const dy = e.clientY - stateRef.current.lastClientY;
        stateRef.current.lastClientX = e.clientX;
        stateRef.current.lastClientY = e.clientY;
        stateRef.current.dragYaw += dx * 0.008;
        stateRef.current.dragPitch = THREE.MathUtils.clamp(
          stateRef.current.dragPitch + dy * 0.006,
          -0.8,
          0.8
        );
        triggerRenderRef.current?.();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      stateRef.current.isDragging = true;
      stateRef.current.lastClientX = e.clientX;
      stateRef.current.lastClientY = e.clientY;
    };

    const onPointerUp = () => {
      stateRef.current.isDragging = false;
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      triggerRenderRef.current?.();
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    const onContextRestored = () => {
      triggerRenderRef.current?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    let simTime = 0;
    let lastNow = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    const renderFrame = (dt: number) => {
      const { paused: isPaused, reducedMotion: isReduced, pointerX, pointerY, dragYaw, dragPitch } =
        stateRef.current;

      if (!isPaused && !isReduced) {
        simTime += Math.min(dt, 0.1);
        updateNodesAndLines(simTime);
        coreHull.rotation.y = simTime * 0.26;
        coreHull.rotation.x = Math.sin(simTime * 0.4) * 0.14;
        crystalMesh.rotation.y = -simTime * 0.55;
        ring1.rotation.z = simTime * 0.35;
        ring2.rotation.x = -Math.PI / 4 + simTime * 0.22;
        ring3.rotation.y = -0.45 - simTime * 0.28;
        particles.rotation.y = simTime * 0.04;
      }

      const targetYaw = dragYaw + pointerX * 0.28;
      const targetPitch = dragPitch - pointerY * 0.18;
      rigGroup.rotation.y = THREE.MathUtils.damp(rigGroup.rotation.y, targetYaw, 6, Math.max(dt, 0.016));
      rigGroup.rotation.x = THREE.MathUtils.damp(rigGroup.rotation.x, targetPitch, 6, Math.max(dt, 0.016));

      renderer.render(scene, camera);
    };

    triggerRenderRef.current = () => {
      if (disposed) return;
      renderFrame(0.016);
    };

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = (now - lastNow) / 1000;
      lastNow = now;

      renderFrame(dt);

      if (stateRef.current.reducedMotion) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      coreHullGeo.dispose();
      coreHullMat.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      collarGeo.dispose();
      collarMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      finGeo.dispose();
      finMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        data-testid="hero-3d-fallback"
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-[#090e1a]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.22),rgba(59,130,246,0.08)_45%,transparent_72%)]"
        />
        <div className="relative flex flex-col items-center gap-3 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/40 bg-slate-900">
            <span className="font-display text-2xl font-bold text-cyan-300">MK</span>
          </div>
          <p className="text-xs text-slate-400">2D Geometric Core Fallback</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
