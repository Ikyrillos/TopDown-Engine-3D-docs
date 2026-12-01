// Recall questions shown at the top of a module. Each one tests an EARLIER module, so the reader
// retrieves it from memory (and again later, spaced) instead of rereading it.
//
// Writing rules (checked by tests/recall.test.mjs):
//  - every option in a question has the same number of words and a similar length
//  - the right answer is not usually the longest one, and its position varies
//  - every option explains itself in one line
// Only ask about facts that were checked against the engine scripts.

export interface Option {
  text: string;
  why: string;
}

export interface Question {
  /** Module the question tests. */
  from: string;
  prompt: string;
  options: Option[];
  /** Index of the right option. */
  answer: number;
}

/** Where each tested module lives, so a wrong answer can send the reader back. */
export const moduleLinks: Record<string, string> = {
  '0.1': '/tde/start/test-scene/',
  '1.1': '/tde/character/root-and-model/',
  '1.2': '/tde/character/spawn/',
  '1.4': '/tde/character/dummy/',
  '2.1': '/tde/weapons/weapon-anatomy/',
  '2.2': '/tde/weapons/melee-weapon/',
  '3.1': '/tde/animation/animator-params/',
  '3.3': '/tde/animation/mixamo-animations/',
  '4.1': '/tde/equip/hand-socket/',
  '5.1': '/tde/damage/damage-on-touch/',
};

