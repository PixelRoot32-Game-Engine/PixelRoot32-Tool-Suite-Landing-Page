import { i18n } from '../i18n';
import { Footer as SharedFooter } from 'pixelroot32-components-landing-page';

/**
 * `07 Footer` board (1440x240, y 5734).
 *
 * `layout: 'landing'` supplies the board's finish: the 1px `#333333` rule on the
 * 1312px container, the 183x48 lockup at the left with `footer.text` under it, and
 * the right block with the `PixelRoot32.org` link over the copyright.
 *
 * The board carries a second, bottom-left mono line repeating `footer.text` in
 * uppercase. The Engine page removed that duplicate (handoff §4, session 3), so it
 * is not rendered here either: `footer.text` appears once, under the lockup.
 */
export function Footer(): string {
  return SharedFooter({
    // `logoVariant` wins over `logoUrl`, and the prop stays required in the
    // contract, so it ships empty instead of pointing at a raster.
    logoUrl: '',
    logoAlt: 'PixelRoot32 Logo',
    logoVariant: 'suite',
    layout: 'landing',
    title: '',
    socialLinks: [
      { label: 'PixelRoot32.org', href: 'https://pixelroot32.org' }
    ],
    footerText: i18n.t('footer.text'),
    copyrightText: i18n.t('footer.copyright'),
    i18n: i18n
  });
}
