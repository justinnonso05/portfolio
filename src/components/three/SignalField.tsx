'use client';

import { useEffect, useRef } from 'react';

export default function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    let animId: number;
    let renderer: import('three').WebGLRenderer | null = null;
    let scene: import('three').Scene | null = null;
    let cam: import('three').PerspectiveCamera | null = null;
    let points: import('three').Points | null = null;
    let material: import('three').ShaderMaterial | null = null;
    let geometry: import('three').BufferGeometry | null = null;
    let disposed = false;

    async function init() {
      const THREE = await import('three');
      if (disposed || !cv) return;

      const mob = window.innerWidth < 820;
      const W = mob ? 110 : 200;
      const H = mob ? 60 : 110;

      renderer = new THREE.WebGLRenderer({
        canvas: cv,
        alpha: true,
        antialias: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

      const rect = cv.getBoundingClientRect();
      const initialW = rect.width > 0 ? rect.width : window.innerWidth;
      const initialH = rect.height > 0 ? rect.height : window.innerHeight;

      scene = new THREE.Scene();
      cam = new THREE.PerspectiveCamera(55, initialW / initialH, 0.1, 100);
      cam.position.set(0, 2.2, 6);
      cam.lookAt(0, 0, -2);

      renderer.setSize(initialW, initialH, false);

      const pos = new Float32Array(W * H * 3);
      let idx = 0;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          pos[idx++] = (x / W - 0.5) * 22;
          pos[idx++] = 0;
          pos[idx++] = -(y / H) * 16 + 3;
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));

      const u = {
        t: { value: 0 },
        p: { value: new THREE.Vector2(9, 9) },
        s: { value: renderer.getPixelRatio() },
      };

      material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: u,
        vertexShader: `
          uniform float t;
          uniform vec2 p;
          uniform float s;
          varying float h;
          varying float f;

          float n(vec2 q) {
            return sin(q.x * 0.9 + t * 0.4) * cos(q.y * 0.8 - t * 0.3)
                 + 0.5 * sin(q.x * 1.9 - q.y * 1.3 + t * 0.6);
          }

          void main() {
            vec3 v = position;
            float d = distance(v.xz, p);
            float rip = exp(-d * d * 0.5) * sin(d * 5.0 - t * 4.0) * 0.35;
            h = n(v.xz) * 0.55 + rip;
            v.y = h;
            vec4 mv = modelViewMatrix * vec4(v, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (1.4 + max(h, 0.0) * 2.0) * s * (7.0 / -mv.z);
            f = smoothstep(-16.0, -2.0, v.z) * (1.0 - smoothstep(8.0, 11.0, abs(v.x)));
          }
        `,
        fragmentShader: `
          varying float h;
          varying float f;

          void main() {
            vec2 c = gl_PointCoord - 0.5;
            if (length(c) > 0.5) discard;
            float k = smoothstep(0.55, 0.95, h);
            vec3 col = mix(vec3(0.93, 0.91, 0.88), vec3(0.88, 0.48, 0.25), k);
            gl_FragColor = vec4(col, (0.12 + k * 0.38) * f);
          }
        `,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      const rs = () => {
        if (!cv || !renderer || !cam) return;
        const rBox = cv.getBoundingClientRect();
        const w = rBox.width > 0 ? rBox.width : window.innerWidth;
        const h = rBox.height > 0 ? rBox.height : window.innerHeight;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
      };
      window.addEventListener('resize', rs);

      const rc = new THREE.Raycaster();
      const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const v3 = new THREE.Vector3();
      const pointerVec = new THREE.Vector2();

      const onPointer = (e: MouseEvent) => {
        if (!cv || !cam) return;
        const rBox = cv.getBoundingClientRect();
        pointerVec.set(
          ((e.clientX - rBox.left) / rBox.width) * 2 - 1,
          -((e.clientY - rBox.top) / rBox.height) * 2 + 1
        );
        rc.setFromCamera(pointerVec, cam);
        if (rc.ray.intersectPlane(pl, v3)) {
          u.p.value.set(v3.x, v3.z);
        }
      };
      window.addEventListener('pointermove', onPointer, { passive: true });

      const onScroll = () => {
        if (!cv) return;
        const opacity = Math.max(0, (1 - window.scrollY / (window.innerHeight * 0.75)) * 0.55);
        cv.style.opacity = `${opacity}`;
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let vis = true;
      const onVisChange = () => {
        vis = !document.hidden;
      };
      document.addEventListener('visibilitychange', onVisChange);

      cv.style.opacity = '0.55';

      const loop = (tm: number) => {
        if (disposed) return;
        if (vis && cv && cv.style.display !== 'none' && parseFloat(cv.style.opacity || '1') > 0.02) {
          if (material && scene && cam && renderer) {
            u.t.value = tm * 0.001;
            renderer.render(scene, cam);
          }
        }
        if (!still && !disposed) {
          animId = requestAnimationFrame(loop);
        }
      };

      // Initial frame render
      renderer.render(scene, cam);
      animId = requestAnimationFrame(loop);

      return () => {
        window.removeEventListener('resize', rs);
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisChange);
      };
    }

    const cleanupPromise = init();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      cleanupPromise.then(cleanup => cleanup?.());
      renderer?.dispose();
      geometry?.dispose();
      material?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
        maskImage: 'radial-gradient(ellipse at 60% 45%, #000 35%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 60% 45%, #000 35%, transparent 80%)',
      }}
      aria-hidden="true"
    />
  );
}
