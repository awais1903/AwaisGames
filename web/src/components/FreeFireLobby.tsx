import React, { useCallback, useEffect, useState } from 'react';
import { Globe, Plus, Zap, RefreshCw } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { useRealmsAtWarStore } from '../state/useRealmsAtWarStore';
import { soundSynth } from '../game/audio/SoundSynth';

/* ------------------------------------------------------------------ */
/*  Multiplayer Lobby  (design stage = 1600 x 924, auto-scaled to fit) */
/* ------------------------------------------------------------------ */

const STAGE_W = 1600;
const STAGE_H = 924;

const GOLD = '#e0a030';
const GOLD_LIGHT = '#ffd37a';
const NAVY = '#0a0f2c';
const BLUE_SUB = '#3b9bff';
const GREEN = '#3ddc4b';
const FONT = "'Marcellus', 'Cormorant Garamond', 'Times New Roman', Georgia, serif";

type Art = 'mixed' | 'tree' | 'tank' | 'tree2' | 'tank2' | 'ruins';
type Tab = 'public' | 'custom' | 'friends';

interface Room {
  id: number;
  name: string;
  sub: string;
  players: number;
  max: number;
  mode: string;
  map: string;
  faction: string;
  art: Art;
  signal: number; // 1..4 bars
}

const ROOMS: Record<Tab, Room[]> = {
  public: [
    { id: 1, name: 'Epic Showdown', sub: 'Modern vs Fantasy', players: 8, max: 16, mode: 'Conquest', map: 'Lost Kingdom', faction: 'None', art: 'mixed', signal: 4 },
    { id: 2, name: "Dragon's Return", sub: 'Fantasy Only', players: 12, max: 16, mode: 'Survival', map: 'Dragon Spire', faction: 'Fantasy', art: 'tree', signal: 4 },
    { id: 3, name: 'Frontline Clash', sub: 'Modern Only', players: 10, max: 16, mode: 'Domination', map: 'Iron Frontier', faction: 'Modern', art: 'tank', signal: 4 },
    { id: 4, name: 'World Tree Defense', sub: 'Fantasy vs Modern', players: 6, max: 16, mode: 'Defense', map: 'Elder Grove', faction: 'None', art: 'tree2', signal: 3 },
    { id: 5, name: 'Last Stand', sub: 'Mixed', players: 14, max: 16, mode: 'Battle Royale', map: 'Ashen Ridge', faction: 'None', art: 'tank2', signal: 4 },
  ],
  custom: [
    { id: 11, name: 'Clan War Arena', sub: 'Modern vs Fantasy', players: 4, max: 8, mode: 'Conquest', map: 'Lost Kingdom', faction: 'None', art: 'mixed', signal: 4 },
    { id: 12, name: 'Mage Duel', sub: 'Fantasy Only', players: 2, max: 4, mode: 'Survival', map: 'Dragon Spire', faction: 'Fantasy', art: 'tree', signal: 3 },
    { id: 13, name: 'Tank Practice', sub: 'Modern Only', players: 3, max: 8, mode: 'Domination', map: 'Iron Frontier', faction: 'Modern', art: 'tank', signal: 4 },
  ],
  friends: [
    { id: 21, name: "Moiz's Room", sub: 'Mixed', players: 5, max: 16, mode: 'Conquest', map: 'Lost Kingdom', faction: 'None', art: 'ruins', signal: 4 },
    { id: 22, name: 'Night Raid', sub: 'Fantasy vs Modern', players: 7, max: 16, mode: 'Defense', map: 'Elder Grove', faction: 'None', art: 'tree2', signal: 2 },
  ],
};

const TABS: { key: Tab; label: string; x: number; w: number }[] = [
  { key: 'public', label: 'Public Matches', x: 62, w: 283 },
  { key: 'custom', label: 'Custom Rooms', x: 345, w: 280 },
  { key: 'friends', label: 'Friends', x: 625, w: 285 },
];

/* ----------------------------- helpers ----------------------------- */

const chamfer = (c: number) =>
  `polygon(${c}px 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% calc(100% - ${c}px), calc(100% - ${c}px) 100%, ${c}px 100%, 0 calc(100% - ${c}px), 0 ${c}px)`;

