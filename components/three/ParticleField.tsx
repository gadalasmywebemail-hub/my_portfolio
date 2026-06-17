"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

// Ashima simplex noise (3D) — shared by every shader below.
const SNOISE = /* glsl */ `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+1.0*C.xxx; vec3 x2=x0-i2+2.0*C.xxx; vec3 x3=x0-1.0+3.0*C.xxx;
  i=mod(i,289.0);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=1.0/7.0; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){ float f=0.0,a=0.5; for(int i=0;i<5;i++){ f+=a*snoise(p); p*=2.02; a*=0.5;} return f; }
`;

/**
 * The "digital universe" scene:
 *  · nebula skydome (domain-warped fbm)
 *  · a morphing, fresnel-lit energy orb + glowing wireframe shell
 *  · a luminous additive particle nebula
 *  · real UnrealBloom post-processing for the glow
 * Pointer + scroll drive the camera. DPR-capped, tab-pause, reduced-motion safe.
 */
export function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x04060f, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.set(0, 0, 17);

    const group = new THREE.Group();
    scene.add(group);

    // ── Nebula skydome ────────────────────────────────────────
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
      `,
      fragmentShader:
        SNOISE +
        /* glsl */ `
        varying vec3 vDir; uniform float uTime;
        void main(){
          vec3 d = normalize(vDir);
          float f = fbm(d*1.6 + vec3(0.0, uTime*0.02, 0.0));
          float f2 = fbm(d*3.2 + f*0.8 - uTime*0.015);
          vec3 deep = vec3(0.010,0.018,0.052);
          vec3 blue = vec3(0.04,0.13,0.40);
          vec3 viol = vec3(0.26,0.06,0.42);
          vec3 cyan = vec3(0.02,0.30,0.36);
          vec3 col = deep;
          col = mix(col, blue, smoothstep(0.20,0.85,f));
          col = mix(col, viol, smoothstep(0.35,0.95,f2)*0.85);
          col = mix(col, cyan, smoothstep(0.55,1.0,f*f2)*0.5);
          gl_FragColor = vec4(col * 0.7, 1.0);
        }
      `,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(70, 48, 48), skyMat);
    scene.add(sky);

    // ── Morphing energy orb ───────────────────────────────────
    const orbUniforms = { uTime: { value: 0 }, uAmp: { value: 0.85 } };
    const orbVert =
      SNOISE +
      /* glsl */ `
      uniform float uTime; uniform float uAmp;
      varying vec3 vN; varying vec3 vView; varying float vD;
      void main(){
        float n = fbm(normalize(position)*1.4 + uTime*0.18);
        float n2 = snoise(position*0.7 - uTime*0.12)*0.5;
        float disp = (n + n2) * uAmp;
        vD = disp;
        vec3 p = position + normal * disp;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        vN = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `;
    const orbFrag = /* glsl */ `
      varying vec3 vN; varying vec3 vView; varying float vD;
      void main(){
        float fres = pow(1.0 - max(dot(vN, vView), 0.0), 2.2);
        vec3 cyan = vec3(0.16,0.92,0.95);
        vec3 mag  = vec3(1.0,0.22,0.94);
        vec3 viol = vec3(0.60,0.34,1.0);
        vec3 base = mix(cyan, mag, smoothstep(-1.2,1.2,vD));
        base = mix(base, viol, 0.30);
        // dim interior, glowing fresnel rim — keeps the orb from blooming to a white blob
        vec3 col = base * (0.07 + fres*1.15);
        gl_FragColor = vec4(col, 1.0);
      }
    `;
    const orbGeo = new THREE.IcosahedronGeometry(3.1, reduced ? 12 : 36);
    const orbMat = new THREE.ShaderMaterial({ uniforms: orbUniforms, vertexShader: orbVert, fragmentShader: orbFrag });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    group.add(orb);

    const wireMat = new THREE.ShaderMaterial({
      uniforms: orbUniforms,
      vertexShader: orbVert,
      fragmentShader: /* glsl */ `
        varying vec3 vN; varying vec3 vView; varying float vD;
        void main(){ gl_FragColor = vec4(vec3(0.4,1.0,1.0), 0.18); }
      `,
      wireframe: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(3.25, reduced ? 6 : 14), wireMat);
    group.add(wire);

    // ── Luminous particle nebula ──────────────────────────────
    const COUNT = reduced ? 3500 : 9000;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const seed = new Float32Array(COUNT);
    const scl = new Float32Array(COUNT);
    const cA = new THREE.Color(0x2de2e6), cB = new THREE.Color(0x4d7cff), cC = new THREE.Color(0x9d5cff), cD = new THREE.Color(0xff3df0);
    const tc = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      const radius = Math.pow(Math.random(), 0.7) * 26 + 5;
      const branch = (i % 3) / 3;
      const angle = branch * Math.PI * 2 + radius * 0.28;
      const sc = (Math.random() - 0.5) * (0.5 + radius * 0.18);
      pos[i * 3] = Math.cos(angle) * radius + sc;
      pos[i * 3 + 1] = (Math.random() - 0.5) * (2.5 + radius * 0.1) + sc * 0.4;
      pos[i * 3 + 2] = Math.sin(angle) * radius + sc;
      const t = Math.min(radius / 30, 1);
      if (t < 0.4) tc.copy(cA).lerp(cB, t / 0.4);
      else if (t < 0.72) tc.copy(cB).lerp(cC, (t - 0.4) / 0.32);
      else tc.copy(cC).lerp(cD, (t - 0.72) / 0.28);
      col[i * 3] = tc.r; col[i * 3 + 1] = tc.g; col[i * 3 + 2] = tc.b;
      seed[i] = Math.random() * 6.28; scl[i] = Math.random() * 0.9 + 0.4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    pGeo.setAttribute("aScale", new THREE.BufferAttribute(scl, 1));
    const pMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uSize: { value: dpr * 22 } },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uSize;
        attribute vec3 aColor; attribute float aSeed; attribute float aScale;
        varying vec3 vColor; varying float vTw;
        void main(){
          vColor = aColor;
          vec3 p = position;
          p.y += sin(uTime*0.5 + aSeed)*0.6;
          p.x += cos(uTime*0.35 + aSeed)*0.5;
          vec4 mv = modelViewMatrix * vec4(p,1.0);
          vTw = 0.55 + 0.45*sin(uTime*2.0 + aSeed*4.0);
          gl_PointSize = uSize * aScale * vTw * (1.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor; varying float vTw;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          if(d>0.5) discard;
          float g = pow(smoothstep(0.5,0.0,d), 1.7);
          gl_FragColor = vec4(vColor*(0.8+vTw*0.6), g*vTw);
        }
      `,
    });
    const points = new THREE.Points(pGeo, pMat);
    group.add(points);

    // ── Post-processing (bloom) ───────────────────────────────
    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(dpr);
    composer.setSize(window.innerWidth, window.innerHeight);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      reduced ? 0.45 : 0.62, // strength — tasteful glow, not a white-out
      0.55, // radius
      0.78 // threshold — only bright rims/cores bloom
    );
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    // ── Interaction ───────────────────────────────────────────
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = 0;
    const onMove = (e: PointerEvent) => {
      ptr.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ptr.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      camera.aspect = w / h; camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloom.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf = 0, running = true;
    const onVis = () => { running = !document.hidden; if (running) { clock.getDelta(); loop(); } };
    document.addEventListener("visibilitychange", onVis);

    const loop = () => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      orbUniforms.uTime.value = t;
      pMat.uniforms.uTime.value = t;
      skyMat.uniforms.uTime.value = t;

      ptr.x += (ptr.tx - ptr.x) * 0.045;
      ptr.y += (ptr.ty - ptr.y) * 0.045;
      const sn = scrollY * 0.0012;

      group.rotation.y = t * 0.05 + ptr.x * 0.4;
      group.rotation.x = ptr.y * 0.25 + sn * 0.1;
      orb.rotation.y = t * 0.1;
      wire.rotation.y = -t * 0.16;
      wire.rotation.x = t * 0.08;

      // gentle "breathing" amplitude
      orbUniforms.uAmp.value = 0.78 + Math.sin(t * 0.8) * 0.12;

      camera.position.x += (ptr.x * 2.6 - camera.position.x) * 0.03;
      camera.position.y += (-ptr.y * 1.8 - camera.position.y) * 0.03;
      camera.position.z = 17 + sn * 6;
      camera.lookAt(0, 0, 0);

      composer.render();

      if (reduced) { cancelAnimationFrame(raf); running = false; }
    };
    loop();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      orbGeo.dispose(); orbMat.dispose(); wireMat.dispose();
      pGeo.dispose(); pMat.dispose(); skyMat.dispose();
      (wire.geometry as THREE.BufferGeometry).dispose();
      sky.geometry.dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="fixed inset-0 -z-10"
      style={{
        pointerEvents: "none",
        background: "radial-gradient(120% 90% at 50% 30%, #0a1230 0%, #060a18 50%, #04060f 100%)",
      }}
    />
  );
}
