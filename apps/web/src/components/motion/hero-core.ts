/**
 * The hero's 3D scene (three.js, loaded on demand by HeroCanvas): a "core" of light points
 * on a sphere, breathing with a noise field, and three orbits, one per pillar, each carrying a
 * satellite. The pointer tilts the scene, the scroll opens the core as the hero leaves.
 *
 * Colors come from the design tokens (CSS custom properties read at start), never from
 * literals. The module only touches the DOM through the canvas it is given.
 */
import * as THREE from "three";

export type CoreOptions = {
  canvas: HTMLCanvasElement;
  /** CSS colors resolved from the tokens: signal (red), light (ivory), steel. */
  colors: { signal: string; light: string; steel: string };
  /** Fewer points on small screens and slow devices. */
  quality: "high" | "low";
  /** Page theme: additive light on dark, ink-like points on light. */
  mode: CoreMode;
};

export type CoreMode = "dark" | "light";

export type CoreHandle = {
  /** Draw one frame at `time` (seconds). */
  render: (time: number) => void;
  resize: (width: number, height: number) => void;
  /** Pointer in [-1, 1] on both axes (0, 0 = centre). */
  pointer: (x: number, y: number) => void;
  /** 0 = hero fully visible, 1 = hero scrolled out. */
  scroll: (progress: number) => void;
  /** Switch theme without rebuilding the scene. */
  theme: (mode: CoreMode, colors: CoreOptions["colors"]) => void;
  dispose: () => void;
};

