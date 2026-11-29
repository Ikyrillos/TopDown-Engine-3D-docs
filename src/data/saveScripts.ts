// The scripts that save and load in TopDown Engine 5.1, for module 7.2. Purposes are this guide's
// wording, checked against the scripts. Checked by tests/scriptLists.test.mjs.
import type { ScriptRow } from './scriptRow';

const row = (name: string, what: string, how: string): ScriptRow => ({ name, what, how });

/** Scripts you add or call yourself. */
export const saveTools: ScriptRow[] = [
  row('MMSaveLoadManager', 'Writes an object to a file and reads it back.', 'Call it from code: Save, Load, SaveFileExists, DeleteSave, DeleteSaveFolder, DeleteAllSaveFiles.'),
  row('MM Persistence Manager', 'Remembers all MM Persistent objects, per scene, in one file.', 'One in the scene. It reacts to Save and Load.'),
  row('MM Persistent', 'Remembers one object’s position, rotation, size and on/off state.', 'Add it to the object, check its Guid, save the scene.'),
  row('MMPersistentBase', 'The base for saving your own data on an object.', 'Extend it and override OnSave and OnLoad. The Persistence Manager then handles your data.'),
  row('IMMPersistent', 'The rules any saved object must follow.', 'Use it when your class cannot extend MMPersistentBase.'),
  row('MM Save Load Manager Method', 'Chooses the file format.', 'Add it to an object and pick Json, Json Encrypted, Binary or Binary Encrypted.'),
  row('MMGameEvent', 'The message itself, such as Save or Load.', 'Send from code: MMGameEvent.Trigger("Save");'),
  row('MMGameEvent feedback', 'Sends a message with no code.', 'MMF Player → Events → MMGameEvent (Part 1).'),
  row('MM Game Event Listener', 'Runs Unity Events when a named message arrives.', 'Add it, type Save or Load in Event Name (it starts as Load), and add methods to On MM Game Event.'),
];

/** Engine parts that already save, or react to Save. */
export const saveUsers: ScriptRow[] = [
  row('Level Manager', 'Sends Load at level start, and Save when you go to another level.', 'Nothing to set. Call GotoLevel to change level.'),
  row('Inventory', 'Saves and loads its items.', 'Keep Persistent on.'),
  row('Weapon Ammo', 'Puts loaded bullets back into the inventory on Save, so they are not lost.', 'Keep Should Empty On Save on.'),
  row('Character Persistence', 'Keeps your character for the next level. Writes no file.', 'Add it to the character.'),
  row('MM Sound Manager settings', 'Saves sound volume settings.', 'Used by the Sound Manager’s settings file, or the MMSoundManager Save and Load feedback.'),
  row('Sound Manager (older)', 'Saves whether music and sound effects are on.', 'Happens when you switch music or sounds on or off.'),
  row('MMAchievementManager', 'Saves which achievements are unlocked.', 'Used with MM Achievement Rules.'),
];

/** Examples to read in your own copy of the engine. */
export const saveExamples: ScriptRow[] = [
  row('DeadlineProgressManager', 'A demo that saves finished levels, lives and collectibles.', 'Read it to learn how to save level progress.'),
  row('MMSaveLoadTestScene', 'A small test scene for saving.', 'In MMTools, Core, MMSaveLoad. Open it and try its buttons.'),
];

export const saveFormats: ScriptRow[] = [
  row('Json', 'Readable text. The starting format.', 'Good while you build the game.'),
  row('Json Encrypted', 'The same text, scrambled with a key.', 'Change the Encryption Key.'),
  row('Binary', 'The same data, stored as bytes instead of readable text.', 'Same rules as Json. Old binary save files cannot be read; delete them.'),
  row('Binary Encrypted', 'Binary, scrambled with a key.', 'Change the Encryption Key.'),
];
