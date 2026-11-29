export const motionStorageKey = 'variable-value.motion';

export function readMotionPreference(storage) {
  try {
    const value = storage.getItem(motionStorageKey);
    return value === 'reduced' ? 'reduced' : 'full';
  } catch {
    return 'full';
  }
}

export function saveMotionPreference(storage, preference) {
  try {
    storage.setItem(motionStorageKey, preference);
  } catch {
    // A blocked storage API must not prevent a classroom demonstration.
  }
}

export function shouldReduceMotion(preference) {
  // The classroom presentation plays by default on every operating system.
  // Only an explicit choice in this website switches off the demonstration.
  return preference === 'reduced';
}
