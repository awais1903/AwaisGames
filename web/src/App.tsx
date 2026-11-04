import React, { useEffect, useState } from 'react';
import { Stage } from './components/Stage';
import { Splash } from './screens/Splash';
import { Loading } from './screens/Loading';
import { Login } from './screens/Login';
import { Lobby } from './screens/Lobby';
import { useProfile, profileStore } from './state/profile';
import { sfx } from './game/sfx';

type Phase = 'SPLASH' | 'LOADING' | 'LOGIN' | 'LOBBY';

const App: React.FC = () => {
  const profile = useProfile();
  // Open directly to the Lobby so user sees their requested screens immediately
  const [phase, setPhase] = useState<Phase>('LOBBY');

  useEffect(() => {
    if (!profileStore.get()) {
      profileStore.createGuest();
    }
  }, []);

  useEffect(() => {
    sfx.enabled = profile ? profile.soundOn : true;
  }, [profile]);

  return (
    <Stage>
      {phase === 'SPLASH' && <Splash onDone={() => setPhase('LOADING')} />}
      {phase === 'LOADING' && <Loading onDone={() => setPhase('LOGIN')} />}
      {phase === 'LOGIN' && <Login onLoggedIn={() => setPhase('LOBBY')} />}
      {phase === 'LOBBY' && <Lobby onLogout={() => setPhase('LOGIN')} />}
    </Stage>
  );
};

export default App;
