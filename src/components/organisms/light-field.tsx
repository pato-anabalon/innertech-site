'use client';

import { useEffect, useRef } from 'react';

// Lines of light run across the middle of the screen in a band, like the rails of a gate, with
// pulses of light travelling along them. Drawn with one WebGL fragment shader, in two shapes:
// `walls` (the hero) bends the band towards the viewer at both ends, opening out like walls in
// perspective, its pulses running from the centre out to either side; `rail` keeps it straight
// across the whole width, its pulses running right to left; `horizon` (the footer) is the walls
// again, lower and wider, opening less.

type Shape = {
  // The band's centre, from the top, and its half-height, both as shares of the canvas's height.
  centre: number;
  band: number;
  // Where the band bends, as a share of the width either side of the middle, and how far it opens.
  horizon: number;
  spread: number;
  // How bright the band is where it runs flat (the walls are always at full strength).
  quiet: number;
  flow: 'out' | 'left';
};

const shapes: Record<'walls' | 'rail' | 'horizon', Shape> = {
  walls: { centre: 0.53, band: 0.13, horizon: 0.28, spread: 0.45, quiet: 0.35, flow: 'out' },
  rail: { centre: 0.5, band: 0.22, horizon: 0.6, spread: 0, quiet: 0.8, flow: 'left' },
  horizon: { centre: 0.5, band: 0.2, horizon: 0.42, spread: 0.3, quiet: 0.4, flow: 'out' }
};

const decimal = (value: number) => value.toFixed(3);

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragmentSource = (shape: Shape) => `
precision highp float;
uniform vec2 resolution;
uniform float time;

const float LINES = 40.0;
const float CENTRE = ${decimal(shape.centre)};
const float BAND = ${decimal(shape.band)};
const float HORIZON = ${decimal(shape.horizon)};
const float SPREAD = ${decimal(shape.spread)};
const float QUIET = ${decimal(shape.quiet)};
const float BEND = 0.05;

const vec3 ORANGE = vec3(0.965, 0.541, 0.129);
const vec3 BLUE = vec3(0.18, 0.42, 1.0);
const vec3 SKY = vec3(0.45, 0.72, 1.0);
const vec3 PERIWINKLE = vec3(0.62, 0.68, 0.85);

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

vec3 lineColour(float id) {
  float pick = hash(id * 3.7);
  if (pick < 0.28) return ORANGE;
  if (pick < 0.62) return BLUE;
  if (pick < 0.88) return SKY;
  return PERIWINKLE;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  float aspect = resolution.x / resolution.y;
  float across = abs(uv.x - 0.5) * aspect;
  float y = (1.0 - uv.y) - CENTRE;

  // Past the horizon on either side the band widens; the square-root ease rounds the bend.
  float horizon = HORIZON * aspect;
  float dx = max(across - horizon, 0.0);
  float soft = sqrt(dx * dx + BEND * BEND) - BEND;
  float width = BAND + SPREAD * soft;
  float v = y / width;

  vec3 colour = vec3(0.0);

  if (abs(v) < 1.15) {
    float q = (v * 0.5 + 0.5) * LINES;
    float cell = floor(q);

    for (int k = -1; k <= 1; k++) {
      float id = cell + float(k);
      if (hash(id) < 0.22) continue;

      float centre = id + 0.5 + (hash(id + 11.0) - 0.5) * 0.7;
      float distance = abs(q - centre) * (2.0 * width / LINES);
      float thickness = mix(0.0009, 0.0026, hash(id + 5.0)) * (1.0 + 3.2 * soft);

      float core = exp(-pow(distance / thickness, 2.0));
      float halo = exp(-distance / (thickness * 7.0)) * 0.25;

      // Pulses travel along the band: out from the middle and on into the walls, or right to left.
      float along = ${shape.flow === 'out' ? 'across + soft * 1.6' : '(0.5 - uv.x) * aspect'};
      float speed = mix(0.12, 0.32, hash(id + 2.0));
      float phase = fract(along * mix(0.8, 1.8, hash(id + 7.0)) - time * speed + hash(id + 3.0));
      float pulse = exp(-pow((phase - 0.5) / 0.09, 2.0));
      float light = 0.12 + 1.6 * pulse;

      colour += lineColour(id) * (core + halo) * light;
    }
  }

  // Quiet where the band runs flat (behind the words), brightest on the walls.
  float fade = mix(QUIET, 1.0, smoothstep(horizon * 0.6, horizon + 0.25, across));
  colour *= fade;

  colour = 1.0 - exp(-colour * 1.5);
  gl_FragColor = vec4(colour, 1.0);
}
`;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);

  if (!shader) {
    return null;
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
};

export function LightField({ className = '', shape = 'walls' }: { className?: string; shape?: keyof typeof shapes }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const gl = element?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });

    if (!element || !gl) {
      return;
    }

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource(shapes[shape]));
    const program = gl.createProgram();

    if (!vertex || !fragment || !program) {
      return;
    }

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, 'resolution');
    const time = gl.getUniformLocation(program, 'time');

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      element.width = Math.round(element.clientWidth * ratio);
      element.height = Math.round(element.clientHeight * ratio);
      gl.viewport(0, 0, element.width, element.height);
      gl.uniform2f(resolution, element.width, element.height);
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const draw = () => {
      gl.uniform1f(time, reduced ? 4 : (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = () => {
      if (visible && document.visibilityState === 'visible') {
        draw();
      }

      frame = requestAnimationFrame(loop);
    };

    resize();
    draw();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(element);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(element);

    if (!reduced) {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    };
  }, [shape]);

  return (
    <canvas
      ref={canvas}
      data-testid="light-field"
      aria-hidden="true"
      className={`block size-full bg-black ${className}`}
    />
  );
}
