"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const COUNT = 1400;
const RADIUS = 1.05;

// Shared displacement: points near the pointer (in screen space) push outward along the sphere normal.
const displace = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uStrength;
  uniform float uAspect;
  attribute float aSeed;
  float pushAmount(vec3 p) {
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vec2 ndc = clip.xy / clip.w;
    float d = distance(ndc * vec2(uAspect, 1.0), uMouse * vec2(uAspect, 1.0));
    return uStrength * smoothstep(0.42, 0.0, d);
  }
  vec3 shaped(vec3 p) {
    return p * (1.0 + 0.018 * sin(uTime * 0.7 + aSeed * 6.2831));
  }
`;

const pointsVert = /* glsl */ `
  ${displace}
  uniform float uPixelRatio;
  attribute float aAccent;
  varying float vFade;
  varying float vAccent;
  varying float vPush;
  void main() {
    vec3 p = shaped(position);
    float push = pushAmount(p);
    p += normalize(p) * push * 0.32;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    float base = aAccent > 0.5 ? 5.2 : 2.5;
    gl_PointSize = base * uPixelRatio * (3.6 / depth) * (1.0 + push * 0.9);
    vFade = smoothstep(5.0, 3.0, depth);
    vAccent = aAccent;
    vPush = push;
  }
`;

const pointsFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccentColor;
  varying float vFade;
  varying float vAccent;
  varying float vPush;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.32, d) * mix(0.16, 0.7, vFade);
    vec3 c = mix(uColor, uAccentColor, clamp(vAccent * 0.8 + vPush, 0.0, 1.0));
    gl_FragColor = vec4(c, a * (1.0 + vPush * 0.6));
  }
`;

const linesVert = /* glsl */ `
  ${displace}
  varying float vFade;
  varying float vPush;
  void main() {
    vec3 p = shaped(position);
    float push = pushAmount(p);
    p += normalize(p) * push * 0.32;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vFade = smoothstep(5.0, 3.0, -mv.z);
    vPush = push;
  }
`;

const linesFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccentColor;
  varying float vFade;
  varying float vPush;
  void main() {
    vec3 c = mix(uColor, uAccentColor, vPush);
    gl_FragColor = vec4(c, mix(0.03, 0.16, vFade) + vPush * 0.25);
  }
`;

function fibonacciSphere(n: number, r: number) {
  const pts = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const jitter = 1 + (Math.random() - 0.5) * 0.06;
    pts[i * 3] = Math.cos(th) * rad * r * jitter;
    pts[i * 3 + 1] = y * r * jitter;
    pts[i * 3 + 2] = Math.sin(th) * rad * r * jitter;
  }
  return pts;
}

export default function NeuralField({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the CSS rings still carry the hero
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 4.2);

    const group = new THREE.Group();
    scene.add(group);

    const positions = fibonacciSphere(COUNT, RADIUS);
    const seeds = new Float32Array(COUNT);
    const accents = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      seeds[i] = Math.random();
      accents[i] = Math.random() < 0.035 ? 1 : 0;
    }

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(10, 10) },
      uStrength: { value: 0 },
      uAspect: { value: 1 },
      uPixelRatio: { value: dpr },
      uColor: { value: new THREE.Color("#6b7280") },
      uAccentColor: { value: new THREE.Color("#2563eb") },
    };

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    pGeo.setAttribute("aAccent", new THREE.BufferAttribute(accents, 1));
    const pMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: pointsVert,
      fragmentShader: pointsFrag,
      transparent: true,
      depthWrite: false,
    });
    group.add(new THREE.Points(pGeo, pMat));

    // Connect each point to its nearest neighbour (sampled) to suggest a network.
    const linePos: number[] = [];
    const lineSeed: number[] = [];
    for (let i = 0; i < COUNT; i += 2) {
      let best = -1;
      let bestD = Infinity;
      for (let j = 0; j < COUNT; j++) {
        if (j === i) continue;
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const d = dx * dx + dy * dy + dz * dz;
        if (d < bestD) {
          bestD = d;
          best = j;
        }
      }
      linePos.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
      linePos.push(positions[best * 3], positions[best * 3 + 1], positions[best * 3 + 2]);
      lineSeed.push(seeds[i], seeds[best]);
    }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
    lGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(lineSeed, 1));
    const lMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: linesVert,
      fragmentShader: linesFrag,
      transparent: true,
      depthWrite: false,
    });
    group.add(new THREE.LineSegments(lGeo, lMat));

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = `${w}px`;
      renderer.domElement.style.height = `${h}px`;
      camera.aspect = w / h;
      // keep the sphere a similar size on narrow screens
      camera.position.z = w / h < 0.8 ? 5.6 : 4.2;
      camera.updateProjectionMatrix();
      uniforms.uAspect.value = w / h;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const target = { x: 0, y: 0, strength: 0 };
    const mouse = new THREE.Vector2(10, 10);
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      const inside = nx > -1 && nx < 1 && ny > -1 && ny < 1;
      target.x = inside ? nx : 0;
      target.y = inside ? ny : 0;
      target.strength = inside ? 1 : 0;
      mouse.set(nx, ny);
    };
    const onLeave = () => {
      target.strength = 0;
      target.x = 0;
      target.y = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) loop();
    });
    io.observe(host);

    let raf = 0;
    let last = performance.now();
    let spin = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduced) {
        uniforms.uTime.value += dt;
        spin += dt * 0.07;
      }
      uniforms.uStrength.value += (target.strength - uniforms.uStrength.value) * 0.08;
      uniforms.uMouse.value.lerp(mouse, 0.25);
      group.rotation.y += (spin + target.x * 0.45 - group.rotation.y) * 0.05;
      group.rotation.x += (-target.y * 0.3 - group.rotation.x) * 0.05;
      renderer.render(scene, camera);
    };
    const loop = () => {
      cancelAnimationFrame(raf);
      const step = (t: number) => {
        if (!visible || document.hidden) return;
        tick(t);
        raf = requestAnimationFrame(step);
      };
      last = performance.now();
      raf = requestAnimationFrame(step);
    };
    const onVis = () => {
      if (!document.hidden) loop();
    };
    document.addEventListener("visibilitychange", onVis);
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      pGeo.dispose();
      lGeo.dispose();
      pMat.dispose();
      lMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
