import { useRef, useEffect } from "react";
import * as T from "three";
export default function Moving() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    let r: T.WebGLRenderer;
    try {
      r = new T.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
    } catch {
      return;
    }
    const scene = new T.Scene(),
      cam = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 20);
    cam.position.z = 5;
    const g = new T.SphereGeometry(0.03, 8, 8),
      m = new T.MeshBasicMaterial({ color: 0xabffff });
    const dots = [-1, 0, 1].map((i) => {
      const d = new T.Mesh(g, m);
      d.position.x = i * 0.98;
      scene.add(d);
      return d;
    });
    let frame = 0,
      tilt = 0;
    function draw(t: number) {
      dots.forEach((d, i) => {
        d.position.y = -0.85 + ((t * 0.00045 + i * 0.38) % 1) * 1.5;
        d.position.x = (i - 1) * 0.98 + tilt * 0.035;
      });
      r.render(scene, cam);
      frame = requestAnimationFrame(draw);
    }
    const ro = new ResizeObserver(() => {
      r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      r.setSize(c.clientWidth, c.clientHeight, false);
    });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(draw);
    });
    io.observe(c);
    function move(e: PointerEvent) {
      tilt = e.offsetX / (c?.clientWidth || 1) - 0.5;
    }
    c.addEventListener("pointermove", move);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
      c.removeEventListener("pointermove", move);
      g.dispose();
      m.dispose();
      r.dispose();
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
