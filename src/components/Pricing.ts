import { i18n } from '../i18n';
import { Field, Price, SectionHeader, Window, icon } from 'pixelroot32-components-landing-page';

/** 16px green glyph of `DS / 15`, the bullet of every feature row. */
const CHECK = icon('check', 'w-4 h-4 shrink-0 text-palette-green');

/** The seven rows of the collector window, in the order the page has always drawn them. */
const FEATURE_KEYS = [
  'pricing.collector.feat1',
  'pricing.collector.feat2',
  'pricing.collector.feat3',
  'pricing.collector.feat4',
  'pricing.collector.feat5',
  'pricing.collector.feat6',
  'pricing.collector.feat7'
];

/**
 * The live page emphasises three rows: the first white bold, the sixth in an accent and the
 * seventh white. The sixth is the one the owner asked for in the retro token, so it is yellow
 * here instead of the shipped `#CD2F50`.
 */
const ROW_EMPHASIS: Record<string, string> = {
  'pricing.collector.feat1': 'text-white font-bold',
  'pricing.collector.feat6': 'text-retro font-bold',
  'pricing.collector.feat7': 'text-white'
};

const featureList = () => `
  <ul class="grid grid-cols-1 gap-x-12 gap-y-4 text-sm text-text-muted md:grid-cols-2 lg:grid-cols-1">
    ${FEATURE_KEYS.map((key) => `
      <li class="flex items-start gap-2">
        ${CHECK}
        <span class="${ROW_EMPHASIS[key] || ''}">${i18n.t(key)}</span>
      </li>`).join('')}
  </ul>`;

/**
 * The PayPal block stays section-owned (S8): `#checkout-form`, `#email-input`,
 * `#email-error`, `#paypal-button-container`, `#paypal-overlay` and
 * `#checkout-result` are the hooks `src/services/checkout.ts` drives, and the SDK
 * renders the real buy button into the mount. `Field` owns the label and the box;
 * the `#email-error` line is a sibling because `Field` only draws its error
 * paragraph for a static `error` prop, which this runtime error is not.
 */
const checkoutBlock = () => `
  <div class="mt-auto w-full max-w-[750px] mx-auto pt-10">
    <div id="checkout-form">
      <div class="mb-4">
        ${Field({
          id: 'email-input',
          type: 'email',
          label: i18n.t('checkout.email_label'),
          placeholder: i18n.t('checkout.email_placeholder')
        })}
        <div id="email-error" class="mt-2 hidden font-mono text-[11px] text-primary"></div>
      </div>

      <div class="relative">
        <div id="paypal-button-container" class="min-h-[55px]"></div>
        <div id="paypal-overlay" class="absolute inset-0 z-10 cursor-pointer"></div>
      </div>
    </div>

    <!-- Result container (populated by src/services/checkout.ts) -->
    <div id="checkout-result"></div>
  </div>`;

export const Pricing = () => `
  <section id="pricing" class="py-24 bg-surface/30 border-y-2 border-border-ui">
    <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16 relative z-10">
      <div class="text-center">
        ${SectionHeader({ title: i18n.t('pricing.title'), size: 'lg' })}
        <div class="mt-4 max-w-4xl mx-auto bg-surface border-2 border-border-ui px-8 py-2">
          <p class="text-center font-mono text-xs leading-snug text-text-muted">
            ${i18n.t('pricing.engine_note')}
          </p>
        </div>
      </div>

      <div class="mt-[72px]">
        ${Window({
          title: i18n.t('pricing.collector.title'),
          dots: false,
          className: 'w-full max-w-5xl mx-auto',
          bodyClassName: 'p-8',
          children: `
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
              <!-- Left: the capture, then the price under it — the shipped page's distribution.
                   The image stays at full opacity: fading it re-rasterises the downscaled
                   screenshot and makes the grid lines shimmer. The dimming lives in an overlay. -->
              <div class="flex flex-col items-center lg:justify-center">
                <div class="relative w-full aspect-video overflow-hidden border-2 border-border-ui bg-background group">
                  <img
                    src="./assets/tilemap/tilemap-editor-orthogonal.webp"
                    alt="PixelRoot32 Tilemap Editor"
                    class="w-full h-full object-contain"
                  >
                  <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                  <div class="absolute bottom-4 left-4 bg-background/85 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-text-high">
                    Module 01: Tilemap Editor
                  </div>
                </div>

                <div class="mt-6">
                  ${Price({ amount: '$ 5.99', oldAmount: '$ 10.99', gapClassName: 'gap-2', className: 'flex justify-center' })}
                </div>
                <p class="mt-2 text-center font-pixel text-[10px] uppercase tracking-widest text-retro animate-pulse">
                  ${i18n.t('pricing.collector.price_sub')}
                </p>
              </div>

              <!-- Right: the seven rows, then the checkout -->
              <div class="flex flex-col">
                ${featureList()}
                ${checkoutBlock()}
              </div>
            </div>
          `
        })}
      </div>
    </div>
  </section>`;
