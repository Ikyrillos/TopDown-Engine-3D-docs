// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// TDE pages used to sit at the top of the site. These keep old bookmarks and shared links working.
// Only pages that existed before the move belong here; new pages do not need an entry.
const pagesBeforeMove = [
  'start/test-scene',
  'start/project-setup',
  'character/root-and-model',
  'character/spawn',
  'character/abilities',
  'character/dummy',
  'weapons/weapon-anatomy',
  'weapons/melee-weapon',
  'weapons/projectile-weapon',
  'weapons/pistol',
  'weapons/assault-rifle',
  'weapons/smg',
  'weapons/lmg',
  'weapons/shotgun',
  'weapons/sniper-rifle',
  'weapons/rocket-launcher',
  'weapons/grenade-launcher',
  'weapons/crosshair',
  'animation/basics',
  'animation/animator-params',
  'animation/attack-timing',
  'animation/mixamo-animations',
  'animation/aimed-movement',
  'animation/movement',
  'animation/holding-and-aiming',
  'animation/put-away-and-draw',
  'equip/hand-socket',
  'equip/switching',
  'equip/two-hand-ik',
  'damage/damage-on-touch',
  'damage/health-reactions',
  'damage/first-hit-check',
  'inventory/inventory-setup',
  'inventory/pickers-and-equip',
  'systems/feedbacks',
  'systems/save-and-load',
  'systems/custom-skill',
  'camera/concepts-and-follow',
  'camera/framing-and-feel',
  'camera/zones-and-isometric',
  'reference/glossary',
  'reference/values',
  'reference/animation-helpers',
];

// Marks the eight modules on the shortest path to a first hit (dot styled in custom.css).
const firstHit = { class: 'tde-first-hit', title: 'On the shortest path to a first hit' };

export default defineConfig({
  redirects: Object.fromEntries(pagesBeforeMove.map((page) => [`/${page}`, `/tde/${page}/`])),
  integrations: [
    starlight({
      title: 'Unofficial Package Guides',
      description: 'Unofficial, plain-English build guides for game development packages.',
      customCss: [
        '@fontsource/ibm-plex-sans/400.css',
        '@fontsource/ibm-plex-sans/600.css',
        '@fontsource/ibm-plex-sans/700.css',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/700.css',
        './src/styles/custom.css',
      ],
      // Each page ends with its own "next module" card, so the built-in pager would compete with it.
      pagination: false,
      components: {
        Footer: './src/components/SiteFooter.astro',
      },
      sidebar: [
        { label: 'All packages', link: '/' },
        {
          label: 'TopDown Engine 3D',
          items: [
            { label: 'Overview and learning map', slug: 'tde' },
          ],
        },
        {
          label: '0 · Start Here',
          items: [
            { label: '0.1 Minimal 3D Test Scene', slug: 'tde/start/test-scene', attrs: firstHit },
            { label: '0.2 Project Versions & Layers', slug: 'tde/start/project-setup' },
          ],
        },
        {
          label: '1 · Character',
          items: [
            { label: '1.1 Logic Root & Model Child', slug: 'tde/character/root-and-model', attrs: firstHit },
            { label: '1.2 Spawning via LevelManager', slug: 'tde/character/spawn', attrs: firstHit },
            { label: '1.3 Movement & Abilities', slug: 'tde/character/abilities' },
            { label: '1.4 Target Dummy with Health', slug: 'tde/character/dummy', attrs: firstHit },
          ],
        },
        {
          label: '2 · Weapons',
          items: [
            { label: '2.1 Weapon Anatomy', slug: 'tde/weapons/weapon-anatomy' },
            { label: '2.2 Melee Weapon Setup', slug: 'tde/weapons/melee-weapon', attrs: firstHit },
            { label: '2.3 Projectile Weapons', slug: 'tde/weapons/projectile-weapon' },
            { label: '2.4 Pistol', slug: 'tde/weapons/pistol' },
            { label: '2.5 Assault Rifle', slug: 'tde/weapons/assault-rifle' },
            { label: '2.6 Submachine Gun (SMG)', slug: 'tde/weapons/smg' },
            { label: '2.7 Light Machine Gun (LMG)', slug: 'tde/weapons/lmg' },
            { label: '2.8 Shotgun', slug: 'tde/weapons/shotgun' },
            { label: '2.9 Sniper Rifle', slug: 'tde/weapons/sniper-rifle' },
            { label: '2.10 Rocket Launcher', slug: 'tde/weapons/rocket-launcher' },
            { label: '2.11 Grenade Launcher', slug: 'tde/weapons/grenade-launcher' },
            { label: '2.12 Crosshair', slug: 'tde/weapons/crosshair' },
          ],
        },
        {
          label: '3 · Animation',
          items: [
            { label: '3.0 Animation Basics', slug: 'tde/animation/basics' },
            { label: '3.1 Animator Parameters & Overrides', slug: 'tde/animation/animator-params' },
            { label: '3.2 Attack Timing & Calculator', slug: 'tde/animation/attack-timing' },
            { label: '3.3 Choosing Mixamo Animations', slug: 'tde/animation/mixamo-animations' },
            { label: '3.4 Aimed Movement & Layers', slug: 'tde/animation/aimed-movement' },
            { label: '3.5 Movement & a Clean Animator', slug: 'tde/animation/movement' },
            { label: '3.6 Holding & Aiming', slug: 'tde/animation/holding-and-aiming' },
            { label: '3.7 Put Away & Draw', slug: 'tde/animation/put-away-and-draw' },
          ],
        },
        {
          label: '4 · Equip & Grip',
          items: [
            { label: '4.1 Hand Socket & Grip Offset', slug: 'tde/equip/hand-socket', attrs: firstHit },
            { label: '4.2 Runtime Equip & Switching', slug: 'tde/equip/switching' },
            { label: '4.3 Two-Hand IK for Long Guns', slug: 'tde/equip/two-hand-ik' },
          ],
        },
        {
          label: '5 · Damage',
          items: [
            { label: '5.1 Damage On Touch & Layer Masks', slug: 'tde/damage/damage-on-touch', attrs: firstHit },
            { label: '5.2 Health Reactions & Death', slug: 'tde/damage/health-reactions' },
            { label: '5.3 First Hit Integration Check', slug: 'tde/damage/first-hit-check', attrs: firstHit },
          ],
        },
        {
          label: '6 · Inventory',
          items: [
            { label: '6.1 Inventory Engine & Item Assets', slug: 'tde/inventory/inventory-setup' },
            { label: '6.2 Item Pickers & Auto-Equip', slug: 'tde/inventory/pickers-and-equip' },
          ],
        },
        {
          label: '7 · Feel, Saving & Skills',
          items: [
            { label: '7.1 Feedbacks (Feel)', slug: 'tde/systems/feedbacks' },
            { label: '7.2 Save & Load', slug: 'tde/systems/save-and-load' },
            { label: '7.3 Build Your Own Skill', slug: 'tde/systems/custom-skill' },
          ],
        },
        {
          label: '8 · Camera & Cinemachine',
          items: [
            { label: '8.1 Camera Concepts & Follow', slug: 'tde/camera/concepts-and-follow' },
            { label: '8.2 Framing & Feel', slug: 'tde/camera/framing-and-feel' },
            { label: '8.3 Zones, Confiner & Turned Camera', slug: 'tde/camera/zones-and-isometric' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Glossary', slug: 'tde/reference/glossary' },
            { label: 'Values sheet', slug: 'tde/reference/values' },
            { label: 'Animation helpers', slug: 'tde/reference/animation-helpers' },
          ],
        },
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    }),
  ],
});
