import { Carousel, initCarousel } from 'pixelroot32-components-landing-page';
import { i18n } from '../i18n';

/**
 * Hero — `02 Hero` of the Tool Suite board.
 *
 * Composition is the source page's: centred display, centred deck capped at 672,
 * then the carousel. Geometry is the board's, at 1440 with an 88px fixed nav
 * (page y = the board's absolute y):
 *   h1 line box        184   (96 under the nav)
 *   deck line box      308   (a 124 origin offset - the h1's 82.08 line box = 42)
 *   window               468  (a 160 origin offset - the deck's 3 x 28.8 = 74)
 *   section bottom     1168  (124 under the window)
 * Measured off the export, not taken from the structure `y`/`h` pairs alone: the
 * h1's baseline lands on 253 and the deck's lines pitch at 29, which only holds
 * when a text box's `y` is its first line-box top and its `h` is an authored
 * selection height (the deck is 120 on the board and 86.4 in CSS).
 *
 * The window is the shared `Carousel`, which already draws its own `Window`
 * frame (DS / 08, DS / 12). The page used to wrap it in a second `border-4`
 * frame with an 8px grey offset; that wrapper is gone, so the section has one
 * frame, not two. `DS / 12` wins over this board for the frame's finish: 2px
 * `#888888` (the board draws 4), the 44px L3 chrome bar (the board draws none),
 * the footer that stacks the dots over the caption (the board puts them on one
 * row), and the `#888888` 10px caption (the board draws it `#FFDE00`).
 *
 * The slides are product screenshots, not 1:1 pixel art: 1732×934 and 1280×720
 * drawn at most 1012 CSS px wide inside the 1024 frame — 0.58× at 1x, 0.73× at
 * a 1.25 device ratio, 1.17× up at 2x. `pixel-art` (nearest-neighbour) drops
 * rows and columns when it downscales at a fractional ratio (handoff L18), so
 * the slides keep the browser's default filter instead of the component default.
 */
export function Hero(): string {
  return `<main class="pt-32 pb-16 lg:pt-[184px] lg:pb-[124px] relative overflow-hidden">
  <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10">
    <div class="absolute inset-0 bg-grid-pattern"></div>
  </div>

  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16 text-center">
    <h1 class="font-display font-bold text-5xl lg:text-[76px] mb-[42px] leading-[1.08]">
      ${i18n.t('hero.title')}
    </h1>

    <p class="max-w-2xl mx-auto text-lg text-text-muted mb-[74px] leading-[1.6]">
      ${i18n.t('hero.subtitle')}
    </p>

    <div class="relative mx-auto max-w-5xl">
      <!-- The shipped hero's halo: primary -> secondary -> retro under the plate, blurred. -->
      <div class="pointer-events-none absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-retro opacity-20 blur-xl" aria-hidden="true"></div>
      ${Carousel({
        id: 'hero-carousel',
        frame: 'bare',
        className: 'relative',
        slides: [
          { src: './assets/tilemap/tilemap-editor-orthogonal.webp', alt: i18n.t('hero.carousel.orthogonal') },
          { src: './assets/tilemap/tilemap-editor-isometric.webp', alt: i18n.t('hero.carousel.isometric') }
        ],
        imageClassName: 'h-auto',
        prevLabel: i18n.t('hero.carousel.prev'),
        nextLabel: i18n.t('hero.carousel.next')
      })}
    </div>
  </div>
</main>`;
}

export function initHero(container: HTMLElement): void {
  initCarousel(container);
}
