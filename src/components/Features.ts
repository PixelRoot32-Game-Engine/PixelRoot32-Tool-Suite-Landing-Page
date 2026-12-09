/**
 * Features section (`04 Features`)
 *
 * Three tools in one row — tilemap, music, license — in the source page's order:
 * the suite is sold in that order and the third card is what the reader decides
 * on. The board draws a 368x120 media well plus a row of deco tiles inside each
 * card; the source passes a shared icon and the `Card` contract is title +
 * description + variant + icon, with no media slot. The source wins for content
 * (S2) and the wells are stale board detail, not a missing feature.
 *
 * Measures taken from `04-features.structure.json` (board 1440x720 at y 1990):
 * h2 at y 2086 is 96 below the section top (`py-24`); deck at y 2164; cards open
 * at y 2310, so the deck→grid gap is 2310 − (2164 + 54) = 92px. Cards sit at
 * x 64/512/960 and are 416 wide, so the gap between them is 32px. The 24px card
 * inset, the 6px accent strip and the 2px `#888888` border are `Card`'s own.
 */
import { i18n } from '../i18n';
import { Card, SectionHeader, icon } from 'pixelroot32-components-landing-page';

export function Features(): string {
  return `<section id="features" class="py-24 bg-surface/30 border-y-2 border-border-ui">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    <!-- The board keeps the display line and the deck left-aligned, so the header
         renders in the split layout with no action. The 92px bottom margin is the
         board's deck-to-grid gap, replacing the source's 64px (mb-16). The deck
         breaks after "PixelRoot32" on the board because its box is 860 wide; the
         component's max-w-2xl keeps it at two lines, a shorter first one. -->
    ${SectionHeader({
      title: i18n.t('features.title'),
      deck: i18n.t('features.subtitle'),
      layout: 'split',
      size: 'lg',
      className: 'mb-[92px]'
    })}

    <!-- auto-rows-fr so the three cards share one height, the board's 300px row;
         32px gaps on both axes (board x 64/512/960). No trailing margin: the
         board's bottom padding is the section's own 96px. -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-8">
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