export const recall: Record<string, Question[]> = {
  '3.4': [
    {
      from: '3.1',
      prompt: 'How should Apply Root Motion be set for your character?',
      answer: 1,
      options: [
        { text: 'Always switched on', why: 'The clip would then move the visuals away from the collider.' },
        { text: 'Always switched off', why: 'The engine alone moves the character.' },
        { text: 'On while walking', why: 'Walking is moved by the controller, not by the clip.' },
      ],
    },
    {
      from: '3.3',
      prompt: 'Why take every clip for one weapon from one set?',
      answer: 2,
      options: [
        { text: 'Unity refuses mixed sets', why: 'Unity will happily blend any two Humanoid clips.' },
        { text: 'The licence demands it', why: 'The licence does not care which clips you combine.' },
        { text: 'Their grips then match', why: 'Different sets hold the weapon differently, so hands jump.' },
      ],
    },
  ],
  '4.3': [
    {
      from: '3.3',
      prompt: 'Which rig type must your character use for hand IK?',
      answer: 0,
      options: [
        { text: 'Humanoid with avatar', why: 'Unity supports hand IK only on Humanoid avatars.' },
        { text: 'Generic with skeleton', why: 'Generic rigs have no hand goals to move.' },
        { text: 'Legacy with clips', why: 'Legacy animation does not run an Animator at all.' },
      ],
    },
    {
      from: '4.1',
      prompt: 'Which object holds the weapon that Initial Weapon creates?',
      answer: 1,
      options: [
        { text: 'The root object', why: 'That only happens when Weapon Attachment is left empty.' },
        { text: 'The hand socket', why: 'The weapon is placed under WeaponAttachment.' },
        { text: 'The hand bone', why: 'Only the gun model you add in this module goes there.' },
      ],
    },
  ],
  '1.1': [
    {
      from: '0.1',
      prompt: 'Which component must the spawn point object carry?',
      answer: 0,
      options: [
        { text: 'A CheckPoint component', why: 'The Initial Spawn Point field only accepts a CheckPoint.' },
        { text: 'A Rigidbody component', why: 'A spawn point never moves, so it needs no physics body.' },
        { text: 'A Collider component', why: 'A collider alone cannot be assigned to the field.' },
      ],
    },
    {
      from: '0.1',
      prompt: 'Which manager creates the player when you press Play?',
      answer: 2,
      options: [
        { text: 'The Game Manager', why: 'It runs game state such as pausing, not spawning.' },
        { text: 'The Input Manager', why: 'It reads your controls but creates nothing.' },
        { text: 'The Level Manager', why: 'It instantiates Player Prefabs at the spawn point.' },
      ],
    },
  ],
  '1.2': [
    {
      from: '1.1',
      prompt: 'What turns when your character faces a new direction?',
      answer: 1,
      options: [
        { text: 'Only the root object', why: 'The logic root stays unrotated so movement stays simple.' },
        { text: 'Only the Model child', why: 'Character Orientation 3D rotates the Model.' },
        { text: 'Both of them together', why: 'Turning both would rotate your physics capsule too.' },
      ],
    },
    {
      from: '1.1',
      prompt: 'Which ability does AutoBuild leave out, so you add it yourself?',
      answer: 2,
      options: [
        { text: 'The walking ability', why: 'AutoBuild adds Character Movement.' },
        { text: 'The turning ability', why: 'AutoBuild adds Character Orientation 3D.' },
        { text: 'The weapons ability', why: 'Character Handle Weapon is not added automatically.' },
      ],
    },
  ],
  '1.4': [
    {
      from: '1.2',
      prompt: 'Where does the player prefab go so that it spawns?',
      answer: 0,
      options: [
        { text: 'In Player Prefabs', why: 'The Level Manager instantiates what is listed there.' },
        { text: 'In Scene Characters', why: 'That list is for characters already placed in the scene.' },
        { text: 'In Game Manager', why: 'The Game Manager has no slot you fill for this.' },
      ],
    },
    {
      from: '1.1',
      prompt: 'Which object should keep no collider of its own?',
      answer: 1,
      options: [
        { text: 'The root object', why: 'The root carries the Character Controller capsule.' },
        { text: 'The Model child', why: 'A second collider there fights the root capsule.' },
        { text: 'The ground plane', why: 'Without a ground collider you would fall through.' },
      ],
    },
  ],
  '2.2': [
    {
      from: '1.4',
      prompt: 'Where must the dummy’s Health component sit, relative to its collider?',
      answer: 2,
      options: [
        { text: 'On a child object', why: 'A hit finds the collider’s object and looks for Health there.' },
        { text: 'On a parent object', why: 'A parent’s Health is not found by a normal hit.' },
        { text: 'On the same object', why: 'The damage source reads Health from the object it touched.' },
      ],
    },
    {
      from: '1.4',
      prompt: 'The dummy has 30 health and a weapon deals 10. How many hits kill it?',
      answer: 1,
      options: [
        { text: 'Two', why: 'Two hits leave 10 health.' },
        { text: 'Three', why: '30 divided by 10 is 3.' },
        { text: 'Four', why: 'It is already gone after the third hit.' },
      ],
    },
  ],
  '4.1': [
    {
      from: '2.2',
      prompt: 'When can a melee swing hurt something?',
      answer: 0,
      options: [
        { text: 'During Active Duration', why: 'The damage area is only switched on for that window.' },
        { text: 'During Initial Delay', why: 'This is the wind-up, with the damage area still off.' },
        { text: 'Between two swings', why: 'The damage area is off between swings.' },
      ],
    },
    {
      from: '2.2',
      prompt: 'Why keep Invincibility Duration below Time Between Uses?',
      answer: 2,
      options: [
        { text: 'So swings start sooner', why: 'It does not change when a swing begins.' },
        { text: 'So swings reach further', why: 'Reach comes from Area Offset and Area Size.' },
        { text: 'So next swings count', why: 'Otherwise the target is still invincible when the next hit lands.' },
      ],
    },
  ],
  '5.1': [
    {
      from: '4.1',
      prompt: 'The sword stays at the character’s feet and never turns. Why?',
      answer: 0,
      options: [
        { text: 'The socket is unset', why: 'With no Weapon Attachment, the weapon hangs on the logic root.' },
        { text: 'The weapon is unset', why: 'Then no sword would appear at all.' },
        { text: 'The camera is unset', why: 'The camera has no effect on where a weapon is parented.' },
      ],
    },
    {
      from: '4.1',
      prompt: 'Which object should the hand socket be a child of?',
      answer: 2,
      options: [
        { text: 'The root object', why: 'The root does not rotate, so the sword would not turn.' },
        { text: 'The spawn point', why: 'The spawn point stays in the scene when the player walks off.' },
        { text: 'The Model child', why: 'The Model rotates, and the socket turns with it.' },
      ],
    },
  ],
  '5.3': [
    {
      from: '5.1',
      prompt: 'A swing passes through the dummy with no damage. What do you check first?',
      answer: 1,
      options: [
        { text: 'The weapon name', why: 'Names are labels and do not filter hits.' },
        { text: 'The layer mask', why: 'A target outside Target Layer Mask is ignored.' },
        { text: 'The attack speed', why: 'A slow weapon still does damage when it hits.' },
      ],
    },
    {
      from: '5.1',
      prompt: 'Which Invincibility Duration stops a 0.2 second swing hitting twice?',
      answer: 1,
      options: [
        { text: '0.1 seconds', why: 'It runs out while the swing is still active.' },
        { text: '0.3 seconds', why: 'It outlasts the swing and ends before the next one.' },
        { text: '0.0 seconds', why: 'The target could be hit again straight away.' },
      ],
    },
    {
      from: '1.4',
      prompt: 'Which layer should the dummy be on?',
      answer: 2,
      options: [
        { text: 'Player', why: 'Your weapon should never target this layer.' },
        { text: 'Ground', why: 'That layer is for the floor you walk on.' },
        { text: 'Enemies', why: 'It is the layer your Target Layer Mask names.' },
      ],
    },
  ],
  '2.3': [
    {
      from: '2.1',
      prompt: 'Where does a weapon prefab’s grip point belong?',
      answer: 1,
      options: [
        { text: 'At barrel tip', why: 'The hand would then hold the front of the weapon.' },
        { text: 'At local origin', why: 'The origin is what snaps into the hand socket.' },
        { text: 'At mesh center', why: 'The hand would pass through the middle of the weapon.' },
      ],
    },
    {
      from: '2.1',
      prompt: 'Which local axis should a weapon point along?',
      answer: 2,
      options: [
        { text: 'Plus X', why: 'That is to the side in this guide’s 3D setup.' },
        { text: 'Plus Y', why: 'That is straight up.' },
        { text: 'Plus Z', why: 'Z is forward, so hits and shots go where you face.' },
      ],
    },
  ],
};
