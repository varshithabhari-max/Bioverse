import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  RotateCcw,
  Tag,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ANATOMY_ORGAN_MAP, SYSTEMS_META } from '../data/completeAnatomyData';
import { SexMode, SystemId } from '../data/types';
import { buildCompleteHumanAnatomy, Organ3DEntry } from './three/anatomyBuilder';
import { HumanBodySvgFallback } from './HumanBodySvgFallback';

export type CameraAngle = 'front' | 'back' | 'left' | 'right' | 'reset';
export type BodyTransparencyMode = 'xray' | 'opaque' | 'internal';

interface HumanBody3DProps {
  selectedOrganId: string;
  onSelectOrgan: (organId: string) => void;
  activeSystem: SystemId;
  sexMode: SexMode;
  hiddenOrgans: Set<string>;
  challengeMode?: boolean;
  heightClass?: string;
}

interface ProjectedLabel {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  isSelected: boolean;
}

const ANGLE_PRESETS: Record<CameraAngle, { pos: [number, number, number]; target: [number, number, number] }> = {
  front: { pos: [0, 0.25, 5.7], target: [0, 0.15, 0] },
  reset: { pos: [0, 0.25, 5.7], target: [0, 0.15, 0] },
  back: { pos: [0, 0.25, -5.7], target: [0, 0.15, 0] },
  left: { pos: [5.5, 0.25, 0.1], target: [0, 0.15, 0] },
  right: { pos: [-5.5, 0.25, 0.1], target: [0, 0.15, 0] },
};

