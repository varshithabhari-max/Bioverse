import * as THREE from 'three';
import { AnatomySystemKey, SexMode } from '../../data/types';

export interface Organ3DEntry {
  id: string;
  system: AnatomySystemKey;
  sexSpecific?: SexMode;
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  anchorLocal: THREE.Vector3;
  materials: THREE.MeshStandardMaterial[];
  baseOpacity: number;
  baseEmissive: number;
  isSurfaceLayer?: boolean;
  isTranslucentCover?: boolean;
}

export interface BuiltAnatomyScene {
  root: THREE.Group;
  entries: Map<string, Organ3DEntry>;
  clickables: THREE.Object3D[];
  animatedRefs: {
    heartGroup: THREE.Group;
    rightLung: THREE.Mesh;
    leftLung: THREE.Mesh;
    diaphragm: THREE.Mesh;
    stomach: THREE.Group;
    smallIntestine: THREE.Mesh;
  };
  disposeTextures: () => void;
}

function createCorticalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c4b5fd';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#6d28d9';
    ctx.lineWidth = 4;
    for (let i = 0; i < 32; i++) {
      ctx.beginPath();
      const y = (i / 32) * 256;
      ctx.moveTo(0, y);
      for (let x = 0; x <= 256; x += 16) {
        ctx.lineTo(x, y + Math.sin(x * 0.09 + i) * 7);
      }
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createMuscleFiberTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 2;
    for (let x = 0; x < 128; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 4, 128);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function buildCompleteHumanAnatomy(): BuiltAnatomyScene {
  const root = new THREE.Group();
  const entries = new Map<string, Organ3DEntry>();
  const clickables: THREE.Object3D[] = [];

  const cortexTex = createCorticalTexture();
  const muscleTex = createMuscleFiberTexture();

  const createOrganEntry = (
    id: string,
    system: AnatomySystemKey,
    opts: {
      sexSpecific?: SexMode;
      basePos?: [number, number, number];
      explodeVec?: [number, number, number];
      anchorLocal?: [number, number, number];
      baseOpacity?: number;
      baseEmissive?: number;
      isSurfaceLayer?: boolean;
      isTranslucentCover?: boolean;
    } = {}
  ): Organ3DEntry => {
    const group = new THREE.Group();
    const bp = new THREE.Vector3(...(opts.basePos ?? [0, 0, 0]));
    group.position.copy(bp);
    root.add(group);

    const entry: Organ3DEntry = {
      id,
      system,
      sexSpecific: opts.sexSpecific,
      group,
      basePos: bp,
      explodeVec: new THREE.Vector3(...(opts.explodeVec ?? [0, 0, 0])),
      anchorLocal: new THREE.Vector3(...(opts.anchorLocal ?? [bp.x, bp.y, bp.z])),
      materials: [],
      baseOpacity: opts.baseOpacity ?? 0.95,
      baseEmissive: opts.baseEmissive ?? 0.16,
      isSurfaceLayer: opts.isSurfaceLayer,
      isTranslucentCover: opts.isTranslucentCover,
    };
    entries.set(id, entry);
    return entry;
  };

  const addMesh = (
    entry: Organ3DEntry,
    geometry: THREE.BufferGeometry,
    matProps: THREE.MeshStandardMaterialParameters,
    transform?: {
      pos?: [number, number, number];
      rot?: [number, number, number];
      scale?: [number, number, number];
      renderOrder?: number;
    }
  ): THREE.Mesh => {
    const mat = new THREE.MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.08,
      transparent: true,
      opacity: entry.baseOpacity,
      ...matProps,
    });
    const mesh = new THREE.Mesh(geometry, mat);
    if (transform?.pos) mesh.position.set(...transform.pos);
    if (transform?.rot) mesh.rotation.set(...transform.rot);
    if (transform?.scale) mesh.scale.set(...transform.scale);
    if (transform?.renderOrder !== undefined) mesh.renderOrder = transform.renderOrder;
    mesh.userData.organId = entry.id;
    mesh.userData.system = entry.system;
    mesh.layers.enable(1);
    entry.group.add(mesh);
    entry.materials.push(mat);
    clickables.push(mesh);
    return mesh;
  };

  const tube = (pts: [number, number, number][], radius: number, radialSeg = 8, tubularSeg = 18) =>
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
      tubularSeg,
      radius,
      radialSeg,
      false
    );

  /* ======================================================================== */
  /* A. NERVOUS SYSTEM                                                        */
  /* ======================================================================== */
  const brain = createOrganEntry('brain', 'nervous', {
    basePos: [0, 1.88, 0.01],
    explodeVec: [0, 0.45, 0],
    anchorLocal: [0, 1.92, 0.14],
    baseEmissive: 0.22,
  });
  for (const s of [-1, 1]) {
    addMesh(
      brain,
      new THREE.SphereGeometry(0.14, 22, 18),
      { color: 0xa78bfa, map: cortexTex, emissive: 0x4c1d95, roughness: 0.5 },
      { pos: [s * 0.075, 0.04, 0.01], scale: [0.85, 0.95, 1.25] }
    );
    addMesh(
      brain,
      new THREE.SphereGeometry(0.068, 16, 12),
      { color: 0x8b5cf6, emissive: 0x4c1d95, roughness: 0.62 },
      { pos: [s * 0.055, -0.075, -0.08], scale: [1, 0.72, 0.85] }
    );
  }
  addMesh(
    brain,
    new THREE.CylinderGeometry(0.032, 0.022, 0.16, 12),
    { color: 0xc4b5fd, emissive: 0x5b21b6 },
    { pos: [0, -0.12, -0.03], rot: [0.22, 0, 0] }
  );

  const spinalCord = createOrganEntry('spinal-cord', 'nervous', {
    explodeVec: [0, 0, -0.35],
    anchorLocal: [0, 0.85, -0.18],
    baseEmissive: 0.28,
  });
  addMesh(
    spinalCord,
    tube(
      [
        [0, 1.72, -0.06],
        [0, 1.35, -0.12],
        [0, 0.85, -0.17],
        [0, 0.3, -0.14],
        [0, -0.18, -0.13],
      ],
      0.022,
      10,
      28
    ),
    { color: 0xfacc15, emissive: 0xa16207, roughness: 0.35 }
  );

  const peripheralNerves = createOrganEntry('peripheral-nerves', 'nervous', {
    explodeVec: [0, 0, -0.25],
    anchorLocal: [-0.46, 0.78, 0],
    baseEmissive: 0.25,
  });
  for (const s of [-1, 1]) {
    // Brachial plexus down arm
    addMesh(
      peripheralNerves,
      tube(
        [
          [s * 0.03, 1.35, -0.12],
          [s * 0.28, 1.24, -0.06],
          [s * 0.47, 1.12, 0],
          [s * 0.56, 0.55, 0.01],
          [s * 0.63, -0.02, 0.03],
        ],
        0.011,
        6,
        24
      ),
      { color: 0xfde047, emissive: 0x854d0e }
    );
    // Sciatic & femoral nerve down leg
    addMesh(
      peripheralNerves,
      tube(
        [
          [s * 0.03, -0.12, -0.12],
          [s * 0.18, -0.38, -0.1],
          [s * 0.22, -0.85, -0.06],
          [s * 0.2, -1.45, -0.04],
          [s * 0.19, -1.98, -0.03],
        ],
        0.013,
        6,
        24
      ),
      { color: 0xfde047, emissive: 0x854d0e }
    );
  }

  /* ======================================================================== */
  /* B. RESPIRATORY SYSTEM                                                    */
  /* ======================================================================== */
  const nasalCavity = createOrganEntry('nasal-cavity', 'respiratory', {
    basePos: [0, 1.76, 0.18],
    explodeVec: [0, 0.12, 0.32],
    anchorLocal: [0, 1.76, 0.22],
  });
  addMesh(
    nasalCavity,
    new THREE.ConeGeometry(0.055, 0.11, 12),
    { color: 0x38bdf8, emissive: 0x0369a1 },
    { rot: [Math.PI * 0.55, 0, 0], scale: [0.85, 1, 0.9] }
  );

  const pharynx = createOrganEntry('pharynx', 'respiratory', {
    basePos: [0, 1.61, 0.05],
    explodeVec: [0, 0.08, 0.22],
    anchorLocal: [0, 1.61, 0.08],
  });
  addMesh(
    pharynx,
    new THREE.CylinderGeometry(0.038, 0.034, 0.15, 14),
    { color: 0x22d3ee, emissive: 0x0e7490 }
  );

  const larynx = createOrganEntry('larynx', 'respiratory', {
    basePos: [0, 1.48, 0.06],
    explodeVec: [0, 0.04, 0.28],
    anchorLocal: [0, 1.48, 0.1],
  });
  addMesh(
    larynx,
    new THREE.CylinderGeometry(0.042, 0.035, 0.08, 14),
    { color: 0x67e8f9, emissive: 0x0891b2 }
  );

  const trachea = createOrganEntry('trachea', 'respiratory', {
    basePos: [0, 1.28, 0.04],
    explodeVec: [0, 0.02, 0.26],
    anchorLocal: [0, 1.28, 0.08],
  });
  addMesh(
    trachea,
    new THREE.CylinderGeometry(0.032, 0.032, 0.28, 16),
    { color: 0x22d3ee, emissive: 0x0e7490 }
  );
  for (let i = 0; i < 6; i++) {
    addMesh(
      trachea,
      new THREE.TorusGeometry(0.034, 0.005, 6, 18),
      { color: 0xa5f3fc, emissive: 0x0e7490 },
      { pos: [0, -0.11 + i * 0.044, 0], rot: [Math.PI / 2, 0, 0] }
    );
  }

  const bronchi = createOrganEntry('bronchi', 'respiratory', {
    basePos: [0, 1.07, 0.02],
    explodeVec: [0, 0, 0.24],
    anchorLocal: [0.12, 1.05, 0.04],
  });
  for (const s of [-1, 1]) {
    addMesh(
      bronchi,
      tube(
        [
          [0, 0.08, 0.02],
          [s * 0.11, 0.02, 0.01],
          [s * 0.22, -0.05, 0],
        ],
        0.02,
        10,
        14
      ),
      { color: 0x67e8f9, emissive: 0x0e7490 }
    );
    addMesh(
      bronchi,
      tube(
        [
          [s * 0.14, 0.0, 0.01],
          [s * 0.22, 0.08, 0.02],
        ],
        0.012,
        8,
        10
      ),
      { color: 0xa5f3fc, emissive: 0x0e7490 }
    );
  }

  const lungs = createOrganEntry('lungs', 'respiratory', {
    basePos: [0, 0.96, 0.02],
    explodeVec: [0, 0.05, 0.2],
    anchorLocal: [-0.24, 0.98, 0.1],
    baseOpacity: 0.78,
  });
  const rightLungMesh = addMesh(
    lungs,
    new THREE.SphereGeometry(0.17, 22, 18),
    { color: 0x06b6d4, emissive: 0x164e63, roughness: 0.45 },
    { pos: [-0.2, 0, 0], rot: [0, 0, 0.1], scale: [0.88, 1.65, 0.92] }
  );
  const leftLungMesh = addMesh(
    lungs,
    new THREE.SphereGeometry(0.16, 22, 18),
    { color: 0x06b6d4, emissive: 0x164e63, roughness: 0.45 },
    { pos: [0.21, 0.01, 0], rot: [0, 0, -0.1], scale: [0.84, 1.6, 0.9] }
  );

  const diaphragm = createOrganEntry('diaphragm', 'respiratory', {
    basePos: [0, 0.68, 0.02],
    explodeVec: [0, -0.08, 0.24],
    anchorLocal: [0, 0.68, 0.14],
    baseOpacity: 0.82,
  });
  const diaphragmMesh = addMesh(
    diaphragm,
    new THREE.SphereGeometry(0.36, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.48),
    { color: 0xf472b6, emissive: 0x831843, side: THREE.DoubleSide },
    { pos: [0, -0.1, 0], scale: [1.02, 0.36, 0.62] }
  );

  /* ======================================================================== */
  /* C. CARDIOVASCULAR SYSTEM                                                 */
  /* ======================================================================== */
  const heart = createOrganEntry('heart', 'cardiovascular', {
    basePos: [0.05, 0.94, 0.09],
    explodeVec: [0.08, 0.05, 0.45],
    anchorLocal: [0.06, 0.94, 0.18],
    baseEmissive: 0.28,
  });
  addMesh(
    heart,
    new THREE.SphereGeometry(0.095, 20, 16),
    { color: 0xf43f5e, emissive: 0x881337, roughness: 0.32 },
    { pos: [0.035, -0.03, 0.01], rot: [0, 0, -0.35], scale: [0.85, 1.3, 0.85] }
  );
  addMesh(
    heart,
    new THREE.SphereGeometry(0.082, 18, 14),
    { color: 0xe11d48, emissive: 0x881337, roughness: 0.34 },
    { pos: [-0.04, -0.015, 0.02], rot: [0, 0, 0.18], scale: [0.88, 1.15, 0.82] }
  );
  addMesh(
    heart,
    new THREE.SphereGeometry(0.058, 14, 12),
    { color: 0xfb7185, emissive: 0x881337 },
    { pos: [-0.06, 0.06, -0.01] }
  );
  addMesh(
    heart,
    new THREE.SphereGeometry(0.055, 14, 12),
    { color: 0xfb7185, emissive: 0x881337 },
    { pos: [0.05, 0.068, -0.02] }
  );

  const aorta = createOrganEntry('aorta', 'cardiovascular', {
    explodeVec: [0.04, 0, 0.25],
    anchorLocal: [0.04, 1.12, 0.08],
  });
  addMesh(
    aorta,
    tube(
      [
        [0.05, 0.98, 0.08],
        [0.05, 1.13, 0.04],
        [0.02, 1.14, -0.05],
        [0.02, 0.75, -0.1],
        [0.02, 0.12, -0.09],
        [0.02, -0.32, -0.08],
      ],
      0.026,
      10,
      32
    ),
    { color: 0xe11d48, emissive: 0x9f1239 }
  );

  const venaCava = createOrganEntry('vena-cava', 'cardiovascular', {
    explodeVec: [-0.04, 0, 0.22],
    anchorLocal: [-0.06, 0.65, 0.04],
  });
  addMesh(
    venaCava,
    tube(
      [
        [-0.06, 1.28, 0.03],
        [-0.05, 1.0, 0.04],
        [-0.04, 0.55, -0.06],
        [-0.04, -0.32, -0.07],
      ],
      0.024,
      10,
      26
    ),
    { color: 0x0284c7, emissive: 0x075985 }
  );

  const pulmonaryVessels = createOrganEntry('pulmonary-vessels', 'cardiovascular', {
    basePos: [0, 0.98, 0.04],
    explodeVec: [0, 0.04, 0.3],
    anchorLocal: [-0.1, 1.02, 0.08],
  });
  for (const s of [-1, 1]) {
    addMesh(
      pulmonaryVessels,
      tube(
        [
          [0.01, 0.02, 0.04],
          [s * 0.1, 0.04, 0.02],
          [s * 0.18, 0.01, -0.01],
        ],
        0.016,
        8,
        12
      ),
      { color: 0x38bdf8, emissive: 0x0369a1 }
    );
    addMesh(
      pulmonaryVessels,
      tube(
        [
          [s * 0.18, -0.03, -0.01],
          [s * 0.08, -0.02, 0.01],
        ],
        0.014,
        8,
        10
      ),
      { color: 0xfb7185, emissive: 0x9f1239 }
    );
  }

  const majorVessels = createOrganEntry('major-vessels', 'cardiovascular', {
    explodeVec: [0, 0, 0.14],
    anchorLocal: [0.22, -0.82, 0.04],
  });
  for (const s of [-1, 1]) {
    // Carotid artery + vein
    addMesh(
      majorVessels,
      tube(
        [
          [s * 0.03, 1.14, 0.02],
          [s * 0.05, 1.48, 0.02],
          [s * 0.06, 1.78, 0.0],
        ],
        0.012,
        6,
        14
      ),
      { color: s === 1 ? 0xef4444 : 0x38bdf8, emissive: 0x450a0a }
    );
    // Arm brachial vessels
    addMesh(
      majorVessels,
      tube(
        [
          [s * 0.04, 1.14, 0.02],
          [s * 0.34, 1.24, 0.02],
          [s * 0.52, 1.1, 0.03],
          [s * 0.59, 0.56, 0.03],
          [s * 0.65, -0.02, 0.04],
        ],
        0.012,
        6,
        22
      ),
      { color: 0xef4444, emissive: 0x7f1d1d }
    );
    // Leg iliac & femoral vessels
    addMesh(
      majorVessels,
      tube(
        [
          [0.01, -0.32, -0.07],
          [s * 0.15, -0.46, 0.0],
          [s * 0.2, -0.95, 0.03],
          [s * 0.19, -1.55, 0.02],
          [s * 0.18, -2.02, 0.02],
        ],
        0.015,
        6,
        24
      ),
      { color: 0xef4444, emissive: 0x7f1d1d }
    );
    addMesh(
      majorVessels,
      tube(
        [
          [-0.03, -0.32, -0.07],
          [s * 0.13, -0.48, -0.02],
          [s * 0.17, -0.98, 0.01],
          [s * 0.17, -1.96, 0.0],
        ],
        0.012,
        6,
        22
      ),
      { color: 0x3b82f6, emissive: 0x1e3a8a }
    );
  }

  /* ======================================================================== */
  /* D. DIGESTIVE SYSTEM                                                      */
  /* ======================================================================== */
  const mouth = createOrganEntry('mouth', 'digestive', {
    basePos: [0, 1.66, 0.16],
    explodeVec: [0, 0.06, 0.32],
    anchorLocal: [0, 1.66, 0.2],
  });
  addMesh(
    mouth,
    new THREE.BoxGeometry(0.11, 0.042, 0.08),
    { color: 0xf472b6, emissive: 0x831843 }
  );

  const esophagus = createOrganEntry('esophagus', 'digestive', {
    explodeVec: [0, 0, 0.14],
    anchorLocal: [0, 1.15, -0.04],
  });
  addMesh(
    esophagus,
    tube(
      [
        [0, 1.54, 0.01],
        [0, 1.15, -0.03],
        [0.03, 0.72, -0.01],
        [0.08, 0.56, 0.04],
      ],
      0.022,
      10,
      20
    ),
    { color: 0xf59e0b, emissive: 0x78350f }
  );

  const stomach = createOrganEntry('stomach', 'digestive', {
    basePos: [0.13, 0.45, 0.07],
    explodeVec: [0.22, 0.04, 0.32],
    anchorLocal: [0.15, 0.45, 0.14],
  });
  addMesh(
    stomach,
    new THREE.SphereGeometry(0.11, 20, 16),
    { color: 0xfbbf24, emissive: 0x92400e },
    { scale: [1.15, 1.35, 0.78], rot: [0, 0, 0.48] }
  );
  addMesh(
    stomach,
    tube(
      [
        [0.03, -0.09, 0],
        [-0.08, -0.14, 0.01],
        [-0.14, -0.08, -0.02],
      ],
      0.035,
      10,
      12
    ),
    { color: 0xf59e0b, emissive: 0x92400e }
  );

  const liver = createOrganEntry('liver', 'digestive', {
    basePos: [-0.14, 0.5, 0.08],
    explodeVec: [-0.26, 0.08, 0.32],
    anchorLocal: [-0.16, 0.52, 0.16],
  });
  addMesh(
    liver,
    new THREE.SphereGeometry(0.145, 22, 16),
    { color: 0x9a3412, emissive: 0x431407, roughness: 0.35 },
    { scale: [1.32, 0.85, 0.82], rot: [0, 0, -0.22] }
  );
  addMesh(
    liver,
    new THREE.SphereGeometry(0.085, 16, 12),
    { color: 0x9a3412, emissive: 0x431407, roughness: 0.35 },
    { pos: [0.14, 0.03, 0.01], scale: [1.1, 0.72, 0.65] }
  );

  const gallbladder = createOrganEntry('gallbladder', 'digestive', {
    basePos: [-0.14, 0.37, 0.12],
    explodeVec: [-0.22, 0.02, 0.4],
    anchorLocal: [-0.14, 0.37, 0.16],
  });
  addMesh(
    gallbladder,
    new THREE.SphereGeometry(0.036, 14, 12),
    { color: 0x10b981, emissive: 0x064e3b },
    { scale: [0.8, 1.35, 0.8], rot: [0, 0, 0.35] }
  );

  const pancreas = createOrganEntry('pancreas', 'digestive', {
    basePos: [0.05, 0.34, 0.0],
    explodeVec: [0.12, 0, 0.25],
    anchorLocal: [0.06, 0.34, 0.05],
  });
  addMesh(
    pancreas,
    tube(
      [
        [-0.08, -0.02, 0.02],
        [0.02, 0.01, 0],
        [0.16, 0.04, -0.02],
      ],
      0.032,
      10,
      12
    ),
    { color: 0xfde047, emissive: 0x713f12 }
  );

  const smallIntestine = createOrganEntry('small-intestine', 'digestive', {
    basePos: [0, 0.06, 0.08],
    explodeVec: [0, -0.05, 0.4],
    anchorLocal: [0, 0.06, 0.15],
  });
  const coilPts: [number, number, number][] = [];
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const x = Math.sin(t * Math.PI * 5.5) * 0.14;
    const y = 0.15 - t * 0.3;
    const z = Math.cos(t * Math.PI * 5.5) * 0.045;
    coilPts.push([x, y, z]);
  }
  const smallIntestineMesh = addMesh(
    smallIntestine,
    tube(coilPts, 0.028, 8, 56),
    { color: 0xfb923c, emissive: 0x7c2d12, roughness: 0.45 }
  );

  const largeIntestine = createOrganEntry('large-intestine', 'digestive', {
    basePos: [0, 0.08, 0.07],
    explodeVec: [0, 0, 0.3],
    anchorLocal: [-0.2, 0.14, 0.12],
  });
  addMesh(
    largeIntestine,
    tube(
      [
        [-0.19, -0.18, 0.01],
        [-0.21, 0.18, 0.02],
        [0, 0.22, 0.04],
        [0.21, 0.18, 0.02],
        [0.2, -0.16, 0.0],
        [0.07, -0.26, -0.03],
        [0, -0.3, -0.05],
      ],
      0.042,
      10,
      36
    ),
    { color: 0xd97706, emissive: 0x78350f, roughness: 0.5 }
  );

  const rectum = createOrganEntry('rectum', 'digestive', {
    basePos: [0, -0.35, -0.05],
    explodeVec: [0, -0.14, -0.15],
    anchorLocal: [0, -0.35, -0.05],
  });
  addMesh(
    rectum,
    new THREE.CylinderGeometry(0.034, 0.026, 0.14, 12),
    { color: 0xb45309, emissive: 0x78350f }
  );

  const appendix = createOrganEntry('appendix', 'digestive', {
    basePos: [-0.2, -0.16, 0.08],
    explodeVec: [-0.22, -0.12, 0.28],
    anchorLocal: [-0.22, -0.19, 0.12],
  });
  addMesh(
    appendix,
    tube(
      [
        [0.01, 0.04, 0],
        [-0.02, -0.02, 0.01],
        [-0.04, -0.06, 0.02],
      ],
      0.014,
      8,
      10
    ),
    { color: 0xf59e0b, emissive: 0x78350f }
  );

  /* ======================================================================== */
  /* E. URINARY SYSTEM                                                        */
  /* ======================================================================== */
  const kidneys = createOrganEntry('kidneys', 'urinary', {
    basePos: [0, 0.34, -0.07],
    explodeVec: [0, 0, -0.22],
    anchorLocal: [-0.18, 0.32, -0.04],
  });
  for (const [idx, s] of [-1, 1].entries()) {
    addMesh(
      kidneys,
      new THREE.SphereGeometry(0.072, 18, 14),
      { color: 0x14b8a6, emissive: 0x115e59, roughness: 0.35 },
      { pos: [s * 0.16, idx === 0 ? -0.03 : 0.02, 0], scale: [0.78, 1.35, 0.65], rot: [0, 0, s * -0.15] }
    );
  }

  const renalVessels = createOrganEntry('renal-vessels', 'urinary', {
    basePos: [0, 0.34, -0.07],
    explodeVec: [0, 0, -0.15],
    anchorLocal: [0.09, 0.35, -0.05],
  });
  for (const s of [-1, 1]) {
    addMesh(
      renalVessels,
      tube(
        [
          [0.02, 0.01, -0.01],
          [s * 0.12, 0, 0],
        ],
        0.012,
        8,
        8
      ),
      { color: 0xf43f5e, emissive: 0x881337 }
    );
    addMesh(
      renalVessels,
      tube(
        [
          [-0.03, -0.02, 0.0],
          [s * 0.12, -0.02, 0.01],
        ],
        0.012,
        8,
        8
      ),
      { color: 0x38bdf8, emissive: 0x0369a1 }
    );
  }

  const ureters = createOrganEntry('ureters', 'urinary', {
    explodeVec: [0, 0, -0.12],
    anchorLocal: [0.1, 0.04, -0.03],
  });
  for (const s of [-1, 1]) {
    addMesh(
      ureters,
      tube(
        [
          [s * 0.13, 0.28, -0.06],
          [s * 0.1, 0.02, -0.03],
          [s * 0.05, -0.3, 0.05],
        ],
        0.01,
        8,
        16
      ),
      { color: 0x5eead4, emissive: 0x0f766e }
    );
  }

  const bladder = createOrganEntry('bladder', 'urinary', {
    basePos: [0, -0.34, 0.07],
    explodeVec: [0, -0.12, 0.3],
    anchorLocal: [0, -0.34, 0.13],
  });
  addMesh(
    bladder,
    new THREE.SphereGeometry(0.068, 18, 14),
    { color: 0x2dd4bf, emissive: 0x0f766e },
    { scale: [1.05, 0.92, 0.85] }
  );

  const urethra = createOrganEntry('urethra', 'urinary', {
    basePos: [0, -0.44, 0.07],
    explodeVec: [0, -0.18, 0.3],
    anchorLocal: [0, -0.45, 0.09],
  });
  addMesh(
    urethra,
    new THREE.CylinderGeometry(0.011, 0.01, 0.09, 10),
    { color: 0x99f6e4, emissive: 0x0f766e }
  );

  /* ======================================================================== */
  /* F. ENDOCRINE SYSTEM                                                      */
  /* ======================================================================== */
  const pituitary = createOrganEntry('pituitary', 'endocrine', {
    basePos: [0, 1.78, 0.03],
    explodeVec: [0, 0.32, 0.16],
    anchorLocal: [0, 1.78, 0.05],
  });
  addMesh(pituitary, new THREE.SphereGeometry(0.022, 12, 10), { color: 0xf472b6, emissive: 0xbe185d });

  const pineal = createOrganEntry('pineal', 'endocrine', {
    basePos: [0, 1.84, -0.03],
    explodeVec: [0, 0.35, -0.15],
    anchorLocal: [0, 1.84, -0.03],
  });
  addMesh(pineal, new THREE.SphereGeometry(0.018, 12, 10), { color: 0xe879f9, emissive: 0x86198f });

  const thyroid = createOrganEntry('thyroid', 'endocrine', {
    basePos: [0, 1.4, 0.07],
    explodeVec: [0, 0.04, 0.32],
    anchorLocal: [0, 1.4, 0.1],
  });
  for (const s of [-1, 1]) {
    addMesh(
      thyroid,
      new THREE.SphereGeometry(0.034, 14, 12),
      { color: 0xec4899, emissive: 0x9d174d },
      { pos: [s * 0.036, 0, 0], scale: [0.8, 1.35, 0.68] }
    );
  }
  addMesh(thyroid, new THREE.BoxGeometry(0.06, 0.025, 0.02), { color: 0xf472b6, emissive: 0x9d174d });

  const parathyroid = createOrganEntry('parathyroid', 'endocrine', {
    basePos: [0, 1.4, 0.04],
    explodeVec: [0, 0.04, 0.24],
    anchorLocal: [0.04, 1.41, 0.04],
  });
  for (const s of [-1, 1]) {
    for (const dy of [-0.018, 0.018]) {
      addMesh(
        parathyroid,
        new THREE.SphereGeometry(0.011, 10, 8),
        { color: 0xfbbf24, emissive: 0xb45309 },
        { pos: [s * 0.036, dy, -0.01] }
      );
    }
  }

  const thymus = createOrganEntry('thymus', 'endocrine', {
    basePos: [0, 1.12, 0.12],
    explodeVec: [0, 0.08, 0.42],
    anchorLocal: [0, 1.12, 0.16],
  });
  addMesh(
    thymus,
    new THREE.SphereGeometry(0.048, 14, 12),
    { color: 0xf9a8d4, emissive: 0x9d174d },
    { scale: [1.1, 1.25, 0.5] }
  );

  const adrenals = createOrganEntry('adrenals', 'endocrine', {
    basePos: [0, 0.44, -0.07],
    explodeVec: [0, 0.08, -0.22],
    anchorLocal: [0.16, 0.46, -0.06],
  });
  for (const [idx, s] of [-1, 1].entries()) {
    addMesh(
      adrenals,
      new THREE.ConeGeometry(0.036, 0.04, 10),
      { color: 0xfacc15, emissive: 0xa16207 },
      { pos: [s * 0.15, idx === 0 ? -0.02 : 0.02, 0] }
    );
  }

  const pancreaticIslets = createOrganEntry('pancreatic-islets', 'endocrine', {
    basePos: [0.05, 0.34, 0.02],
    explodeVec: [0.14, 0.02, 0.32],
    anchorLocal: [0.14, 0.36, 0.05],
  });
  for (let i = 0; i < 6; i++) {
    addMesh(
      pancreaticIslets,
      new THREE.SphereGeometry(0.012, 10, 8),
      { color: 0xf43f5e, emissive: 0xbe123c },
      { pos: [-0.04 + i * 0.035, 0.01 * Math.sin(i), 0.01] }
    );
  }

  /* ======================================================================== */
  /* G. REPRODUCTIVE SYSTEM (MALE + FEMALE MODES)                             */
  /* ======================================================================== */
  // Male
  const prostate = createOrganEntry('prostate', 'reproductive', {
    sexSpecific: 'male',
    basePos: [0, -0.43, 0.06],
    explodeVec: [0, -0.15, 0.28],
    anchorLocal: [0, -0.43, 0.09],
  });
  addMesh(prostate, new THREE.SphereGeometry(0.038, 14, 12), { color: 0xa855f7, emissive: 0x6b21a8 });

  const seminalVesicles = createOrganEntry('seminal-vesicles', 'reproductive', {
    sexSpecific: 'male',
    basePos: [0, -0.39, 0.01],
    explodeVec: [0, -0.12, 0.18],
    anchorLocal: [0.05, -0.39, 0.02],
  });
  for (const s of [-1, 1]) {
    addMesh(
      seminalVesicles,
      new THREE.SphereGeometry(0.024, 12, 10),
      { color: 0xc084fc, emissive: 0x6b21a8 },
      { pos: [s * 0.045, 0, 0], scale: [1.2, 0.7, 0.7], rot: [0, 0, s * 0.4] }
    );
  }

  const vasDeferens = createOrganEntry('vas-deferens', 'reproductive', {
    sexSpecific: 'male',
    explodeVec: [0, -0.14, 0.25],
    anchorLocal: [0.07, -0.44, 0.1],
  });
  for (const s of [-1, 1]) {
    addMesh(
      vasDeferens,
      tube(
        [
          [s * 0.045, -0.58, 0.1],
          [s * 0.08, -0.42, 0.12],
          [s * 0.04, -0.36, 0.03],
        ],
        0.008,
        6,
        12
      ),
      { color: 0xd8b4fe, emissive: 0x6b21a8 }
    );
  }

  const testes = createOrganEntry('testes', 'reproductive', {
    sexSpecific: 'male',
    basePos: [0, -0.61, 0.09],
    explodeVec: [0, -0.22, 0.3],
    anchorLocal: [0.04, -0.61, 0.12],
  });
  for (const s of [-1, 1]) {
    addMesh(
      testes,
      new THREE.SphereGeometry(0.028, 14, 12),
      { color: 0xa855f7, emissive: 0x581c87 },
      { pos: [s * 0.032, 0, 0], scale: [0.82, 1.2, 0.85] }
    );
  }

  const epididymis = createOrganEntry('epididymis', 'reproductive', {
    sexSpecific: 'male',
    basePos: [0, -0.59, 0.07],
    explodeVec: [0, -0.2, 0.26],
    anchorLocal: [-0.045, -0.58, 0.09],
  });
  for (const s of [-1, 1]) {
    addMesh(
      epididymis,
      tube(
        [
          [s * 0.032, 0.03, 0.01],
          [s * 0.052, 0.01, -0.01],
          [s * 0.045, -0.03, -0.01],
        ],
        0.009,
        6,
        10
      ),
      { color: 0xe879f9, emissive: 0x701a75 }
    );
  }

  const penis = createOrganEntry('penis', 'reproductive', {
    sexSpecific: 'male',
    basePos: [0, -0.53, 0.13],
    explodeVec: [0, -0.18, 0.42],
    anchorLocal: [0, -0.53, 0.18],
  });
  addMesh(
    penis,
    new THREE.CapsuleGeometry(0.024, 0.1, 8, 12),
    { color: 0xc084fc, emissive: 0x6b21a8 },
    { rot: [0.6, 0, 0] }
  );

  // Female
  const uterus = createOrganEntry('uterus', 'reproductive', {
    sexSpecific: 'female',
    basePos: [0, -0.31, 0.02],
    explodeVec: [0, -0.1, 0.25],
    anchorLocal: [0, -0.29, 0.08],
  });
  addMesh(
    uterus,
    new THREE.SphereGeometry(0.062, 16, 14),
    { color: 0xd946ef, emissive: 0x86198f },
    { scale: [0.92, 1.25, 0.72] }
  );

  const cervix = createOrganEntry('cervix', 'reproductive', {
    sexSpecific: 'female',
    basePos: [0, -0.39, 0.02],
    explodeVec: [0, -0.13, 0.25],
    anchorLocal: [0, -0.39, 0.06],
  });
  addMesh(
    cervix,
    new THREE.CylinderGeometry(0.026, 0.024, 0.05, 12),
    { color: 0xe879f9, emissive: 0x86198f }
  );

  const vagina = createOrganEntry('vagina', 'reproductive', {
    sexSpecific: 'female',
    basePos: [0, -0.47, 0.02],
    explodeVec: [0, -0.16, 0.26],
    anchorLocal: [0, -0.47, 0.06],
  });
  addMesh(
    vagina,
    new THREE.CylinderGeometry(0.026, 0.024, 0.11, 12),
    { color: 0xc084fc, emissive: 0x701a75 },
    { rot: [0.22, 0, 0] }
  );

  const fallopianTubes = createOrganEntry('fallopian-tubes', 'reproductive', {
    sexSpecific: 'female',
    basePos: [0, -0.27, 0.02],
    explodeVec: [0, -0.08, 0.24],
    anchorLocal: [0.11, -0.26, 0.04],
  });
  for (const s of [-1, 1]) {
    addMesh(
      fallopianTubes,
      tube(
        [
          [s * 0.04, 0.01, 0],
          [s * 0.11, 0.04, -0.01],
          [s * 0.15, -0.01, -0.02],
        ],
        0.01,
        8,
        12
      ),
      { color: 0xf0abfc, emissive: 0x86198f }
    );
  }

  const ovaries = createOrganEntry('ovaries', 'reproductive', {
    sexSpecific: 'female',
    basePos: [0, -0.3, 0.0],
    explodeVec: [0, -0.08, 0.2],
    anchorLocal: [-0.14, -0.3, 0.03],
  });
  for (const s of [-1, 1]) {
    addMesh(
      ovaries,
      new THREE.SphereGeometry(0.028, 12, 10),
      { color: 0xa855f7, emissive: 0x6b21a8 },
      { pos: [s * 0.14, 0, 0], scale: [1.1, 0.82, 0.75] }
    );
  }

  /* ======================================================================== */
  /* H. SKELETAL SYSTEM                                                       */
  /* ======================================================================== */
  const boneColor = 0xe2e8f0;
  const boneEmissive = 0x334155;

  const skull = createOrganEntry('skull', 'skeletal', {
    basePos: [0, 1.85, 0.02],
    explodeVec: [0, 0.3, 0.22],
    anchorLocal: [0, 2.02, 0.16],
    baseOpacity: 0.34,
    isTranslucentCover: true,
  });
  addMesh(
    skull,
    new THREE.SphereGeometry(0.22, 24, 20),
    { color: boneColor, emissive: boneEmissive, roughness: 0.5, depthWrite: false },
    { pos: [0, 0.04, -0.01], scale: [0.86, 1.02, 1.04], renderOrder: 6 }
  );
  addMesh(
    skull,
    new THREE.BoxGeometry(0.16, 0.14, 0.14),
    { color: boneColor, emissive: boneEmissive, roughness: 0.5, depthWrite: false },
    { pos: [0, -0.11, 0.09], renderOrder: 6 }
  );

  const sternum = createOrganEntry('sternum', 'skeletal', {
    basePos: [0, 1.02, 0.21],
    explodeVec: [0, 0.04, 0.55],
    anchorLocal: [0, 1.02, 0.24],
  });
  addMesh(sternum, new THREE.BoxGeometry(0.055, 0.34, 0.026), { color: boneColor, emissive: boneEmissive });

  const ribCage = createOrganEntry('rib-cage', 'skeletal', {
    explodeVec: [0, 0.02, 0.36],
    anchorLocal: [-0.3, 1.0, 0.16],
    baseOpacity: 0.38,
    isTranslucentCover: true,
  });
  for (let i = 0; i < 8; i++) {
    const y = 1.24 - i * 0.08;
    const w = 0.25 + Math.sin((i / 7) * Math.PI * 0.85) * 0.12;
    for (const s of [-1, 1]) {
      addMesh(
        ribCage,
        tube(
          [
            [s * 0.04, y, -0.18],
            [s * w * 0.9, y - 0.02, -0.02],
            [s * w, y - 0.04, 0.1],
            [s * 0.04, y - 0.06, 0.2],
          ],
          0.014,
          6,
          16
        ),
        { color: boneColor, emissive: boneEmissive }
      );
    }
  }

  const vertebralColumn = createOrganEntry('vertebral-column', 'skeletal', {
    explodeVec: [0, 0, -0.45],
    anchorLocal: [0, 0.6, -0.22],
  });
  for (let i = 0; i < 20; i++) {
    const t = i / 19;
    const y = -0.26 + t * 1.84;
    const z = -0.18 + Math.sin(t * Math.PI * 1.5) * 0.03;
    addMesh(
      vertebralColumn,
      new THREE.CylinderGeometry(0.045, 0.05, 0.065, 10),
      { color: boneColor, emissive: boneEmissive },
      { pos: [0, y, z] }
    );
  }

  const pelvis = createOrganEntry('pelvis', 'skeletal', {
    basePos: [0, -0.34, 0],
    explodeVec: [0, -0.1, -0.2],
    anchorLocal: [-0.24, -0.32, 0.08],
    baseOpacity: 0.55,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      pelvis,
      new THREE.SphereGeometry(0.16, 16, 12),
      { color: boneColor, emissive: boneEmissive },
      { pos: [s * 0.16, 0.02, 0], scale: [0.85, 1.05, 0.65], rot: [0, 0, s * -0.25] }
    );
  }
  addMesh(pelvis, new THREE.BoxGeometry(0.18, 0.07, 0.08), { color: boneColor, emissive: boneEmissive }, { pos: [0, -0.09, 0.08] });

  const humerus = createOrganEntry('humerus', 'skeletal', {
    explodeVec: [0, 0, 0],
    anchorLocal: [0.51, 0.92, 0],
  });
  for (const s of [-1, 1]) {
    addMesh(
      humerus,
      new THREE.CylinderGeometry(0.032, 0.028, 0.64, 12),
      { color: boneColor, emissive: boneEmissive },
      { pos: [s * 0.5, 0.96, 0], rot: [0, 0, s * 0.14] }
    );
  }

  const radiusUlna = createOrganEntry('radius-ulna', 'skeletal', {
    anchorLocal: [0.6, 0.38, 0.03],
  });
  for (const s of [-1, 1]) {
    addMesh(
      radiusUlna,
      new THREE.CylinderGeometry(0.022, 0.018, 0.56, 10),
      { color: boneColor, emissive: boneEmissive },
      { pos: [s * 0.58, 0.36, 0.03], rot: [0.06, 0, s * 0.12] }
    );
    addMesh(
      radiusUlna,
      new THREE.CylinderGeometry(0.02, 0.016, 0.56, 10),
      { color: 0xcbd5e1, emissive: boneEmissive },
      { pos: [s * 0.62, 0.36, -0.01], rot: [0.06, 0, s * 0.12] }
    );
  }

  const femur = createOrganEntry('femur', 'skeletal', {
    anchorLocal: [-0.21, -0.82, 0.02],
  });
  for (const s of [-1, 1]) {
    addMesh(
      femur,
      new THREE.CylinderGeometry(0.044, 0.038, 0.78, 12),
      { color: boneColor, emissive: boneEmissive },
      { pos: [s * 0.21, -0.82, 0], rot: [0, 0, s * -0.05] }
    );
  }

  const tibiaFibula = createOrganEntry('tibia-fibula', 'skeletal', {
    anchorLocal: [-0.19, -1.62, 0.02],
  });
  for (const s of [-1, 1]) {
    addMesh(
      tibiaFibula,
      new THREE.CylinderGeometry(0.036, 0.028, 0.76, 12),
      { color: boneColor, emissive: boneEmissive },
      { pos: [s * 0.18, -1.62, 0.01] }
    );
    addMesh(
      tibiaFibula,
      new THREE.CylinderGeometry(0.016, 0.014, 0.74, 8),
      { color: 0xcbd5e1, emissive: boneEmissive },
      { pos: [s * 0.23, -1.62, -0.02] }
    );
  }

  const handFootBones = createOrganEntry('hand-foot-bones', 'skeletal', {
    anchorLocal: [0.66, -0.02, 0.04],
  });
  for (const s of [-1, 1]) {
    // Hand bones
    addMesh(
      handFootBones,
      new THREE.BoxGeometry(0.075, 0.14, 0.035),
      { color: boneColor, emissive: boneEmissive },
      { pos: [s * 0.66, -0.02, 0.04], rot: [0, 0, s * 0.1] }
    );
    // Foot bones
    addMesh(
      handFootBones,
      new THREE.BoxGeometry(0.11, 0.06, 0.24),
      { color: boneColor, emissive: boneEmissive },
      { pos: [s * 0.19, -2.06, 0.06] }
    );
  }

  /* ======================================================================== */
  /* I. MUSCULAR SYSTEM                                                       */
  /* ======================================================================== */
  const mColor = 0xdc2626;
  const mEmissive = 0x7f1d1d;

  const deltoids = createOrganEntry('deltoids', 'muscular', {
    explodeVec: [0, 0.08, 0],
    anchorLocal: [-0.5, 1.24, 0.04],
    baseOpacity: 0.56,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      deltoids,
      new THREE.SphereGeometry(0.105, 16, 14),
      { color: mColor, map: muscleTex, emissive: mEmissive },
      { pos: [s * 0.45, 1.24, 0.01], scale: [1.05, 1.25, 1.0], rot: [0, 0, s * -0.3] }
    );
  }

  const biceps = createOrganEntry('biceps', 'muscular', {
    explodeVec: [0, 0, 0.12],
    anchorLocal: [0.54, 0.94, 0.08],
    baseOpacity: 0.62,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      biceps,
      new THREE.CapsuleGeometry(0.048, 0.26, 8, 12),
      { color: 0xef4444, map: muscleTex, emissive: mEmissive },
      { pos: [s * 0.5, 0.94, 0.04], rot: [0, 0, s * 0.14] }
    );
  }

  const triceps = createOrganEntry('triceps', 'muscular', {
    explodeVec: [0, 0, -0.14],
    anchorLocal: [-0.52, 0.94, -0.07],
    baseOpacity: 0.62,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      triceps,
      new THREE.CapsuleGeometry(0.046, 0.28, 8, 12),
      { color: mColor, map: muscleTex, emissive: mEmissive },
      { pos: [s * 0.5, 0.94, -0.04], rot: [0, 0, s * 0.14] }
    );
  }

  const pectorals = createOrganEntry('pectorals', 'muscular', {
    basePos: [0, 1.06, 0.23],
    explodeVec: [0, 0.04, 0.58],
    anchorLocal: [-0.18, 1.08, 0.26],
    baseOpacity: 0.3,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      pectorals,
      new THREE.SphereGeometry(0.16, 16, 14),
      { color: 0xef4444, map: muscleTex, emissive: mEmissive, depthWrite: false },
      { pos: [s * 0.17, 0, 0], scale: [1.15, 0.78, 0.35], renderOrder: 8 }
    );
  }

  const abdominals = createOrganEntry('abdominals', 'muscular', {
    basePos: [0, 0.28, 0.22],
    explodeVec: [0, 0, 0.6],
    anchorLocal: [0.08, 0.3, 0.25],
    baseOpacity: 0.26,
    isTranslucentCover: true,
  });
  for (let row = 0; row < 3; row++) {
    for (const s of [-1, 1]) {
      addMesh(
        abdominals,
        new THREE.BoxGeometry(0.11, 0.12, 0.036),
        { color: 0xef4444, map: muscleTex, emissive: mEmissive, depthWrite: false },
        { pos: [s * 0.07, 0.16 - row * 0.15, 0], renderOrder: 8 }
      );
    }
  }

  const trapezius = createOrganEntry('trapezius', 'muscular', {
    basePos: [0, 1.32, -0.18],
    explodeVec: [0, 0.14, -0.42],
    anchorLocal: [0.16, 1.36, -0.22],
    baseOpacity: 0.42,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      trapezius,
      new THREE.ConeGeometry(0.2, 0.36, 10),
      { color: mColor, map: muscleTex, emissive: mEmissive, depthWrite: false },
      { pos: [s * 0.12, 0, 0], scale: [1.0, 1.0, 0.28], rot: [0, 0, s * -0.35], renderOrder: 8 }
    );
  }

  const latissimusDorsi = createOrganEntry('latissimus-dorsi', 'muscular', {
    basePos: [0, 0.78, -0.2],
    explodeVec: [0, 0, -0.46],
    anchorLocal: [-0.22, 0.78, -0.24],
    baseOpacity: 0.38,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      latissimusDorsi,
      new THREE.SphereGeometry(0.22, 16, 12),
      { color: 0xb91c1c, map: muscleTex, emissive: mEmissive, depthWrite: false },
      { pos: [s * 0.18, 0, 0], scale: [1.0, 1.45, 0.24], rot: [0, 0, s * 0.22], renderOrder: 8 }
    );
  }

  const gluteals = createOrganEntry('gluteals', 'muscular', {
    basePos: [0, -0.38, -0.16],
    explodeVec: [0, -0.05, -0.45],
    anchorLocal: [0.18, -0.38, -0.24],
    baseOpacity: 0.62,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      gluteals,
      new THREE.SphereGeometry(0.15, 16, 14),
      { color: mColor, map: muscleTex, emissive: mEmissive },
      { pos: [s * 0.15, 0, 0], scale: [1.0, 1.15, 0.85] }
    );
  }

  const quadriceps = createOrganEntry('quadriceps', 'muscular', {
    explodeVec: [0, 0, 0.18],
    anchorLocal: [0.22, -0.82, 0.12],
    baseOpacity: 0.62,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      quadriceps,
      new THREE.CapsuleGeometry(0.085, 0.44, 10, 14),
      { color: 0xef4444, map: muscleTex, emissive: mEmissive },
      { pos: [s * 0.21, -0.82, 0.05], rot: [0, 0, s * -0.05] }
    );
  }

  const hamstrings = createOrganEntry('hamstrings', 'muscular', {
    explodeVec: [0, 0, -0.18],
    anchorLocal: [-0.21, -0.84, -0.1],
    baseOpacity: 0.62,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      hamstrings,
      new THREE.CapsuleGeometry(0.075, 0.44, 10, 14),
      { color: 0xb91c1c, map: muscleTex, emissive: mEmissive },
      { pos: [s * 0.21, -0.84, -0.06], rot: [0, 0, s * -0.05] }
    );
  }

  const calves = createOrganEntry('calves', 'muscular', {
    explodeVec: [0, 0, -0.16],
    anchorLocal: [0.2, -1.5, -0.1],
    baseOpacity: 0.64,
    isTranslucentCover: true,
  });
  for (const s of [-1, 1]) {
    addMesh(
      calves,
      new THREE.SphereGeometry(0.075, 16, 14),
      { color: mColor, map: muscleTex, emissive: mEmissive },
      { pos: [s * 0.19, -1.48, -0.05], scale: [0.95, 2.3, 0.9] }
    );
  }

  /* ======================================================================== */
  /* J. INTEGUMENTARY SYSTEM                                                  */
  /* ======================================================================== */
  const skin = createOrganEntry('skin', 'integumentary', {
    anchorLocal: [-0.46, 0.55, 0.26],
    baseOpacity: 0.14,
    baseEmissive: 0.12,
    isSurfaceLayer: true,
  });
  const skinMatOpts: THREE.MeshStandardMaterialParameters = {
    color: 0x38bdf8,
    emissive: 0x0c4a6e,
    roughness: 0.35,
    metalness: 0.05,
    depthWrite: false,
  };
  // Torso outer skin envelope
  const torsoPts = [
    new THREE.Vector2(0.0, -0.52),
    new THREE.Vector2(0.41, -0.45),
    new THREE.Vector2(0.36, 0.12),
    new THREE.Vector2(0.43, 0.72),
    new THREE.Vector2(0.52, 1.24),
    new THREE.Vector2(0.22, 1.4),
    new THREE.Vector2(0.14, 1.56),
    new THREE.Vector2(0.0, 1.58),
  ];
  const torsoSkinGeo = new THREE.LatheGeometry(torsoPts, 32);
  torsoSkinGeo.scale(1.04, 1, 0.64);
  addMesh(skin, torsoSkinGeo, skinMatOpts, { renderOrder: 18 });

  // Head skin envelope
  addMesh(
    skin,
    new THREE.SphereGeometry(0.27, 24, 20),
    skinMatOpts,
    { pos: [0, 1.86, 0.02], scale: [0.88, 1.06, 1.0], renderOrder: 18 }
  );
  // Limbs skin envelopes
  for (const s of [-1, 1]) {
    addMesh(
      skin,
      new THREE.CapsuleGeometry(0.095, 1.15, 8, 14),
      skinMatOpts,
      { pos: [s * 0.56, 0.66, 0.01], rot: [0.03, 0, s * 0.13], renderOrder: 18 }
    );
    addMesh(
      skin,
      new THREE.CapsuleGeometry(0.12, 1.48, 8, 14),
      skinMatOpts,
      { pos: [s * 0.2, -1.24, 0], rot: [0, 0, s * -0.02], renderOrder: 18 }
    );
  }

  const hairFollicles = createOrganEntry('hair-follicles', 'integumentary', {
    basePos: [0, 2.08, -0.01],
    explodeVec: [0, 0.45, 0],
    anchorLocal: [0, 2.15, 0.05],
    baseOpacity: 0.85,
  });
  addMesh(
    hairFollicles,
    new THREE.SphereGeometry(0.23, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
    { color: 0x334155, emissive: 0x0f172a, roughness: 0.7 },
    { scale: [0.92, 0.9, 1.04] }
  );

  const sweatGlands = createOrganEntry('sweat-glands', 'integumentary', {
    basePos: [0.58, 0.85, 0.1],
    explodeVec: [0.3, 0, 0.2],
    anchorLocal: [0.62, 0.85, 0.15],
  });
  for (let i = 0; i < 5; i++) {
    addMesh(
      sweatGlands,
      new THREE.TorusKnotGeometry(0.016, 0.005, 24, 6),
      { color: 0x38bdf8, emissive: 0x0284c7 },
      { pos: [0, -0.08 + i * 0.04, 0.02] }
    );
  }

  const sebaceousGlands = createOrganEntry('sebaceous-glands', 'integumentary', {
    basePos: [-0.58, 0.85, 0.1],
    explodeVec: [-0.3, 0, 0.2],
    anchorLocal: [-0.62, 0.85, 0.15],
  });
  for (let i = 0; i < 4; i++) {
    addMesh(
      sebaceousGlands,
      new THREE.SphereGeometry(0.018, 10, 8),
      { color: 0xfacc15, emissive: 0xa16207 },
      { pos: [0, -0.06 + i * 0.045, 0.02] }
    );
  }

  return {
    root,
    entries,
    clickables,
    animatedRefs: {
      heartGroup: heart.group,
      rightLung: rightLungMesh,
      leftLung: leftLungMesh,
      diaphragm: diaphragmMesh,
      stomach: stomach.group,
      smallIntestine: smallIntestineMesh,
    },
    disposeTextures: () => {
      cortexTex.dispose();
      muscleTex.dispose();
    },
  };
}
