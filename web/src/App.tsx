import React, { useEffect, useState } from 'react';
import { Stage } from './components/Stage';
import { Splash } from './screens/Splash';
import { Loading } from './screens/Loading';
import { Login } from './screens/Login';
import { Lobby } from './screens/Lobby';
import { useProfile } from './state/profile';
import { sfx } from './game/sfx';

// Flow:  SPLASH (intro logo)  ->  LOADING  ->  LOGIN (guest)  ->  LOBBY
type Phase = 'SPLASH' | 'LOADING' | 'LOGIN' | 'LOBBY';

const App: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('SPLASH');
  const profile = useProfile();

  useEffect(() => {
    sfx.enabled = profile ? profile.soundOn : true;
  }, [profile]);

  return (
    <Stage>
      {phase === 'SPLASH' && <Splash onDone={() => setPhase('LOADING')} />}
      {phase === 'LOADING' && <Loading onDone={() => setPhase('LOGIN')} />}
      {phase === 'LOGIN' && <Login onLoggedIn={() => setPhase('LOBBY')} />}
      {phase === 'LOBBY' && profile && <Lobby onLogout={() => setPhase('LOGIN')} />}
    </Stage>
  );
};

export default App;