/** Gold framed, chamfered dark button (Join / Create Room / Quick Join / Refresh) */
const GoldButton: React.FC<{
  left: number;
  top: number;
  width: number;
  height: number;
  onClick?: () => void;
  c?: number;
  border?: number;
  glow?: number;
  children: React.ReactNode;
}> = ({ left, top, width, height, onClick, c = 10, border = 3, glow = 0.55, children }) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width,
      height,
      filter: `drop-shadow(0 0 7px rgba(255,150,30,${glow}))`,
    }}
  >
    <button
      onClick={onClick}
      className="rw-gold-btn"
      style={{
        width: '100%',
        height: '100%',
        padding: border,
        border: 'none',
        cursor: 'pointer',
        background: `linear-gradient(180deg, ${GOLD_LIGHT} 0%, ${GOLD} 45%, #a8661a 100%)`,
        clipPath: chamfer(c),
        display: 'block',
      }}
    >
      <span
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          background: 'linear-gradient(180deg, #1b1a2e 0%, #0b0c1c 100%)',
          clipPath: chamfer(Math.max(c - 2, 2)),
          color: '#fff',
          fontFamily: FONT,
        }}
      >
        {children}
      </span>
    </button>
  </div>
);

/** small gold L-shaped corner ornaments */
const Corners: React.FC<{ size?: number; color?: string; inset?: number }> = ({
  size = 22,
  color = GOLD,
  inset = 0,
}) => {
  const base: React.CSSProperties = { position: 'absolute', width: size, height: size, pointerEvents: 'none' };
  const line = `2px solid ${color}`;
  return (
    <>
      <span style={{ ...base, left: inset, top: inset, borderLeft: line, borderTop: line }} />
      <span style={{ ...base, right: inset, top: inset, borderRight: line, borderTop: line }} />
      <span style={{ ...base, left: inset, bottom: inset, borderLeft: line, borderBottom: line }} />
      <span style={{ ...base, right: inset, bottom: inset, borderRight: line, borderBottom: line }} />
    </>
  );
};

const SignalBars: React.FC<{ level: number }> = ({ level }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 36 }}>
    {[10, 16, 23, 31].map((h, i) => (
      <span
        key={i}
        style={{
          width: 6,
          height: h,
          borderRadius: 1,
          background: i < level ? `linear-gradient(180deg, #7dff5c, ${GREEN})` : 'rgba(120,140,170,0.35)',
          boxShadow: i < level ? '0 0 5px rgba(61,220,75,0.6)' : 'none',
        }}
      />
    ))}
  </div>
);

/* --------------------------- painted scenes ------------------------- */

const SKY: Record<Art, [string, string, string]> = {
  mixed: ['#2b5fd0', '#7c6bd6', '#f0b98a'],
  tree: ['#2a1760', '#6a3fc0', '#c27ad8'],
  tank: ['#3c78d8', '#9cc0ee', '#e8eef8'],
  tree2: ['#2a2a7a', '#8a5ac8', '#f59a5a'],
  tank2: ['#2f4fa8', '#7a6ac8', '#f0a070'],
  ruins: ['#34388f', '#8470cc', '#f0b890'],
};

const Castle: React.FC<{ x: number; s?: number; fill?: string; glow?: boolean }> = ({ x, s = 1, fill = '#17143a', glow = true }) => (
  <g transform={`translate(${x} 72) scale(${s})`}>
    <g fill={fill}>
      {[
        [-34, 8, 26],
        [-24, 7, 38],
        [-13, 9, 30],
        [-3, 10, 54],
        [8, 8, 34],
        [18, 9, 44],
        [28, 7, 28],
      ].map(([dx, w, h], i) => (
        <polygon key={i} points={`${dx},0 ${dx},${-h * 0.72} ${dx + w / 2},${-h} ${dx + w},${-h * 0.72} ${dx + w},0`} />
      ))}
      <rect x={-38} y={-10} width={72} height={10} />
    </g>
    {glow && (
      <g fill="#ffd27a" opacity={0.85}>
        <rect x={-1} y={-30} width={2} height={4} />
        <rect x={20} y={-22} width={2} height={4} />
        <rect x={-22} y={-18} width={2} height={3} />
        <rect x={10} y={-12} width={2} height={3} />
      </g>
    )}
  </g>
);

