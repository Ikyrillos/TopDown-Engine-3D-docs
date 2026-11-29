// Camera and Cinemachine scripts, for module 8.3. Engine names were checked against TopDown Engine
// 5.1, Cinemachine names against the installed Cinemachine 6.6.0 package. Purposes are this
// guide's wording. Checked by tests/scriptLists.test.mjs.
import type { ScriptRow } from './scriptRow';

const row = (name: string, what: string, how: string): ScriptRow => ({ name, what, how });

/** Camera scripts that come with TopDown Engine. */
export const engineCameraScripts: ScriptRow[] = [
  row('Cinemachine Camera Controller', 'Gives the camera your character to follow when the level starts, and sets the confiner box.', 'Add it to a Cinemachine Camera (module 8.1).'),
  row('Top Down Cinemachine Zone 3D', 'Switches to another camera while the player is inside a box or sphere.', 'Add it to an object with a collider (this module).'),
  row('Room', 'A room with its own camera and confiner, with events when the player enters or leaves.', 'Set Mode to Three D: it starts as Two D.'),
  row('Teleporter', 'Moves the player, and can move or switch the camera at the same time.', 'Set Camera Mode: Do Nothing, Teleport Camera or Cinemachine Priority.'),
  row('Weapon Aim 3D', 'Can pull the camera towards where you aim.', 'Tick Move Camera Target Towards Reticle (module 8.2).'),
  row('Character Rotate Camera', 'An ability that turns the camera around the character.', 'No starting key: bind Camera Rotation first.'),
  row('Cinemachine Axis Locker', 'Stops the camera moving on one or more axes, such as height.', 'On the camera: Add Extension, then tick Lock Y Axis.'),
  row('Cinemachine Brain Controller', 'Changes the default blend time while the game runs.', 'Add it to the Main Camera and send MMCinemachineBrainEvent.'),
  row('MM Cinemachine Camera Shaker', 'Shakes a Cinemachine camera for the Camera Shake feedback.', 'Needs Noise set on that camera (module 8.2).'),
  row('MM Cinemachine Zoom', 'Zooms a Cinemachine camera for the Camera Zoom feedback.', 'Add it to the Cinemachine Camera, same Channel as the feedback.'),
  row('MM Cinemachine Priority Listener', 'Lets a feedback change which camera wins.', 'Add it to each camera; use the Cinemachine Transition feedback.'),
  row('MMCameraEvent', 'The message that tells cameras to follow, stop, confine or refresh.', 'From code: MMCameraEvent.Trigger(MMCameraEventTypes.StopFollowing);'),
  row('Top Down Cinemachine Zone 2D', 'The 2D version of the zone.', '2D only, not covered.'),
  row('Multiplayer Camera Group Target', 'One camera that keeps all players in view.', 'Multiplayer, not covered.'),
  row('Multiplayer Split Camera Rig', 'Split screen.', 'Multiplayer, not covered.'),
];

/** Position Control: how a Cinemachine Camera moves. Choose one. */
export const positionControls: ScriptRow[] = [
  row('Position Composer', 'Keeps the target at a place on screen. Moves the camera, never turns it.', 'Best choice for top-down. Used on these pages.'),
  row('Follow', 'Stays at a fixed offset from the target.', 'Set Follow Offset, for example high and behind.'),
  row('Orbital Follow', 'Circles around the target.', 'For a camera the player can swing around.'),
  row('Third Person Follow', 'Sits over the shoulder.', 'For third-person games, not top-down.'),
  row('Hard Lock To Target', 'Sits exactly at the target.', 'For first person, or a camera rig you build yourself.'),
  row('Spline Dolly', 'Travels along a path you draw.', 'For intros and cut-scenes.'),
];

/** Rotation Control: where a Cinemachine Camera looks. Choose one, or none. */
export const rotationControls: ScriptRow[] = [
  row('None', 'Keeps the rotation you typed on the Transform.', 'Best choice for top-down.'),
  row('Rotation Composer', 'Turns to keep the target at a place on screen.', 'For a camera that stays put and watches.'),
  row('Hard Look At', 'Keeps the target in the exact centre.', 'For close shots.'),
  row('Pan Tilt', 'Turns from player input.', 'For first and third person.'),
  row('Rotate With Follow Target', 'Copies the target’s rotation.', 'Not for TopDown Engine characters: the top object never turns.'),
];

/** Extensions and extras that matter for a top-down game. */
export const cameraExtras: ScriptRow[] = [
  row('Basic Multi Channel Perlin', 'Adds shake or hand-held movement.', 'Set it in the Noise slot and pick a Noise Profile.'),
  row('Cinemachine Confiner 3D', 'Keeps the camera inside a volume.', 'Add Extension. Use a box, sphere, capsule or convex mesh collider.'),
  row('Cinemachine Deoccluder', 'Moves the camera when a wall hides the target.', 'Add Extension, and choose which layers count as walls.'),
  row('Cinemachine Decollider', 'Keeps the camera from sitting inside objects.', 'Add Extension.'),
  row('Cinemachine Group Framing', 'Zooms or moves to keep a whole group in view.', 'Use with a Cinemachine Target Group.'),
  row('Cinemachine Target Group', 'One followed point made from several objects.', 'Put it as the Tracking Target.'),
  row('Cinemachine Follow Zoom', 'Changes the lens so the target keeps the same size.', 'Add Extension.'),
  row('Cinemachine Impulse Source', 'Sends a shake from a place, such as an explosion.', 'The camera also needs a Cinemachine Impulse Listener extension.'),
];
