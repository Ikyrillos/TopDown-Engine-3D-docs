// What to download from Mixamo for each kind of weapon, shown by AnimationPicker.astro.
//
// Pack and clip names were checked against public listings of the Mixamo library on 2026-11-27,
// not against mixamo.com itself (it needs a login). Those listings are partial, so never state that
// a clip does not exist. `search` is for things whose exact name was not confirmed.
// Checked by tests/animations.test.mjs.

export interface Clip {
  /** Job the clip does in the Animator. */
  role: string;
  /** Exact Mixamo name, when confirmed. */
  name?: string;
  /** What to type in the Mixamo search box when no exact name was confirmed. */
  search?: string;
}

export interface AnimationSet {
  id: string;
  label: string;
  packs: string[];
  clips: Clip[];
  /** Value for Weapon Animation ID, read by the Animator as WeaponEquippedID. */
  animationId: number;
  /** Which hands IK should place on the gun. */
  ik: 'Left hand' | 'None';
  note: string;
}

export const animationSets: AnimationSet[] = [
  {
    id: 'rifle',
    label: 'Rifle or SMG',
    packs: ['Rifle 8-Way Locomotion Pack', 'Pro Rifle Pack'],
    clips: [
      { role: 'Stand and aim', name: 'Idle Aiming' },
      { role: 'Move in any direction', search: 'the walk and run clips inside the pack' },
      { role: 'Fire', name: 'Firing Rifle' },
      { role: 'Reload', name: 'Reloading' },
      { role: 'Draw (module 3.7)', search: 'draw' },
      { role: 'Put away (module 3.7)', search: 'holster, or put away' },
    ],
    animationId: 1,
    ik: 'Left hand',
    note: 'Take the aiming idle and every movement clip from one pack. Fire and reload come separately, so preview each beside the pack’s idle and check that the grip matches.',
  },
  {
    id: 'shotgun',
    label: 'Shotgun or other long gun',
    packs: ['Rifle 8-Way Locomotion Pack', 'Pro Rifle Pack'],
    clips: [
      { role: 'Stand and aim', name: 'Idle Aiming' },
      { role: 'Move in any direction', search: 'the walk and run clips inside the pack' },
      { role: 'Fire', search: 'shotgun, else Firing Rifle' },
      { role: 'Reload', search: 'shotgun reload, else Reloading' },
    ],
    animationId: 1,
    ik: 'Left hand',
    note: 'Reuse the rifle set and its ID. Seen from above, the gun model and the muzzle effect tell the player which gun it is.',
  },
  {
    id: 'pistol',
    label: 'Pistol',
    packs: ['Search “pistol” and choose the locomotion pack'],
    clips: [
      { role: 'Stand', name: 'Pistol Idle' },
      { role: 'Move', name: 'Pistol Walk' },
      { role: 'Run', name: 'Pistol Run' },
      { role: 'Move sideways', name: 'Pistol Strafe' },
      { role: 'Fire', search: 'pistol shooting' },
      { role: 'Reload', search: 'pistol reload' },
    ],
    animationId: 2,
    ik: 'None',
    note: 'Start without IK. Add the left hand later only if your clips hold the pistol with both hands and the hands visibly separate.',
  },
  {
    id: 'sword',
    label: 'Sword (this guide’s weapon)',
    packs: ['Pro Sword And Shield Pack', 'Lite Sword And Shield Pack'],
    clips: [
      { role: 'Move', search: 'the idle, walk and run clips inside the pack' },
      { role: 'Swing', name: 'Stable Sword Outward Slash' },
      { role: 'Another swing', name: 'Sword And Shield Slash' },
    ],
    animationId: 0,
    ik: 'None',
    note: 'Time the damage area to the swing with module 3.2.',
  },
  {
    id: 'greatsword',
    label: 'Two-handed sword',
    packs: ['Search “great sword”'],
    clips: [
      { role: 'Stand', name: 'Great Sword Idle' },
      { role: 'Move', name: 'Great Sword Walk' },
      { role: 'Swing', name: 'Great Sword Slash' },
    ],
    animationId: 3,
    ik: 'None',
    note: 'The clips already pose both hands. Fit the sword to the right hand and check the left hand before reaching for IK.',
  },
  {
    id: 'grenade',
    label: 'Grenade',
    packs: ['Single clips are enough'],
    clips: [
      { role: 'Throw', name: 'Toss Grenade' },
      { role: 'Other throw', name: 'Throw Grenade' },
    ],
    animationId: 4,
    ik: 'None',
    note: 'A throw is one upper-body clip, so it fits the upper-body layer from module 3.4.',
  },
  {
    id: 'unarmed',
    label: 'No weapon',
    packs: ['Search “locomotion” and choose a pack'],
    clips: [
      { role: 'Stand', search: 'idle' },
      { role: 'Move at Walk Speed 6', search: 'jog, or running' },
      { role: 'Move at Run Speed 16', search: 'sprint' },
      { role: 'Dash', search: 'roll' },
      { role: 'Die', search: 'dying' },
    ],
    animationId: -1,
    ik: 'None',
    note: 'With no weapon the engine writes -1. Module 3.5 builds the blend tree.',
  },
];
