import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "../../lib/smooth";
import { onIntroDone } from "../../lib/intro";
import { onPaletteChange, tones } from "../../lib/palette";

type Theme = "light" | "dark";

/*
 * Stable-fluids ink simulation (Stam / GPU Gems ch.38), run on half-float render targets.
 * Dye is stored as two densities: r = gold ink, g = neutral smoke. The display pass maps
 * them onto the theme palette, so the same simulation reads as glowing ink on dark and
 * as pigment on paper in light mode.
 */

const PALETTE = {
  get dark() {
    const t = tones("dark");
    return { bg: t.bg, neutral: t.inkNeutral, accent: t.inkAccent, mode: 0 };
  },
  get light() {
    const t = tones("light");
    return { bg: t.bg, neutral: t.inkNeutral, accent: t.inkAccent, mode: 1 };
  },
};

const CONFIG = {
  simRes: 128,
  dyeRes: 1024,
  densityDissipation: 1.05,
  velocityDissipation: 0.18,
  pressure: 0.8,
  pressureIterations: 20,
  curl: 26,
  splatRadius: 0.22,
  splatForce: 5200,
};

const baseVertex = /* glsl */ `
uniform vec2 texelSize;
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
void main(){
  vUv = uv;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const splatFrag = /* glsl */ `
