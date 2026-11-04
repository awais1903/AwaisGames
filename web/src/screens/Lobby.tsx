import React, { useEffect, useState } from 'react';
import { CharacterStage } from '../components/CharacterStage';
import { BEGINNER_BUNDLE, Profile, profileStore, useProfile } from '../state/profile';
import { playClaim, playClick, playConfirm, sfx } from '../game/sfx';

const MODES = ['Campaign', 'Free Battle', 'Custom Battle'];
const BANNERS = [
  { img: './assets/banner1.jpg', title: 'Realms at War', sub: 'Two Worlds. One War.' },
  { img: './assets/banner2.jpg', title: 'Progression & Equipment', sub: 'Earn. Discover. Evolve.' },
  { img: './assets/banner3.jpg', title: 'Choose Your Side', sub: 'Modern vs Fantasy' },
];

type ModalName = null | 'character' | 'settings';

const IconBtn: React.FC<{ icon: string; label: string; onClick: () => void; badge?: boolean }> = ({ icon, label, onClick, badge }) => (
  <button className="ibtn" onClick={() => { playClick(); onClick(); }}>
    <span className="ibtn-box">
      <span className="ibtn-icon">{icon}</span>
      {badge && <i className="dot" />}
    </span>
    <span className="ibtn-label">{label}</span>
  </button>
);

const Pill: React.FC<{ icon: string; value: number; onPlus: () => void; color: string }> = ({ icon, value, onPlus, color }) => (
  <div className="pill">
    <span className="pill-icon" style={{ color }}>{icon}</span>
    <span className="pill-val">{value.toLocaleString()}</span>
    <button className="pill-plus" onClick={() => { playClick(); onPlus(); }}>+</button>
  </div>
);

