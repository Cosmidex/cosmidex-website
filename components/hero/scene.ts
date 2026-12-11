import * as THREE from "three";

/**
 * COSMIDEX hero scene — framework-free Three.js.
 * A liquid-metal iridescent core, two orbital planes with satellites,
 * a polar coordinate grid and a particle disk, lit by a custom
 * studio environment in the brand palette.
 */

const NOISE = /* glsl */ `
vec3 cx_mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 cx_mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 cx_permute(vec4 x){return cx_mod289(((x*34.0)+10.0)*x);}
vec4 cx_tis(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float cx_snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = cx_mod289(i);
  vec4 p = cx_permute(cx_permute(cx_permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = cx_tis(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

type SceneOptions = { reducedMotion: boolean };

export type HeroSceneHandle = {
  start: () => void;
  setPointer: (x: number, y: number) => void;
  setScroll: (progress: number, velocity: number) => void;
  setActive: (active: boolean) => void;
  resize: () => void;
  dispose: () => void;
};

function buildEnvironment(renderer: THREE.WebGLRenderer) {
  const env = new THREE.Scene();
  const disposables: { dispose: () => void }[] = [];

  const room = new THREE.Mesh(
    new THREE.SphereGeometry(20, 32, 16),
    new THREE.MeshBasicMaterial({ color: 0x05060c, side: THREE.BackSide }),
  );
  env.add(room);
  disposables.push(room.geometry, room.material as THREE.Material);

  const panel = (
    w: number,
    h: number,
    color: number,
    intensity: number,
    pos: [number, number, number],
    rot: [number, number, number],
  ) => {
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    mat.color.multiplyScalar(intensity);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    env.add(mesh);
    disposables.push(mesh.geometry, mat);
  };

  panel(7, 2.2, 0xffffff, 5, [0, 7, 1], [Math.PI / 2, 0, 0]); // key softbox
  panel(4, 9, 0x7657f6, 4, [-7, 0, 1], [0, Math.PI / 2, 0]); // violet wall
  panel(3, 7, 0xa5b4fc, 3, [7, 1, -2], [0, -Math.PI / 2, 0]); // periwinkle wall
  panel(14, 0.35, 0xffffff, 3, [0, -1.4, -9], [0, 0, 0]); // horizon strip
  panel(4, 4, 0x8f7bff, 0.6, [3, 2, 9], [0, Math.PI, 0]); // front fill

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, 0.03);
  pmrem.dispose();
  disposables.forEach((d) => d.dispose());
  return target;
}

function buildCore(lite: boolean) {
  const geometry = new THREE.IcosahedronGeometry(1, lite ? 28 : 48);
  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#cfcbea"),
    metalness: 1,
    roughness: 0.16,
    // Clearcoat is a second specular pass per pixel; phones skip it.
    clearcoat: lite ? 0 : 1,
    clearcoatRoughness: 0.08,
    iridescence: 0.75,
    iridescenceIOR: 1.55,
    envMapIntensity: 1.25,
  });

  // Thin-film thickness range (nm). Newer three.js splits this into min/max;
  // set whichever API this version exposes to avoid deprecation warnings.
  const film = material as unknown as Record<string, unknown>;
  if ("iridescenceThicknessMinimum" in film) {
    film.iridescenceThicknessMinimum = 120;
    film.iridescenceThicknessMaximum = 520;
  } else {
    film.iridescenceThicknessRange = [120, 520];
  }

  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.32 },
    uFreq: { value: 0.95 },
    uRim: { value: new THREE.Color("#7657f6").multiplyScalar(0.55) },
  };

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uTime; uniform float uAmp; uniform float uFreq;
        ${NOISE}
        vec3 cxDisplace(vec3 p){
          vec3 n = normalize(p);
          float d = cx_snoise(n * uFreq + vec3(uTime * 0.11, uTime * 0.08, -uTime * 0.06)) * uAmp;
          d += cx_snoise(n * uFreq * 2.1 - vec3(uTime * 0.15)) * uAmp * 0.12;
          return p + n * d;
        }`,
      )
      .replace(
        "#include <beginnormal_vertex>",
        `vec3 cxN = normalize(position);
        vec3 cxT = normalize(cross(cxN, abs(cxN.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
        vec3 cxB = normalize(cross(cxN, cxT));
        float cxR = length(position);
        vec3 cxD0 = cxDisplace(position);
        vec3 cxD1 = cxDisplace(normalize(position + cxT * 0.012) * cxR);
        vec3 cxD2 = cxDisplace(normalize(position + cxB * 0.012) * cxR);
        vec3 objectNormal = normalize(cross(cxD1 - cxD0, cxD2 - cxD0));
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif`,
      )
      .replace("#include <begin_vertex>", "vec3 transformed = cxD0;");

    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uRim;")
      .replace(
        "#include <tonemapping_fragment>",
        `float cxF = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 3.0);
        gl_FragColor.rgb += uRim * cxF;
        #include <tonemapping_fragment>`,
      );
  };

  const mesh = new THREE.Mesh(geometry, material);
  return { mesh, uniforms };
}

