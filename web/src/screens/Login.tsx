import React, { useState } from 'react';
import { profileStore, useProfile } from '../state/profile';
import { playClick, playConfirm } from '../game/sfx';

export const Login: React.FC<{ onLoggedIn: () => void }> = ({ onLoggedIn }) => {
  const profile = useProfile();
  const [agree, setAgree] = useState(true);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const guestLogin = () => {
    if (!agree) { setNote('Please accept the Terms of Service first.'); return; }
    playConfirm();
    setBusy(true);
    if (!profileStore.get()) profileStore.createGuest();
    setTimeout(onLoggedIn, 400);
  };

  const socialLogin = (provider: string) => {
    if (!agree) { setNote('Please accept the Terms of Service first.'); return; }
    playConfirm();
    setBusy(true);
    let p = profileStore.get();
    if (!p) {
      profileStore.createGuest();
      p = profileStore.get();
    }
    if (p) {
      profileStore.updateName(`Commander (${provider})`);
    }
    setTimeout(onLoggedIn, 400);
  };

  return (
    <div className="screen login">
      <div className="login-bg" />
      <div className="login-shade" />

      <img className="login-logo" src="./assets/logo.png" alt="Realms at War" />

      <div className="login-panel">
        <button className="btn-guest" onClick={guestLogin} disabled={busy}>
          {busy ? <span className="spinner" /> : null}
          {busy ? 'LOGGING IN...' : 'LOGIN AS GUEST'}
        </button>
        {profile && !busy && <div className="last-login">Last login: {profile.name}</div>}

        <div className="social-row">
          <button className="btn-social" onClick={() => socialLogin('Google')}>
            <b style={{ color: '#ea4335' }}>G</b> Google
          </button>
          <button className="btn-social" onClick={() => socialLogin('Facebook')}>
            <b style={{ color: '#4c8bf5' }}>f</b> Facebook
          </button>
        </div>

        <button
          onClick={() => {
            if (!profileStore.get()) profileStore.createGuest();
            onLoggedIn();
          }}
          style={{
            color: '#ffd37a',
            fontSize: 13,
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: '4px 8px',
          }}
        >
          Direct Enter Lobby &gt;&gt;
        </button>

        <label className="agree">
          <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); playClick(); }} />
          <span>I agree to the Terms of Service and Privacy Policy</span>
        </label>
        {note && <div className="login-note">{note}</div>}
      </div>

      <div className="version">v0.1.0</div>
    </div>
  );
};
