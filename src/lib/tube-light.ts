// The hero's lines of light, bent along a route: a WebGL fragment shader that draws a bundle of
// glowing strands around a path made of straight runs and quarter-circle elbows. Each strand has the
// hero's look (a soft core, a wide faint halo, beams of light pulsing along it, light that adds up
// and burns towards white), and only the length up to `head` is lit; the rest is a faint track.

export type TubeSegment =
  | { kind: 'line'; x0: number; y0: number; x1: number; y1: number; start: number; length: number }
  | { kind: 'arc'; cx: number; cy: number; r: number; from: number; sweep: number; start: number; length: number };

export type TubeFrame = {
  // Where the canvas's top-left corner sits in route coordinates (CSS pixels).
  origin: { x: number; y: number };
  time: number;
  // How far along the route the tube is lit, and where that point is.
  head: number;
  headPoint: { x: number; y: number };
  headOn: boolean;
  // The distance between neighbouring strands.
  gap: number;
};

export type TubeLight = {
  setRoute: (segments: TubeSegment[]) => void;
  resize: () => void;
  draw: (frame: TubeFrame) => void;
  destroy: () => void;
};

const MAX_SEGMENTS = 32;

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 resolution;
uniform float ratio;
uniform vec2 origin;
uniform float time;
uniform float head;
uniform vec2 headPoint;
uniform float headOn;
uniform float gap;
uniform int count;
uniform vec4 shapeA[${MAX_SEGMENTS}];
uniform vec4 shapeB[${MAX_SEGMENTS}];

const float STRANDS = 9.0;
const float FADE_IN = 180.0;
// The hero measures its pulses against the height of the screen; this is that height, in pixels.
const float SCALE = 900.0;

const vec3 ORANGE = vec3(0.965, 0.541, 0.129);
const vec3 BLUE = vec3(0.18, 0.42, 1.0);
const vec3 SKY = vec3(0.45, 0.72, 1.0);
const vec3 PERIWINKLE = vec3(0.62, 0.68, 0.85);

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

vec3 lineColour(float id) {
  float pick = hash(id * 3.7 + 1.0);
  if (pick < 0.28) return ORANGE;
  if (pick < 0.62) return BLUE;
  if (pick < 0.88) return SKY;
  return PERIWINKLE;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / ratio + origin;

  // The nearest point on the route: how far off it this pixel is, to which side, and how far along.
  float best = 1e9;
  float side = 0.0;
  float drift = 0.0;
  float along = 0.0;

  for (int i = 0; i < ${MAX_SEGMENTS}; i++) {
    if (i >= count) break;

    vec4 a = shapeA[i];
    vec4 b = shapeB[i];
    vec2 q;
    vec2 t;
    float s;

    if (b.w < 0.5) {
      vec2 dir = (a.zw - a.xy) / b.y;
      float k = clamp(dot(p - a.xy, dir), 0.0, b.y);
      q = a.xy + dir * k;
      t = dir;
      s = b.x + k;
    } else {
      vec2 v = p - a.xy;
      float delta = atan(v.y, v.x) - a.w;
      delta = atan(sin(delta), cos(delta));
      float f = clamp(delta / b.z, 0.0, 1.0);
      float angle = a.w + b.z * f;
      q = a.xy + a.z * vec2(cos(angle), sin(angle));
      t = sign(b.z) * vec2(-sin(angle), cos(angle));
      s = b.x + abs(b.z) * a.z * f;
    }

    float d = length(p - q);
    if (d < best) {
      best = d;
      side = dot(p - q, vec2(-t.y, t.x));
      drift = dot(p - q, t);
      along = s;
    }
  }

  vec3 colour = vec3(0.0);

  if (best < 90.0) {
    // Lit behind the head, fading out just ahead of it.
    float lit = 1.0 - smoothstep(head - 30.0, head + 6.0, along);

    for (float k = 0.0; k < STRANDS; k++) {
      float id = k + 1.0;
      if (hash(id) < 0.22) continue;

      float offset = (k - (STRANDS - 1.0) / 2.0) * gap + (hash(id + 11.0) - 0.5) * gap * 0.7;
      float distance = length(vec2(side - offset, drift));
      float thickness = mix(0.8, 2.2, hash(id + 5.0));

      float core = exp(-pow(distance / thickness, 2.0));
      float halo = exp(-distance / (thickness * 7.0)) * 0.25;

      float speed = mix(0.12, 0.32, hash(id + 2.0));
      float phase = fract(along / SCALE * mix(0.8, 1.8, hash(id + 7.0)) - time * speed + hash(id + 3.0));
      float pulse = exp(-pow((phase - 0.5) / 0.09, 2.0));
      float light = mix(0.03, 0.12 + 1.6 * pulse, lit);

      colour += lineColour(id) * (core + halo) * light;
    }

    colour *= smoothstep(0.0, FADE_IN, p.y);
  }

  float toHead = length(p - headPoint);
  colour += headOn * (vec3(1.0, 0.8, 0.55) * exp(-toHead / 10.0) + ORANGE * exp(-toHead / 36.0) * 0.45);

  colour = 1.0 - exp(-colour * 1.5);
  gl_FragColor = vec4(colour, max(colour.r, max(colour.g, colour.b)));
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

// Returns null when WebGL is not available, so the caller can keep its plain drawing.
export function createTubeLight(canvas: HTMLCanvasElement): TubeLight | null {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });

  if (!gl) {
    return null;
  }

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();

  if (!vertex || !fragment || !program) {
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return null;
  }

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    resolution: uniform('resolution'),
    ratio: uniform('ratio'),
    origin: uniform('origin'),
    time: uniform('time'),
    head: uniform('head'),
    headPoint: uniform('headPoint'),
    headOn: uniform('headOn'),
    gap: uniform('gap'),
    count: uniform('count'),
    shapeA: uniform('shapeA'),
    shapeB: uniform('shapeB')
  };

  return {
    setRoute: (segments) => {
      const a = new Float32Array(MAX_SEGMENTS * 4);
      const b = new Float32Array(MAX_SEGMENTS * 4);

      segments.slice(0, MAX_SEGMENTS).forEach((segment, index) => {
        if (segment.kind === 'line') {
          a.set([segment.x0, segment.y0, segment.x1, segment.y1], index * 4);
          b.set([segment.start, segment.length, 0, 0], index * 4);
        } else {
          a.set([segment.cx, segment.cy, segment.r, segment.from], index * 4);
          b.set([segment.start, segment.length, segment.sweep, 1], index * 4);
        }
      });

      gl.uniform4fv(at.shapeA, a);
      gl.uniform4fv(at.shapeB, b);
      gl.uniform1i(at.count, Math.min(segments.length, MAX_SEGMENTS));
    },
    resize: () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }

      gl.uniform2f(at.resolution, width, height);
      gl.uniform1f(at.ratio, ratio);
    },
    draw: (frame) => {
      gl.uniform2f(at.origin, frame.origin.x, frame.origin.y);
      gl.uniform1f(at.time, frame.time);
      gl.uniform1f(at.head, frame.head);
      gl.uniform2f(at.headPoint, frame.headPoint.x, frame.headPoint.y);
      gl.uniform1f(at.headOn, frame.headOn ? 1 : 0);
      gl.uniform1f(at.gap, frame.gap);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy: () => {
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    }
  };
}
