import { i18n } from '../i18n';
import { Button, Chip, SectionHeader, Window } from 'pixelroot32-components-landing-page';

const githubReleasesUrl = 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Tool-Suite-Releases/releases';

/** `DS / 15`: brand marks stay the vendor-filled SVGs; `currentColor` lets the palette tint them. */
const windowsIcon = `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>`;

const macosIcon = `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.98 1.09-3.11-1.06.05-2.31.74-3.04 1.61-.67.81-1.24 2.04-1.08 3.13 1.19.09 2.37-.79 3.03-1.63"/></svg>`;

/** The Tux mark carries its own vendor fills: it is artwork, not a tinted mono glyph. */
const linuxIcon = `<svg class="w-6 h-6" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#202124" stroke="#d9d9d9" stroke-width=".45" d="M12 1.5c-3.1 0-4.55 2.67-4.55 5.7 0 1.15-.3 2.07-.9 3.02-1.11 1.75-2.3 3.62-2.3 6.05 0 1.4.72 2.5 2 3.03 1.18.5 2.65.35 4.08-.3.58.35 1.12.52 1.67.52s1.1-.17 1.67-.52c1.43.65 2.9.8 4.08.3 1.28-.53 2-1.63 2-3.03 0-2.43-1.19-4.3-2.3-6.05-.6-.95-.9-1.87-.9-3.02 0-3.03-1.45-5.7-4.55-5.7Z"/>
  <ellipse cx="12" cy="13.35" rx="4.15" ry="5.1" fill="#f4f4f4"/>
  <ellipse cx="10.35" cy="6.25" rx="1.22" ry="1.55" fill="#f4f4f4"/>
  <ellipse cx="13.65" cy="6.25" rx="1.22" ry="1.55" fill="#f4f4f4"/>
  <circle cx="10.65" cy="6.15" r=".47" fill="#202124"/>
  <circle cx="13.35" cy="6.15" r=".47" fill="#202124"/>
  <path fill="#f6a800" d="m12 6.85 2.05 1.35L12 9.35 9.95 8.2 12 6.85Z"/>
  <path fill="#f6a800" d="M10.3 18.35c-.92.18-2.62.82-3.3 1.55-.47.5-.08 1.1.62 1.05l3.88-.3-.18-1.55-1.02-.75Zm3.4 0c.92.18 2.62.82 3.3 1.55.47.5.08 1.1-.62 1.05l-3.88-.3.18-1.55 1.02-.75Z"/>
</svg>`;

/** The GitHub mark is the same vendor-filled octocat `DS / 15` keeps in its brand row. */
const githubIcon = `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;

/**
 * Version pill stays section-owned (S8): `initVersionDisplay` rewrites its text through
 * `#download-version`, and neither `Tag` nor `Badge` can host an id. It carries the DS / 07
 * mark finish — L1 fill, 2px `#888888`, secondary label, mono 700 uppercase, radius 0 —
 * and the same 208x28 geometry the Engine page ships.
 */
/**
 * Version tag: the shared `Chip` in its `version` tone, with the live dot the shipped page
 * draws. `labelId` keeps the `#download-version` hook on the label span, so
 * `initVersionDisplay` rewrites the number without dropping the dot.
 */
const versionPill = () => Chip({
  label: i18n.t('download.version'),
  tone: 'version',
  dot: true,
  labelId: 'download-version',
  className: 'mb-4'
});

export function Download(): string {
  return `
    <section id="download" class="py-24 bg-surface/30 border-y-2 border-border-ui relative overflow-hidden">
      <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div class="mx-auto w-full max-w-[832px]">
          <!-- Header: version pill, display, deck -->
          <div class="text-center mb-10">
            ${versionPill()}
            ${SectionHeader({
              title: i18n.t('download.title'),
              deck: i18n.t('download.subtitle'),
              size: 'lg'
            })}
          </div>

          <!-- Single download card: DS / 08 window, chrome bar over the platform row -->
          ${Window({
            title: i18n.t('download.available_os'),
            titleClassName: 'uppercase tracking-wider',
            dots: false,
            className: 'mb-5',
            bodyClassName: 'p-8',
            children: `
              <!-- Platform marks: vendor-filled SVG, tinted with the palette tones the board draws -->
              <div class="flex items-center justify-center gap-8 mb-8">
                <div class="flex flex-col items-center gap-2 text-palette-blue">
                  ${windowsIcon}
                  <span class="font-mono text-xs text-text-muted">Windows</span>
                </div>
                <div class="w-px h-12 bg-chrome"></div>
                <div class="flex flex-col items-center gap-2 text-text-muted">
                  ${macosIcon}
                  <span class="font-mono text-xs text-text-muted">macOS</span>
                </div>
                <div class="w-px h-12 bg-chrome"></div>
                <div class="flex flex-col items-center gap-2 text-secondary">
                  ${linuxIcon}
                  <span class="font-mono text-xs text-text-muted">Linux</span>
                </div>
              </div>

              <!-- Description -->
              <p class="text-center text-text-muted font-mono text-sm mb-8 leading-relaxed">
                ${i18n.t('download.description')}
              </p>

              <!-- Releases CTA: the shared Button, secondary variant, keeps the board's orange
                   fill with black text (6.76:1). The board's white label on that fill measures
                   3.06:1 and fails AA. -->
              ${Button({
                label: `${githubIcon}${i18n.t('download.cta_github')}`,
                variant: 'secondary',
                href: githubReleasesUrl,
                target: '_blank',
                className: 'w-full h-[52px] text-xs! gap-3'
              })}
            `
          })}

          <!-- Note -->
          <p class="text-center text-border-ui font-mono text-[11px] uppercase tracking-widest mb-4">
            ${i18n.t('download.note')}
          </p>

          <!-- License disclaimer: its own "View pricing" <a> lives inside the i18n string -->
          <p class="text-center text-text-muted font-mono text-xs max-w-2xl mx-auto leading-relaxed">
            ${i18n.t('download.license_note')}
          </p>
        </div>
      </div>
    </section>
  `;
}