precision highp float;
uniform sampler2D uTarget; uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius;
varying vec2 vUv;
void main(){
  vec2 p = vUv - point; p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / radius) * color;
  gl_FragColor = vec4(texture2D(uTarget, vUv).xyz + splat, 1.0);
}`;

const advectionFrag = /* glsl */ `
precision highp float;
uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 simTexel; uniform float dt; uniform float dissipation;
varying vec2 vUv;
void main(){
  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * simTexel;
  gl_FragColor = texture2D(uSource, coord) / (1.0 + dissipation * dt);
}`;

const divergenceFrag = /* glsl */ `
precision highp float;
uniform sampler2D uVelocity;
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
void main(){
  float L = texture2D(uVelocity, vL).x; float R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y; float B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y;
  gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`;

const curlFrag = /* glsl */ `
precision highp float;
uniform sampler2D uVelocity;
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
void main(){
  float L = texture2D(uVelocity, vL).y; float R = texture2D(uVelocity, vR).y;
  float T = texture2D(uVelocity, vT).x; float B = texture2D(uVelocity, vB).x;
  gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`;

const vorticityFrag = /* glsl */ `
precision highp float;
uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
void main(){
  float L = texture2D(uCurl, vL).x; float R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x; float B = texture2D(uCurl, vB).x;
  float C = texture2D(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C; force.y *= -1.0;
  vec2 vel = texture2D(uVelocity, vUv).xy + force * dt;
  gl_FragColor = vec4(clamp(vel, -1000.0, 1000.0), 0.0, 1.0);
}`;

const pressureFrag = /* glsl */ `
precision highp float;
uniform sampler2D uPressure; uniform sampler2D uDivergence;
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
void main(){
  float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x; float B = texture2D(uPressure, vB).x;
  float div = texture2D(uDivergence, vUv).x;
  gl_FragColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
}`;

const gradientFrag = /* glsl */ `
precision highp float;
uniform sampler2D uPressure; uniform sampler2D uVelocity;
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
void main(){
  float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x; float B = texture2D(uPressure, vB).x;
  vec2 vel = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B);
  gl_FragColor = vec4(vel, 0.0, 1.0);
}`;

const scaleFrag = /* glsl */ `
precision highp float;
uniform sampler2D uTexture; uniform float value;
varying vec2 vUv;
void main(){ gl_FragColor = value * texture2D(uTexture, vUv); }`;

const displayFrag = /* glsl */ `
precision highp float;
uniform sampler2D uTexture; uniform vec2 texelSize; uniform vec3 uBg; uniform vec3 uNeutral; uniform vec3 uAccent;
uniform float uMode; uniform float uTime; uniform float uFade; uniform vec2 uRes;
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(uTexture, vUv).rgb;
  // fake relief lighting from the density gradient gives the ink a wet, glossy body
  float l = length(texture2D(uTexture, vL).rg); float r = length(texture2D(uTexture, vR).rg);
  float t = length(texture2D(uTexture, vT).rg); float b = length(texture2D(uTexture, vB).rg);
  vec3 n = normalize(vec3(l - r, b - t, 0.06));
  float light = clamp(dot(n, normalize(vec3(-0.4, 0.6, 0.7))), 0.0, 1.0);
  float spec = pow(light, 18.0);

  float gold = 1.0 - exp(-max(c.r, 0.0) * 1.6);
  float smoke = 1.0 - exp(-max(c.g, 0.0) * 1.3);

  vec3 col = uBg;
  if (uMode < 0.5) {
    col = mix(col, uNeutral * (0.3 + 0.45 * light), smoke * 0.55);
    col = mix(col, uAccent * (0.5 + 0.65 * light), gold * 0.85);
    col += spec * (gold + smoke * 0.5) * 0.35;
  } else {
    col = mix(col, uNeutral * (0.75 + 0.35 * light), smoke * 0.85);
    col = mix(col, uAccent * (0.8 + 0.3 * light), gold * 0.9);
    col += spec * (gold + smoke) * 0.12;
  }
  col = mix(uBg, col, uFade);
  col += (hash(vUv * uRes + fract(uTime) * 100.0) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}`;

type DoubleFBO = { read: THREE.WebGLRenderTarget; write: THREE.WebGLRenderTarget; swap: () => void };

const FluidInk: React.FC<{ theme: Theme }> = ({ theme }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  const applyThemeRef = useRef<(t: Theme) => void>(() => {});

  useEffect(() => {
    themeRef.current = theme;
    applyThemeRef.current(theme);
  }, [theme]);
  useEffect(() => onPaletteChange(() => applyThemeRef.current(themeRef.current)), []);

  useEffect(() => {
    const mount = mountRef.current!;
    // listen on the whole hero so the ink still reacts under the headline
    const host = (mount.closest("section") as HTMLElement | null) ?? mount.parentElement!;
    const isMobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.autoClear = false;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    scene.add(quad);

    const makeTarget = (w: number, h: number) =>
      new THREE.WebGLRenderTarget(w, h, {
        type: THREE.HalfFloatType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        wrapS: THREE.ClampToEdgeWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
        depthBuffer: false,
      });
    const makeDouble = (w: number, h: number): DoubleFBO => {
      const fbo = { read: makeTarget(w, h), write: makeTarget(w, h), swap: () => {} };
      fbo.swap = () => {
        const tmp = fbo.read;
        fbo.read = fbo.write;
        fbo.write = tmp;
      };
      return fbo;
    };
    const resolution = (res: number) => {
      const aspect = mount.clientWidth / mount.clientHeight;
      const min = Math.round(res);
      const max = Math.round(res * (aspect > 1 ? aspect : 1 / aspect));
      return aspect > 1 ? { w: max, h: min } : { w: min, h: max };
    };

    const simSize = resolution(CONFIG.simRes);
    const dyeSize = resolution(isMobile ? 512 : CONFIG.dyeRes);
    const velocity = makeDouble(simSize.w, simSize.h);
    const pressure = makeDouble(simSize.w, simSize.h);
    const dye = makeDouble(dyeSize.w, dyeSize.h);
    const divergence = makeTarget(simSize.w, simSize.h);
    const curlTarget = makeTarget(simSize.w, simSize.h);
    const simTexel = new THREE.Vector2(1 / simSize.w, 1 / simSize.h);
    const dyeTexel = new THREE.Vector2(1 / dyeSize.w, 1 / dyeSize.h);

    const mat = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) =>
      new THREE.ShaderMaterial({
        vertexShader: baseVertex,
        fragmentShader,
        uniforms: { texelSize: { value: simTexel }, ...uniforms },
        depthTest: false,
        depthWrite: false,
      });

    const splatMat = mat(splatFrag, {
      uTarget: { value: null },
      aspectRatio: { value: 1 },
      color: { value: new THREE.Vector3() },
      point: { value: new THREE.Vector2() },
      radius: { value: 0 },
    });
    const advectMat = mat(advectionFrag, {
      uVelocity: { value: null },
      uSource: { value: null },
      simTexel: { value: simTexel },
      dt: { value: 0 },
      dissipation: { value: 0 },
    });
    const divMat = mat(divergenceFrag, { uVelocity: { value: null } });
    const curlMat = mat(curlFrag, { uVelocity: { value: null } });
    const vortMat = mat(vorticityFrag, { uVelocity: { value: null }, uCurl: { value: null }, curl: { value: CONFIG.curl }, dt: { value: 0 } });
    const pressMat = mat(pressureFrag, { uPressure: { value: null }, uDivergence: { value: null } });
    const gradMat = mat(gradientFrag, { uPressure: { value: null }, uVelocity: { value: null } });
    const scaleMat = mat(scaleFrag, { uTexture: { value: null }, value: { value: CONFIG.pressure } });

    const pal0 = PALETTE[themeRef.current];
    const displayMat = mat(displayFrag, {
      uTexture: { value: null },
      uBg: { value: new THREE.Color(pal0.bg) },
      uNeutral: { value: new THREE.Color(pal0.neutral) },
      uAccent: { value: new THREE.Color(pal0.accent) },
      uMode: { value: pal0.mode },
      uTime: { value: 0 },
      uFade: { value: 1 },
      uRes: { value: new THREE.Vector2(mount.clientWidth, mount.clientHeight) },
    });
    displayMat.uniforms.texelSize.value = dyeTexel;

    applyThemeRef.current = (t) => {
      const p = PALETTE[t];
      displayMat.uniforms.uBg.value.set(p.bg);
      displayMat.uniforms.uNeutral.value.set(p.neutral);
      displayMat.uniforms.uAccent.value.set(p.accent);
      displayMat.uniforms.uMode.value = p.mode;
    };

    const blit = (material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) => {
      quad.material = material;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
    };

    const aspect = () => mount.clientWidth / mount.clientHeight;

    const splat = (x: number, y: number, dx: number, dy: number, gold: number, smoke: number, radiusScale = 1) => {
      const a = aspect();
      splatMat.uniforms.aspectRatio.value = a;
      splatMat.uniforms.point.value.set(x, y);
      let radius = (CONFIG.splatRadius / 100) * radiusScale;
      if (a > 1) radius *= a;
      splatMat.uniforms.radius.value = radius;

      splatMat.uniforms.uTarget.value = velocity.read.texture;
      splatMat.uniforms.color.value.set(dx, dy, 0);
      blit(splatMat, velocity.write);
      velocity.swap();

      splatMat.uniforms.uTarget.value = dye.read.texture;
      splatMat.uniforms.color.value.set(gold, smoke, 0);
      blit(splatMat, dye.write);
      dye.swap();
    };

    const step = (dt: number) => {
      curlMat.uniforms.uVelocity.value = velocity.read.texture;
      blit(curlMat, curlTarget);

      vortMat.uniforms.uVelocity.value = velocity.read.texture;
      vortMat.uniforms.uCurl.value = curlTarget.texture;
      vortMat.uniforms.dt.value = dt;
      blit(vortMat, velocity.write);
      velocity.swap();

      divMat.uniforms.uVelocity.value = velocity.read.texture;
      blit(divMat, divergence);

      scaleMat.uniforms.uTexture.value = pressure.read.texture;
      blit(scaleMat, pressure.write);
      pressure.swap();

      pressMat.uniforms.uDivergence.value = divergence.texture;
      for (let i = 0; i < CONFIG.pressureIterations; i++) {
        pressMat.uniforms.uPressure.value = pressure.read.texture;
        blit(pressMat, pressure.write);
        pressure.swap();
      }

      gradMat.uniforms.uPressure.value = pressure.read.texture;
      gradMat.uniforms.uVelocity.value = velocity.read.texture;
      blit(gradMat, velocity.write);
      velocity.swap();

      advectMat.uniforms.dt.value = dt;
      advectMat.uniforms.uVelocity.value = velocity.read.texture;
      advectMat.uniforms.uSource.value = velocity.read.texture;
      advectMat.uniforms.dissipation.value = CONFIG.velocityDissipation;
      blit(advectMat, velocity.write);
      velocity.swap();

      advectMat.uniforms.uVelocity.value = velocity.read.texture;
      advectMat.uniforms.uSource.value = dye.read.texture;
      advectMat.uniforms.dissipation.value = CONFIG.densityDissipation;
      blit(advectMat, dye.write);
      dye.swap();
    };

    const resize = () => {
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      displayMat.uniforms.uRes.value.set(mount.clientWidth, mount.clientHeight);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    /* Pointer: stir with velocity, mostly smoke with gold streaks */
    const pointer = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, moved: false, lastInput: 0, hue: 0 };
    const toUv = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height };
    };
    const onMove = (e: PointerEvent) => {
      const p = toUv(e);
      pointer.px = pointer.x;
      pointer.py = pointer.y;
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.moved = true;
      pointer.lastInput = performance.now();
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      const p = toUv(e);
      for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2 + Math.random() * 0.4;
        splat(p.x, p.y, Math.cos(ang) * 800, Math.sin(ang) * 800, i % 2 ? 0.0 : 0.7, i % 2 ? 0.45 : 0.1, 1.2);
      }
      pointer.lastInput = performance.now();
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerdown", onDown);

    /* Intro: ink blooms out from the centre as the preloader drains */
    const stopIntro = onIntroDone(() => {
      const burst = { i: 0 };
      let last = -1;
      gsap.to(burst, {
        i: 10,
        duration: reduced ? 0.2 : 1.1,
        ease: "power2.out",
        onUpdate: () => {
          const k = Math.floor(burst.i);
          if (k === last) return;
          last = k;
          const ang = (k / 10) * Math.PI * 2;
          splat(0.5 + Math.cos(ang) * 0.02, 0.5 + Math.sin(ang) * 0.03, Math.cos(ang) * 1400, Math.sin(ang) * 1400, k % 3 === 0 ? 0.8 : 0.05, k % 3 === 0 ? 0.15 : 0.5, 1.5);
        },
      });
    });

    /* Scroll: let the ink settle and fade as the hero leaves */
    const scroll = { p: 0 };
    const st = ScrollTrigger.create({
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => (scroll.p = self.progress),
    });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0 });
    io.observe(mount);

    const timer = new THREE.Timer();
    let ambientAt = 0;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      timer.update();
      const dt = Math.min(timer.getDelta(), 1 / 60);
      const now = performance.now();

      if (pointer.moved) {
        pointer.moved = false;
        let dx = pointer.x - pointer.px;
        let dy = pointer.y - pointer.py;
        const a = aspect();
        if (a < 1) dx *= a;
        if (a > 1) dy /= a;
        const speed = Math.hypot(dx, dy);
        if (speed > 0.0004) {
          pointer.hue += speed * 6;
          const isGold = Math.sin(pointer.hue) > 0.35;
          const amt = Math.min(0.6, speed * 24);
          splat(pointer.x, pointer.y, dx * CONFIG.splatForce, dy * CONFIG.splatForce, isGold ? amt * 0.8 : amt * 0.03, isGold ? amt * 0.1 : amt * 0.45);
        }
      }

      // gentle ambient currents when nobody is touching it
      if (!reduced && now - pointer.lastInput > 2200 && now > ambientAt) {
        ambientAt = now + 1000 + Math.random() * 900;
        const x = 0.5 + Math.random() * 0.45;
        const y = 0.25 + Math.random() * 0.6;
        const ang = Math.random() * Math.PI * 2;
        const gold = Math.random() < 0.45;
        splat(x, y, Math.cos(ang) * 520, Math.sin(ang) * 520, gold ? 0.46 : 0.03, gold ? 0.08 : 0.34, 1.35);
      }

      step(dt);
      displayMat.uniforms.uTexture.value = dye.read.texture;
      displayMat.uniforms.uTime.value = timer.getElapsed();
      displayMat.uniforms.uFade.value = 1 - scroll.p * 0.85;
      blit(displayMat, null);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      stopIntro();
      st.kill();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
      [velocity, pressure, dye].forEach((d) => {
        d.read.dispose();
        d.write.dispose();
      });
      divergence.dispose();
      curlTarget.dispose();
      [splatMat, advectMat, divMat, curlMat, vortMat, pressMat, gradMat, scaleMat, displayMat].forEach((m) => m.dispose());
      quad.geometry.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
};

export default FluidInk;
