import { i18n } from '../i18n';
import { Card, icon } from 'pixelroot32-components-landing-page';

export function Features(): string {
  return `<section id="features" class="py-24 bg-surface/30 border-y-2 border-border-ui">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="mb-16">
      <h2 class="font-display font-bold text-3xl lg:text-5xl mb-4 tracking-tight">${i18n.t('features.title')}</h2>
      <p class="text-text-muted text-lg max-w-2xl">${i18n.t('features.subtitle')}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${Card({
        title: i18n.t('features.tilemap.title'),
        description: i18n.t('features.tilemap.description'),
        variant: 'primary',
        icon: icon('tilemap', 'w-6 h-6')
      })}

      ${Card({
        title: i18n.t('features.music.title'),
        description: i18n.t('features.music.description'),
        variant: 'secondary',
        icon: icon('note', 'w-6 h-6')
      })}

      ${Card({
        title: i18n.t('features.suite.title'),
        description: i18n.t('features.suite.description'),
        variant: 'retro',
        icon: icon('cartridge', 'w-6 h-6')
      })}
    </div>
  </div>
</section>`;
}
