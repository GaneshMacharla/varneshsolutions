import React, { useEffect, useRef } from 'react';

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

// Two fans of light strands that meet at one point: the V of the Varnesh logo.
const FRAG = `
precision highp float;
uniform vec2 uRes, uCenter, uMouse;
uniform float uTime, uScale;

vec3 wing(vec2 p, float side, vec3 near, vec3 far) {
  vec2 dir = normalize(vec2(side * .62, 1.));
  vec2 nor = vec2(dir.y, -dir.x) * side;
  float t = dot(p, dir);
  float d = dot(p, nor);
  float k = smoothstep(-.02, .25, t);
  vec3 col = vec3(0.);
  for (int i = 0; i < 16; i++) {
    float f = float(i) / 15.;
    float spread = (f - .5) * (.05 + .42 * t * t + .1 * t);
    float wave = sin(t * 4.2 - uTime * .55 + f * 5. + side) * .045 * t
               + sin(t * 9. + uTime * .3 - f * 8.) * .012 * t;
    float dist = abs(d - spread - wave - uMouse.x * .06 * t);
    float pulse = .55 + .45 * sin(t * 5. - uTime * 1.4 + f * 11.);
    float line = .0011 / (dist + .0011) + .0055 * pulse / (dist + .03);
    col += mix(near, far, f) * line * (.35 + .65 * pulse);
  }
  return col * k * exp(-t * .75);
}

void main() {
  vec2 p = (gl_FragCoord.xy - uCenter) / uScale;
  p.y += uMouse.y * .015;
  vec3 col = wing(p, -1., vec3(.13, .83, .93), vec3(.10, .32, .95));
  col += wing(p, 1., vec3(.36, .30, .98), vec3(.55, .60, 1.));
  float r = length(p * vec2(1., 1.5));
  col += vec3(.12, .45, .95) * .05 / (r + .16);
  col = 1. - exp(-col * 1.15);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 160.;
  gl_FragColor = vec4(col, 1.);
}`;

interface LightVProps {
  /** Element the V rises from behind; its lower edge is the point of the V. */
  anchor: React.RefObject<HTMLElement | null>;
}

export const LightV: React.FC<LightVProps> = ({ anchor }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uCenter = uniform('uCenter');
    const uScale = uniform('uScale');
    const uTime = uniform('uTime');
    const uMouse = uniform('uMouse');

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    let onScreen = true;

    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uTime, 8 + now / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const play = () => {
      cancelAnimationFrame(frame);
      if (!still && onScreen) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);

      const target = anchor.current?.getBoundingClientRect() ?? box;
      const x = target.left + target.width / 2 - box.left;
      const y = box.bottom - target.bottom + target.height * 0.04;
      gl.uniform2f(uCenter, x * ratio, y * ratio);
      gl.uniform1f(uScale, target.height * 1.05 * ratio);
      draw(performance.now());
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      play();
    });
    viewObserver.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    play();

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [anchor]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
};
