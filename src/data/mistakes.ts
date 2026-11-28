// "Spot the mistake" examples. Each shows a setup with exactly ONE wrong value, placed after the
// module's correct steps. Only use mistakes whose effect was checked against the engine scripts.
// Rows carry no colour or note on purpose: nothing may point at the answer before the reader chooses.

export interface Row {
  component: string;
  name: string;
  value: string;
  /** Why this value is fine, or why it causes the symptom. */
  why: string;
  wrong?: true;
}

export interface Mistake {
  /** What the reader would see in Play mode. */
  symptom: string;
  rows: Row[];
}

export const mistakes: Record<string, Mistake[]> = {
  '1.4': [
    {
      symptom: 'Swings pass through the dummy and its health stays at 30.',
      rows: [
        { component: 'TargetDummy', name: 'Layer', value: 'Enemies', why: 'This is the layer your weapon targets.' },
        { component: 'Box Collider', name: 'Attached to', value: 'TargetDummy', why: 'The collider belongs on the root.' },
        { component: 'Health', name: 'Attached to', value: 'DummyModel (child)', wrong: true, why: 'The hit finds the root’s collider and looks for Health there. Move Health to TargetDummy.' },
        { component: 'Health', name: 'Initial Health', value: '30', why: 'Three hits of 10 will empty it.' },
      ],
    },
  ],
  '2.2': [
    {
      symptom: 'The first swing takes 10 health, but a quick second swing does nothing.',
      rows: [
        { component: 'Melee Weapon', name: 'Time Between Uses', value: '0.4', why: 'This allows the second swing after 0.4 seconds.' },
        { component: 'Melee Weapon', name: 'Active Duration', value: '0.2', why: 'The damage area has enough time to touch the dummy.' },
        { component: 'Melee Weapon', name: 'Max Damage Caused', value: '10', why: 'The first swing took exactly this much, as intended.' },
        { component: 'Melee Weapon', name: 'Invincibility Duration', value: '0.5', wrong: true, why: 'The dummy is still invincible when the next swing lands at 0.4 seconds. Use 0.3.' },
      ],
    },
  ],
  '2.3': [
    {
      symptom: 'Bullets drift slowly and vanish before they reach a dummy 8 units away.',
      rows: [
        { component: 'Projectile', name: 'Speed', value: '20', wrong: true, why: 'The engine moves Speed ÷ 10 units per second, so this is only 2. Use 300.' },
        { component: 'Projectile', name: 'Life Time', value: '2', why: 'Two seconds is plenty at the right speed.' },
        { component: 'Rigidbody', name: 'Is Kinematic', value: 'true', why: 'The bullet is moving, and this is the intended setting.' },
        { component: 'Damage On Touch', name: 'Invincibility Duration', value: '0.1', why: 'This affects damage, not how bullets fly.' },
      ],
    },
    {
      symptom: 'Hits work, but each missed bullet stays active and the pool keeps growing.',
      rows: [
        { component: 'MM Simple Object Pooler', name: 'Pool Can Expand', value: 'true', why: 'It explains why the pool can grow, but growing is only needed because bullets never come back.' },
        { component: 'Projectile', name: 'Speed', value: '300', why: 'Bullets fly as intended.' },
        { component: 'Projectile', name: 'Life Time', value: '0', wrong: true, why: 'Zero means never. A missed bullet has no way back to the pool. Use 2.' },
        { component: 'Health', name: 'Destroy On Death', value: 'true', why: 'This returns a bullet that hits something.' },
      ],
    },
  ],
  '3.4': [
    {
      symptom: 'The legs strafe correctly, but the arms never move when you fire.',
      rows: [
        { component: 'Animator parameter', name: 'Shoot', value: 'Bool', why: 'This is the type the engine’s own rifle demo uses.' },
        { component: 'Projectile Weapon', name: 'Single Use Animation Parameter', value: 'Fire', wrong: true, why: 'The weapon updates a parameter called Fire, so Shoot is never set. Type Shoot here.' },
        { component: 'UpperBody layer', name: 'Weight', value: '1', why: 'The layer is fully applied.' },
        { component: 'UpperBody layer', name: 'Blending', value: 'Override', why: 'This is how the arms replace the pose below.' },
      ],
    },
  ],
  '4.3': [
    {
      symptom: 'The rifle fires, but no gun appears in the hand and nothing is logged.',
      rows: [
        { component: 'Weapon Model', name: 'Target Model', value: 'Gun', why: 'This is the object the component shows and hides.' },
        { component: 'Weapon Model', name: 'Use IK', value: 'true', why: 'This controls the left hand, not whether the gun is shown.' },
        { component: 'Weapon IK', name: 'Attach Right Hand', value: 'false', why: 'The clip places the right hand, as intended.' },
        { component: 'Weapon Model', name: 'Weapon ID', value: 'RifleModel', wrong: true, why: 'The weapon is named BasicRifleWeapon, so this component is never matched. Use that text.' },
      ],
    },
  ],
  '4.1': [
    {
      symptom: 'The sword appears at the character’s root and keeps facing one way when you turn.',
      rows: [
        { component: 'Character Handle Weapon', name: 'Initial Weapon', value: 'BasicSwordWeapon', why: 'The sword does appear, so this is set correctly.' },
        { component: 'Character Handle Weapon', name: 'Weapon Attachment', value: 'None', wrong: true, why: 'With no hand socket, the weapon hangs on the logic root, which does not rotate. Assign WeaponAttachment.' },
        { component: 'Character Handle Weapon', name: 'Ability Permitted', value: 'true', why: 'The ability has to be allowed to work.' },
        { component: 'WeaponAttachment', name: 'Parent', value: 'Model', why: 'The hand socket belongs under the Model.' },
      ],
    },
  ],
  '5.1': [
    {
      symptom: 'The damage area appears over the dummy, but its health never changes.',
      rows: [
        { component: 'TargetDummy', name: 'Layer', value: 'Default', wrong: true, why: 'Default is not in the Target Layer Mask, so the hit is ignored. Set the layer to Enemies.' },
        { component: 'Melee Weapon', name: 'Target Layer Mask', value: 'Enemies', why: 'The weapon is aimed at the right layer.' },
        { component: 'Melee Weapon', name: 'Max Damage Caused', value: '10', why: 'Any value above zero would change health.' },
        { component: 'Health', name: 'Attached to', value: 'TargetDummy', why: 'It sits on the object with the collider.' },
      ],
    },
  ],
};
