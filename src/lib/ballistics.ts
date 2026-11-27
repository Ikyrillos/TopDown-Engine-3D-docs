// Small timing model behind the 2.3 firing range. It is a reading aid, not a physics engine:
// Unity quantises shots to frames and moves projectiles in fixed steps.

export interface ShotSettings {
  /** Value typed into Projectile → Speed. The engine moves Speed / 10 units per second. */
  speed: number;
  /** Projectile → Life Time in seconds. 0 means the bullet never expires. */
  lifeTime: number;
  /** Weapon → Time Between Uses in seconds. */
  interval: number;
  /** Bullet DamageOnTouch → Invincibility Duration in seconds. */
  invincibility: number;
  /** Whether the bullet removes itself when it hits something. */
  despawnOnHit: boolean;
  /** Distance from the muzzle to the dummy, in units. */
  distance: number;
}

export interface Shot {
  firedAt: number;
  /** Time the bullet reaches the dummy, or null if it expires first. */
  arrivesAt: number | null;
  damaged: boolean;
  /** Time the pool slot frees up. Infinity when it never does. */
  freedAt: number;
}

export interface Volley {
  unitsPerSecond: number;
  /** Infinity when Life Time is 0. */
  range: number;
  /** Distance moved in one physics step at Unity's default 0.02 s. */
  perStep: number;
  shots: Shot[];
  /** Number of shots it took to kill, or null if the dummy survived. */
  shotsToKill: number | null;
  wasted: number;
  peakInFlight: number;
}

export const DUMMY_HEALTH = 30;
export const DAMAGE_PER_HIT = 10;
export const MAX_SHOTS = 8;
export const PHYSICS_STEP = 0.02;
const EPSILON = 1e-9;

export function simulateVolley(s: ShotSettings): Volley {
  const unitsPerSecond = Math.max(0, s.speed) / 10;
  const life = s.lifeTime > 0 ? s.lifeTime : Infinity;
  const range = unitsPerSecond === 0 ? 0 : unitsPerSecond * life;
  const reaches = range + EPSILON >= s.distance;

  const shots: Shot[] = [];
  let health = DUMMY_HEALTH;
  let killedAt = Infinity;
  let invulnerableUntil = -Infinity;
  let shotsToKill: number | null = null;
  let wasted = 0;

  for (let index = 0; index < MAX_SHOTS; index++) {
    const firedAt = index * Math.max(0.01, s.interval);
    // The player stops firing once the dummy is gone.
    if (firedAt >= killedAt) break;

    const arrivesAt = reaches ? firedAt + s.distance / unitsPerSecond : null;
    const dummyThere = arrivesAt !== null && arrivesAt < killedAt;
    let damaged = false;

    if (dummyThere) {
      if (arrivesAt + EPSILON >= invulnerableUntil) {
        damaged = true;
        health -= DAMAGE_PER_HIT;
        invulnerableUntil = arrivesAt + s.invincibility;
        if (health <= 0) {
          killedAt = arrivesAt;
          shotsToKill = index + 1;
        }
      } else {
        wasted++;
      }
    }

    const freedAt = dummyThere && s.despawnOnHit ? arrivesAt : firedAt + life;
    shots.push({ firedAt, arrivesAt: dummyThere ? arrivesAt : null, damaged, freedAt });
  }

  const peakInFlight = shots.reduce(
    (peak, shot) =>
      Math.max(peak, shots.filter((o) => o.firedAt <= shot.firedAt && o.freedAt > shot.firedAt).length),
    0
  );

  return {
    unitsPerSecond,
    range,
    perStep: unitsPerSecond * PHYSICS_STEP,
    shots,
    shotsToKill,
    wasted,
    peakInFlight,
  };
}

/** Pool slots needed to hold every missed shot at a steady fire rate. */
export function poolNeeded(lifeTime: number, interval: number): number {
  if (lifeTime <= 0) return Infinity;
  return Math.ceil(lifeTime / Math.max(0.01, interval));
}
