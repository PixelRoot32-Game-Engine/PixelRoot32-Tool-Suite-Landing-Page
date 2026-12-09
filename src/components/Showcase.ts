import { i18n } from '../i18n';
import { Tabs, icon } from 'pixelroot32-components-landing-page';

// Tab glyphs: `Tabs` forces its tab icons to 14px (h-3.5 w-3.5).
const tilemapIcon = icon('layout-grid', 'h-3.5 w-3.5');
const musicIcon = icon('music', 'h-3.5 w-3.5');

// Spec-well glyphs: `Tabs` forces the well icon to 24px (h-6 w-6).
const tileIcon = icon('arrows-maximize', 'h-6 w-6');
const mapIcon = icon('map', 'h-6 w-6');
const layersIcon = icon('stack-2', 'h-6 w-6');
const colorIcon = icon('palette', 'h-6 w-6');

type ModuleStatus = 'available' | 'coming-soon';
type ColorVariant = 'primary' | 'secondary' | 'retro';

interface ModuleFeature {
  titleKey: string;
  descriptionKey: string;
  image: string;
}

interface ModuleSpec {
  labelKey: string;
  icon: string;
}

interface ModuleTab {
  id: string;
  titleKey: string;
  subtitleKey?: string;
  icon: string;
  color: ColorVariant;
  status: ModuleStatus;
  features: ModuleFeature[];
  specs: ModuleSpec[];
}

const modules: ModuleTab[] = [
  {
    id: 'tilemap',
    titleKey: 'showcase.module.tilemap.title',
    subtitleKey: 'showcase.module.tilemap.subtitle',
    icon: tilemapIcon,
    color: 'primary',
    status: 'available',
    features: [
      {
        titleKey: 'showcase.editor.title',
        descriptionKey: 'showcase.editor.description',
        image: './assets/tilemap/main-canvas-section.webp'
      },
      {
        titleKey: 'showcase.tileset.title',
        descriptionKey: 'showcase.tileset.description',
        image: './assets/tilemap/tileset-section.webp'
      },
      {
        titleKey: 'showcase.layers.title',
        descriptionKey: 'showcase.layers.description',
        image: './assets/tilemap/layers-section.webp'
      },
      {
        titleKey: 'showcase.scenes.title',
        descriptionKey: 'showcase.scenes.description',
        image: './assets/tilemap/scenes-section.webp'
      },
      {
        titleKey: 'showcase.animation.title',
        descriptionKey: 'showcase.animation.description',
        image: './assets/tilemap/animation-panel.webp'
      },
      {
        titleKey: 'showcase.export.title',
        descriptionKey: 'showcase.export.description',
        image: './assets/tilemap/export-settings.webp'
      },
      {
        titleKey: 'showcase.rooms.title',
        descriptionKey: 'showcase.rooms.description',
        image: './assets/tilemap/rooms-section.webp'
      },
      {
        titleKey: 'showcase.isometric.title',
        descriptionKey: 'showcase.isometric.description',
        image: './assets/tilemap/isometric-section.webp'
      }
    ],
    specs: [
      { labelKey: 'specs.tile_size', icon: tileIcon },
      { labelKey: 'specs.map_dim', icon: mapIcon },
      { labelKey: 'specs.layers', icon: layersIcon },
      { labelKey: 'specs.color', icon: colorIcon }
    ]
  },
  {
    id: 'music',
    titleKey: 'showcase.module.music.title',
    subtitleKey: 'showcase.module.music.subtitle',
    icon: musicIcon,
    color: 'secondary',
    status: 'coming-soon',
    features: [],
    specs: []
  }
];

export function Showcase(): string {
  return Tabs({
    tabs: modules,
    defaultTabId: 'tilemap',
    i18n,
    translations: {
      showcaseTitle: i18n.t('showcase.title'),
      specsTitle: i18n.t('specs.title'),
      comingSoon: i18n.t('showcase.module.coming_soon')
    }
  });
}