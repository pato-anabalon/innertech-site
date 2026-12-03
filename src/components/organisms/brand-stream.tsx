import Image from 'next/image';
import type { CSSProperties } from 'react';

import { LightField } from '@/components/organisms/light-field';
import logos from '@/data/brand-logos.json';

type BrandStreamProps = {
  heading: string;
  intro: string;
  // Brands we have no logo for, written out in the second row.
  names: string[];
};

// A logo's height, as a share of the row's height, chosen so every logo carries the same weight:
// wide wordmarks are set lower than square badges, and solid badges lower than thin letters.
const weight = (width: number, height: number, density: number) =>
  1 / Math.sqrt((width / height) * Math.min(1.4, Math.max(0.7, density / 0.4)));

// The brands as two rows travelling over the hero's band of light: the logos (one white silhouette
// each) right to left along the band, and the brands we have no logo for written out underneath,
// the other way. Pointing at a logo stops its row and shows the logo in its own colours on a white
// plate. With reduced motion the rows stand still and wrap.
export function BrandStream({ heading, intro, names }: BrandStreamProps) {
  const row = (copy: boolean) =>
    logos.map((logo, index) => (
      <li
        data-testid={copy ? undefined : `brand-stream-logo-${logo.slug}`}
        key={`${logo.slug}${copy ? '-copy' : ''}`}
        aria-hidden={copy || undefined}
        className={`group/logo relative grid shrink-0 place-items-center px-[clamp(24px,3.2vw,52px)] ${
          copy ? 'motion-reduce:hidden' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-[clamp(10px,1.4vw,24px)] -inset-y-4 scale-95 rounded-[16px] bg-white opacity-0 transition-[opacity,scale] duration-300 ease-[var(--ease-out-soft)] group-hover/logo:scale-100 group-hover/logo:opacity-100"
        />
        <Image
          src={`/brands-carousel/processed/${logo.slug}-mono.webp`}
          alt={copy ? '' : logo.name}
          width={logo.width}
          height={logo.height}
          unoptimized
          style={
            {
              '--weight': weight(logo.width, logo.height, logo.density),
              animationDelay: `${(index * 1.37) % 7}s`
            } as CSSProperties
          }
          className="relative h-[calc(var(--weight)*clamp(56px,6vw,84px))] w-auto animate-[logo-glint_7s_ease-in-out_infinite] opacity-75 transition-opacity duration-300 group-hover/logo:opacity-0"
        />
        <Image
          src={`/brands-carousel/processed/${logo.slug}-colour.webp`}
          alt=""
          aria-hidden="true"
          width={logo.width}
          height={logo.height}
          unoptimized
          style={{ '--weight': weight(logo.width, logo.height, logo.density) } as CSSProperties}
          className="absolute h-[calc(var(--weight)*clamp(56px,6vw,84px))] w-auto opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
        />
      </li>
    ));

  const words = (copy: boolean) =>
    names.map((name) => (
      <li
        key={`${name}${copy ? '-copy' : ''}`}
        aria-hidden={copy || undefined}
        className={`flex shrink-0 items-center gap-[clamp(20px,2.4vw,40px)] pr-[clamp(20px,2.4vw,40px)] ${
          copy ? 'motion-reduce:hidden' : ''
        }`}
      >
        {name}
        <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
      </li>
    ));

  return (
    <section
      data-testid="brand-stream"
      aria-labelledby="brands-heading"
      className="relative overflow-hidden bg-black text-paper"
    >
      <div className="scene-frame relative z-10 flex flex-col gap-6 pt-[var(--section-gap)] lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h2
          data-testid="brand-stream-heading"
          id="brands-heading"
          className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
        >
          {heading}
        </h2>
        <p data-testid="brand-stream-intro" data-text className="max-w-[40ch] text-[length:var(--text-lead)]">
          {intro}
        </p>
      </div>

      <div className="relative mt-8 pb-[calc(var(--section-gap)*0.6)] lg:mt-4">
        {/* The band of light the logos travel along. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[clamp(280px,40svh,420px)]">
          <LightField shape="rail" />
        </div>

        <div className="relative flex h-[clamp(280px,40svh,420px)] items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul
            data-testid="brand-stream-logos"
            aria-label={heading}
            className="marquee flex w-max items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-8"
          >
            {row(false)}
            {row(true)}
          </ul>
        </div>

        <div className="relative mt-2 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul
            data-testid="brand-stream-names"
            className="marquee marquee-reverse font-heading flex w-max text-[length:var(--text-statement)] font-semibold tracking-[-0.01em] text-paper/55 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2"
          >
            {words(false)}
            {words(true)}
          </ul>
        </div>
      </div>
    </section>
  );
}