/* Ashima/Stefan Gustavson 3D simplex noise (MIT), as used across three.js examples. */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const CORE_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform float uPixelRatio;
attribute float aSeed;
varying float vGlow;
varying float vDepth;
${NOISE}
void main(){
  vec3 dir = normalize(position);
  float n = snoise(dir * 1.6 + vec3(0., 0., uTime * .18));
  float ripple = snoise(dir * 4.0 - vec3(uTime * .25));
  float radius = 1.0 + n * .16 + ripple * .035 + uScroll * (.6 + aSeed * 1.4);
  vec3 p = dir * radius * 1.65;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  vGlow = smoothstep(.15, .7, n);
  vDepth = smoothstep(-2.2, 2.2, p.z);
  gl_PointSize = (1.6 + aSeed * 2.4 + vGlow * 3.2) * uPixelRatio * (20. / -mv.z);
}`;

const CORE_FRAGMENT = /* glsl */ `
uniform vec3 uSignal;
uniform vec3 uLight;
uniform float uScroll;
varying float vGlow;
varying float vDepth;
void main(){
  float d = length(gl_PointCoord - .5);
  float disc = smoothstep(.5, .05, d);
  vec3 color = mix(uLight * .8, uSignal * 1.15, vGlow);
  float alpha = disc * (.12 + vDepth * .55 + vGlow * .4) * (1. - uScroll * .65);
  gl_FragColor = vec4(color, alpha);
}`;

const HALO_VERTEX = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const HALO_FRAGMENT = /* glsl */ `
uniform vec3 uSignal;
uniform float uScroll;
uniform float uRim;
varying vec3 vNormal;
varying vec3 vView;
void main(){
  float rim = pow(1. - abs(dot(vNormal, vView)), 3.2);
  gl_FragColor = vec4(uSignal, rim * uRim * (1. - uScroll));
}`;

/** Points evenly spread on a unit sphere (Fibonacci lattice). */
function fibonacciSphere(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * r;
  }
  return positions;
}

function ellipse(radiusX: number, radiusZ: number, segments: number): Float32Array {
  const points = new Float32Array(segments * 3);
  for (let i = 0; i < segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    points[i * 3] = Math.cos(a) * radiusX;
    points[i * 3 + 2] = Math.sin(a) * radiusZ;
  }
  return points;
}

/* One orbit per pillar: radius, tilt, speed (radians per second) and color role. */
const ORBITS = [
  { rx: 2.35, rz: 2.1, tiltX: 1.18, tiltZ: 0.32, speed: 0.42, color: "signal" },
  { rx: 2.65, rz: 2.4, tiltX: 1.45, tiltZ: -0.58, speed: -0.3, color: "light" },
  { rx: 2.95, rz: 2.7, tiltX: 1.72, tiltZ: 0.92, speed: 0.22, color: "steel" },
] as const;

export function createCore({ canvas, colors, quality, mode }: CoreOptions): CoreHandle {
  const blendingOf = (m: CoreMode) => (m === "dark" ? THREE.AdditiveBlending : THREE.NormalBlending);
  const blending = blendingOf(mode);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: quality === "high",
    alpha: true,
    powerPreference: "high-performance",
  });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, quality === "high" ? 1.75 : 1.25);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const signal = new THREE.Color(colors.signal);
  const light = new THREE.Color(colors.light);
  const steel = new THREE.Color(colors.steel);
  const palette = { signal, light, steel };
  /* Materials whose blending and colors follow the theme. */
  const blended: THREE.Material[] = [];
  const tinted: { material: { color: THREE.Color }; key: keyof typeof palette }[] = [];

  const group = new THREE.Group();
  scene.add(group);

  /* Core: points with a noise-driven radius, additive so that dense areas glow. */
  const count = quality === "high" ? 7000 : 2600;
  const coreGeometry = new THREE.BufferGeometry();
  coreGeometry.setAttribute("position", new THREE.BufferAttribute(fibonacciSphere(count), 3));
  const seeds = new Float32Array(count);
  // Deterministic pseudo-random seed in [0, 1) per point (same picture on every visit).
  for (let i = 0; i < count; i += 1) {
    const value = Math.sin(i * 12.9898) * 43758.5453;
    seeds[i] = value - Math.floor(value);
  }
  coreGeometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  const coreUniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uSignal: { value: signal },
    uLight: { value: light },
  };
  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: CORE_VERTEX,
    fragmentShader: CORE_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending,
  });
  group.add(new THREE.Points(coreGeometry, coreMaterial));
  blended.push(coreMaterial);

  /* Halo: a rim-lit sphere behind the points. */
  const haloGeometry = new THREE.SphereGeometry(1.85, 64, 64);
  const haloUniforms = { uSignal: { value: signal }, uScroll: { value: 0 }, uRim: { value: mode === "dark" ? 0.4 : 0.1 } };
  const haloMaterial = new THREE.ShaderMaterial({
    uniforms: haloUniforms,
    vertexShader: HALO_VERTEX,
    fragmentShader: HALO_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending,
  });
  group.add(new THREE.Mesh(haloGeometry, haloMaterial));
  blended.push(haloMaterial);

  /* Orbits and satellites. */
  const disposables: { dispose: () => void }[] = [coreGeometry, coreMaterial, haloGeometry, haloMaterial];
  const satellites = ORBITS.map((orbit) => {
    const pivot = new THREE.Group();
    pivot.rotation.set(orbit.tiltX, 0, orbit.tiltZ);
    group.add(pivot);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(ellipse(orbit.rx, orbit.rz, 220), 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: palette[orbit.color],
      transparent: true,
      opacity: orbit.color === "signal" ? 0.5 : 0.2,
      depthWrite: false,
    });
    pivot.add(new THREE.LineLoop(lineGeometry, lineMaterial));

    const dotGeometry = new THREE.SphereGeometry(orbit.color === "signal" ? 0.075 : 0.06, 20, 20);
    const dotMaterial = new THREE.MeshBasicMaterial({ color: palette[orbit.color] });
    const dot = new THREE.Mesh(dotGeometry, dotMaterial);
    pivot.add(dot);

    const glowGeometry = new THREE.SphereGeometry(0.14, 20, 20);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: palette[orbit.color],
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending,
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    dot.add(glow);

    disposables.push(lineGeometry, lineMaterial, dotGeometry, dotMaterial, glowGeometry, glowMaterial);
    blended.push(glowMaterial);
    tinted.push(
      { material: lineMaterial, key: orbit.color },
      { material: dotMaterial, key: orbit.color },
      { material: glowMaterial, key: orbit.color },
    );
    return { orbit, dot, lineMaterial, baseOpacity: lineMaterial.opacity };
  });

  /* Dust: sparse far points for depth. */
  const dustCount = quality === "high" ? 420 : 160;
  const dust = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    const r = 4.5 + ((i * 7919) % 100) / 18;
    const a = i * 2.399;
    const y = (((i * 104729) % 200) / 100 - 1) * 3.2;
    dust[i * 3] = Math.cos(a) * r;
    dust[i * 3 + 1] = y;
    dust[i * 3 + 2] = Math.sin(a) * r - 3;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dust, 3));
  const dustMaterial = new THREE.PointsMaterial({
    color: steel,
    size: 0.028,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dustPoints);
  tinted.push({ material: dustMaterial, key: "steel" });
  disposables.push(dustGeometry, dustMaterial);

  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let scrollProgress = 0;
  let eased = 0;
  let last = 0;

  return {
    render(time) {
      const dt = Math.min(0.05, last ? time - last : 0.016);
      last = time;
      // Critically damped easing of pointer and scroll: no jump, whatever the frame rate.
      const k = 1 - Math.exp(-dt * 3.2);
      current.x += (target.x - current.x) * k;
      current.y += (target.y - current.y) * k;
      eased += (scrollProgress - eased) * (1 - Math.exp(-dt * 6));

      coreUniforms.uTime.value = time;
      coreUniforms.uScroll.value = eased;
      haloUniforms.uScroll.value = eased;

      group.rotation.y = time * 0.08 + current.x * 0.45 + eased * 1.2;
      group.rotation.x = -0.12 + current.y * 0.25 + eased * 0.4;
      group.position.y = eased * 0.8;
      dustPoints.rotation.y = time * 0.015 + current.x * 0.12;

      for (const { orbit, dot, lineMaterial, baseOpacity } of satellites) {
        const a = time * orbit.speed;
        dot.position.set(Math.cos(a) * orbit.rx, 0, Math.sin(a) * orbit.rz);
        lineMaterial.opacity = baseOpacity * (1 - eased * 0.7);
      }
      renderer.render(scene, camera);
    },
    resize(width, height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      // Keep the whole system in frame on narrow canvases.
      camera.position.z = camera.aspect < 1 ? 11 / Math.max(camera.aspect, 0.55) : 11;
      camera.updateProjectionMatrix();
    },
    pointer(x, y) {
      target.x = x;
      target.y = y;
    },
    scroll(progress) {
      scrollProgress = progress;
    },
    theme(nextMode, nextColors) {
      signal.set(nextColors.signal);
      light.set(nextColors.light);
      steel.set(nextColors.steel);
      for (const { material, key } of tinted) material.color.copy(palette[key]);
      for (const material of blended) {
        material.blending = blendingOf(nextMode);
        material.needsUpdate = true;
      }
      haloUniforms.uRim.value = nextMode === "dark" ? 0.4 : 0.1;
    },
    dispose() {
      for (const item of disposables) item.dispose();
      renderer.dispose();
    },
  };
}
