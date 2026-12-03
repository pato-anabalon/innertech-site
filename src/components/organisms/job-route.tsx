'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, type ReactNode, useRef } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { Photo } from '@/components/atoms/photo';
import type { PhotoId } from '@/data/media';
import { Link } from '@/i18n/navigation';
import { createTubeLight, type TubeLight, type TubeSegment } from '@/lib/tube-light';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type RouteStep = { lead: string; body: string; photo: PhotoId };

type JobRouteProps = {
  heading: string;
  intro: string;
  steps: RouteStep[];
  action: { label: string; href: string };
};

// The strands of the tube, in the hero's line colours. Those at the middle burn brighter than those
// at the edges, so the bundle reads as a round bar rather than a flat ribbon.
const STRANDS = ['#73b8ff', '#2e6bff', '#f68a21', '#9daed8', '#2e6bff', '#73b8ff'];
const strandLight = (index: number) => 0.3 + 0.45 * (1 - Math.abs((index / (STRANDS.length - 1)) * 2 - 1));
// Each strand's pulse of light runs at its own pace and starts at its own point.
const pulse = (index: number) =>
  ({ '--pulse-time': `${6 + ((index * 1.7) % 4)}s`, '--pulse-delay': `${-((index * 2.3) % 6)}s` }) as CSSProperties;

// How far the shader's canvas reaches past the top and the bottom of the screen, as a share of the
// screen's height, so a fast scroll never shows its edge before the next frame catches up.
const OVERSCAN = 0.25;

// One piece of the Innertech mark for each step: the dot, the post, the triangle and the arm.
const shapes: { viewBox: string; colour: string; shape: ReactNode }[] = [
  { viewBox: '0 0 30 30', colour: '#f68a21', shape: <circle cx="15" cy="15" r="13.5" /> },
  { viewBox: '0 0 30 57', colour: '#9daed8', shape: <rect x="0" y="0" width="30" height="57" /> },
  { viewBox: '0 0 30 30', colour: '#2e6bff', shape: <polygon points="0,30 30,0 30,30" /> },
  { viewBox: '0 0 60 87', colour: '#f4f4f1', shape: <polygon points="0,30 30,0 60,0 60,30 30,30 30,87 0,87" /> }
];