// Reusable math temporaries at module scope (zero GC in loop)
const _vecTarget = new THREE.Vector3();
const _vecLook = new THREE.Vector3();
const _projVec = new THREE.Vector3();

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 122);
    grad.addColorStop(0, 'rgba(6, 182, 212, 0.35)');
    grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.25)');
    grad.addColorStop(1, 'rgba(6, 11, 22, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const HumanBody3D: React.FC<HumanBody3DProps> = ({
  selectedOrganId,
  onSelectOrgan,
  activeSystem,
  sexMode,
  hiddenOrgans,
  challengeMode = false,
  heightClass = 'h-[580px] lg:h-[660px]',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectedOrganRef = useRef(selectedOrganId);
  const onSelectOrganRef = useRef(onSelectOrgan);
  const activeSystemRef = useRef<SystemId>(activeSystem);
  const sexModeRef = useRef<SexMode>(sexMode);
  const hiddenOrgansRef = useRef<Set<string>>(hiddenOrgans);

  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [webglFailed, setWebglFailed] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [exploded, setExploded] = useState(0);
  const [transparencyMode, setTransparencyMode] = useState<BodyTransparencyMode>('xray');
  const [showLabels, setShowLabels] = useState(!challengeMode);
  const [dockOpen, setDockOpen] = useState(true);
  const [hoveredOrganId, setHoveredOrganId] = useState<string | null>(null);
  const [projectedLabels, setProjectedLabels] = useState<ProjectedLabel[]>([]);

  const explodedRef = useRef(exploded);
  const transparencyRef = useRef(transparencyMode);
  const showLabelsRef = useRef(showLabels);
  const challengeModeRef = useRef(challengeMode);
  const cameraPresetRef = useRef<{ pos: [number, number, number]; target: [number, number, number] } | null>(null);
  const zoomDeltaRef = useRef(0);

  useEffect(() => {
    selectedOrganRef.current = selectedOrganId;
  }, [selectedOrganId]);

  useEffect(() => {
    onSelectOrganRef.current = onSelectOrgan;
  }, [onSelectOrgan]);

  useEffect(() => {
    activeSystemRef.current = activeSystem;
  }, [activeSystem]);

  useEffect(() => {
    sexModeRef.current = sexMode;
  }, [sexMode]);

  useEffect(() => {
    hiddenOrgansRef.current = hiddenOrgans;
  }, [hiddenOrgans]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    transparencyRef.current = transparencyMode;
  }, [transparencyMode]);

  useEffect(() => {
    showLabelsRef.current = showLabels && !challengeMode;
  }, [showLabels, challengeMode]);

  useEffect(() => {
    challengeModeRef.current = challengeMode;
    if (challengeMode) setShowLabels(false);
  }, [challengeMode]);

  useEffect(() => {
    if (viewMode !== '3d') return;
    const container = mountRef.current;
    if (!container) return;

    setIsInitializing(true);

    // Software WebGL Guard (rendering cost only)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      setIsInitializing(false);
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 600;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b16);
    scene.fog = new THREE.FogExp2(0x060b16, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.25, 5.7);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.minDistance = 1.4;
    controls.maxDistance = 8.5;
    controls.target.set(0, 0.15, 0);

    const handleControlStart = () => {
      cameraPresetRef.current = null;
    };
    controls.addEventListener('start', handleControlStart);

    // 3-Point Warm/Cool Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(3.4, 4.8, 4.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.45);
    rimLight.position.set(-3.6, 2.2, -3.2);
    scene.add(rimLight);

    // Grounded Lab Pedestal & Contact Shadow
    const shadowTex = createContactShadowTexture();
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.7 })
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -2.14;
    scene.add(contactPlane);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.32, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.7 })
    );
    pedestal.position.y = -2.19;
    scene.add(pedestal);

    const pedestalRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.2, 0.015, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.85, roughness: 0.2 })
    );
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -2.14;
    scene.add(pedestalRing);

    // Build Complete 73-Organ Anatomical Model
    const built = buildCompleteHumanAnatomy();
    scene.add(built.root);

    // Raycasting Setup
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverTime = 0;

    const getIntersectedOrgan = (e: PointerEvent): string | null => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(built.clickables, false);
      const sys = activeSystemRef.current;
      const sx = sexModeRef.current;
      const hidden = hiddenOrgansRef.current;
      const tMode = transparencyRef.current;

      // Filter hits to visible organs and prioritize active-system / internal organs over outer translucent skin
      const validHits = hits.filter((h) => {
        const oid = h.object.userData.organId as string | undefined;
        if (!oid) return false;
        const entry = built.entries.get(oid);
        if (!entry || !entry.group.visible) return false;
        if (entry.sexSpecific && entry.sexSpecific !== sx) return false;
        if (hidden.has(oid)) return false;
        if (oid === 'skin' && sys !== 'integumentary' && tMode !== 'opaque') {
          // Only pick skin when integumentary is focused or solid skin mode is active, unless nothing deeper was hit
          return false;
        }
        return true;
      });

      if (validHits.length > 0) {
        // Prioritize active system hits if user is filtering by a system
        if (sys !== 'all') {
          const sysHit = validHits.find((h) => h.object.userData.system === sys);
          if (sysHit) return sysHit.object.userData.organId as string;
        }
        return validHits[0].object.userData.organId as string;
      }

      // Fallback: allow clicking skin if it was the only surface hit
      const skinHit = hits.find(
        (h) => h.object.userData.organId === 'skin' && !hidden.has('skin') && tMode !== 'internal'
      );
      return skinHit ? 'skin' : null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) return;
      const hitId = getIntersectedOrgan(e);
      if (hitId) {
        onSelectOrganRef.current(hitId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 45) return;
      lastHoverTime = now;
      const hitId = getIntersectedOrgan(e);
      canvas.style.cursor = hitId ? 'pointer' : 'grab';
      setHoveredOrganId(hitId);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointermove', onPointerMove);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastLabelSync = 0;
    const clock = new THREE.Clock();
    setIsInitializing(false);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateOrganEntryState(entry: Organ3DEntry, delta: number) {
      const sx = sexModeRef.current;
      const hidden = hiddenOrgansRef.current;
      const activeSys = activeSystemRef.current;
      const selectedId = selectedOrganRef.current;
      const tMode = transparencyRef.current;
      const exp = explodedRef.current;

      // Visibility check (sex mode + individual hide/show + internal-only skin hiding)
      const sexOk = !entry.sexSpecific || entry.sexSpecific === sx;
      const isHidden = hidden.has(entry.id);
      const skinHiddenByMode = entry.id === 'skin' && tMode === 'internal';
      entry.group.visible = sexOk && !isHidden && !skinHiddenByMode;
      if (!entry.group.visible) return;

      // Exploded View smooth position damping
      const tx = entry.basePos.x + entry.explodeVec.x * exp;
      const ty = entry.basePos.y + entry.explodeVec.y * exp;
      const tz = entry.basePos.z + entry.explodeVec.z * exp;
      entry.group.position.x = THREE.MathUtils.damp(entry.group.position.x, tx, 7, delta);
      entry.group.position.y = THREE.MathUtils.damp(entry.group.position.y, ty, 7, delta);
      entry.group.position.z = THREE.MathUtils.damp(entry.group.position.z, tz, 7, delta);

      // Highlighting, System Filtering, and Transparent Body Mode
      const isSelected = entry.id === selectedId && !challengeModeRef.current;
      const isSystemMatch = activeSys === 'all' || entry.system === activeSys;

      let targetOpacity = entry.baseOpacity;
      let targetEmissive = entry.baseEmissive;

      if (entry.id === 'skin') {
        if (tMode === 'opaque') {
          targetOpacity = 0.88;
        } else if (activeSys === 'integumentary') {
          targetOpacity = 0.55;
        } else {
          targetOpacity = activeSys === 'all' ? 0.13 : 0.05;
        }
      } else if (activeSys !== 'all') {
        if (isSystemMatch) {
          targetOpacity = entry.isTranslucentCover ? 0.94 : Math.max(entry.baseOpacity, 0.92);
          targetEmissive = isSelected ? 0.65 : 0.28;
        } else {
          targetOpacity = 0.08;
          targetEmissive = 0.02;
        }
      } else {
        targetEmissive = isSelected ? 0.72 : entry.baseEmissive;
        if (isSelected && entry.isTranslucentCover) {
          targetOpacity = 0.95;
        }
      }

      if (isSelected) {
        targetEmissive = 0.75;
      }

      for (let i = 0; i < entry.materials.length; i++) {
        const m = entry.materials[i];
        m.opacity = THREE.MathUtils.damp(m.opacity, targetOpacity, 8, delta);
        m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, targetEmissive, 8, delta);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // 1. Physiological Heartbeat (72 BPM)
      const beatPhase = (elapsed * 1.2) % 1;
      const pulse =
        beatPhase < 0.18
          ? Math.sin((beatPhase / 0.18) * Math.PI) * 0.09
          : beatPhase < 0.32
          ? Math.sin(((beatPhase - 0.18) / 0.14) * Math.PI) * 0.045
          : 0;
      built.animatedRefs.heartGroup.scale.setScalar(1 + pulse);

      // 2. Breathing Expansion + Diaphragm Descent
      const breath = Math.sin(elapsed * 1.45) * 0.5 + 0.5;
      built.animatedRefs.rightLung.scale.set(0.88 * (1 + breath * 0.07), 1.65 * (1 + breath * 0.04), 0.92 * (1 + breath * 0.07));
      built.animatedRefs.leftLung.scale.set(0.84 * (1 + breath * 0.07), 1.6 * (1 + breath * 0.04), 0.9 * (1 + breath * 0.07));
      built.animatedRefs.diaphragm.position.y = -0.1 - breath * 0.035;

      // 3. Subtle Digestive Peristalsis Wave
      built.animatedRefs.stomach.scale.setScalar(1 + Math.sin(elapsed * 2.1) * 0.025);
      built.animatedRefs.smallIntestine.scale.set(
        1 + Math.sin(elapsed * 2.4) * 0.02,
        1,
        1 + Math.cos(elapsed * 2.4) * 0.02
      );

      // 4. Update all 73 organ entries
      built.entries.forEach((entry) => updateOrganEntryState(entry, delta));

      // 5. Camera Preset Smooth Damping
      const preset = cameraPresetRef.current;
      if (preset) {
        _vecTarget.set(...preset.pos);
        _vecLook.set(...preset.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _vecTarget.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _vecTarget.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _vecTarget.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _vecLook.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _vecLook.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _vecLook.z, 5.5, delta);
        if (camera.position.distanceTo(_vecTarget) < 0.025) {
          cameraPresetRef.current = null;
        }
      }

      if (zoomDeltaRef.current !== 0) {
        const dir = _vecTarget.copy(camera.position).sub(controls.target);
        const newDist = THREE.MathUtils.clamp(dir.length() + zoomDeltaRef.current, 1.4, 8.5);
        dir.normalize().multiplyScalar(newDist);
        camera.position.copy(controls.target).add(dir);
        zoomDeltaRef.current = 0;
      }

      controls.update();
      renderer.render(scene, camera);

      // 6. Sync 3D-to-Screen Projected Labels & Connecting Pointers (~12 Hz throttle)
      const nowMs = performance.now();
      if (container && showLabelsRef.current && nowMs - lastLabelSync > 85) {
        lastLabelSync = nowMs;
        const w = container.clientWidth;
        const h = container.clientHeight;
        const sys = activeSystemRef.current;
        const selId = selectedOrganRef.current;
        const nextLabels: ProjectedLabel[] = [];

        // In 'all' mode show selected organ + 8 landmark organs; in system mode show all visible organs in that system
        const landmarkIds = new Set([
          'brain',
          'lungs',
          'heart',
          'liver',
          'stomach',
          'kidneys',
          'small-intestine',
          'femur',
          selId,
        ]);

        built.entries.forEach((entry) => {
          if (!entry.group.visible) return;
          if (sys === 'all' && !landmarkIds.has(entry.id)) return;
          if (sys !== 'all' && entry.system !== sys && entry.id !== selId) return;

          _projVec.copy(entry.anchorLocal);
          _projVec.x += entry.explodeVec.x * explodedRef.current;
          _projVec.y += entry.explodeVec.y * explodedRef.current;
          _projVec.z += entry.explodeVec.z * explodedRef.current;
          _projVec.project(camera);

          if (_projVec.z > 1) return;
          const sx = ((_projVec.x + 1) / 2) * w;
          const sy = ((-_projVec.y + 1) / 2) * h;
          if (sx < 24 || sx > w - 24 || sy < 48 || sy > h - 78) return;

          const data = ANATOMY_ORGAN_MAP[entry.id];
          if (!data) return;

          nextLabels.push({
            id: entry.id,
            name: data.name.split(' (')[0],
            x: sx,
            y: sy,
            color: SYSTEMS_META[entry.system].accentHex,
            isSelected: entry.id === selId,
          });
        });

        setProjectedLabels(nextLabels.slice(0, 12));
      } else if (!showLabelsRef.current) {
        setProjectedLabels((prev) => (prev.length ? [] : prev));
      }

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      built.disposeTextures();
      shadowTex.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [viewMode]);

  const setCameraAngle = (angle: CameraAngle) => {
    if (angle === 'reset') {
      setExploded(0);
    }
    cameraPresetRef.current = ANGLE_PRESETS[angle];
  };

  const hoveredName = hoveredOrganId ? ANATOMY_ORGAN_MAP[hoveredOrganId]?.name : null;
  const selectedName = ANATOMY_ORGAN_MAP[selectedOrganId]?.name ?? selectedOrganId;

  return (
    <div className={`relative w-full ${heightClass} rounded-xl border border-slate-800 bg-[#060B16] overflow-hidden`}>
      {/* Top Minimal HUD */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto bg-[#0B1325]/95 border border-slate-800 rounded-lg px-3 py-1.5 flex items-center gap-2.5 max-w-[70%]">
          <span className="text-[11px] font-mono-data text-cyan-400 shrink-0">
            {challengeMode ? '3D CHALLENGE' : '3D ANATOMY'}
          </span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="text-xs text-slate-200 truncate">
            {challengeMode
              ? hoveredName
                ? 'Click to guess this organ'
                : 'Rotate & click the target organ'
              : hoveredName
              ? `Click: ${hoveredName}`
              : `Selected: ${selectedName}`}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          {/* View Camera Angles */}
          {viewMode === '3d' && !webglFailed && (
            <div className="hidden sm:flex items-center gap-0.5 p-1 bg-[#0B1325]/95 border border-slate-800 rounded-lg">
              {(['front', 'back', 'left', 'right'] as CameraAngle[]).map((ang) => (
                <button
                  key={ang}
                  type="button"
                  onClick={() => setCameraAngle(ang)}
                  className="px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors capitalize whitespace-nowrap"
                >
                  {ang}
                </button>
              ))}
            </div>
          )}

          {/* 3D / 2D Schematic Switch */}
          <div className="flex items-center gap-0.5 p-1 bg-[#0B1325]/95 border border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setWebglFailed(false);
                setViewMode('3d');
              }}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                viewMode === '3d' && !webglFailed
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              3D Model
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                viewMode === '2d' || webglFailed
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              2D Diagram
            </button>
          </div>
        </div>
      </div>

      {/* Loading Indicator */}
      {isInitializing && viewMode === '3d' && !webglFailed && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#060B16]/90 text-xs text-cyan-300 font-mono-data">
          Initializing 3D Anatomical Structures...
        </div>
      )}

      {/* Main Stage or 2D Schematic Fallback */}
      {viewMode === '2d' || webglFailed ? (
        <HumanBodySvgFallback
          selectedOrganId={selectedOrganId}
          onSelectOrgan={onSelectOrgan}
          activeSystem={activeSystem}
          sexMode={sexMode}
          hiddenOrgans={hiddenOrgans}
          exploded={exploded}
        />
      ) : (
        <div ref={mountRef} className="w-full h-full" aria-label="Interactive Complete 3D Human Body" />
      )}

      {/* Projected 3D Labels & Connecting Pointers Overlay */}
      {viewMode === '3d' && !webglFailed && showLabels && !challengeMode && projectedLabels.length > 0 && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
          {projectedLabels.map((lbl, idx) => {
            const labelOnRight = idx % 2 === 0;
            const offsetX = labelOnRight ? 54 : -54;
            const lx = Math.max(68, Math.min((mountRef.current?.clientWidth || 680) - 68, lbl.x + offsetX));
            const ly = lbl.y;
            return (
              <g key={lbl.id}>
                <line
                  x1={lbl.x}
                  y1={lbl.y}
                  x2={lx}
                  y2={ly}
                  stroke={lbl.isSelected ? '#FFFFFF' : lbl.color}
                  strokeWidth={lbl.isSelected ? 1.8 : 1}
                  strokeOpacity={lbl.isSelected ? 0.95 : 0.6}
                />
                <circle cx={lbl.x} cy={lbl.y} r={lbl.isSelected ? 3.5 : 2.5} fill={lbl.isSelected ? '#FFFFFF' : lbl.color} />
              </g>
            );
          })}
        </svg>
      )}

      {viewMode === '3d' && !webglFailed && showLabels && !challengeMode && projectedLabels.length > 0 && (
        <div className="absolute inset-0 pointer-events-none z-10">
          {projectedLabels.map((lbl, idx) => {
            const labelOnRight = idx % 2 === 0;
            const offsetX = labelOnRight ? 56 : -56;
            const w = mountRef.current?.clientWidth || 680;
            const lx = Math.max(68, Math.min(w - 68, lbl.x + offsetX));
            return (
              <button
                key={lbl.id}
                type="button"
                onClick={() => onSelectOrgan(lbl.id)}
                style={{
                  left: `${lx}px`,
                  top: `${lbl.y}px`,
                  transform: `translate(${labelOnRight ? '0%' : '-100%'}, -50%)`,
                }}
                className={`pointer-events-auto absolute px-2 py-0.5 rounded text-[10px] font-medium border transition-colors whitespace-nowrap ${
                  lbl.isSelected
                    ? 'bg-cyan-500 text-slate-950 border-white font-semibold'
                    : 'bg-[#0B1325]/90 text-slate-200 border-slate-700 hover:border-cyan-400'
                }`}
              >
                {lbl.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Collapsible Unified Bottom Control Dock */}
      {viewMode === '3d' && !webglFailed && (
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 w-[min(95%,740px)] flex flex-col items-center">
          <button
            type="button"
            onClick={() => setDockOpen((v) => !v)}
            className="mb-1 px-3 py-1 bg-[#0B1325]/95 border border-slate-700/80 rounded-t-lg text-[11px] font-medium text-slate-300 hover:text-white flex items-center gap-1.5"
          >
            {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            <span>{dockOpen ? 'Hide Controls' : 'Show Controls'}</span>
          </button>

          {dockOpen && (
            <div className="w-full bg-[#0B1325]/95 border border-slate-700/80 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
              {/* Exploded Anatomy View Slider */}
              <label className="flex items-center gap-2 text-xs text-slate-300">
                <Layers className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="whitespace-nowrap">Explode</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={exploded}
                  onChange={(e) => setExploded(parseFloat(e.target.value))}
                  className="w-20 accent-cyan-400 cursor-pointer"
                  aria-label="Exploded anatomy separation"
                />
                <span className="font-mono-data text-[11px] text-slate-400 w-8">
                  {Math.round(exploded * 100)}%
                </span>
              </label>

              {/* Transparent Body Mode */}
              <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800">
                {(
                  [
                    { id: 'xray', label: 'X-Ray Body' },
                    { id: 'opaque', label: 'Opaque Skin' },
                    { id: 'internal', label: 'Internal Only' },
                  ] as { id: BodyTransparencyMode; label: string }[]
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setTransparencyMode(mode.id)}
                    className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      transparencyMode === mode.id
                        ? 'bg-cyan-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              {/* Labels + Zoom + Reset */}
              <div className="flex items-center gap-1.5">
                {!challengeMode && (
                  <button
                    type="button"
                    onClick={() => setShowLabels((v) => !v)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border flex items-center gap-1 whitespace-nowrap transition-colors ${
                      showLabels
                        ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300'
                        : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    <span>Labels</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setCameraAngle('front')}
                  className="sm:hidden px-2 py-1 rounded-md border border-slate-700 bg-slate-900 text-[11px] text-slate-300"
                >
                  <Eye className="w-3 h-3" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    zoomDeltaRef.current = -0.5;
                  }}
                  aria-label="Zoom in"
                  className="p-1.5 rounded-md border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    zoomDeltaRef.current = 0.5;
                  }}
                  aria-label="Zoom out"
                  className="p-1.5 rounded-md border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCameraAngle('reset')}
                  title="Reset camera & exploded view"
                  aria-label="Reset camera"
                  className="p-1.5 rounded-md border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
