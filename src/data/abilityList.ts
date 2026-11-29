// Every ability that comes with TopDown Engine 5.1, for module 7.3. Names are the ones Add Component
// shows; keys are the starting keys in TopDownEngineInputActions. Purposes are this guide's wording.
// Checked by tests/scriptLists.test.mjs.
import type { ScriptRow } from './scriptRow';

const row = (name: string, what: string, how: string): ScriptRow => ({ name, what, how });

export const abilities: ScriptRow[] = [
  row('Character Movement', 'Walks the character.', 'W A S D. Change Walk Speed first.'),
  row('Character Orientation 3D', 'Turns the model to face where you move or aim.', 'Works by itself. Change Rotation Mode.'),
  row('Character Run', 'Runs faster while a key is held.', 'Left Shift. Change Run Speed.'),
  row('Character Dash 3D', 'A quick burst of movement.', 'F. Change Dash Distance.'),
  row('Character Damage Dash 3D', 'A dash that also hurts what it passes.', 'F. Put a Damage On Touch object in Target Damage On Touch.'),
  row('Character Jump 3D', 'Jumps.', 'Space. Change Jump Height.'),
  row('Character Crouch', 'Crouches or crawls, with a smaller collider.', 'C. Change Crawl Speed.'),
  row('Character Handle Weapon', 'Holds and uses a weapon.', 'E or left mouse to use, R to reload. Set Initial Weapon.'),
  row('Character Handle Secondary Weapon', 'A second weapon at the same time.', 'Right mouse or left Alt. Set Initial Weapon.'),
  row('Character Inventory', 'Connects the character to its inventories.', 'T switches weapon. Type the inventory names (module 6.1).'),
  row('Character Button Activation', 'Lets the character use buttons and zones in the level.', 'Space, inside such a zone. The zone needs its own component.'),
  row('Character Pause', 'Pauses the game.', 'Escape. Nothing to set at first.'),
  row('Character Time Control', 'Slows time.', 'K. Change Time Scale. Do not use it with the module 7.3 skill.'),
  row('Character Stun', 'Stops the character for a while.', 'No key. A Stun Zone does it, or call StunFor(seconds).'),
  row('Character Push 3D', 'Pushes Rigidbody objects.', 'Walk into them. Tick Allow Physics Interactions, then set Push Power.'),
  row('Character Persistence', 'Carries this character to the next level.', 'Works by itself on a level change. It writes no file.'),
  row('Character Pathfinder 3D', 'Walks around obstacles to a target.', 'Needs a baked NavMesh. Set Target.'),
  row('Character Pathfind To Mouse', 'Walks to where you click.', 'Mouse click. Needs Character Pathfinder 3D and a NavMesh.'),
  row('Character Grid Movement', 'Moves square by square.', 'Needs a Grid Manager. Use it instead of Character Movement, never both.'),
  row('Character Ship Movement', 'Moves like a ship: forward, back and turning.', 'W A S D. Use it instead of Character Movement. Change Maximum Speed.'),
  row('Character Direction Marker', 'Turns a marker to show where you move or aim.', 'Put your marker object in Direction Marker.'),
  row('Character Surface Sounds', 'Different footstep sounds on different ground.', 'Works by itself. Fill in Surfaces.'),
  row('Character Switch Model', 'Changes the visible model, keeping the same abilities.', 'P. Fill in Character Models.'),
  row('Character Swap', 'Lets you change which character you control.', 'Needs a Character Swap Manager in the scene.'),
  row('Character Ability NodeSwap', 'Swaps a whole set of abilities.', 'P. Fill in Additional Ability Nodes.'),
  row('Character Rotate Camera', 'Turns the camera around the character.', 'Made for Cinemachine cameras. No starting key: bind Camera Rotation in TopDownEngineInputActions first.'),
];

/** Abilities for 2D games, which this guide does not cover. */
export const abilities2D: ScriptRow[] = [
  row('Character Orientation 2D', 'Turns or flips a 2D character.', '2D only.'),
  row('Character Rotation 2D', 'Another way to turn a 2D character.', '2D only.'),
  row('Character Jump 2D', 'Jump for 2D.', '2D only.'),
  row('Character Dash 2D', 'Dash for 2D.', '2D only.'),
  row('Character Damage Dash 2D', 'A dash that hurts, for 2D.', '2D only.'),
  row('Character Fall Down Holes 2D', 'Falls into holes in a 2D level.', '2D only.'),
];

/** Things a skill script of your own can call. */
export const skillParts: ScriptRow[] = [
  row('_health.ReceiveHealth', 'Gives health back, up to the maximum.', '_health.ReceiveHealth(20f, gameObject);'),
  row('_health.DamageDisabled', 'Stops all damage, for a shield skill.', 'Call _health.DamageEnabled() later, or the shield never ends.'),
  row('_controller.Impact', 'Pushes the character, for a leap or knock-back.', '_controller.Impact(_model.transform.forward, 30f); — the top object never turns, the model does.'),
  row('ApplyMovementMultiplier', 'Faster or slower walking for some seconds.', '_characterMovement.ApplyMovementMultiplier(2f, 3f);'),
  row('_character.FindAbility', 'Finds another ability on the character.', '_character.FindAbility<CharacterStun>()'),
  row('StunFor', 'Stuns a character for some seconds.', 'Call it on that character’s Character Stun.'),
  row('PermitAbility', 'Locks or unlocks an ability.', 'PermitAbility(true);'),
  row('Instantiate', 'Creates a prefab, such as a blast or a wall.', 'Instantiate(prefab, transform.position, Quaternion.identity);'),
  row('PlayAbilityStartFeedbacks', 'Plays your effects.', 'Fill Ability Start Feedbacks in the Inspector.'),
];