const Tree: React.FC<{ x: number; s?: number; c1: string; c2: string }> = ({ x, s = 1, c1, c2 }) => (
  <g transform={`translate(${x} 72) scale(${s})`}>
    <path d="M-5 0 Q-2 -14 -9 -30 L9 -30 Q2 -14 5 0Z" fill="#3a2a5a" />
    <circle cx={0} cy={-40} r={19} fill={c1} />
    <circle cx={-15} cy={-33} r={12} fill={c2} />
    <circle cx={15} cy={-33} r={12} fill={c2} />
    <circle cx={0} cy={-52} r={11} fill={c2} opacity={0.9} />
  </g>
);

const Tank: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => (
  <g transform={`translate(${x} 74) scale(${s})`}>
    <rect x={-24} y={-6} width={48} height={8} rx={4} fill="#262b22" />
    <rect x={-19} y={-15} width={38} height={10} rx={2} fill="#4b5240" />
    <rect x={-9} y={-23} width={21} height={9} rx={2} fill="#5a6249" />
    <rect x={10} y={-20} width={30} height={3.5} fill="#394030" />
  </g>
);

const Scene: React.FC<{ art: Art; uid: string; h?: number }> = ({ art, uid, h = 90 }) => {
  const [a, b, c] = SKY[art];
  return (
    <svg viewBox={`0 0 160 ${h}`} preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.6" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
        <linearGradient id={`gr-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3a52" />
          <stop offset="1" stopColor="#14142a" />
        </linearGradient>
        <radialGradient id={`gl-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height={h} fill={`url(#sky-${uid})`} />
      <g transform={`translate(0 ${h - 90})`}>
      <ellipse cx="40" cy="22" rx="30" ry="6" fill="#fff" opacity="0.15" />
      <ellipse cx="120" cy="14" rx="26" ry="5" fill="#fff" opacity="0.12" />
      <circle cx="80" cy="50" r="34" fill={`url(#gl-${uid})`} opacity="0.35" />
      <polygon points="0,70 22,46 42,62 70,38 100,64 126,44 160,66 160,90 0,90" fill="#2a2468" opacity="0.65" />

      {art === 'mixed' && (
        <>
          <Castle x={104} s={0.9} />
          <Tree x={46} s={0.6} c1="#37b6a2" c2="#2f8f8a" />
          <Tank x={30} s={0.8} />
        </>
      )}
      {art === 'tree' && (
        <>
          <Castle x={58} s={0.8} fill="#1a1040" />
          <Tree x={112} s={0.95} c1="#a45bf0" c2="#7a3fd0" />
        </>
      )}
      {art === 'tank' && (
        <>
          <Castle x={118} s={0.55} fill="#3c4a68" glow={false} />
          <Tank x={78} s={1.5} />
        </>
      )}
      {art === 'tree2' && (
        <>
          <Castle x={46} s={0.75} fill="#1c0f3c" />
          <Tree x={104} s={0.9} c1="#44c9a0" c2="#2f9a86" />
        </>
      )}
      {art === 'tank2' && (
        <>
          <Tree x={118} s={0.6} c1="#37b6a2" c2="#2f8f8a" />
          <Tank x={66} s={1.3} />
        </>
      )}
      {art === 'ruins' && (
        <>
          <Castle x={44} s={h > 90 ? 1.2 : 1.5} fill="#221c58" />
          <Castle x={124} s={h > 90 ? 0.9 : 1.1} fill="#2c2466" />
          <Castle x={88} s={0.5} fill="#3a3078" glow={false} />
          <polygon points="0,78 30,72 60,80 100,74 160,80 160,90 0,90" fill="#2a2548" />
        </>
      )}

      <rect y="70" width="160" height="20" fill={`url(#gr-${uid})`} opacity={art === 'ruins' ? 0.6 : 0.95} />
      </g>
    </svg>
  );
};

/* ------------------------------ component --------------------------- */

export const FreeFireLobby: React.FC = () => {
  const { setScreen } = useGameStore();

  const [scale, setScale] = useState(1);
  const [tab, setTab] = useState<Tab>('public');
  const [rooms, setRooms] = useState<Record<Tab, Room[]>>(ROOMS);
  const [selectedId, setSelectedId] = useState<number>(1);
  const [online, setOnline] = useState(2487);
  const [spin, setSpin] = useState(0);

  const list = rooms[tab];
  const selected = list.find((r) => r.id === selectedId) || list[0];

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth || 1600;
      const h = window.innerHeight || 924;
      const s = Math.min(w / STAGE_W, h / STAGE_H);
      setScale(s > 0.05 ? s : 1);
    };
    fit();
    window.addEventListener('resize', fit);
    const t = setTimeout(fit, 150);
    return () => {
      window.removeEventListener('resize', fit);
      clearTimeout(t);
    };
  }, []);

  const goBack = useCallback(() => {
    soundSynth.uiClick();
    useRealmsAtWarStore.getState().setScreen('MAIN_MENU');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goBack]);

  const startMatch = () => {
    soundSynth.levelUp();
    setScreen('PLAYING');
  };

  const changeTab = (t: Tab) => {
    soundSynth.uiClick();
    setTab(t);
    setSelectedId(rooms[t][0].id);
  };

  const selectRoom = (id: number) => {
    soundSynth.uiClick();
    setSelectedId(id);
  };

  const refresh = () => {
    soundSynth.uiClick();
    setSpin((s) => s + 360);
    setOnline(2300 + Math.floor(Math.random() * 400));
    setRooms((prev) => {
      const next = {} as Record<Tab, Room[]>;
      (Object.keys(prev) as Tab[]).forEach((k) => {
        next[k] = prev[k].map((r) => ({
          ...r,
          players: Math.max(1, Math.min(r.max - 1, r.players + Math.floor(Math.random() * 5) - 2)),
        }));
      });
      return next;
    });
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: '#050716',
        userSelect: 'none',
        fontFamily: FONT,
        color: '#f4f1ff',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Marcellus&display=swap');
        .rw-gold-btn { transition: filter .15s, transform .1s; }
        .rw-gold-btn:hover { filter: brightness(1.25); }
        .rw-gold-btn:active { transform: scale(0.97); }
        .rw-row { transition: background .15s; cursor: pointer; }
        .rw-row:hover { background: rgba(120,140,255,0.08) !important; }
        .rw-tab { transition: background .15s, color .15s; }
        .rw-tab:hover { color: #fff; }
      `}</style>

      {/* full-screen faded castle backdrop */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.55, filter: 'blur(2px) saturate(1.2)' }}>
        <Scene art="ruins" uid="bg" />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 78% 20%, rgba(120,60,220,0.45), transparent 55%), linear-gradient(90deg, rgba(5,8,26,0.92), rgba(18,14,60,0.78) 60%, rgba(50,22,100,0.7))',
        }}
      />

      {/* ============================ STAGE ============================ */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: STAGE_W,
          height: STAGE_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* outer frame */}
        <div
          style={{
            position: 'absolute',
            inset: 6,
            border: '2px solid rgba(176,140,255,0.45)',
            boxShadow: 'inset 0 0 60px rgba(90,50,200,0.35), 0 0 30px rgba(120,70,255,0.25)',
            background: 'linear-gradient(90deg, rgba(8,12,38,0.88) 0%, rgba(13,14,52,0.82) 62%, rgba(46,22,96,0.6) 100%)',
          }}
        >
          <Corners size={34} color={GOLD} inset={-3} />
        </div>

        {/* ---------- header ---------- */}
        <div
          style={{
            position: 'absolute',
            left: 145,
            top: 40,
            width: 1415,
            height: 72,
            background: 'linear-gradient(90deg, rgba(12,16,48,0.95), rgba(14,16,50,0.7))',
            borderTop: '2px solid rgba(224,160,48,0.5)',
            borderBottom: '2px solid rgba(224,160,48,0.25)',
          }}
        />
        <button
          onClick={goBack}
          title="Back to Main Menu (Esc)"
          style={{
            position: 'absolute',
            left: 34,
            top: 24,
            width: 104,
            height: 104,
            padding: 3,
            border: 'none',
            cursor: 'pointer',
            background: `linear-gradient(180deg, ${GOLD_LIGHT}, ${GOLD}, #8a5416)`,
            clipPath: 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)',
          }}
        >
          <span
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'radial-gradient(circle, #1a2060, #0a0d2e)',
              clipPath: 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)',
            }}
          >
            <Globe size={66} color="#fff" strokeWidth={2} />
          </span>
        </button>
        <div
          style={{
            position: 'absolute',
            left: 172,
            top: 40,
            height: 72,
            display: 'flex',
            alignItems: 'center',
            fontSize: 48,
            letterSpacing: '0.01em',
            textShadow: '0 2px 8px rgba(0,0,0,0.7)',
          }}
        >
          Multiplayer Lobby
        </div>
        <div
          style={{
            position: 'absolute',
            left: 1290,
            top: 46,
            width: 270,
            height: 62,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            fontSize: 33,
            background: 'rgba(8,10,34,0.85)',
            borderLeft: '2px solid rgba(224,160,48,0.4)',
          }}
        >
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              background: '#2dff3a',
              boxShadow: '0 0 12px #2dff3a',
            }}
          />
          Online: {online}
        </div>

        {/* ---------- tabs ---------- */}
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              className="rw-tab"
              onClick={() => changeTab(t.key)}
              style={{
                position: 'absolute',
                left: t.x,
                top: 148,
                width: t.w,
                height: 64,
                border: 'none',
                borderBottom: active ? `3px solid ${GOLD}` : '3px solid rgba(255,255,255,0.05)',
                borderRight: '1px solid rgba(255,255,255,0.06)',
                background: active
                  ? 'linear-gradient(180deg, rgba(60,56,110,0.9), rgba(30,32,78,0.9))'
                  : 'linear-gradient(180deg, rgba(14,18,48,0.85), rgba(8,10,30,0.85))',
                color: active ? '#fff' : '#d6d3ee',
                fontFamily: FONT,
                fontSize: 35,
                cursor: 'pointer',
                boxShadow: active ? `0 8px 18px -8px ${GOLD}` : 'none',
                clipPath: t.key === 'public' ? 'polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)' : undefined,
              }}
            >
              {t.label}
            </button>
          );
        })}

        {/* ---------- room list ---------- */}
        <div
          style={{
            position: 'absolute',
            left: 40,
            top: 240,
            width: 970,
            height: 532,
            background: 'linear-gradient(180deg, rgba(8,12,38,0.92), rgba(6,9,30,0.92))',
            border: '1px solid rgba(224,160,48,0.3)',
            boxShadow: 'inset 0 0 30px rgba(0,0,0,0.5)',
          }}
        >
          {list.map((r, i) => {
            const isSel = r.id === selected.id;
            return (
              <div
                key={r.id}
                className="rw-row"
                onClick={() => selectRoom(r.id)}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 4 + i * 106,
                  height: 104,
                  background: isSel ? 'rgba(255,200,90,0.07)' : 'transparent',
                  borderBottom: '1px solid rgba(160,170,230,0.18)',
                  boxShadow: isSel ? `inset 3px 0 0 ${GOLD}` : 'none',
                }}
              >
                {/* thumbnail */}
                <div
                  style={{
                    position: 'absolute',
                    left: 8,
                    top: 5,
                    width: 160,
                    height: 90,
                    border: '2px solid rgba(190,160,255,0.55)',
                    boxShadow: '0 0 10px rgba(110,80,220,0.5)',
                    overflow: 'hidden',
                  }}
                >
                  <Scene art={r.art} uid={`t${r.id}`} />
                </div>

                <div style={{ position: 'absolute', left: 197, top: 14, fontSize: 31, lineHeight: 1.1, whiteSpace: 'nowrap' }}>{r.name}</div>
                <div style={{ position: 'absolute', left: 197, top: 52, fontSize: 24, color: BLUE_SUB, whiteSpace: 'nowrap' }}>{r.sub}</div>

                <div style={{ position: 'absolute', left: 422, top: 22, width: 150, textAlign: 'center', fontSize: 31 }}>
                  {r.players} / {r.max}
                </div>

                <div style={{ position: 'absolute', left: 571, top: 22, fontSize: 28, color: '#e4e0f8', whiteSpace: 'nowrap' }}>{r.mode}</div>
                <div
                  style={{
                    position: 'absolute',
                    left: 571,
                    top: 66,
                    width: 145,
                    height: 2,
                    background: 'linear-gradient(90deg, rgba(190,200,255,0.5), rgba(190,200,255,0.05))',
                  }}
                />

                <div style={{ position: 'absolute', left: 730, top: 24 }}>
                  <SignalBars level={r.signal} />
                </div>
              </div>
            );
          })}

          {/* join buttons (kept outside the clickable rows so clicks never bubble) */}
          {list.map((r, i) => (
            <GoldButton
              key={r.id}
              left={798}
              top={4 + i * 106 + 17}
              width={148}
              height={62}
              c={10}
              onClick={() => {
                setSelectedId(r.id);
                startMatch();
              }}
            >
              <span style={{ fontSize: 33 }}>Join</span>
            </GoldButton>
          ))}
        </div>

        {/* ---------- bottom buttons ---------- */}
        <GoldButton
          left={42}
          top={796}
          width={394}
          height={78}
          c={14}
          border={2}
          glow={0.25}
          onClick={() => {
            soundSynth.uiClick();
            useRealmsAtWarStore.getState().setScreen('FREE_BATTLE_SETUP');
          }}
        >
          <Plus size={54} color="#ffc533" strokeWidth={4} />
          <span style={{ fontSize: 36 }}>Create Room</span>
        </GoldButton>

        <GoldButton left={490} top={796} width={336} height={78} c={14} border={2} glow={0.25} onClick={startMatch}>
          <Zap size={50} color="#ffc533" fill="#ffc533" strokeWidth={1.5} />
          <span style={{ fontSize: 36 }}>Quick Join</span>
        </GoldButton>

        <GoldButton left={873} top={796} width={112} height={78} c={14} border={2} glow={0.25} onClick={refresh}>
          <RefreshCw
            size={46}
            color="#fff"
            strokeWidth={2.5}
            style={{ transform: `rotate(${spin}deg)`, transition: 'transform .6s ease' }}
          />
        </GoldButton>

        {/* ---------- right: preview ---------- */}
        <div
          style={{
            position: 'absolute',
            left: 1068,
            top: 143,
            width: 500,
            height: 365,
            border: `2px solid ${GOLD}`,
            boxShadow: '0 0 18px rgba(224,160,48,0.3), inset 0 0 0 4px rgba(10,10,30,0.8)',
            padding: 5,
            background: '#0a0b24',
          }}
        >
          <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
            <Scene art="ruins" uid="prev" h={117} />
          </div>
          <Corners size={26} color={GOLD_LIGHT} inset={-4} />
        </div>

        {/* ---------- right: room info ---------- */}
        <div
          style={{
            position: 'absolute',
            left: 1068,
            top: 515,
            width: 500,
            height: 310,
            border: '2px solid rgba(224,160,48,0.55)',
            borderTop: '2px solid rgba(224,160,48,0.25)',
            background: 'linear-gradient(180deg, rgba(10,12,38,0.94), rgba(14,12,46,0.9))',
          }}
        >
          <Corners size={22} color={GOLD} inset={-3} />
          <div style={{ position: 'absolute', left: 28, top: 14, fontSize: 38 }}>Room Info</div>
          <div
            style={{
              position: 'absolute',
              left: 28,
              right: 28,
              top: 68,
              height: 2,
              background: 'linear-gradient(90deg, rgba(224,160,48,0.6), rgba(224,160,48,0.05))',
            }}
          />
          {[
            ['Map:', selected.map],
            ['Mode:', selected.mode],
            ['Players:', `${selected.players} / ${selected.max}`],
            ['Faction Limit:', selected.faction],
          ].map(([k, v], i) => (
            <React.Fragment key={k}>
              <div style={{ position: 'absolute', left: 42, top: 90 + i * 45, fontSize: 26, color: '#ece9fb' }}>{k}</div>
              <div style={{ position: 'absolute', left: 202, top: 90 + i * 45, fontSize: 27, color: '#ece9fb' }}>{v}</div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FreeFireLobby;
