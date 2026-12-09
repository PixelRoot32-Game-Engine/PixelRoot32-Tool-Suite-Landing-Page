import { i18n, type Language } from '../i18n';

/**
 * Cell geometry read from the `01 Nav` board: a 28x28 box with a 4px gap between
 * the two, 10px mono bold label, retro fill for the current language and the card
 * surface for the other one. The border is the design system's `#888888`; the board
 * draws `#b3b3b3`, which is a text-only tone and not sanctioned as a border.
 */
const cellBase =
  'inline-flex h-7 w-7 items-center justify-center border-2 text-[10px] font-mono font-bold uppercase transition-colors';
const cellActive = 'border-border-ui bg-retro text-black';
const cellIdle = 'border-border-ui bg-surface text-text-muted hover:text-text-high';

function mountSwitcher(switcherContainer: Element): void {
  const currentLang = i18n.getLanguage();
  // The visible `EN` / `ES` is the accessible name, so no extra label is invented:
  // the switcher carries no i18n key and the board only draws the two codes.
  const cell = (lang: Language): string => {
    const isActive = currentLang === lang;
    return `
      <button
        type="button"
        data-lang="${lang}"
        aria-pressed="${isActive ? 'true' : 'false'}"
        class="${cellBase} ${isActive ? cellActive : cellIdle}"
      >
        ${lang.toUpperCase()}
      </button>
    `;
  };

  switcherContainer.innerHTML = `
    <div class="flex items-center gap-1">
      ${cell('en')}
      ${cell('es')}
    </div>
  `;

  switcherContainer.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang') as Language;
      i18n.setLanguage(lang);
      window.dispatchEvent(new CustomEvent('languageChanged'));
    });
  });
}

/**
 * Initialize language switcher in all mount points (desktop header + mobile drawer).
 */
export function initLanguageSwitcher(container: HTMLElement = document.body): void {
  const switcherContainers = container.querySelectorAll(
    '[data-language-switcher], #language-switcher-container, #language-switcher-container-mobile'
  );
  if (switcherContainers.length === 0) return;

  const seen = new Set<Element>();
  switcherContainers.forEach((el) => {
    if (seen.has(el)) return;
    seen.add(el);
    mountSwitcher(el);
  });
}
