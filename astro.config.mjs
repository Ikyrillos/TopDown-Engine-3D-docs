// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Marks the eight modules on the shortest path to a first hit (dot styled in custom.css).
const firstHit = { class: 'tde-first-hit', title: 'On the shortest path to a first hit' };

export default defineConfig({
  integrations: [
    starlight({
      title: 'TDE 3D Unofficial Guide',
      description:
        'Unofficial modular build guide for TopDown Engine 3D — go from an empty Unity scene to equipping weapons and dealing damage.',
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
        {
          label: 'Overview',
          items: [
            { label: 'Overview and learning map', slug: 'index' },
          ],
        },
        {
          label: '0 · Start Here',
          items: [
            { label: '0.1 Minimal 3D Test Scene', slug: 'start/test-scene', attrs: firstHit },
            { label: '0.2 Project Versions & Layers', slug: 'start/project-setup' },
          ],
        },
        {
          label: '1 · Character',
          items: [
            { label: '1.1 Logic Root & Model Child', slug: 'character/root-and-model', attrs: firstHit },
            { label: '1.2 Spawning via LevelManager', slug: 'character/spawn', attrs: firstHit },
            { label: '1.3 Movement & Abilities', slug: 'character/abilities' },
            { label: '1.4 Target Dummy with Health', slug: 'character/dummy', attrs: firstHit },
          ],
        },
        {
          label: '2 · Weapons',
          items: [
            { label: '2.1 Weapon Anatomy', slug: 'weapons/weapon-anatomy' },
            { label: '2.2 Melee Weapon Setup', slug: 'weapons/melee-weapon', attrs: firstHit },
            { label: '2.3 Projectile Weapons', slug: 'weapons/projectile-weapon' },
            { label: '2.4 Pistol', slug: 'weapons/pistol' },
            { label: '2.5 Assault Rifle', slug: 'weapons/assault-rifle' },
            { label: '2.6 Submachine Gun (SMG)', slug: 'weapons/smg' },
            { label: '2.7 Light Machine Gun (LMG)', slug: 'weapons/lmg' },
            { label: '2.8 Shotgun', slug: 'weapons/shotgun' },
            { label: '2.9 Sniper Rifle', slug: 'weapons/sniper-rifle' },
            { label: '2.10 Rocket Launcher', slug: 'weapons/rocket-launcher' },
            { label: '2.11 Grenade Launcher', slug: 'weapons/grenade-launcher' },
            { label: '2.12 Crosshair', slug: 'weapons/crosshair' },
          ],
        },
        {
          label: '3 · Animation',
          items: [
            { label: '3.0 Animation Basics', slug: 'animation/basics' },
            { label: '3.1 Animator Parameters & Overrides', slug: 'animation/animator-params' },
            { label: '3.2 Attack Timing & Calculator', slug: 'animation/attack-timing' },
            { label: '3.3 Choosing Mixamo Animations', slug: 'animation/mixamo-animations' },
            { label: '3.4 Aimed Movement & Layers', slug: 'animation/aimed-movement' },
            { label: '3.5 Movement & a Clean Animator', slug: 'animation/movement' },
            { label: '3.6 Holding & Aiming', slug: 'animation/holding-and-aiming' },
            { label: '3.7 Put Away & Draw', slug: 'animation/put-away-and-draw' },
          ],
        },
        {
          label: '4 · Equip & Grip',
          items: [
            { label: '4.1 Hand Socket & Grip Offset', slug: 'equip/hand-socket', attrs: firstHit },
            { label: '4.2 Runtime Equip & Switching', slug: 'equip/switching' },
            { label: '4.3 Two-Hand IK for Long Guns', slug: 'equip/two-hand-ik' },
          ],
        },
        {
          label: '5 · Damage',
          items: [
            { label: '5.1 Damage On Touch & Layer Masks', slug: 'damage/damage-on-touch', attrs: firstHit },
            { label: '5.2 Health Reactions & Death', slug: 'damage/health-reactions' },
            { label: '5.3 First Hit Integration Check', slug: 'damage/first-hit-check', attrs: firstHit },
          ],
        },
        {
          label: '6 · Inventory',
          items: [
            { label: '6.1 Inventory Engine & Item Assets', slug: 'inventory/inventory-setup' },
            { label: '6.2 Item Pickers & Auto-Equip', slug: 'inventory/pickers-and-equip' },
          ],
        },
        {
          label: '7 · Feel, Saving & Skills',
          items: [
            { label: '7.1 Feedbacks (Feel)', slug: 'systems/feedbacks' },
            { label: '7.2 Save & Load', slug: 'systems/save-and-load' },
            { label: '7.3 Build Your Own Skill', slug: 'systems/custom-skill' },
          ],
        },
        {
          label: '8 · Camera & Cinemachine',
          items: [
            { label: '8.1 Camera Concepts & Follow', slug: 'camera/concepts-and-follow' },
            { label: '8.2 Framing & Feel', slug: 'camera/framing-and-feel' },
            { label: '8.3 Zones, Confiner & Turned Camera', slug: 'camera/zones-and-isometric' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Glossary', slug: 'reference/glossary' },
            { label: 'Values sheet', slug: 'reference/values' },
            { label: 'Animation helpers', slug: 'reference/animation-helpers' },
          ],
        },
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    }),
  ],
});
