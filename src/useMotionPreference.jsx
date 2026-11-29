import {useState} from 'react';
import {readMotionPreference, saveMotionPreference, shouldReduceMotion} from './motion.mjs';

export default function useMotionPreference() {
  const [preference, setPreference] = useState(() => {
    try { return readMotionPreference(window.localStorage); }
    catch { return 'full'; }
  });

  function changePreference(value) {
    setPreference(value);
    try { saveMotionPreference(window.localStorage, value); }
    catch { /* Some managed browsers block access to localStorage itself. */ }
  }

  return {preference, reduced: shouldReduceMotion(preference), changePreference};
}