const LobbyInner: React.FC<{ p: Profile; onLogout: () => void }> = ({ p, onLogout }) => {
  const [modal, setModal] = useState<ModalName>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [mode, setMode] = useState(0);
  const [banner, setBanner] = useState(0);
  const [showBundle, setShowBundle] = useState(false);
  const [flashKey, setFlashKey] = useState(0);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((t) => (t === msg ? null : t)), 2200);
  };
  const soon = (name: string) => say(`${name} - coming soon`);

  // banner carousel
  useEffect(() => {
    const id = setInterval(() => setBanner((b) => (b + 1) % BANNERS.length), 4000);
    return () => clearInterval(id);
  }, []);

  // first-time Beginner Bundle popup
  useEffect(() => {
    if (!p.bundleClaimed) {
      const t = setTimeout(() => setShowBundle(true), 900);
      return () => clearTimeout(t);
    }
  }, [p.bundleClaimed]);

  const claimBundle = () => {
    playClaim();
    profileStore.claimBundle();
    setShowBundle(false);
    setFlashKey((k) => k + 1);
    say(`Beginner Bundle claimed! +${BEGINNER_BUNDLE.gold} Gold, +${BEGINNER_BUNDLE.gems} Gems`);
  };

  const start = () => {
    playConfirm();
    // TODO: yahan se aap apni battle / base screen shuru karoge
    say(`${MODES[mode]} - battle screen aap agay banaoge`);
  };

  const xpPct = Math.min(100, (p.xp / p.xpToNext) * 100);

  return (
    <div className="screen lobby">
      <div className="lobby-bg" />
      <div className="lobby-spot" />

      {/* 3D character (behind the UI, drag to rotate) */}
      <CharacterStage equipped={p.equipped} flashKey={flashKey} />

      <div className="ui">
        {/* ---------- top-left: profile ---------- */}
        <div className="profile" onClick={() => { playClick(); setModal('character'); }}>
          <div className="avatar">{p.name.charAt(0)}</div>
          <div className="profile-info">
            <div className="profile-name">{p.name}</div>
            <div className="profile-row">
              <span className="lvl">Lv.{p.level}</span>
              <div className="xpbar"><div style={{ width: `${xpPct}%` }} /></div>
            </div>
            <div className="profile-id">ID: {p.playerId}</div>
          </div>
        </div>

        {/* ---------- top-right: currency + system ---------- */}
        <div className="topright">
          <Pill icon="🪙" value={p.gold} color="#f5c451" onPlus={() => soon('Gold Shop')} />
          <Pill icon="💎" value={p.gems} color="#38bdf8" onPlus={() => soon('Gem Top-up')} />
          <button className="sysbtn" onClick={() => { playClick(); soon('Mail'); }}>✉️<i className="dot" /></button>
          <button className="sysbtn" onClick={() => { playClick(); setModal('settings'); }}>⚙️</button>
        </div>

        {/* ---------- left: feature icons ---------- */}
        <div className="leftcol">
          <IconBtn icon="📜" label="Missions" onClick={() => soon('Missions')} badge />
          <IconBtn icon="🎁" label="Events" onClick={() => soon('Events')} badge />
          <IconBtn icon="👥" label="Friends" onClick={() => soon('Friends')} />
          <IconBtn icon="🏆" label="Ranking" onClick={() => soon('Ranking')} />
        </div>

        {/* ---------- right: event banner + shop ---------- */}
        <div className="rightcol">
          <div className="banner">
            {BANNERS.map((b, i) => (
              <div key={b.img} className={'banner-slide' + (i === banner ? ' on' : '')} style={{ backgroundImage: `url('${b.img}')` }} />
            ))}
            <div className="banner-cap">
              <b>{BANNERS[banner].title}</b>
              <span>{BANNERS[banner].sub}</span>
            </div>
            <div className="banner-dots">
              {BANNERS.map((_, i) => <i key={i} className={i === banner ? 'on' : ''} onClick={() => setBanner(i)} />)}
            </div>
          </div>
          <div className="shoprow">
            <IconBtn icon="🛒" label="Shop" onClick={() => soon('Shop')} />
            <IconBtn icon="🎰" label="Lucky Spin" onClick={() => soon('Lucky Spin')} badge />
            <IconBtn icon="🎖️" label="Battle Pass" onClick={() => soon('Battle Pass')} />
          </div>
        </div>

        {/* ---------- character nameplate + squad slots ---------- */}
        <div className="nameplate">
          <div className="np-title">⭐ RECRUIT</div>
          <div className="np-name">{p.name}</div>
        </div>
        <div className="squad">
          {[1, 2].map((n) => (
            <button key={n} className="squad-slot" onClick={() => { playClick(); soon('Squad Invite'); }}>
              <span>+</span>
              <small>Invite</small>
            </button>
          ))}
        </div>

        {/* ---------- bottom-left: nav ---------- */}
        <div className="botnav">
          <IconBtn icon="🧑‍🚀" label="Character" onClick={() => setModal('character')} />
          <IconBtn icon="🛡️" label="Army" onClick={() => soon('Army')} />
          <IconBtn icon="⚔️" label="Weapons" onClick={() => soon('Weapons')} />
          <IconBtn icon="📚" label="Collection" onClick={() => soon('Collection')} />
          <IconBtn icon="🗝️" label="Vault" onClick={() => soon('Vault')} />
        </div>

        {/* ---------- bottom-right: mode + START ---------- */}
        <div className="startzone">
          <div className="modesel">
            <button onClick={() => { playClick(); setMode((m) => (m + MODES.length - 1) % MODES.length); }}>◀</button>
            <span>{MODES[mode]}</span>
            <button onClick={() => { playClick(); setMode((m) => (m + 1) % MODES.length); }}>▶</button>
          </div>
          <div className="start-wrap">
            <button className="start" onClick={start}>START</button>
          </div>
        </div>
      </div>

      {/* ---------- toast ---------- */}
      {toast && <div className="toast">{toast}</div>}

      {/* ---------- Beginner Bundle popup ---------- */}
      {showBundle && (
        <div className="modal-back">
          <div className="bundle">
            <div className="bundle-ribbon">WELCOME GIFT</div>
            <h2>{BEGINNER_BUNDLE.name}</h2>
            <p>Start your journey across two worlds, Commander!</p>
            <div className="bundle-items">
              {BEGINNER_BUNDLE.items.map((it) => (
                <div key={it.id} className="bundle-item">
                  <div className="bi-icon">{it.icon}</div>
                  <div className="bi-name">{it.name}</div>
                </div>
              ))}
              <div className="bundle-item cur">
                <div className="bi-icon">🪙</div>
                <div className="bi-name">{BEGINNER_BUNDLE.gold.toLocaleString()} Gold</div>
              </div>
              <div className="bundle-item cur">
                <div className="bi-icon">💎</div>
                <div className="bi-name">{BEGINNER_BUNDLE.gems} Gems</div>
              </div>
            </div>
            <button className="btn-claim" onClick={claimBundle}>CLAIM & EQUIP</button>
          </div>
        </div>
      )}

      {/* ---------- Character modal ---------- */}
      {modal === 'character' && (
        <div className="modal-back" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head"><b>CHARACTER</b><button onClick={() => setModal(null)}>✕</button></div>
            <div className="char-info">
              <div className="avatar big">{p.name.charAt(0)}</div>
              <div>
                <div className="profile-name">{p.name}</div>
                <div className="profile-id">Level {p.level} · Recruit · ID {p.playerId}</div>
              </div>
            </div>
            <div className="slot-title">OUTFIT</div>
            <div className="slots">
              {BEGINNER_BUNDLE.items.map((it) => {
                const on = p.equipped.includes(it.id);
                return (
                  <div key={it.id} className={'slot' + (on ? ' on' : '')}>
                    <div className="bi-icon">{on ? it.icon : '🔒'}</div>
                    <div className="bi-name">{on ? it.name : it.slot}</div>
                    <small>{on ? 'Equipped' : 'Empty'}</small>
                  </div>
                );
              })}
            </div>
            {!p.bundleClaimed && (
              <button className="btn-claim sm" onClick={() => { setModal(null); setShowBundle(true); }}>OPEN BEGINNER BUNDLE</button>
            )}
          </div>
        </div>
      )}

      {/* ---------- Settings modal ---------- */}
      {modal === 'settings' && (
        <div className="modal-back" onClick={() => setModal(null)}>
          <div className="modal small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head"><b>SETTINGS</b><button onClick={() => setModal(null)}>✕</button></div>
            <div className="set-row">
              <span>Sound</span>
              <button
                className={'toggle' + (p.soundOn ? ' on' : '')}
                onClick={() => { const n = !p.soundOn; profileStore.setSound(n); sfx.enabled = n; }}
              >
                {p.soundOn ? 'ON' : 'OFF'}
              </button>
            </div>
            <div className="set-row"><span>Player ID</span><span>{p.playerId}</span></div>
            <div className="set-row"><span>Account</span><span>Guest</span></div>
            <button className="btn-secondary" onClick={() => { playClick(); setModal(null); onLogout(); }}>LOGOUT</button>
            <button
              className="btn-danger"
              onClick={() => {
                if (window.confirm('Delete this guest account and start fresh?')) {
                  profileStore.resetGuest();
                  setModal(null);
                  onLogout();
                }
              }}
            >
              RESET GUEST ACCOUNT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const Lobby: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const p = useProfile();
  if (!p) return null;
  return <LobbyInner p={p} onLogout={onLogout} />;
};
