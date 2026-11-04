import React, { useEffect } from 'react';

/** Intro: logo fades in on black (like a studio splash). Tap to skip. */
export const Splash: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="screen splash" onClick={onDone}>
      <img className="splash-logo" src="./assets/logo.png" alt="Realms at War" />
      <div className="splash-tag">TWO WORLDS. ONE WAR.</div>
      <div className="splash-skip">Tap to skip</div>
    </div>
  );
};
