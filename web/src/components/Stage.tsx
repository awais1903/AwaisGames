import React, { createContext, useContext, useEffect, useState } from 'react';

export interface StageInfo {
  scale: number;
  width: number;
  height: number;
}

const Ctx = createContext<StageInfo>({ scale: 1, width: 1280, height: 720 });
export const useStage = () => useContext(Ctx);

const getDimensions = (): StageInfo => {
  const w = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1280;
  const h = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 720;
  const scale = Math.max(0.2, Math.min(h / 720, w / 1000));
  return {
    scale,
    width: Math.round(w / scale),
    height: Math.round(h / scale),
  };
};

export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [info, setInfo] = useState<StageInfo>(getDimensions);

  useEffect(() => {
    const handleResize = () => {
      setInfo(getDimensions());
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    // Extra checks after frame paint
    const t1 = setTimeout(handleResize, 100);
    const t2 = setTimeout(handleResize, 500);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <Ctx.Provider value={info}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          background: '#040614',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </Ctx.Provider>
  );
};
