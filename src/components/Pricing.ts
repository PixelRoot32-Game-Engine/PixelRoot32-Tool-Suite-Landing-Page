import { i18n } from '../i18n';
import { icon } from 'pixelroot32-components-landing-page';

export const Pricing = () => {
  const check = `<span class="text-primary mt-1">${icon('check', 'w-3 h-3')}</span>`;

  return `
    <section id="pricing" class="py-24 bg-surface/30 border-y-2 border-border-ui">
      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center mb-8">
          <h2 class="font-display font-bold text-4xl md:text-5xl mb-4 tracking-tight">
            <span class="text-primary">${i18n.t('pricing.title')}</span>
          </h2>
          <div class="mt-8 max-w-2xl mx-auto">
            <div class="inline-block px-6 py-3 bg-surface border-2 border-border-ui">
              <p class="text-text-muted text-xs font-mono uppercase tracking-widest leading-relaxed">
                ${i18n.t('pricing.engine_note')}
              </p>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-center max-w-6xl mx-auto">
          <!-- Collector's Edition Window: one column on mobile, two on desktop -->
          <div class="w-full max-w-xl lg:max-w-5xl bg-panel border-2 border-black shadow-block-ink flex flex-col relative z-20">
            <!-- Window Header -->
            <div class="bg-chrome px-4 py-2 border-b-2 border-black flex justify-between items-center">
              <span class="text-white font-mono text-sm font-bold uppercase tracking-wider">${i18n.t('pricing.collector.title')}</span>
            </div>

            <!-- Window Content -->
            <div class="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 flex-grow bg-panel">

              <!-- Left: product shot + price -->
              <div class="flex flex-col items-center lg:justify-center">
                <!-- The image stays at full opacity: fading it re-rasterises the
                     downscaled screenshot and makes the grid lines shimmer.
                     The dimming lives in an overlay instead. -->
                <div class="w-full aspect-video bg-background border-2 border-black mb-6 flex items-center justify-center overflow-hidden group relative">
                  <img
                    src="./assets/tilemap/tilemap-editor-orthogonal.webp"
                    alt="PixelRoot32 Tilemap Editor"
                    class="w-full h-full object-contain"
                  >
                  <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                  <div class="absolute bottom-4 left-4 bg-background/85 px-2 py-1 text-text-high font-mono text-[10px] uppercase tracking-widest">
                    Module 01: Tilemap Editor
                  </div>
                </div>

                <div class="flex items-start gap-3 font-mono text-white">
                  <p class="font-black text-5xl tracking-tighter">$ 5<span class="text-lg tracking-normal">.99</span></p>
                  <p class="mt-1 text-2xl text-text-muted line-through decoration-2">$ 10.99</p>
                </div>

                <div class="text-retro font-mono text-xs uppercase tracking-[0.3em] mt-2">
                  ${i18n.t('pricing.collector.price_sub')}
                </div>
              </div>

              <!-- Right: features + checkout -->
              <div class="flex flex-col">
                <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-x-12 gap-y-4 w-full mb-8 font-mono text-sm text-text-muted">
                    <li class="flex items-start gap-3">
                      ${check}
                      <span class="text-white font-bold">${i18n.t('pricing.collector.feat1')}</span>
                    </li>
                    <li class="flex items-start gap-3">
                      ${check}
                      <span>${i18n.t('pricing.collector.feat2')}</span>
                    </li>
                    <li class="flex items-start gap-3">
                      ${check}
                      <span>${i18n.t('pricing.collector.feat3')}</span>
                    </li>
                    <li class="flex items-start gap-3">
                      ${check}
                      <span>${i18n.t('pricing.collector.feat4')}</span>
                    </li>
                    <li class="flex items-start gap-3">
                      ${check}
                      <span>${i18n.t('pricing.collector.feat5')}</span>
                    </li>
                    <li class="flex items-start gap-3">
                      ${check}
                      <span class="text-primary font-bold">${i18n.t('pricing.collector.feat6')}</span>
                    </li>
                    <li class="flex items-start gap-3">
                      ${check}
                      <span class="text-white">${i18n.t('pricing.collector.feat7')}</span>
                    </li>
                </ul>

                <div class="w-full mt-auto">
                  <div id="checkout-form">
                    <!-- Email Input Field -->
                    <div class="mb-4">
                      <label for="email-input" class="block text-white font-mono text-sm font-bold uppercase tracking-wider mb-2">
                        ${i18n.t('checkout.email_label')}
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        placeholder="${i18n.t('checkout.email_placeholder')}"
                        class="w-full px-4 py-3 bg-background border-2 border-border-ui text-white font-mono text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-primary transition-colors"
                      />
                      <div id="email-error" class="text-retro font-mono text-xs mt-1 hidden"></div>
                    </div>

                    <!-- PayPal Button Container -->
                    <div class="relative">
                      <div id="paypal-button-container" class="min-h-[55px]"></div>
                      <div id="paypal-overlay" class="absolute inset-0 z-10 cursor-pointer"></div>
                    </div>
                  </div>

                  <!-- Result Container (populated by checkout.js) -->
                  <div id="checkout-result"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};