function buildPolarGrid() {
  const pts: number[] = [];
  const rings = [1.55, 2.1, 2.75, 3.5, 4.35];
  rings.forEach((r) => {
    const seg = 160;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      pts.push(Math.cos(a0) * r, 0, Math.sin(a0) * r, Math.cos(a1) * r, 0, Math.sin(a1) * r);
    }
  });
  const spokes = 24;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const r0 = i % 6 === 0 ? 1.25 : 2.1;
    pts.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * 4.6, 0, Math.sin(a) * 4.6);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  const material = new THREE.LineBasicMaterial({
    color: 0xa5b4fc,
    transparent: true,
    opacity: 0.075,
    depthWrite: false,
  });
  return new THREE.LineSegments(geometry, material);
}

function buildParticles(count: number, pixelRatio: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const inDisk = i < count * 0.72;
    if (inDisk) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.6 + Math.pow(Math.random(), 1.6) * 2.9;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.12 * r;
      positions[i * 3 + 2] = Math.sin(a) * r;
      sizes[i] = 0.6 + Math.random() * 1.4;
    } else {
      const u = Math.random() * 2 - 1;
      const t = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 6;
      const s = Math.sqrt(1 - u * u);
      positions[i * 3] = s * Math.cos(t) * r;
      positions[i * 3 + 1] = u * r * 0.7;
      positions[i * 3 + 2] = s * Math.sin(t) * r;
      sizes[i] = 0.5 + Math.random() * 1.1;
    }
    seeds[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uColor: { value: new THREE.Color("#c3c9ff") },
      uOpacity: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize; attribute float aSeed;
      uniform float uTime; uniform float uPixelRatio;
      varying float vAlpha;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        vAlpha = 0.45 + 0.55 * sin(uTime * (0.5 + aSeed * 1.5) + aSeed * 40.0);
        gl_PointSize = aSize * uPixelRatio * (9.0 / -mv.z);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uOpacity;
      varying float vAlpha;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.05, d);
        gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
      }`,
  });
  return new THREE.Points(geometry, material);
}

function buildRing(radius: number, dashed: boolean) {
  const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2);
  const pts = curve.getPoints(256).map((p) => new THREE.Vector3(p.x, 0, p.y));
  const geometry = new THREE.BufferGeometry().setFromPoints(pts);
  const material = dashed
    ? new THREE.LineDashedMaterial({
        color: 0xc7ccff,
        dashSize: 0.05,
        gapSize: 0.07,
        transparent: true,
        opacity: 0.4,
      })
    : new THREE.LineBasicMaterial({ color: 0xc7ccff, transparent: true, opacity: 0.32 });
  const line = new THREE.Line(geometry, material);
  if (dashed) line.computeLineDistances();
  return line;
}

export function createHeroScene(canvas: HTMLCanvasElement, opts: SceneOptions): HeroSceneHandle {
  // Phones and tablets: fewer pixels, no MSAA, lighter geometry. Their screens
  // are dense enough that the difference is hard to see, and the GPU saving
  // is what keeps scrolling smooth.
  const lite = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !lite,
    alpha: true,
    powerPreference: "high-performance",
  });
  const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.25 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const envTarget = buildEnvironment(renderer);
  scene.environment = envTarget.texture;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  // System hierarchy: anchor (layout) → tilt (pointer) → contents
  const anchor = new THREE.Group();
  const tilt = new THREE.Group();
  anchor.add(tilt);
  scene.add(anchor);

  const { mesh: core, uniforms: coreUniforms } = buildCore(lite);
  tilt.add(core);

  // Primary orbital plane: grid + particle disk + solid ring + satellite
  const planeA = new THREE.Group();
  planeA.rotation.set(1.18, 0, 0.32);
  tilt.add(planeA);
  const grid = buildPolarGrid();
  planeA.add(grid);
  const particles = buildParticles(lite ? 600 : 1600, dpr);
  planeA.add(particles);
  const ringA = buildRing(1.85, false);
  planeA.add(ringA);

  // Secondary orbital plane: dashed ring + satellite
  const planeB = new THREE.Group();
  planeB.rotation.set(-0.55, 0.2, -0.95);
  tilt.add(planeB);
  const ringB = buildRing(1.42, true);
  planeB.add(ringB);

  const satMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#7657f6"),
    metalness: 0.6,
    roughness: 0.2,
    clearcoat: 1,
    envMapIntensity: 1.6,
    emissive: new THREE.Color("#3b2a9a"),
    emissiveIntensity: 0.4,
  });
  const satMat2 = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#e9e7ff"),
    metalness: 1,
    roughness: 0.1,
    envMapIntensity: 1.4,
  });
  const satGeo = new THREE.SphereGeometry(1, lite ? 20 : 32, lite ? 20 : 32);
  const satA = new THREE.Mesh(satGeo, satMat);
  satA.scale.setScalar(0.085);
  planeA.add(satA);
  const satB = new THREE.Mesh(satGeo, satMat2);
  satB.scale.setScalar(0.06);
  planeB.add(satB);

  // Rim light for highlights on the satellites and core
  const key = new THREE.DirectionalLight(0xffffff, 0.6);
  key.position.set(3, 4, 5);
  scene.add(key);

  // ───────── State ─────────
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const scroll = { p: 0, v: 0, sp: 0 };
  const layout = { x: 0, y: 0, s: 1 };
  let intro = 0; // 0 → 1
  let started = false;
  let startedAt = 0;
  let active = true;
  let raf = 0;
  let last = performance.now();
  let elapsed = 0;

  const resize = () => {
    const parent = canvas.parentElement;
    const w = parent?.clientWidth || window.innerWidth;
    const h = parent?.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (w >= 1024) {
      layout.x = 1.7 * Math.min(camera.aspect / 1.6, 1.25);
      layout.y = 0.2;
      layout.s = 1;
    } else if (w >= 640) {
      layout.x = 0.95;
      layout.y = 0.85;
      layout.s = 0.72;
    } else {
      layout.x = 0.15;
      layout.y = 1.2;
      layout.s = 0.6;
    }
  };
  resize();

  const render = (dt: number) => {
    const t = elapsed;
    // Intro is wall-clock based so throttled/slow devices still settle on time.
    if (started && intro < 1) {
      if (!startedAt) startedAt = performance.now();
      intro = Math.min(1, (performance.now() - startedAt) / 2200);
    }
    const ie = 1 - Math.pow(1 - intro, 4);

    // Smooth inputs
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);
    scroll.sp += (scroll.p - scroll.sp) * Math.min(1, dt * 6);
    scroll.v *= Math.pow(0.02, dt);

    // Core
    coreUniforms.uTime.value = t;
    coreUniforms.uAmp.value = 0.16 * (1 - ie) + 0.075 + Math.min(scroll.v, 0.08);

    // Layout & scroll parallax
    const s = layout.s * (0.72 + 0.28 * ie) * (1 - scroll.sp * 0.12);
    anchor.scale.setScalar(s);
    anchor.position.set(layout.x, layout.y + scroll.sp * 1.4, 0);
    camera.position.z = 8 + scroll.sp * 1.5;

    tilt.rotation.y = pointer.x * 0.35 + t * 0.04;
    tilt.rotation.x = -pointer.y * 0.2 + scroll.sp * 0.5;
    core.rotation.y = t * 0.08;

    // Orbits
    planeA.rotation.y = t * 0.05;
    const aA = t * 0.42;
    satA.position.set(Math.cos(aA) * 1.85, 0, Math.sin(aA) * 1.85);
    const aB = -t * 0.6 + 1.4;
    satB.position.set(Math.cos(aB) * 1.42, 0, Math.sin(aB) * 1.42);

    const pm = particles.material as THREE.ShaderMaterial;
    pm.uniforms.uTime.value = t;
    pm.uniforms.uOpacity.value = ie;
    (grid.material as THREE.LineBasicMaterial).opacity = 0.075 * ie;
    (ringA.material as THREE.LineBasicMaterial).opacity = 0.32 * ie;
    (ringB.material as THREE.LineDashedMaterial).opacity = 0.4 * ie;

    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;
    render(dt);
    raf = requestAnimationFrame(loop);
  };

  const run = () => {
    cancelAnimationFrame(raf);
    if (opts.reducedMotion) {
      intro = 1;
      render(0);
      return;
    }
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };

  // First static frame so the canvas never flashes empty, then animate.
  render(0);
  run();

  return {
    start() {
      started = true;
      if (opts.reducedMotion) {
        intro = 1;
        render(0);
      }
    },
    setPointer(x, y) {
      pointer.tx = x;
      pointer.ty = y;
    },
    setScroll(progress, velocity) {
      scroll.p = progress;
      scroll.v = Math.max(scroll.v, Math.min(Math.abs(velocity) * 0.0009, 0.09));
      if (opts.reducedMotion) {
        scroll.sp = progress;
        render(0);
      }
    },
    setActive(next) {
      if (next === active) return;
      active = next;
      if (active) run();
      else cancelAnimationFrame(raf);
    },
    resize() {
      resize();
      if (opts.reducedMotion || !active) render(0);
    },
    dispose() {
      cancelAnimationFrame(raf);
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      envTarget.dispose();
      renderer.dispose();
    },
  };
}