// How a job runs, as a tube of light threaded through the pieces of the mark. The tube is drawn as
// the reader scrolls; when its lit head reaches a piece, the piece fills and its step comes up
// beside it. The light itself is the hero's, drawn by a shader on a canvas that holds the screen
// while the route passes; without WebGL the same tube is drawn in SVG. The steps are plain HTML and
// read in full without script or with reduced motion (the SVG tube is then drawn whole).
export function JobRoute({ heading, intro, steps, action }: JobRouteProps) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const route = scope.current?.querySelector<HTMLElement>('[data-route]');
      const svg = route?.querySelector('svg');
      const spine = svg?.querySelector<SVGPathElement>('[data-spine]');
      const head = svg?.querySelector<SVGGElement>('[data-head]');
      const drawing = svg?.querySelector<SVGGElement>('[data-svg-tube]');
      const canvas = route?.querySelector<HTMLCanvasElement>('[data-tube]');

      if (!route || !svg || !spine || !head || !drawing || !canvas) {
        return;
      }

      const nodes = gsap.utils.toArray<HTMLElement>('[data-node]', route);
      const stops = nodes.map((node) => node.closest<HTMLElement>('[data-stop]'));
      const strands = gsap.utils.toArray<SVGPathElement>('[data-strand]', svg);
      const drawn = gsap.utils.toArray<SVGPathElement>('[data-drawn]', svg);
      const followers = gsap.utils.toArray<SVGPathElement>('[data-follow]', svg);
      const state = { progress: 1 };
      let centres: { x: number; y: number }[] = [];
      // Where each piece's outline starts: it lights as soon as the head reaches it.
      let tops: number[] = [];
      let length = 0;
      let segments: TubeSegment[] = [];
      let gap = 5;
      let point = { x: 0, y: 0 };
      let light: TubeLight | null = null;

      const render = () => {
        // Nothing to place until the tube has been traced.
        if (!length) {
          return;
        }

        drawn.forEach((path) => {
          path.style.strokeDashoffset = String(1 - state.progress);
        });

        point = spine.getPointAtLength(state.progress * length);
        head.setAttribute('transform', `translate(${point.x} ${point.y})`);
        head.style.opacity = state.progress > 0.002 && state.progress < 0.998 ? '1' : '0';

        stops.forEach((stop, index) => {
          if (stop) {
            stop.dataset.state = tops[index] <= point.y + 2 ? 'active' : 'pending';
          }
        });
      };

      // The tube runs like a gate's tubular bar: straight down out of each piece, round a short
      // elbow, across, round another elbow and straight down into the next. Its strands are traced
      // parallel to that line, a fixed distance apart, so the tube keeps its width through the bends.
      const build = () => {
        const box = route.getBoundingClientRect();
        gap = window.matchMedia('(min-width: 1024px)').matches ? 5 : 3.5;

        svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
        tops = nodes.map((node) => node.getBoundingClientRect().top - box.top);
        centres = nodes.map((node) => {
          const rect = node.getBoundingClientRect();
          return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 };
        });

        // The route as straight runs and quarter-circle elbows: written out as SVG path data, and
        // kept as segments for the shader, each knowing how far along the route it starts.
        const points = [{ x: centres[0].x, y: 0 }, ...centres];
        let line = `M ${points[0].x} ${points[0].y}`;
        segments = [];
        length = 0;

        const run = (x0: number, y0: number, x1: number, y1: number) => {
          const size = Math.hypot(x1 - x0, y1 - y0);
          if (size < 0.5) {
            return;
          }
          segments.push({ kind: 'line', x0, y0, x1, y1, start: length, length: size });
          length += size;
          line += ` L ${x1} ${y1}`;
        };
        const bend = (cx: number, cy: number, r: number, from: number, sweep: number, x1: number, y1: number) => {
          segments.push({ kind: 'arc', cx, cy, r, from, sweep, start: length, length: Math.abs(sweep) * r });
          length += Math.abs(sweep) * r;
          line += ` A ${r} ${r} 0 0 ${sweep > 0 ? 1 : 0} ${x1} ${y1}`;
        };

        points.slice(1).forEach((to, index) => {
          const from = points[index];
          const across = to.x - from.x;

          if (Math.abs(across) < 1) {
            run(from.x, from.y, from.x, to.y);
            return;
          }

          const mid = (from.y + to.y) / 2;
          const turn = Math.sign(across);
          const r = Math.min(56, Math.abs(across) / 2, (to.y - from.y) / 4);
          const quarter = Math.PI / 2;

          run(from.x, from.y, from.x, mid - r);
          bend(from.x + turn * r, mid - r, r, turn > 0 ? Math.PI : 0, -turn * quarter, from.x + turn * r, mid);
          run(from.x + turn * r, mid, to.x - turn * r, mid);
          bend(to.x - turn * r, mid + r, r, -quarter, turn * quarter, to.x, mid + r);
          run(to.x, mid + r, to.x, to.y);
        });

        spine.setAttribute('d', line);
        light?.setRoute(segments);
        followers.forEach((path) => path.setAttribute('d', line));

        const count = Math.ceil(length / 4);
        const samples = Array.from({ length: count + 1 }, (_, index) =>
          spine.getPointAtLength((length * index) / count)
        );
        const parallel = (offset: number) =>
          samples
            .map((point, index) => {
              const before = samples[Math.max(0, index - 1)];
              const after = samples[Math.min(count, index + 1)];
              const dx = after.x - before.x;
              const dy = after.y - before.y;
              const size = Math.hypot(dx, dy) || 1;
              return `${index ? 'L' : 'M'} ${(point.x - (dy / size) * offset).toFixed(1)} ${(point.y + (dx / size) * offset).toFixed(1)}`;
            })
            .join(' ');

        strands.forEach((path) => {
          path.setAttribute('d', parallel((Number(path.dataset.strand) - (STRANDS.length - 1) / 2) * gap));
        });
        render();
      };

      build();
      const observer = new ResizeObserver(build);
      observer.observe(route);

      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        state.progress = 0;
        render();

        // The shader's tube replaces the SVG one when WebGL is there. The canvas covers the screen
        // with a margin above and below, and scrolls with the page like any other element; each
        // frame it is moved back over the screen and redrawn in the same step. (A canvas pinned to
        // the screen would show each picture a frame late while scrolling, so the tube would slide.)
        light = createTubeLight(canvas);
        let visible = false;
        const begin = performance.now();
        const sight = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        const tick = () => {
          if (!light || !visible) {
            return;
          }

          const box = route.getBoundingClientRect();
          const top = Math.round(-box.top - window.innerHeight * OVERSCAN);
          canvas.style.transform = `translateY(${top}px)`;
          light.resize();
          light.draw({
            origin: { x: 0, y: top },
            time: (performance.now() - begin) / 1000,
            head: state.progress * length,
            headPoint: point,
            headOn: state.progress > 0.002 && state.progress < 0.998,
            gap
          });
        };

        if (light) {
          light.setRoute(segments);
          drawing.style.display = 'none';
          canvas.style.display = 'block';
          sight.observe(route);
          gsap.ticker.add(tick);
        }

        gsap.to(state, {
          progress: 1,
          ease: 'none',
          onUpdate: render,
          scrollTrigger: { trigger: route, start: 'top 65%', end: 'bottom 65%', scrub: 0.6 }
        });

        return () => {
          gsap.ticker.remove(tick);
          sight.disconnect();
          light?.destroy();
          light = null;
          drawing.style.display = '';
          canvas.style.display = '';
          state.progress = 1;
          render();
        };
      });

      return () => {
        observer.disconnect();
        media.revert();
      };
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      data-testid="job-route"
      aria-labelledby="steps-heading"
      className="overflow-x-clip bg-ink text-paper"
    >
      <div className="scene-frame py-[var(--section-gap)]">
        <div className="flex flex-col gap-6 lg:items-center lg:text-center">
          <h2
            data-testid="job-route-heading"
            id="steps-heading"
            className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {heading}
          </h2>
          <p
            data-testid="job-route-intro"
            data-text
            className="max-w-[44ch] text-[length:var(--text-lead)] leading-snug"
          >
            {intro}
          </p>
        </div>

        <div data-route className="relative mt-16 lg:mt-24">
          <canvas
            data-tube
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 hidden h-[150svh] w-full will-change-transform"
          />

          {/* The tube comes out of the dark at the top of the route. */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full overflow-visible [mask-image:linear-gradient(to_bottom,transparent,#000_180px)]"
          >
            <path data-spine fill="none" />
            <defs>
              {/* Only the length already drawn shows its pulses. */}
              <mask id="job-route-lit">
                <path
                  data-follow
                  data-drawn
                  fill="none"
                  stroke="#fff"
                  strokeWidth={60}
                  pathLength={1}
                  strokeDasharray={1}
                />
              </mask>
            </defs>

            <g data-svg-tube>
              {/* The route ahead, faint. */}
              <g fill="none" strokeWidth={1.5} opacity={0.08}>
                {STRANDS.map((colour, index) => (
                  <path key={index} data-strand={index} stroke={colour} />
                ))}
              </g>

              {/* The drawn tube: a dim body, a soft halo and the strands themselves. */}
              <path
                data-follow
                data-drawn
                fill="none"
                stroke="#2e6bff"
                strokeWidth={36}
                strokeLinecap="round"
                opacity={0.07}
                pathLength={1}
                strokeDasharray={1}
              />
              <g fill="none" strokeWidth={5} opacity={0.08}>
                {STRANDS.map((colour, index) => (
                  <path key={index} data-strand={index} data-drawn stroke={colour} pathLength={1} strokeDasharray={1} />
                ))}
              </g>
              <g fill="none" strokeWidth={1.5}>
                {STRANDS.map((colour, index) => (
                  <path
                    key={index}
                    data-strand={index}
                    data-drawn
                    stroke={colour}
                    opacity={strandLight(index)}
                    pathLength={1}
                    strokeDasharray={1}
                  />
                ))}
              </g>

              {/* Beams of light running down each strand, as on the hero's lines. */}
              <g fill="none" strokeLinecap="round" mask="url(#job-route-lit)">
                {STRANDS.map((colour, index) => (
                  <g key={index} stroke={colour} style={pulse(index)}>
                    <path
                      data-strand={index}
                      className="route-pulse-halo"
                      strokeWidth={6}
                      opacity={0.35}
                      pathLength={1}
                    />
                    <path data-strand={index} className="route-pulse-core" strokeWidth={2} pathLength={1} />
                  </g>
                ))}
              </g>

              <g data-head opacity={0}>
                <circle r={18} fill="#f68a21" opacity={0.35} className="blur-[6px]" />
                <circle r={4} fill="#fff" />
              </g>
            </g>
          </svg>

          <ol data-testid="job-route-list" className="relative flex flex-col gap-20 lg:gap-0">
            {steps.map((step, index) => {
              const mark = shapes[index % shapes.length];
              const right = index % 2 === 0;

              return (
                <li
                  data-testid={`job-route-step-${index}`}
                  data-stop
                  key={step.lead}
                  style={{ '--mark': mark.colour } as CSSProperties}
                  className="group/stop grid grid-cols-[56px_1fr] gap-x-4 lg:grid-12 lg:min-h-[62svh] lg:items-center"
                >
                  <span
                    data-node
                    data-testid={`job-route-node-${index}`}
                    className={`grid size-14 place-items-center self-start lg:row-start-1 lg:size-24 lg:self-center ${
                      right ? 'lg:col-span-2 lg:col-start-5' : 'lg:col-span-2 lg:col-start-7'
                    } lg:justify-self-center`}
                  >
                    <svg
                      viewBox={mark.viewBox}
                      aria-hidden="true"
                      className="h-full max-w-full overflow-visible fill-[var(--mark)] stroke-[var(--mark)] [stroke-width:2] [&_*]:[vector-effect:non-scaling-stroke] transition-[fill,filter] duration-500 group-data-[state=active]/stop:drop-shadow-[0_0_14px_var(--mark)] group-data-[state=pending]/stop:fill-ink"
                    >
                      {mark.shape}
                    </svg>
                  </span>

                  <div
                    className={`max-w-[440px] transition-[opacity,translate] duration-700 ease-[var(--ease-out-soft)] group-data-[state=pending]/stop:translate-y-4 group-data-[state=pending]/stop:opacity-25 lg:row-start-1 lg:col-span-5 ${
                      right ? 'lg:col-start-8 lg:justify-self-start' : 'lg:col-start-1 lg:justify-self-end'
                    }`}
                  >
                    <p className="font-display tabular text-[length:var(--text-small)] text-[var(--mark)]">
                      {index + 1}.
                    </p>
                    <h3 className="font-heading mt-3 text-[length:var(--text-statement)] leading-tight font-semibold">
                      {step.lead}
                    </h3>
                    <p className="mt-3 leading-snug opacity-80">{step.body}</p>
                    <div
                      data-testid={`job-route-step-photo-${index}`}
                      className="relative mt-6 aspect-[4/3] overflow-hidden rounded-[18px] bg-navy"
                    >
                      <Photo id={step.photo} sizes="(min-width: 1024px) 440px, 80vw" />
                    </div>
                  </div>
                </li>
              );
            })}

            {/* The end of the line: the tube arrives at a lit point beside the one thing to do next. */}
            <li
              data-stop
              style={{ '--mark': '#f68a21' } as CSSProperties}
              className="group/stop grid grid-cols-[56px_1fr] items-center gap-x-4 pt-4 lg:flex lg:flex-col lg:items-center lg:gap-8 lg:pt-24"
            >
              <span data-node className="grid size-14 place-items-center lg:size-10">
                <span className="size-4 rounded-full bg-orange transition-[box-shadow] duration-500 group-data-[state=active]/stop:shadow-[0_0_0_8px_rgb(246_138_33/0.2),0_0_28px_6px_rgb(246_138_33/0.6)]" />
              </span>
              <Link
                data-testid="job-route-action"
                href={action.href}
                className={`${buttonClassName('accent')} justify-self-start transition-opacity duration-500 group-data-[state=pending]/stop:opacity-25`}
              >
                {action.label}
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
