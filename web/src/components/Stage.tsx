import React, { createContext, useContext, useEffect, useState } from 'react';

// The whole game is designed on a 720px-tall "stage" which is scaled to fit
// ANY phone / tablet screen. UI is anchored to the edges, so wide phones
// (20:9) just get extra space on the sides - like Free Fire / PUBG.

export interface StageInfo { scale: number; width: number; height: number }
const Ctx = createContext<StageInfo>({ scale: 1, width: 1280, height: 720 });
export const useStage = () => useContext(Ctx);

const calc = (): StageInfo => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const scale = Math.min(h / 720, w / 1000);
  return { scale, width: w / scale, height: h / scale };
};

export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [info, setInfo] = useState<StageInfo>(calc());
  const [portrait, setPortrait] = useState(window.innerHeight > window.innerWidth);

  useEffect(() => {
    const on = () => {
      setInfo(calc());
      setPortrait(window.innerHeight > window.innerWidth);
    };
    window.addEventListener('resize', on);
    window.addEventListener('orientationchange', on);
    return () => {
      window.removeEventListener('resize', on);
      window.removeEventListener('orientationchange', on);
    };
  }, []);

  return (
    <Ctx.Provider value={info}>
      <div className="stage" style={{ width: info.width, height: info.height, transform: `scale(${info.scale})` }}>
        {children}
      </div>
      {portrait && (
        <div className="rotate-overlay">
          <div className="rotate-icon">📱</div>
          <div>Please rotate your phone</div>
          <small>Realms at War is played in landscape mode</small>
        </div>
      )}
    </Ctx.Provider>
  );
};
