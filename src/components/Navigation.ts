import { i18n } from '../i18n';
import { Navigation as SharedNavigation, initNavigation as initSharedNavigation } from 'pixelroot32-components-landing-page';

/**
 * The releases repository — the same target the Download section links to.
 * Local to the header because the nav CTA is the second place that needs it.
 */
const githubReleasesUrl = 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Tool-Suite-Releases';

export function Navigation(): string {
  return SharedNavigation({
    // The identity is the bundled `DS / 14` suite lockup, so the image fallback is
    // left empty: `logoVariant` wins and `logoUrl` is never rendered.
    logoUrl: '',
    logoAlt: 'PixelRoot32 Logo',
    logoVariant: 'suite',
    chrome: 'landing',
    title: '',
    subtitle: '',
    links: [
      { label: i18n.t('nav.download'), href: '#download' },
      { label: i18n.t('nav.features'), href: '#features' },
      { label: i18n.t('nav.modules'), href: '#tabs' },
      { label: i18n.t('nav.pricing'), href: '#pricing' },
      // `outline` and `secondary` leave the link row and land beside the language
      // switcher as the two CTAs, in the board's order.
      { label: i18n.t('nav.github'), href: githubReleasesUrl, variant: 'outline' },
      { label: i18n.t('pricing.collector.buy_now'), href: '#pricing', variant: 'secondary' }
    ],
    i18n: i18n
  });
}

export const initNavigation = initSharedNavigation;
